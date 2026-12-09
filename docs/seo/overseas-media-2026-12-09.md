# 海外アルティメット情報源の洗い出し（2026-12-09）

「アルティメットナビ」が海外の最新情報を日本語で解説するための情報源を調べた。記事の翻訳・転載はしない。要約（事実の整理）と出典リンクで使う前提。確認日はすべて 2026-12-09。法的な最終判断はしていない。各サイトの条件は運営者が原文で確認する。

## 調査方法と限界
- 候補は 30 件。実際に URL を取得して何か確認できたのは 22 件、取得できなかった・確認できなかったのは 8 件。
- WebFetch はページ全文ではなく、小型モデルによる要約を返す。この文書の「規約の要点」はその要約に基づく。引用符内の短い英語は要約に出てきた語句で、原文での再確認が必要。
- 取得できなかった項目は「未確認」と書き、推測では埋めていない。「見つからず」は、取得できたページ内に記載がなかったことを指す。サイト全体にないとは限らない。
- 更新頻度は、一覧や RSS で見えた最新記事の日付から数えた。記事数は目安。

## 結論（先に）
| 区分 | 件数 | 名前 |
| --- | --- | --- |
| A そのまま使える | 1 | WFDF ルール文書（Rules of Ultimate ほか関連文書。CC BY 4.0） |
| B 条件つきで使える | 11 | WFDF 公式ニュース、WFDF 世界ランキング、USA Ultimate、UFA、PUL、WUL、UK Ultimate、EUF、PAFDF、Ultiworld、EuroZone（Ultiworld のポッドキャスト） |
| C 使わない（現時点） | 18 | AFDF、OFDF、Swing Pass、Ultimate Canada、ulti.tv、Skyd Magazine、YouTube 各チャンネル、Reddit r/ultimate、parinella's blog、urules.org、Some Flow（リンク集）、JFDA（国内・参考）、Rising Ultimate（国内個人ブログ・参考）、Ultimate Australia、Ultimate NZ、Focus Ultimate、Push Pass、Ultimate-Reference |

- 取得できなかったサイトは末尾の「取得できなかったもの」に理由つきで書いた。
- 利用条件を確認できた中で、許容的な記載があったのは WFDF ルール文書の CC BY 4.0 だけ。ほかの公式サイトは、条件が厳しいか（USA Ultimate）、見つからないか（WFDF 公式サイトの Legal Information は本文を取得できず、PUL、WUL、EUF、PAFDF などは記載なし）だった。

最も重要な著作権上の注意点は次の 3 つ。
1. USA Ultimate の Terms of Use は、個人・情報目的の利用に限り、商業利用や再利用（repurposing）を禁じる趣旨に読める。クレジットつきの編集・非商業利用は、同団体への連絡が必要とされている（要約。原文確認）。翻訳・転載はもちろん、要約でも運営者が許可の要否を確認したほうがよい。
2. UFA の Terms ページは旧 AUDL 名義の文面（「Copyright 2018 © AUDL」）で、現行 UFA の条件か不明。Ultiworld は規約ページと記事ページが 403 で取得できず、条件を確認できていない。条件が分からない媒体は、リンクと自分の言葉の事実整理に留める。
3. CC BY 4.0 が確認できたのは WFDF のルール文書だけ。ニュース記事、写真、ロゴ、図版には及ぶと確認できていない。画像は、許可を確認できたもの以外は使わない。

---

## 1. 公式団体（国際・大陸）

