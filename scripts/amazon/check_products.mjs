// ギア記事の Amazon 商品を Creators API で確認し、問題があれば GitHub の Issue にまとめる。
// 使い方: node scripts/amazon/check_products.mjs
//
// 環境変数:
//   AMAZON_CREATORS_ID / AMAZON_CREATORS_SECRET  認証情報ID とシークレット（GitHub Actions のシークレット）
//   AMAZON_CREATORS_VERSION                      認証情報のバージョン（2.x または 3.x。未指定は 3.3）
//   GITHUB_TOKEN / GITHUB_REPOSITORY             あれば Issue を作成・更新する。無ければ標準出力のみ
//
// 守ること（Product Advertising API ライセンス契約）:
// - API から取得したデータ（商品名・価格・画像・在庫）は、ファイルに保存しない。
// - Issue とログに残すのは、自サイトのカード名・ASIN・判定だけ。Issue の本文は毎回の結果で上書きする。
// - Issue に載せるリンクは、アソシエイトタグを付けない。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const GEAR_DIR = path.join(ROOT, 'src/content/gear');
const MARKETPLACE = 'www.amazon.co.jp';
const API_URL = 'https://creatorsapi.amazon/catalog/v1/getItems';
const ISSUE_TITLE = 'Amazon掲載商品の確認が必要です';

const TOKEN_URLS = {
  2.1: 'https://creatorsapi.auth.us-east-1.amazoncognito.com/oauth2/token',
  2.2: 'https://creatorsapi.auth.eu-south-2.amazoncognito.com/oauth2/token',
  2.3: 'https://creatorsapi.auth.us-west-2.amazoncognito.com/oauth2/token',
  3.1: 'https://api.amazon.com/auth/o2/token',
  3.2: 'https://api.amazon.co.uk/auth/o2/token',
  3.3: 'https://api.amazon.co.jp/auth/o2/token',
};

/** 適格販売が条件に足りないときのエラー。失敗にせず、確認を見送る。 */
export class NotEligibleError extends Error {}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** ギア記事の <AffiliateCard /> から、カード名・ASIN・タグを読み取る。 */
export function readCards(dir = GEAR_DIR) {
  const cards = [];
  for (const file of fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f)).sort()) {
    const raw = fs.readFileSync(path.join(dir, file), 'utf-8');
    const frontmatter = raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    if (/^draft:\s*true\s*$/m.test(frontmatter)) continue;

    for (const [block] of raw.matchAll(/<AffiliateCard\b[\s\S]*?\/>/g)) {
      const name = block.match(/\bname="([^"]*)"/)?.[1] ?? '(名前なし)';
      const url = block.match(/\bamazonUrl="([^"]*)"/)?.[1] ?? '';
      const asin = url.match(/^https:\/\/www\.amazon\.co\.jp\/dp\/([A-Z0-9]{10})(?=[/?]|$)/)?.[1];
      const tag = url.match(/[?&]tag=([^&#]+)/)?.[1];
      cards.push({ file: `src/content/gear/${file}`, name, asin, tag });
    }
  }
  return cards;
}

