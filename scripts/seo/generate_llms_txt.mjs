// src/content の frontmatter から public/llms.txt を生成する。
// 使い方: node scripts/seo/generate_llms_txt.mjs   （ページを追加・改題したら再実行し、生成物をコミットする）
// 本文はページ側の title / description をそのまま使うので、ページと食い違わない。
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SITE = 'https://ultimate-navi.com';
const ROOT = 'src/content';

// セクション名・ディレクトリ・並び順（order昇順）。ページのorderを使う。
const SECTIONS = [
  { dir: 'basics', heading: '基礎知識・ルール' },
  { dir: 'skills', heading: '技術（スロー）' },
  { dir: 'gear', heading: 'ギア選び' },
  { dir: 'start', heading: '始め方' },
  { dir: 'glossary', heading: '用語集', term: true },
];

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  const fm = {};
  if (!m) return fm;
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
  }
  return fm;
}

const lines = [
  '# アルティメットナビ',
  '',
  '> アルティメット（フライングディスク競技）の情報サイト。ルール・コート・人数・反則の解説、スローの投げ方、用語集、ギア（ディスク・スパイク・グローブなど）の選び方、始め方までを、WFDF（世界フライングディスク連盟）の競技規則、JFDA、USA Ultimate などの公開資料にもとづいてまとめています。記述は公式資料にある事実に限っています。',
  '',
  '各ページの冒頭に要点、末尾に参考にした公式情報を載せています。ルールの解釈は、大会や団体によって運用が異なる場合があります。',
  '',
];

for (const sec of SECTIONS) {
  const files = (await readdir(path.join(ROOT, sec.dir))).filter((f) => /\.(md|mdx)$/.test(f));
  const items = [];
  for (const f of files) {
    const fm = frontmatter(await readFile(path.join(ROOT, sec.dir, f), 'utf8'));
    if (fm.draft === 'true') continue;
    const slug = f.replace(/\.(md|mdx)$/, '');
    items.push({
      order: Number(fm.order ?? 0),
      title: sec.term ? fm.term : fm.title,
      description: fm.description,
      url: `${SITE}/${sec.dir}/${slug}/`,
    });
  }
  items.sort((a, b) => a.order - b.order || a.url.localeCompare(b.url));
  lines.push(`## ${sec.heading}`);
  if (sec.term) lines.push(`- [アルティメット用語集（一覧）](${SITE}/glossary/): ${items.length}語の用語を収録`);
  for (const it of items) lines.push(`- [${it.title}](${it.url}): ${it.description}`);
  lines.push('');
}

lines.push('## このサイトについて');
lines.push(`- [運営方針・アフィリエイト開示](${SITE}/about/)`);
lines.push(`- [プライバシーポリシー](${SITE}/privacy/)`);
lines.push('');

await writeFile('public/llms.txt', lines.join('\n'));
console.log(`public/llms.txt: ${lines.length} lines`);