### 1-1. WFDF 公式サイト
- URL: https://wfdf.sport/ （ニュース一覧: https://wfdf.sport/all-news/ ）
- 運営者: World Flying Disc Federation（フッターに法的所在地 Colorado Springs, USA）
- 言語: 英語 / 種類: 公式
- 内容: 理事会・加盟・大会・ガバナンスのニュース、世界ランキング、規則、大会カレンダー、理事会議事録 PDF
- 更新頻度: 一覧の最新は 2026-12-02。2026-10-01〜12-02 の約 2 か月に 10 件。
- RSS: あり（https://wfdf.sport/feed/ は RSS 2.0。最新 5 件の題名と日付を確認）
- 取得可否: 一部のみ。`/all-news/`、`/world-rankings/`、`/feed/` は取得できた。トップ、個別記事、`/media/`、`/legal-information/` は「Please wait while your request is being verified...」という確認画面で本文を取得できなかった。取得できるかは時と URL で変わる。
- 有料の壁: 取得できた範囲では記載なし。
- 利用条件: フッターに Legal Information、Data Protection Declaration and Privacy Policy、FAQ on the GDPR、Contact Us はあるが、「Terms」「Copyright」「Media」の独立リンクは見えなかった。Legal Information の本文は取得できず、未確認。
  - (a) 翻訳・転載: 未確認 / (b) 要約・引用: 未確認 / (c) 画像: 未確認（検索結果に出た記事ページの表題に「@ultiphotos © WFDF」というクレジット表記があり、写真に個別の権利者がいる様子。本文は未取得）/ (d) リンク: 未確認 / (e) 公式発表の自由利用: 未確認 / (f) 原文: 取得できず
- 評価: 一次情報。日付と記事題名は明確。評価語は少ない。事実の裏づけに最も向く。日本は JFDA が 2026-12-01 に WFDF ランキングを紹介しており、突き合わせができる。
- 区分: B（Legal Information を確認してから）

### 1-2. WFDF ルール文書（Rules of Ultimate 2025-2028 ほか）
- URL: https://rules.wfdf.sport/ （2026-07 に Appendix の更新版が公表されたと、検索結果の記事題名で確認。本文は未取得）
- 運営者: WFDF（Ultimate Rules Sub-Committee）/ 言語: 英語（Accreditation の問題は英・アラビア語・スペイン語）/ 種類: 公式
- 取得可否: トップは確認画面で取得できず。`/accreditation/` は取得できた。ルール PDF は、フランス連盟（ff-flyingdisc.fr）に置かれた写しから全文を取得して確認した。`rules.wfdf.sport` の Basic Version PDF は本文を取得できなかった。
- 利用条件（確認できた）: PDF の「Legal License」節に、「This Work ... and all related WFDF rules documents are licensed under a Creative Commons Attribution 4.0 license」とある。コピー、配布、表示、二次的著作物の作成、商用利用が自由。条件は、(1) 作者・許諾者が指定する方法での帰属表示、(2) 再利用・配布時にライセンス条件を明示すること。「Any of these conditions can be waived if you get permission from WFDF」とも書かれている。ライセンス全文は Appendix G。
  - 原文の場所: PDF「WFDF Rules of Ultimate 2025-2028」の Legal License 節（目次 17 ページ）。版は「Official Version effective 2025-01-01」。
- 注意: 写しでの確認なので、`rules.wfdf.sport` の公式 PDF で同じ文面か確認する。Accreditation ページ自体には帰属・ライセンス表示がなかった。ルール内の図や写真に別の権利者がいるかは未確認。
- 翻訳: 公式の翻訳は Accreditation の問題を、各国連盟の窓口（admin@wfdf.sport）に相談する形になっていると書かれている。日本語のルール訳を作るなら、JFDA の公式訳との整合も確認が必要。
- 評価: 一次情報。ルールの根拠として最も強い。既存の `docs/fact-check-2026-11-17.md` でも根拠にしている。
- 区分: **A**（帰属表示とライセンス明示が条件）

### 1-3. WFDF 世界ランキング
- URL: https://wfdf.sport/world-rankings/
- 内容: Ultimate 110 連盟、Beach Ultimate 108 連盟、Disc Golf 67 連盟。「Updated September 2026」。2026〜2016 年の年別表示と、算出基準（E8）のタブ。
- 取得可否: 取得できた。RSS: なし（ページ単位）。
- 利用条件: ページ内に著作権・利用条件の記載なし。フッターの Legal Information は本文未取得。
- 評価: 一次情報。データを引用する場合は、表そのものの転載ではなく、順位の事実を自分の言葉で書き、リンクを付ける形にする。JFDA が同じ出典をリンクつきで紹介している先行例あり（1-9 参照）。
- 区分: B