async function getAccessToken({ id, secret, version }, fetchFn) {
  const url = TOKEN_URLS[version];
  if (!url) throw new Error(`AMAZON_CREATORS_VERSION が不明です: ${version}（2.1〜2.3、3.1〜3.3）`);

  const isV3 = version.startsWith('3.');
  const params = {
    grant_type: 'client_credentials',
    client_id: id,
    client_secret: secret,
    scope: isV3 ? 'creatorsapi::default' : 'creatorsapi/default',
  };
  const res = await fetchFn(url, {
    method: 'POST',
    headers: { 'Content-Type': isV3 ? 'application/json' : 'application/x-www-form-urlencoded' },
    body: isV3 ? JSON.stringify(params) : new URLSearchParams(params).toString(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(
      `トークンを取得できません（HTTP ${res.status} ${data.error ?? ''}）。ID・シークレット・バージョンを確認してください。`,
    );
  }
  return isV3 ? `Bearer ${data.access_token}` : `Bearer ${data.access_token}, Version ${version}`;
}

async function getItems(asins, { authorization, partnerTag }, fetchFn, wait) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetchFn(API_URL, {
      method: 'POST',
      headers: {
        Authorization: authorization,
        'Content-Type': 'application/json',
        'x-marketplace': MARKETPLACE,
      },
      body: JSON.stringify({
        itemIds: asins,
        itemIdType: 'ASIN',
        marketplace: MARKETPLACE,
        partnerTag,
        condition: 'New',
        resources: ['offersV2.listings.availability'],
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      // 公式ドキュメントの表記が itemsResult / itemResults の両方あるため、どちらも受ける
      const result = data.itemsResult ?? data.itemResults;
      const errors = data.errors ?? [];
      if (!result && errors.length === 0) throw new Error('GetItems の応答の形式が想定と違います。');
      return result?.items ?? [];
    }
    if (res.status === 429 && attempt < 4) {
      await wait(2000 * attempt);
      continue;
    }
    if (res.status === 403 && data.reason === 'AssociateNotEligible') {
      throw new NotEligibleError('利用条件（過去30日間に10件以上の適格販売）を満たしていないため、確認を見送りました。');
    }
    const detail = [data.type, data.reason, data.message].filter(Boolean).join(' / ');
    // まとめて問い合わせた全件が取得できない場合
    if (res.status === 404 && /ResourceNotFound/i.test(JSON.stringify(data))) return [];
    throw new Error(`GetItems が失敗しました（HTTP ${res.status}）${detail}`);
  }
}

/** 1商品の応答を判定する。問題がなければ null。 */
export function judge(item) {
  if (!item) return '商品情報を取得できない（販売終了・ASINの変更などの可能性）';
  const types = (item.offersV2?.listings ?? []).map((l) => l.availability?.type).filter(Boolean);
  const buyable = ['IN_STOCK', 'IN_STOCK_SCARCE', 'LEADTIME', 'PREORDER', 'AVAILABLE_DATE'];
  return types.some((t) => buyable.includes(t)) ? null : '新品を購入できる出品を確認できない';
}

export async function checkCards(cards, credentials, { fetchFn = fetch, wait = sleep } = {}) {
  const problems = cards
    .filter((c) => !c.asin || !c.tag)
    .map((c) => ({ ...c, reason: 'リンクの形式が違う（/dp/ASIN?tag=... ではない）' }));

  const valid = cards.filter((c) => c.asin && c.tag);
  if (valid.length === 0) throw new Error('確認できる商品カードがありません。読み取り処理を確認してください。');

  const authorization = await getAccessToken(credentials, fetchFn);
  const asins = [...new Set(valid.map((c) => c.asin))];
  const found = new Map();
  for (let i = 0; i < asins.length; i += 10) {
    if (i > 0) await wait(1100); // 1秒あたりの上限を超えないように間をあける
    const items = await getItems(asins.slice(i, i + 10), { authorization, partnerTag: valid[0].tag }, fetchFn, wait);
    for (const item of items) found.set(item.asin, item);
  }

  // 全件が取得できないのは、商品ではなく設定や API 側の問題とみなす
  if (found.size === 0) throw new Error('1件も商品情報を取得できませんでした。認証情報とタグを確認してください。');

  for (const card of valid) {
    const reason = judge(found.get(card.asin));
    if (reason) problems.push({ ...card, reason });
  }
  return problems;
}

export function buildReport(problems, total, now = new Date()) {
  const time = new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(now);
  const keys = problems.map((p) => `${p.asin ?? p.name}:${p.reason}`).sort();
  const lines = problems.map((p) => {
    const link = p.asin ? ` [${p.asin}](https://www.amazon.co.jp/dp/${p.asin})` : '';
    return `- [ ] **${p.name}**${link}\n  - ${p.reason}\n  - ${p.file}`;
  });
  return [
    `<!-- keys:${JSON.stringify(keys)} -->`,
    `${time}（日本時間）の確認: ${total}件中 ${problems.length}件が要確認です。`,
    '',
    ...(lines.length ? lines : ['問題はありません。']),
    '',
    'この本文は毎日の確認で上書きされます。',
  ].join('\n');
}

async function syncIssue(problems, body, { token, repo }, fetchFn = fetch) {
  const api = async (pathname, method = 'GET', payload) => {
    const res = await fetchFn(`https://api.github.com/repos/${repo}${pathname}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
      body: payload && JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`GitHub API が失敗しました（HTTP ${res.status} ${method} ${pathname}）`);
    return res.json();
  };

  const open = await api('/issues?state=open&creator=github-actions%5Bbot%5D&per_page=100');
  const issue = open.find((i) => i.title === ISSUE_TITLE);

  if (problems.length === 0) {
    if (issue) await api(`/issues/${issue.number}`, 'PATCH', { body, state: 'closed' });
    return;
  }
  if (!issue) {
    await api('/issues', 'POST', { title: ISSUE_TITLE, body });
    return;
  }
  const keysOf = (text) => text?.match(/<!-- keys:(.*?) -->/)?.[1];
  await api(`/issues/${issue.number}`, 'PATCH', { body });
  // 本文の更新は通知されないので、内容が変わったときだけコメントする
  if (keysOf(issue.body) !== keysOf(body)) {
    await api(`/issues/${issue.number}/comments`, 'POST', { body: '要確認の内容が変わりました。本文を確認してください。' });
  }
}

async function main() {
  const { AMAZON_CREATORS_ID, AMAZON_CREATORS_SECRET, AMAZON_CREATORS_VERSION } = process.env;
  const cards = readCards();
  console.log(`商品カード: ${cards.length}件`);

  if (!AMAZON_CREATORS_ID || !AMAZON_CREATORS_SECRET) {
    console.log('::notice::AMAZON_CREATORS_ID / AMAZON_CREATORS_SECRET が未登録のため、確認を省略しました。');
    return;
  }

  const credentials = {
    id: AMAZON_CREATORS_ID.trim(),
    secret: AMAZON_CREATORS_SECRET.trim(),
    version: (AMAZON_CREATORS_VERSION || '3.3').trim(),
  };
  let problems;
  try {
    problems = await checkCards(cards, credentials);
  } catch (error) {
    if (!(error instanceof NotEligibleError)) throw error;
    console.log(`::notice::${error.message}`);
    return;
  }
  const body = buildReport(problems, cards.length);
  console.log(body);

  const { GITHUB_TOKEN, GITHUB_REPOSITORY } = process.env;
  if (GITHUB_TOKEN && GITHUB_REPOSITORY) {
    await syncIssue(problems, body, { token: GITHUB_TOKEN, repo: GITHUB_REPOSITORY });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`::error::${error.message}`);
    process.exitCode = 1;
  });
}