### 1-4. AFDF（Asian Flying Disc Federation）
- URL: https://afdf.wfdf.sport / 運営者: 同サイトの説明では WFDF 承認のアジア大陸連盟（検索結果の要約）/ 言語: 英語 / 種類: 公式
- 取得可否: 取得できたが、ニュース項目なし。更新頻度は確認できず。フッターは「All rights reserved. © 2026」と「Report abuse」のみ。プライバシー・規約リンクなし。RSS なし。
- 備考: アジア・オセアニアの大陸連盟は、2025 年に AFDF と OFDF に分かれたと WFDF の記事題名・検索結果で確認（記事本文は未取得）。名称の表記は資料で揺れている。
- 区分: C（情報源として機能していない。アジアの話題は WFDF のニュース経由で）

### 1-5. OFDF（Oceania Flying Disc Federation）
- URL: https://oceania.wfdf.sport / 運営者: OFDF（WFDF 承認のオセアニア大陸連盟）/ 言語: 英語 / 種類: 公式
- 取得可否: 取得できたが、日付つきニュースなし。フッターは連絡先メール、「© 2026」、「Report abuse」。規約・プライバシーのリンクなし。
- 区分: C（同上）

### 1-6. PAFDF（Pan American Flying Disc Federation）
- URL: https://pafdf.sport/ / 運営者: PAFDF（WFDF 承認の汎米連盟）/ 言語: 英語のみ（「EN」表示はあるが他言語なし）/ 種類: 公式
- 内容: 汎米ユース選手権（PAYUC 2027）の告知。
- 更新頻度: 2026-09-05、11-10、11-20 の 3 件が最新。月 1 件程度。
- RSS: リンクなし。取得可否: 取得できた。有料の壁: なし。
- 利用条件: フッターに「© 2026 Pan American Flying Disc Federation. All rights reserved.」。規約・プライバシーのリンクなし。ほかは見つからず。
- 評価: 一次情報だが範囲が狭い（汎米大会の告知中心）。
- 区分: B（大会告知の事実と、リンクのみ）

### 1-7. EUF（European Ultimate Federation）
- URL: https://www.ultimatefederation.eu/ （ニュース: /news ）
- 運営者: European Ultimate Federation（Guntramsdorf, Austria。登録番号つき非営利団体）/ 言語: 英語 / 種類: 公式
- 内容: 欧州クラブシーズン・欧州選手権・ユース大会の結果と告知、開催地公募、委員会募集、ポッドキャスト（UVE podcast）、Gender Equity Manual、Policies
- 更新頻度: 一覧の最新は 2026-11-17（EUCF 2026 のまとめ）。2026-05-20〜11-17 に約 12 件。大会期間は集中し、閑散期は月 1〜2 件。
- RSS: 確認できず（`/news/feed` は 404、トップに RSS リンクなし）。取得可否: 取得できた。有料の壁: なし。
- 利用条件: 見つからず。Impressum（`/impressum`）には法人情報のみで、利用条件・著作権の記載なし。フッターに著作権表記なし。プライバシー・規約へのリンクなし（推測した `/privacy` は 404）。
  - (c) 画像: 記事内の写真に「© European Ultimate Federation / （撮影者名）」のクレジットがある。Media ページ（`/media`）には、写真は Flickr のアルバムで公開、クレジットは「© EUF / Photographer's name」、放送映像は「© EUF」、ロゴは公式ユニフォームのみ可、とある。再利用の許可条件かどうかは明記がなく、確認が必要。
  - (a)(b)(d)(e): 見つからず
- 評価: 一次情報。日付・著者が記事にある。欧州の大会事実の裏づけに向く。
- 区分: B

---

## 2. 北米・英国のリーグ・協会

### 2-1. USA Ultimate（USAU）
- URL: https://usaultimate.org/ （ニュース: /news/ ）
- 運営者: USA Ultimate / 言語: 英語 / 種類: 公式（米国の競技団体）
- 内容: クラブ・大学・ユース・競技規則、会員制度、理事選挙、財団の活動。ルールは「Official Rules of Ultimate 2026-2027」（`/rules/`）。
- 更新頻度: 最新は 2026-12-08。2026-11-07〜12-08 に 7 件（週 1〜2 件）。
- RSS: あり（`/feed/` は RSS 2.0）。取得可否: 取得できた。有料の壁: ニュースは確認できず（会員向け部分は未確認）。
- 利用条件（最重要）: プライバシーポリシーのページ内に「TERMS OF USE」の節がある。要点（要約）は次のとおり。
  - 内容は USA Ultimate またはパートナーの専有物で、all rights reserved。ロゴは専有の標章。
  - 利用は個人・情報目的に限る。商業利用や内容の再利用（repurposing）は禁止。
  - クレジットつきの編集・非商業利用は、USA Ultimate への連絡が必要。
  - フッター: 「© 2026 USA Ultimate. All Rights Reserved.」（リンクなしのテキスト）
  - 原文の場所: https://usaultimate.org/privacy-policy/ の TERMS OF USE 節
  - (a) 翻訳・転載: 条件上は不可、連絡が必要と読める / (b) 要約・引用: 記載なし。許可の要否は運営者が確認 / (c) 画像: 許可なしの再利用は不可と読める。Media Services ではクレジット条件の記載を見つけられなかった / (d) リンク: 記載なし / (e) プレスリリース: Media Services にも記載なし
- Media Services（https://usaultimate.org/media-services/）: 写真家は Recording Partnership Agreement に同意する必要がある、USAU が大会の動画の権利を持つ（owns all video content produced from its events）、全試合映像の配信は書面許可が必要、など報道関係者向けの条件。ロゴ・クレジット・プレスリリースの扱いは書かれていない。問い合わせ先は広報部門（Marketing, Communications & Brand）。
- ルールページ: 版は 2026-2027。ライセンス・転載許可の記載は見つからず（前半・後半とも確認）。図版は外部の GitHub リポジトリを参照しているが、その権利は未確認。
- 評価: 一次情報。日付が明確。米国の事実に強い。ルール版は WFDF 版と別なので、「WFDF のルール」と「USAU のルール」を混同しない。
- 区分: B（事実の整理とリンクが基本。要約・引用の可否を USAU に確認）

### 2-2. UFA（Ultimate Frisbee Association。米国プロリーグ）
- URL: https://watchufa.com/ （ニュース: /league/news ）
- 運営者: Ultimate Frisbee Association（フッター「© 2024 Ultimate Frisbee Association」）/ 言語: 英語 / 種類: 公式（リーグ）
- 内容: リーグ・チームのニュース、オーナー会議、選手の契約、コーチ人事、チャンピオンシップウィークエンド、放送情報（WatchUFA.tv、YouTube、Swing Pass）
- 更新頻度: 一覧に日付が出ないため判定できない。トップの日付つき記事は 2026-09-01 の Championship Weekend 回顧のみ。記事の並びでは 2027 年大会の開催地発表が最新。ニュース一覧は 186 ページ。
- RSS: なし（ページ内に見つからず）。取得可否: 取得できた。有料の壁: 記事一覧では確認できず（試合の配信は別サービス）。
- 利用条件: Terms of Use（https://watchufa.com/league/terms ）の本文は、**旧 AUDL 名義**。「All contents of the AUDL Web Site are: Copyright 2018 © AUDL and/or its suppliers」「Any rights not expressly granted herein are reserved」。複製の許可は書かれていない。外部サイトへのリンクは利用者の便宜のためと書かれている（他サイトからのリンクの可否は記載なし）。現行 UFA の条件として有効かは未確認。
  - (a)(b)(c)(e): 記載なし。(d): 記載なし。Press / media のページはトップから見つからず。
- 評価: 一次情報。ただし日付が一覧にない。契約・人事の事実は記事ページで日付を確認する。球団ごとのコラム（Radicals の awards など）は球団側の意見を含む。
- 区分: B（条件の確認と、記事ページの日付確認が前提）

### 2-3. Swing Pass（UFA 公式ポッドキャスト）
- URL: https://watchufa.com/league/swingpass
- 運営者: UFA。ホストは Adam Ruffner と Evan Lepler（ページ記載）。公式 / 音声（YouTube、Spotify、Apple Podcasts）
- 更新頻度: ページに載る最新エピソードは「2025 Championship Weekend Preview」。日付は表示なし。更新が続いているか判断できない。RSS なし。
- 利用条件: UFA サイトの条件（2-2）に従う。個別の記載なし。
- 区分: C（日付が確認できず、音声の内容は文字で裏づけにくい）

### 2-4. PUL（Premier Ultimate League）
- URL: https://www.premierultimateleague.com/ （ニュース: /news ）
- 運営者: Premier Ultimate League / 言語: 英語 / 種類: 公式（リーグ。女性・トランスジェンダー・インターセックス・ノンバイナリーなどの機会拡大を掲げる）
- 内容: シーズンのスケジュール、ルールブック更新（2026-03-31）、チャンピオンシップ、オールスター戦（PUL 対 WUL）
- 更新頻度: 最新は 2026-12-08（2027 年オールスター戦の発表）。2026-02-01〜12-08 に 12 件。
- RSS: 確認できず。取得可否: 取得できた。有料の壁: なし。
- 利用条件: 見つからず。ルールブックのページにもライセンス・著作権の記載なし。サイトに Media の項目があり、ロゴ・スポンサーへのリンクがあるが、利用条件までは確認できなかった。
- 評価: 一次情報。日付・題名が明確。
- 区分: B

### 2-5. WUL（Western Ultimate League）
- URL: https://westernultimateleague.com/ （ニュース: /news ）
- 運営者: Western Ultimate League（フッターに非営利団体の定款 PDF へのリンク）/ 言語: 英語 / 種類: 公式（リーグ）
- 更新頻度: 最新は 2026-12-08。2026-07-27〜12-08 に 5 件。
- RSS: 確認できず。取得可否: 取得できた。有料の壁: なし。
- 利用条件: フッターは「© 2026 Western Ultimate League」、「Your Privacy Choices」、Bylaws のみ。規約・利用条件は見つからず。
- 区分: B

### 2-6. UK Ultimate
- URL: https://www.ukultimate.com/
- 運営者: UK Ultimate（英国の協会）/ 言語: 英語 / 種類: 公式
- 内容: 国内大会の予選・結果・エントリー、会員、GB 代表（U20 など）の人事
- 更新頻度: 最新は 2026-12-08。2026-12-02〜12-08 に 6 件（週に数件）。
- RSS: 確認できず。取得可否: 取得できた。有料の壁: なし。
- 利用条件: 見つからず（推測した `/privacy` は 404。フッターの法的リンクは未確認）。
- 評価: 一次情報だが、国内（英国）の大会運営の話が中心。日本語の読者向けには、GB 代表など国際大会に関わる話題に限られる。
- 区分: B

### 2-7. Ultimate Canada
- URL: https://canadianultimate.com/ （403）、https://www.ultimatecanada.com/ （503）
- 取得できず。運営者・更新頻度・規約はすべて未確認。
- 区分: C（確認できていないため）

---

## 3. 専門メディア・ポッドキャスト・個人

### 3-1. Ultiworld
- URL: https://ultiworld.com/
- 運営者: 取得できたページには明記なし。姉妹サイト crew.ultiworld.com の規約文に「Doug Johnson Productions（Utah）」と書かれていた。トップページの運営者表記は未確認。
- 言語: 英語 / 種類: メディア（民間）
- 内容: 大会結果、クラブ・大学・プロの記事、ランキング、ポッドキャスト、動画配信、分析。EuroZone などの地域番組。
- 更新頻度: RSS で、2026-12-04〜12-08 に 5 件（最新は 2026-12-08）。ほぼ毎日。
- RSS: あり（https://ultiworld.com/feed/ は RSS 2.0）。本文は含まず、一文の紹介文（excerpt）のみ。
- 取得可否: RSS のみ取得できた。トップ、`/division/wfdf/`、`/subscribe`、個別記事、`/terms-of-use/` は 403。カテゴリの RSS（`/category/ultimate/feed/`）は 404。
- 有料の壁: あり（検索結果のスニペットによる。公式ページは取得できず）。「Mini」「Full」「Plus」の 3 段階の購読と、購読者限定の記事・ポッドキャスト特典があるとされる。価格は 2025-04 時点の表示としてスニペットに出たが、現行は未確認。
- 利用条件: 規約ページが取得できず、**見つからず（取得不可）**。検索でも該当箇所は出なかった。(a)〜(f) すべて未確認。
- 評価: 二次情報。米国の大会の速報・取材に強いが、評価語・予想・ランキングが多い（RSS の題名にも「Seven Must-Watch Games」「Superlatives」「Voting Breakdown」がある）。日付と著者の確認は、記事ページを取得できていないため未確認。日本語サイトでの先行例は、Rising Ultimate が配信スケジュールに言及（記事題名のみ確認）しているが、記事の翻訳・要約の例は見つからなかった。
- 区分: B（有料記事・本文の要約は避け、公式発表の裏づけを他の一次情報で取る。Ultiworld からは、無料で読める記事へのリンクと、題名・日付レベルの事実に留める。規約の確認が先）

### 3-2. EuroZone（Ultiworld の欧州ポッドキャスト）
- URL: https://podcasts.apple.com/us/podcast/eurozone/id1256505961 （Ultiworld 側の https://ultiworld.com/podcast/eurozone/ は 403）
- 運営者: Ultiworld / 言語: 英語 / 種類: メディア（音声）
- 更新頻度: Apple Podcasts の一覧で、4〜11 月に月 1〜2 本（年の表示なし。「2026 年のシーズン」とある）。最新は「Nov 3: Post-Season Roundup」（年表示なし）。
- 取得可否: Apple Podcasts のページは取得できた。RSS は確認できず。
- 利用条件: 見つからず（Ultiworld と同じ）。
- 評価: 二次情報。欧州クラブの動きを知る手がかりになるが、音声の内容を文字で裏づけにくい。EUF の公式記事で先に確認し、番組はリンクのみ。
- 区分: B（リンクのみ）

### 3-3. Skyd Magazine
- URL: https://skydmagazine.com/
- 運営者: Skyd LLC（フッターの表記）/ 言語: 英語 / 種類: メディア（雑誌系）
- 更新頻度: 最新記事は 2024-01-02。以降の記事は見当たらない。フッターの著作権表記は 2026 年。
- RSS: あり（`/feed/`。本文全体を含む）。取得可否: 取得できた。有料の壁: なし。
- 利用条件: 見つからず（フッターに規約・プライバシーのリンクなし）。RSS が本文全体を配信しているが、再利用の許可を意味するとは限らない。
- 区分: C（更新が止まっている可能性が高く、最新情報の源にならない）

### 3-4. ulti.tv
- URL: https://ulti.tv/ / 運営者: ページに記載なし（「© 2026 ULTI.TV」のみ）/ 種類: 配信・コミュニティ
- 内容: 試合の配信（NZ・豪州の国内大会など）、会員制度（月額・年額）
- 更新頻度: 最新は 2026-11-26 付の動画。取得可否: 取得できた。
- 利用条件: 規約リンクなし（フッターは Home、About、What's Next と SNS のみ）。
- 区分: C（運営者・条件が不明。配信先としてリンクを知っておく程度）

### 3-5. YouTube 各チャンネル（Ultiworld、UFA、WFDF、PUL、WUL、USA Ultimate など）
- Ultiworld のチャンネル（https://www.youtube.com/@ultiworld ）は取得したが、フッターしか返らず、説明・登録者数・動画は**未確認**。
- UFA（サイトの Watch メニュー）、PUL、WUL、WFDF（フッターの SNS）の公式サイトに YouTube へのリンクがあることは確認。各チャンネルの内容・更新頻度は未取得。
- 利用条件: 未確認。
- 区分: C（確認できていないため。動画の埋め込みや引用の可否は、各チャンネルで確認してから）

### 3-6. Reddit r/ultimate
- URL: https://old.reddit.com/r/ultimate/ （ツールが取得を拒否。RSS も同様）
- 内容・更新頻度・規約: 未確認。Some Flow のリンク集に「Main subreddit」とある。
- 区分: C（個人の投稿で、事実の裏づけには使えない。ここは世間の反応を知る用途のみ。）

### 3-7. parinella's blog
- URL: https://parinella.blogspot.com/ / 運営者: 著者名 parinella（個人）/ 言語: 英語 / 種類: 個人ブログ
- 更新頻度: 最新は 2026-01-29。以前は 2024-10-31、2020-02-11 と間隔が長い。
- 利用条件: ページに著作権表記なし。
- 区分: C（個人の見解・コラムで、事実の裏づけには向かない）

### 3-8. urules.org
- URL: https://urules.org/ / 運営者: ページに記載なし / 種類: 非公式（WFDF ルールの閲覧用）
- 内容: 「WFDF Rules of Ultimate 2025-2028」の非公式版に注釈を加えたもの。CC BY 4.0 に基づくと明記され、公式の rules.wfdf.sport と食い違う場合は公式が優先すると書かれている。最終更新日の記載なし。
- 区分: C（ルールの根拠は、WFDF 公式（1-2）に直接当たる。注釈部分の権利は運営者不明のため使わない）

### 3-9. Some Flow「The 'frisbee internet'」（リンク集）
- URL: https://someflow.substack.com/p/the-frisbee-internet / 運営者: 著者 LT（個人）/ 公開: 2024-10-17、その後 2025・2026 年に更新あり
- 内容: ニュース、統計、ルール、リーグ、ポッドキャスト、ブログ、フォーラム、大会カレンダーなど数百件のリンク。この調査では候補探しにだけ使い、リンク先を個別には確認していない。
- 区分: C（二次的なリンク集。候補探しの入り口としては有用）

---

## 4. 日本語の先行例・国内（参考）

### 4-1. JFDA（日本フライングディスク協会）
- URL: https://www.jfda.or.jp/ / 運営者: 一般社団法人 日本フライングディスク協会 / 言語: 日本語 / 種類: 公式（国内。対象外だが参考）
- 更新頻度: 最新は 2026-12-07。2026-11-25〜12-07 に 5 件。RSS は確認できず。取得できた。
- 先行例: 2026-12-01 の記事で、WFDF 世界ランキング（2026 年 9 月時点）で日本が第 3 位と紹介し、WFDF の `/world-rankings/` にリンクしている。要約＋公式リンクという形で、本サイトの方針と一致する。
- 利用条件（プライバシーポリシー・利用規約のページ。`/terms/` は 404）: 第 8 条で、コンテンツの権利は協会等に帰属し、私的利用を除く複製・改変・翻案は禁止、著作権法の範囲を超える利用は協会の事前承諾が必要、とされる（要約）。リンクの条件や転載申請の手続きの記載はなし。フッターの著作権表記は「2013-2022」のまま。
- 区分: C（国内の対象外。国内の事実確認の補助）

### 4-2. Rising Ultimate（アルティメットブログ）
- URL: https://rising-ultimate.com/ / 運営者: 個人ブログ（プロフィールに能勢雷人。日本代表・JFDA 認定資格の記載）/ 言語: 日本語
- 更新頻度: 最新は 2026-11-12。2026-10-28〜11-12 に 4 件。RSS リンクは見つからず。
- 先行例: WFDF 世界ランキングの記事（2026-04-18）で、WFDF を出典として名前で示し、日付を明記し、WFDF の Instagram の投稿を埋め込んでいる。ランキングへの直接リンクは付けず、読者に「WFDF で検索」と案内している。Ultiworld の配信スケジュールを日本時間にまとめた記事があるとも検索結果の題名で確認（本文は未取得）。
- 利用条件: フッターは「© 2019-2026」。「当サイトご利用について」のページがあるが本文は未取得。ランキング表の画像・出典の権利表記は見つからず。
- 区分: C（個人ブログ。引用・転載はしない。「出典の示し方」の参考のみ）
- 日本語先行例の調査結果: 検索 3 回（日本語の複数クエリ）では、海外ニュースを継続して翻訳・要約している日本語サイトは見つからなかった。網羅的な調査ではない。

---

## 5. 取得できなかったもの
| 候補 | 状況 |
| --- | --- |
| Ultimate Australia（ultimate.org.au） | ホストを解決できず（セッションの許可ドメイン外、または存在しない）。検索でも公式ページが出なかった。 |
| Ultimate NZ（nzultimate.org.nz） | ホストを解決できず。 |
| Focus Ultimate（フランス語のニュースサイト。focus-ultimate.com） | ホストを解決できず。 |
| Push Pass（pushpass.co.uk） | HTTP 500。 |
| Ultimate-Reference（ultimate-reference.com） | HTTP 403。 |
| Ultimate Canada | canadianultimate.com は 403、ultimatecanada.com は 503。 |
| Ultiworld の個別ページ・規約・購読ページ | 403（RSS のみ取得可）。 |
| Reddit | ツールが取得を拒否。 |
| YouTube チャンネル | 本文を取得できず（フッターのみ）。 |
| WFDF のトップ・個別記事・Legal Information・Media | ボット確認画面。 |
| ウェブアーカイブ | ツールが取得を拒否。 |

（ネットワーク制限で解決できなかったホストは、許可されれば再取得できる。）

---

## 6. 推奨

### A: そのまま使える（1 件）
- **WFDF ルール文書**。CC BY 4.0（帰属表示とライセンス条件の明示が条件）。ルールの記述の根拠として、条文番号つきで引用・翻訳・要約ができる。ただし、公式 PDF で Legal License の文面を再確認し、図版・写真の権利は別に確認する。

### B: 条件つきで使える（11 件）
要約（事実の整理）＋出典リンクに限る。許可の要否を確認する。
- WFDF 公式ニュース、WFDF 世界ランキング: Legal Information の確認が先。
- USA Ultimate: Terms of Use が厳しい。要約・引用の可否を問い合わせる。
- UFA: Terms が旧 AUDL 名義。現行の条件を確認。
- PUL、WUL、UK Ultimate、EUF、PAFDF: 条件の記載が見つからず。事実とリンクのみ。画像は使わない（EUF は写真のクレジット条件を確認）。
- Ultiworld、EuroZone: 規約を確認できていない。無料で読める記事へのリンクと、題名・日付の事実のみ。購読者限定の記事の内容は書かない。

### C: 使わない（18 件）
理由は各項を参照。大きく分けると、(1) 情報源として機能していない（AFDF、OFDF、Skyd Magazine、Swing Pass）、(2) 個人・非公式で裏づけにならない（Reddit、parinella、urules.org、Some Flow）、(3) 運営者・条件が不明（ulti.tv）、(4) 確認できていない（Ultimate Canada、YouTube、Australia、NZ、Focus Ultimate、Push Pass、Ultimate-Reference）、(5) 国内・参考のみ（JFDA、Rising Ultimate）。

### 最初に使う組み合わせ
1. **ルールの解説**: WFDF ルール文書（A）。出典はルール名・版・条文番号。
2. **国際大会・ランキングの話題**: WFDF 公式ニュースと世界ランキング（B）。JFDA の国内記事（4-1）と突き合わせて、日本の結果を確認する。例: WFDF 世界ランキングでの日本の順位（JFDA が 2026-12-01 に紹介）。
3. **北米**: USA Ultimate のニュース、UFA・PUL・WUL の公式発表（B）。日付と結果の事実のみ。
4. **欧州**: EUF のニュース（B）。大会の結果と告知。
5. **補助**: Ultiworld（B）は、公式発表で裏づけた上で「詳しくはこちら」とリンクするだけ。評価語・予想は取り込まない。

### 確認が必要な利用条件の質問例
問い合わせ文面の下書きは付けていない。確認する項目だけ挙げる。
- WFDF: Legal Information の全文に、ニュース記事・写真・ロゴの再利用条件があるか。公式発表（プレスリリース）の自由利用の記載があるか。日本語でのルール要約・翻訳に、CC BY 4.0 の帰属表示の指定の書き方（Attribution の文言）があるか。
- USA Ultimate: 日本語で記事の事実を要約し、元記事へリンクする行為は「Terms of Use」の許可が必要な利用にあたるか。ロゴ・写真の使用は可能か。クレジットの条件は何か。
- UFA: Terms of Use は現行 UFA にも適用されるか（旧 AUDL 名義の文面）。要約・リンクの扱い。
- Ultiworld: 規約の全文。記事の要約・引用の範囲、無料記事へのリンク、購読者限定記事の扱い、画像の再利用。
- EUF: Flickr の写真を日本語記事に使えるか（クレジット「© EUF / Photographer's name」以外の条件、非営利サイトか否かの違い）。
- PUL・WUL・UK Ultimate・PAFDF: 規約が見つからないため、事実の要約とリンクで足りるか。ロゴ・写真の使用は可能か。
- 共通: サイトの広告収入の有無が「商業利用」にあたるかどうかの扱い（運営者が各サイトの定義を確認）。
