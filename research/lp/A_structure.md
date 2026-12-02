# A. 構成・ストーリー設計（国内LPの型と並び順）

調査日: 2026-12-02 / 調査方法: WebSearch（国内情報源優先）約25クエリ。
**注意（調査制約）**: 本セッションではWebFetchがネットワーク制限で失敗した（stock-sun.com、sungrove.co.jp、webtan.impress.co.jp、ecnomikata.comなど）。このため本文全体は読めておらず、内容は検索結果に出た抜粋と要約に基づく。「本文未確認」と書いた項目は、原典で裏取りしてから使うこと。また、検索で裏付けが取れず一般知識で補った箇所は【一般知識・未検証】と明記した。

凡例（根拠の強さ）
- **データあり**: 調査やA/Bテストの数値が公開されている（母数や条件に限界があっても含める）
- **複数ソースの定説**: 3社以上の国内制作会社やメディアがほぼ同じことを述べている
- **経験則・俗説**: 単一ソースのみ、または出典をたどれない通説

---

## 1. 全体設計の起点

### 1-1. 「誰に・何を・どの順で」を構成より先に決める
- 原則: 構成案（ワイヤー）を書く前に、目的（CV定義）、ターゲット、訴求軸を言語化する。構成はその後に、読み手の気持ちの流れに合わせて組む。
- 具体ルール/数値: 工程は「コンセプト・ペルソナ設定 → 構成 → コピー → デザイン → 検証」の順（LPO大全の目次構成）。改善の視点は「誰に」「何を」「どの順番で伝えると動いてもらいやすいか」。
- なぜ効くか: LPの成果を左右する要因の多くは、デザインやコピーより前の段階、つまり情報設計にある。型を当てはめても、誰に向けたLPかが曖昧だと各セクションの中身がぶれる。
- 根拠の強さ: 複数ソースの定説
- 出典: https://www.issoh.co.jp/service/web/lp/ , https://ppc-master.jp/wp-content/uploads/2023/09/lpo_taizen-1.pdf , https://coconala.com/blogs/4908762/788273 , https://stock-sun.com/column/lp-production-points/
- 例外・注意: LPを直しても、広告のキーワードやターゲティング、価格や条件、問い合わせ後の追客体制は変わらない。CVRが低い原因がこちらにあると、構成の改善は空振りする（ISSOH）。

### 1-2. ターゲットの認知段階（顕在層／潜在層）で型と長さを変える
- 原則: 顕在層（悩みも解決策も自覚している層）と潜在層（悩みを自覚していない層）で、シナリオを別に設計する。
- 具体ルール/数値:
  - 顕在層（指名検索や比較検討中）: 結論とベネフィットを先に出す型が合う（BEAF、PREP的。短め、ファーストビュー完結型も候補）。
  - 潜在層（SNSやネイティブ広告からの流入）: 問題提起と共感から入る型が合う（PASONA、記事LP。長め）。
  - 【一般知識・未検証】ユージン・シュワルツ『Breakthrough Advertising』の5段階の認知レベル（Most aware / Product aware / Solution aware / Problem aware / Unaware）を使い、認知が低いほど冒頭を「商品」から遠ざけ、「悩み」や「ストーリー」から始める、という実務上の対応づけが広く使われている。国内ソースでの直接の裏付けは今回取れなかった。
- なぜ効くか: 読み手がすでに持っている問い（「どれが良いか」なのか、「そもそも自分に問題があるのか」なのか）に答える順番でないと、ファーストビューで「自分向けではない」と判断されて離脱する。
- 根拠の強さ: 複数ソースの定説（顕在／潜在の区分）。シュワルツとの対応は経験則（国内での直接の出典なし）。
- 出典: https://gihyo.jp/assets/files/book/2023/978-4-297-13489-1/9784297134891-01.pdf , https://stock-sun.com/column/article_lp/ , https://netshop.impress.co.jp/node/14020
- 例外・注意: 同じ商材でも流入元（検索広告とSNS広告）でLPを分けるのが基本。1本のLPで両方の層を狙うと、両方に中途半端になりやすい。

### 1-3. 訴求軸の決め方（3C → 空きポジション → A/Bで検証）
- 原則: 訴求軸は「顧客ニーズがあり、競合が手薄で、自社が強い」領域（3Cの重なり）から仮説を立て、1軸ずつA/Bテストで決める。
- 具体ルール/数値:
  - 競合LPは最低10本見る（ココナラの制作者ブログ。単一ソース）。
  - サジェストキーワードから顧客の購入基準を推定する。
  - 1回のテストで変える変数は1つ（例: 文章はそのままで画像だけを変えたところ、CV数が増えCPAが大きく下がった事例）。
- なぜ効くか: 自社が言いたいこと（機能）と、顧客が選ぶ基準（ベネフィット）はずれやすい。競合と同じ軸では比較されて価格勝負になる。
- 根拠の強さ: 複数ソースの定説（3C/USP）。画像差し替えの効果は個別事例。
- 出典: https://renue.co.jp/posts/usp-toha , https://stock-sun.com/?p=21335 , https://ppc-master.jp/cms2025/wp-content/uploads/2026/04/【公式】LPO大全.pdf , https://coconala.com/blogs/3709106/587022
- 例外・注意: 「どの訴求軸が最も効くか」を一般化したデータは見つからなかった。商材ごとにテストで決めるしかない。

---

## 2. 国内で使われる構成の型

### 2-1. PASONAの法則（旧）／新PASONAの法則
- 原則: 神田昌典が1999年に提唱した文章構造。問題を提起し、感情を動かし、解決策と行動へつなげる。
- 具体ルール/数値:
  - 旧PASONA: Problem（問題提起）→ Affinity（親近感）→ Solution（解決策）→ Offer（提案）→ Narrowing down（絞り込み）→ Action（行動）
  - 新PASONA（『稼ぐ言葉の法則』2016年）: Problem → **Agitation（あぶりたて）** → **Solution（解決策の提示と提案を統合）** → Narrow（絞り込み）→ Action。2つ目のAが「親近感」から「あぶりたて」に変わったのが最大の違い。
  - LPへの当てはめ（典型）: FV（問題提起またはベネフィット）→ 悩みの列挙と共感 → 放置した場合のリスク（Agitation）→ 解決策・商品 → 根拠 → オファー → 限定・対象条件 → CTA
- なぜ効くか: 人は得をすることより損を避けることに強く動く（損失回避）。悩みを言語化されると「自分のことだ」と感じ（自己関連付け）、続きを読む動機が生まれる。
- 根拠の強さ: 複数ソースの定説（型として広く普及）。CVRへの効果を示す公開データはなし。
- 出典: https://diamond.jp/articles/-/288207 , https://www.sbbit.jp/article/cont1/38231 , https://ecnomikata.com/column/16641/ , https://www.sungrove.co.jp/writing-type/
- 例外・注意: Agitationをやりすぎると不安を煽る表現になり、ブランドを毀損したり景表法や薬機法に触れたりするリスクがある。新旧の要素名は解説サイトによって混在しているので、「旧＝Affinity、新＝Agitation」と明記して使うこと。

### 2-2. PASBECONA（新PASONAのLP向け拡張）
- 原則: 神田昌典・衣田順一らが『コピーライティング技術大全』で公開したLP向けの拡張型。セクションの並び順がほぼそのままLPのワイヤーになる。
- 具体ルール/数値: Problem（問題）→ Affinity（親近感・正当化）→ Solution（解決策）→ Benefit（ベネフィット）→ Evidence（証拠）→ Contents（商品内容）→（提供者プロフィール）→ Offer（価格・特典・リスクリバーサル）→ Narrow（対象条件・締切）→ Action（最後のメッセージとCTA）→ 追伸（主要ベネフィットの再提示）
- なぜ効くか: 共感 → 解決の提示 → 「自分にとって何が良いか」 → 信じられる理由 → 具体的な中身 → 条件 → 決断、という読み手の疑問が湧く順番に並んでいる。
- 根拠の強さ: 複数ソースの定説（ダイヤモンド社の記事群と、公開テンプレート）。効果データはなし。
- 出典: https://diamond.jp/articles/-/318996 , https://diamond.jp/articles/-/318997 , https://diamond.jp/articles/-/317379 , https://www.diamond.co.jp/book/9784478111772.html , https://docs.google.com/document/d/1d4psAc9kgE3LP0Xf-BfJUUqnYKJsQM5QXiKKwikWS9E/export?format=pdf
- 例外・注意: 著者自身が「穴埋め式ではない」と述べている。各パーツの位置はほぼ決まっているが、中身は商材ごとに考える必要がある。ここでのAffinityは「親近感・正当化」の意味で、新PASONAのAgitationとは別物。

### 2-3. AIDMA / AISAS / AISCEAS（購買行動モデル）
- 原則: 「書く型」ではなく、消費者の心理と行動の段階モデル。LPのどこで、どの段階の読者に応えるかを決めるのに使う。
- 具体ルール/数値:
  - AIDMA: Attention → Interest → Desire → Memory → Action
  - AISAS（電通）: Attention → Interest → Search → Action → Share
  - AISCEAS: Attention → Interest → Search → Comparison → Examination → Action → Share
  - LPでの読み替え: Attention＝FV。Interest/Desire＝共感とベネフィット。Search/Comparison/Examination＝根拠、比較表、FAQ、価格の明示（LPから離脱して比較しに行かれないよう、比較材料をLP内に置く）。Share＝レビューやUGCの掲載、購入後の導線。
- なぜ効くか: ネット時代の購入には「検索・比較・検討」の段階が挟まるので、LP内でその疑問に先回りして答えるとページ外への離脱が減る。
- 根拠の強さ: 複数ソースの定説（モデルの定義）。LPへの読み替えは経験則。
- 出典: https://boxil.jp/mag/a2995/ , https://www.onamae.com/business/article/334841/ , https://mynavi-agent.jp/dainishinsotsu/canvas/2023/08/post-1040.html , https://www.sungrove.co.jp/aisas-model/
- 例外・注意: 商材や販売チャネルによってはうまく当てはまらない（例: 衝動買い型の低単価商材では、Memoryや比較の段階がほぼない）。

### 2-4. QUESTフォーミュラ
- 原則: 読み手を絞り込み、共感し、教育し、欲求を高め、行動へ移らせる5段階のセールスレター型。
- 具体ルール/数値: 【一般知識・未検証】Qualify（絞り込み：「〜な方へ」）→ Understand（理解・共感）→ Educate（教育：解決策と商品の説明）→ Stimulate（興奮：ベネフィットや未来像で欲求を高める）→ Transition（変化：購入や行動へ移らせる）。提唱者は米国のコピーライター、マイケル・フォーティンとされる。
- なぜ効くか: 冒頭で対象者を絞ることで、該当者に「自分ごと」と感じさせる（カクテルパーティー効果）。対象外の人には早めに離脱してもらい、残った読者の精読率を上げる。
- 根拠の強さ: 経験則（国内の型一覧に名前は出るが、検索では中身の詳細まで確認できなかった）。
- 出典: https://www.sungrove.co.jp/writing-type/ , https://www.sungrove.co.jp/saleswriting/ （どちらも名称の列挙のみ確認。本文未確認）
- 例外・注意: 「Educate」が長くなる教育型の商材（高単価、無形商材、BtoB）に向く。低単価の衝動買い商材には冗長。

### 2-5. BEAFの法則
- 原則: EC商品ページや縦長LP向けの型。最初に右脳（感情）に訴え、次に左脳（論理）を説得する。
- 具体ルール/数値: Benefit（購入メリット）→ Evidence（証拠：実績、受賞、レビュー）→ Advantage（競合優位性）→ Feature（特徴：サイズ、成分、仕様などを網羅）。FABE分析を順番を入れ替えて変形したもの（竹内謙礼の解説）。
- なぜ効くか: すでにその商品を探している顕在層は、「何が手に入るか」を先に知りたい。仕様の網羅（Feature）は最終決定の後押しになる。短い文（モバイルページ、メルマガ、広告原稿）にも応用できる。
- 根拠の強さ: 複数ソースの定説
- 出典: https://netshop.impress.co.jp/node/522 , https://netshop.impress.co.jp/node/523 , https://webtan.impress.co.jp/e/2011/07/12/9659 , https://www.sungrove.co.jp/writing-type/
- 例外・注意: 悩みを自覚していない潜在層には、冒頭のBenefitが響かない（課題を感じていないため）。潜在層向けはPASONA系や記事LPのほうが合う。

### 2-6. PREP法
- 原則: Point（結論）→ Reason（理由）→ Example（具体例）→ Point（結論の再提示）。
- 具体ルール/数値: LP全体の型というより、各セクション（ベネフィット1つ、特長1つ）の中の段落構成に使う。見出しを結論にし、本文を理由と具体例にし、最後の一文で結論に戻す。
- なぜ効くか: 冒頭で結論を示すので、流し読みする読者でも見出しだけで要点がつかめる（LPは見出しを拾い読みされる前提）。
- 根拠の強さ: 複数ソースの定説
- 出典: https://www.sungrove.co.jp/prep/ , https://www.kaonavi.jp/dictionary/prep_ho/ , https://www.lifehacker.jp/2020/02/207182how_to_write_good_papers.html
- 例外・注意: 説得よりも説明向けの型。感情を動かす要素（共感、あぶりたて）は含まれないので、LP全体の骨格には単独では不足する。

### 2-7. CREMAの法則
- 原則: 結論を先に出し、理由と根拠で補強し、行動を促す、PREPを拡張した型。
- 具体ルール/数値: 【一般知識・未検証】Conclusion（結論）→ Reason（理由）→ Evidence（根拠・証拠）→ Method（方法・具体策）→ Action（行動喚起）とする解説が一般的。今回の検索では各要素の定義まで確認できなかった。
- なぜ効くか: PREPの論理に「証拠」と「行動」を加えているので、BtoBやサービスLPの「導入メリット」セクションからCTAへつなげやすい。
- 根拠の強さ: 経験則（型一覧に名前は出るが、定義を裏付けられなかった）
- 出典: https://www.sungrove.co.jp/writing-type/ （名称の列挙のみ確認）
- 例外・注意: 要素名の展開がサイトによって異なる可能性がある。資料に使う前に原典を確認すること。

---

## 3. LPのセクション標準構成と並び順

### 3-1. 3ブロック構造（ファーストビュー／ボディ／クロージング）
- 原則: LPは「ファーストビュー（つかむ）」「ボディ（納得させる）」「クロージング（行動させる）」の3ブロックで構成する。
- 具体ルール/数値: 国内で最も多く見られる並び順は次のとおり。
  1. ファーストビュー（キャッチコピー＋メインビジュアル＋CTA、場合によって権威付け）
  2. 問題提起・共感（「こんなお悩みありませんか？」）
  3. 解決策の提示（商品・サービスの紹介）
  4. ベネフィット／選ばれる理由（3つ程度）
  5. 根拠（実績、数値、受賞、メディア掲載、専門家の推薦）
  6. お客様の声・事例
  7. 商品詳細・料金・比較表
  8. 利用の流れ
  9. FAQ（不安の解消）
  10. オファー（特典、限定、保証）＋クロージングのCTA
- なぜ効くか: 「自分向けか？」→「わかってくれている」→「解決できそう」→「本当か？」→「他の人はどうか」→「いくらか、どうやって使うか」→「不安はないか」→「今やる理由」と、読み手の疑問が湧く順番に答えている。
- 根拠の強さ: 複数ソースの定説（制作会社5社以上がほぼ同じ順番）
- 出典: https://stock-sun.com/column/lp-configuration/ , https://imitsu.jp/matome/hp-design/landingpage-constitution , https://mieru-ca.com/heatmap/blog/cv-up-lp/ , https://web-kanji.com/posts/landing-page-how-to-make , https://coconala.com/blogs/3709106/587022 , https://www.kwm.co.jp/blog/firstview/
- 例外・注意: 公的な標準はなく、各社の整理にすぎない。業界やターゲットに合わせて順番を入れ替えることが推奨されている（例: BtoBでは導入事例を前に出す。価格が強みなら料金を前に出す）。

### 3-2. ファーストビュー（FV）の構成要素
- 原則: FVで「誰の、どんな悩みを、どう解決するか（＝自分向けか）」を一瞬で伝える。FVは「スクロールして読み進めるか、離脱するか」の分岐点。
- 具体ルール/数値:
  - 3要素: キャッチコピー（メイン＋サブ）、メインビジュアル（FV内で最大のサイズ）、CTA。
  - 判断時間の目安は「3秒」（StockSun、Canva）または「3〜5秒」（StockSun LPO記事）。
  - 社内用語を避け、初めて見る人にも伝わる言葉を使う。
  - キャッチコピーでベネフィットとオファーを端的に伝える。
- なぜ効くか: 長いページでも、冒頭しかほとんど読まれていない例が多い（KWMのヒートマップ分析の所見）。FVで離脱されると、後ろの構成は読まれない。
- 根拠の強さ: 複数ソースの定説（3要素とFV重視）。「3秒」は経験則（科学的根拠の提示はない）。
- 出典: https://stock-sun.com/column/lp-first-view/ , https://www.canva.com/ja_jp/learn/what-is-first-view/ , https://www.kwm.co.jp/blog/firstview/ , https://stock-sun.com/column/lpo/
- 例外・注意: FVで離脱する割合を一般化した国内統計は見つからなかった。自社のヒートマップ（Clarityなど）でスクロール到達率を計測して判断する。

### 3-3. ベネフィット → 根拠 → お客様の声の順（主張してから証明する）
- 原則: ベネフィット（主張）の直後に、根拠（実績、データ、権威）と第三者の声（社会的証明）を置く。
- 具体ルール/数値: 新PASONA拡張ではBenefit → Evidenceが隣り合う。BEAFでも Benefit → Evidence の順。根拠や声はボディの後半、商品情報の後に置くのが多数派。
- なぜ効くか: 売り手の主張は割り引いて受け取られる。第三者の証言や数値で裏付けると、信頼が生まれる（社会的証明、権威性）。
- 根拠の強さ: 複数ソースの定説
- 出典: https://diamond.jp/articles/-/318996 , https://netshop.impress.co.jp/node/522 , https://imitsu.jp/matome/hp-design/landingpage-constitution , https://coconala.com/blogs/6054805/749708
- 例外・注意: 体験談には「個人の感想です」という打消し表示だけでは不十分とされる場合がある（景表法。詳細は法務テーマ側で確認）。2023年10月からはステマ規制の対象でもある（6-2参照）。

### 3-4. クロージング（オファー → 条件 → 締切 → CTA → 追伸）
- 原則: CTAの直前に「オファー（価格・特典）」「リスクの除去（保証）」「対象条件・限定」「締切」を並べ、決断の障壁を取り除く。
- 具体ルール/数値:
  - 並び: Offer（価格、特典、リスクリバーサル）→ Narrow（対象条件、締切）→ Action（最後のメッセージ＋CTA）→ 追伸（主要ベネフィットの再提示）。
  - 特典は「通常〇〇円相当が今だけ無料」のように金額を明記し、数量や期間の限定と組み合わせる。
  - 緊急性はCTAの近くに置く。海外の1件の実験（CXL紹介）では、限定表示とカウントダウンでCV147%増。
  - 返金保証は条件の厳しさや手続きの面倒さが不信を招き、効きが落ちているという指摘がある。不安を「選択リスク」「結果リスク」などに分解して個別に解消する（結果保証や成功報酬型など）。
- なぜ効くか: 購入は「価値とリスクの綱引き」で決まる。最後の一押しは価値を上乗せするよりリスクを除くほうが効く場面が多い。希少性や緊急性が先延ばしを防ぐ。
- 根拠の強さ: 複数ソースの定説（並び順）。147%増はデータあり（ただし単一実験で海外）。
- 出典: https://docs.google.com/document/d/1d4psAc9kgE3LP0Xf-BfJUUqnYKJsQM5QXiKKwikWS9E/export?format=pdf , https://news.livedoor.com/article/detail/30548413/ , https://coconala.com/blogs/4908762/788273 , https://coconala.com/blogs/5021131/754054 , https://cxl.com/creating-urgency/
- 例外・注意: 実態のない「今だけ」「残りわずか」や、終わらないカウントダウンは有利誤認（景表法）のリスクがある。BtoB（資料請求など）では緊急性の訴求は弱く、「無料」「1分で完了」など行動のハードルを下げる訴求が中心になる。

### 3-5. FAQはクロージング直前に置き、反論処理に使う
- 原則: FAQは「よくある質問」ではなく、購入をためらわせる不安（価格、効果、解約、手間、自分に合うか）への反論処理として、CTAの直前に配置する。
- 具体ルール/数値: クロージング付近に置き、導入までの流れの説明と不安の解消を担わせる。
- なぜ効くか: 迷った読者が最後に確認する場所なので、ここで不安を潰すと、ページ外へ比較しに行く離脱を防げる（AISCEASのExamination段階に対応）。
- 根拠の強さ: 複数ソースの定説
- 出典: https://stock-sun.com/column/lp-configuration/ , https://imitsu.jp/matome/hp-design/landingpage-constitution , https://coconala.com/blogs/4908762/788273
- 例外・注意: 質問の数に定説はない。問い合わせログや営業のヒアリングから実際の質問を拾うこと。

---

## 4. 縦長LP（1カラム）のセオリーと論争

### 4-1. 1カラム縦長は「読ませたい順に読ませる」ための形式
- 原則: 1カラムにすると読む順番を制作側が制御でき、ストーリー（型）どおりに読ませられる。外部へのリンクやナビゲーションは置かない（CTA以外の出口を作らない）。
- 具体ルール/数値: 不要なリンクは離脱の原因になるので設置しない。フォームの入力項目は最小限にする。
- なぜ効くか: 選択肢が多いと迷い、離脱する。一本道の動線にすると、注意がCTAに集中する。
- 根拠の強さ: 複数ソースの定説
- 出典: https://www.lycbiz.com/jp/column/ly-ads/marketing/landing-page/ , https://stock-sun.com/column/lp-configuration/ , https://www.issoh.co.jp/service/web/lp/
- 例外・注意: SEO流入やブランドサイトの一部としてLPを置く場合は、ナビゲーションがあったほうがよいケースもある。

### 4-2. 縦長LPは有利か（データが割れている）
- 原則: 「長ければ良い」でも「短ければ良い」でもない。商材と流入元で最適な長さが変わる。
- 具体ルール/数値:
  - **縦長が有利（売れるネット広告社）**: 1,200回以上のA/Bテストに基づき、広告経由の新規獲得では縦長LPのほうがROASが高いと主張。テストの条件は、FVと申込みアイコン、クロージングブロックと入力フォームを共通にし、縦長版だけに7つの商品訴求段落を追加したもの。「7段階アプローチで引上率最大1.5倍」とうたう。ただし「やみくもに長くすればよいわけではない」とも述べている。
  - **長さは無関係・FV完結が有利（WACUL、2019年）**: BtoBのLP 30件を分析。縦のピクセル数とCVRの相関係数は約−0.23で、明確な傾向なし。FV内でコンテンツが完結しているサイトは、そうでないサイトに比べてCVRが1.64倍。PC閲覧で、FVを縦768pxと定義。
- なぜ効くか: 通販（D2C）の新規客は商品を知らないので、納得するのに情報量が必要（縦長が有利）。BtoBの資料請求は、FVで要点が分かれば十分で、むしろ早く行動させたほうが良い（短い・FV完結が有利）。
- 根拠の強さ: データあり（ただし、売れるネット広告社は自社主張でテストの詳細非公開、WACULはn=30の相関分析）
- 出典: https://ecnomikata.com/column/36458/ , https://markezine.jp/article/detail/60433 , https://webtan.impress.co.jp/n/2019/10/28/34329 , https://ecnomikata.com/ecnews/24023/
- 例外・注意: 両者は対象（D2C通販とBtoB）も指標（ROASとCVR）も違うので、直接は比較できない。「通販の新規獲得なら縦長、BtoBのリード獲得ならFV完結型も検討」という使い分けが妥当（筆者の解釈）。

### 4-3. CTAの複数配置（FV・中間・最後）
- 原則: CTAはFVと最後には必ず置き、長いLPでは中間にも繰り返す。
- 具体ルール/数値: FVのCTAは「今すぐ行動したい人の取りこぼし」を防ぐ。「FV・中間・最後の3回」という設計は広く言われるが、最適な回数を示すデータは見つからなかった。CTAの文言は「無料見積りはこちら」のように具体的な行動と得られるものを書く。
- なぜ効くか: 読者が納得するポイントは人によって違う。納得した瞬間にボタンが視界にあることが重要。
- 根拠の強さ: 複数ソースの定説（複数配置）。回数は経験則。
- 出典: https://www.kwm.co.jp/blog/firstview/ , https://www.lycbiz.com/jp/column/ly-ads/marketing/landing-page/ , https://sienca.jp/?p=28617
- 例外・注意: スマホでは追従型（固定フッター）のCTAで代替する手法もある（別テーマ「UI/CTA」で要確認）。

### 4-4. スワイプ型LPという新形式
- 原則: 1画面1メッセージで横（または縦）にスワイプさせる形式。ストーリーの順序の設計がCVRを左右する。
- 具体ルール/数値: 構成の良いスワイプ型は、縦スクロール型と同等以上のCVRを記録した例がある。一方で、順序の悪いシナリオではCVRが下がる例もある。
- なぜ効くか: SNSのストーリーズ形式に慣れたユーザーに合い、1画面1論点にすることで理解が段階的に進む。
- 根拠の強さ: 経験則（事例ベース、条件非公開）
- 出典: https://netshop.impress.co.jp/node/14474
- 例外・注意: 情報量が多い高単価商材やBtoBには不向きな可能性がある。

---

## 5. ベネフィットとメリットの書き分け

### 5-1. 特徴 → メリット → ベネフィットに変換する
- 原則: 「メリット（特徴・利点）」は売り手の視点で商品が持つもの。「ベネフィット」は買い手の視点で、使った結果として顧客の生活や感情に起こる変化。LPでは、ベネフィットを見出しにし、特徴やメリットを根拠として添える。
- 具体ルール/数値:
  - 「ドリルを買う人が欲しいのはドリルではなく穴である」（一般にレビットの言葉とされる）。
  - 変換の手順【一般知識】: 特徴（例: バッテリー容量5,000mAh）→ メリット（例: 2日充電不要）→ ベネフィット（例: 出張中に充電器を探して焦ることがなくなる）。「だから何？（So what?）」を2回繰り返すと、ベネフィットに到達する。
  - ベネフィットの3種類（アーカー）: 機能的ベネフィット（性能、時短など数値で比較しやすい）、情緒的ベネフィット（安心、楽しい）、自己表現ベネフィット（「こういう自分でありたい」）。
- なぜ効くか: 顧客は機能ではなく「自分の問題の解決」と「望む状態」にお金を払う。機能だけの訴求は比較されて差別化しにくい（アーカー）。
- 根拠の強さ: 複数ソースの定説
- 出典: https://crexgroup.com/ja/marketing/strategy-analysis/sell-the-hole-not-the-drill/ , https://www.kaonavi.jp/dictionary/benefit/ , https://news.allabout.co.jp/articles/o/74754/ , https://dime.jp/genre/1995229/
- 例外・注意: 比較検討の段階にいる顕在層（BEAFのFeature段階）には、数値スペックそのものが決め手になる。ベネフィットだけで仕様を省くと、比較サイトへ離脱される。健康食品や化粧品では、ベネフィット表現が効能効果の標ぼう（薬機法）に当たらないよう注意。

---

## 6. 記事LP（アドバトリアル）の構成

### 6-1. 記事LPの型（読み物 → 商品 → 通常LP or CTA）
- 原則: ネイティブ広告やSNS広告の遷移先に置く、読み物形式のLP。広告色を抑え、潜在層の悩みを顕在化させてから商品を紹介する。
- 具体ルール/数値:
  - 典型的な流れ: 見出し（悩みや意外な事実）→ 導入（読み進めたくなるリード文）→ 悩み・課題の深掘り → 原因の解説（教育）→ 解決策の一般論 → 商品の紹介（解決策の具体例）→ 口コミや根拠 → 特典・限定 → CTA（商品LPや購入ページへ）。
  - 見出しからいきなり商品説明に入らない。
  - 事例: 美容・D2Cの化粧水で、記事LPを経由したときの最終CVRが2.43%、直接遷移だと2.26%（StockSun自社事例）。化粧品会社でネイティブ広告経由のCVRが2.87倍になった事例（ネットショップ担当者フォーラム）。
- なぜ効くか: 広告を避ける層にも、記事として読ませることで届く。「教育」の段階を挟むので、通常LPに来た時点で購入意欲が上がっている（2段階のLP構成）。
- 根拠の強さ: 複数ソースの定説（構成）。CVRの数値はデータあり（ただし単一事例で、条件や母数は非公開）。
- 出典: https://stock-sun.com/column/article_lp/ , https://imitsu.jp/matome/hp-design/7842380782502619 , https://imitsu.jp/matome/hp-design/2832590634498191 , https://stock-sun.com/example/ad/article-lp-cvr-improvement-beauty-d2c/ , https://netshop.impress.co.jp/node/6061 , https://www.shopowner-support.net/customer_attraction_information/web/tie-up-advertisements-production/article-lp-necessity/
- 例外・注意: 一般的なLPの直帰率は70〜90%、CVRは2〜3%程度が目安とされる（StockSun。出典の調査方法は不明）。制作には最低でも数週間かかる。

### 6-2. 記事LPはステマ規制の対象（2023年10月〜）
- 原則: 2023年10月1日から、ステルスマーケティングは景品表示法の不当表示（「その他誤認されるおそれのある表示」）に指定された。事業者の広告である記事LPには「広告」「PR」などの明示が必要。
- 具体ルール/数値: 施行日は2023年10月1日。規制対象は事業者（第三者に依頼した表示も「事業者の表示」とみなされる）。施行前に公開した掲載物も対象になりうる。
- なぜ効くか（なぜ重要か）: 「中立的な記事」を装う構成は、まさに規制対象の典型。「記事型広告はオワコンか」という議論も出た。
- 根拠の強さ: データあり（法令・告示。一次ソースは消費者庁）
- 出典: https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing , https://netshop.impress.co.jp/node/11429 , https://webtan.impress.co.jp/e/2023/07/11/45094
- 例外・注意: 表示の位置や大きさ、色の具体的な基準は運用基準の原文で確認すること。「第三者の体験談風」「編集部が選んだランキング風」の構成は特に危険。

---

## 7. CTAまでの論理展開（ストーリー設計）

### 7-1. 「共感 → 信頼 → 納得 → 行動」の一本道
- 原則: LPのストーリーは、読み手の心理状態を「自分ごと化（共感）→ 信頼 → 納得 → 行動」の順に一段ずつ進めるように組む。どの型も、この流れを分解したものと見なせる。
- 具体ルール/数値:
  - 各セクションの終わりで「次に湧く疑問」に答える見出しを置く（例: ベネフィットの後に「本当に？」に答える根拠）。
  - ストーリー要素（開発秘話、ビフォーアフター、創業者の葛藤や試練）は「共感」と「信頼」の段階で使う。主人公の葛藤や試練を具体的に描き、最終的に得るものを示す。
  - 対応表（筆者整理）:
    | 心理段階 | 型での要素 | LPセクション |
    |---|---|---|
    | 自分ごと化 | P / Q（Qualify）/ A（Attention） | FV、悩みの列挙 |
    | 共感・危機感 | Affinity / Agitation / Understand | 共感、放置した場合のリスク |
    | 解決の期待 | Solution / Educate / Benefit | 解決策、ベネフィット |
    | 信頼 | Evidence | 実績、声、権威 |
    | 納得 | Contents / Feature / Comparison | 商品詳細、料金、比較、FAQ |
    | 決断 | Offer / Narrow / Stimulate | 特典、保証、限定 |
    | 行動 | Action / Transition | CTA、追伸 |
- なぜ効くか: 心理的な段階を飛ばすと（例: 共感の前に価格を出す）、読み手は「売り込まれている」と感じて離脱する。順序が悪いとCVRが下がることは、スワイプ型LPの事例でも報告されている。
- 根拠の強さ: 複数ソースの定説（流れ）。対応表は筆者による統合。
- 出典: https://coconala.com/blogs/5021131/765009 , https://coconala.com/blogs/4649977/552381 , https://diamond.jp/articles/-/346814 , https://netshop.impress.co.jp/node/14474 , https://mieru-ca.com/heatmap/blog/cv-up-lp/
- 例外・注意: ストーリーが効く心理学的な根拠（ナラティブ・トランスポーテーションなど）を国内LP文脈で示した資料は、今回見つからなかった。構成は一度で完成させず、A/Bテストで改善し続けるのが前提。

---

## 主要な矛盾・論争点

1. **縦長LPか、短い／FV完結型か**: 売れるネット広告社（D2C通販、1,200回以上のA/Bテスト、ROAS基準）は「縦長にすべき」と主張。WACUL（BtoBのLP 30件、CVR基準）は「長さとCVRに相関なし、FV完結型のCVRが1.64倍」と報告。対象、指標、サンプルが異なるので、「商材と認知段階で使い分ける」と解釈するのが妥当。どちらも第三者による再現検証はない。
2. **新PASONAの2つ目のA（Affinity か Agitation か）**: 神田氏の現行版はAgitation（あぶりたて）。しかし国内の解説記事やPASBECONAテンプレートではAffinity（親近感）が残っており、表記が混在している。Agitationは「不安の煽り」として景表法や薬機法、ブランド面のリスクが議論になる。
3. **FVの「3秒ルール」**: 「3秒」「3〜5秒」と複数のソースが繰り返すが、どれも出典となる研究を示していない。俗説として扱い、自社のスクロールデータで確認すべき。
4. **CTAの回数（3回説）**: 「FV・中間・最後」は定番だが、最適な回数のデータは見つからなかった。
5. **返金保証の効果**: リスクリバーサルの定番だが、「返金保証は効かなくなった」という主張も出ている（単一ソース）。
6. **記事LPの有効性とステマ規制**: 記事LPのCVR改善を報告する事例（2.26%→2.43%、2.87倍）は制作会社や媒体の自社事例で、条件は非公開。2023年10月のステマ規制以降は「記事型広告はオワコンか」という議論があり、広告表記を前提とした設計への移行が必要。
7. **QUEST / CREMAの定義**: 国内の型一覧に名前は出るが、要素の定義を一次資料で確認できなかった（本書では一般知識で補足）。社外資料に使う前に、原典での確認が必要。

---

## 出典一覧

### 型・フレームワーク
- https://diamond.jp/articles/-/288207 （新PASONA、旧版との違い／ダイヤモンド・オンライン）
- https://diamond.jp/articles/-/318996 , https://diamond.jp/articles/-/318997 , https://diamond.jp/articles/-/317379 （PASBECONA）
- https://www.diamond.co.jp/book/9784478111772.html （『コピーライティング技術大全』）
- https://www.sbbit.jp/article/cont1/38231 （PASONA／ビジネス+IT）
- https://docs.google.com/document/d/1d4psAc9kgE3LP0Xf-BfJUUqnYKJsQM5QXiKKwikWS9E/export?format=pdf （PASBECONAテンプレート）
- https://www.sungrove.co.jp/writing-type/ , https://www.sungrove.co.jp/saleswriting/ , https://www.sungrove.co.jp/prep/ , https://www.sungrove.co.jp/aisas-model/ （サングローブ）
- https://netshop.impress.co.jp/node/522 , https://netshop.impress.co.jp/node/523 , https://webtan.impress.co.jp/e/2011/07/12/9659 （BEAF／竹内謙礼）
- https://netshop.impress.co.jp/node/14020 （EC事業書籍ダイジェスト）
- https://www.kaonavi.jp/dictionary/prep_ho/ , https://www.lifehacker.jp/2020/02/207182how_to_write_good_papers.html （PREP）
- https://boxil.jp/mag/a2995/ , https://www.onamae.com/business/article/334841/ , https://mynavi-agent.jp/dainishinsotsu/canvas/2023/08/post-1040.html （AIDMA/AISAS/AISCEAS）
- https://ecnomikata.com/column/16641/ （売れるネット広告社のシナリオ設計）

### LP構成・FV・CTA
- https://stock-sun.com/column/lp-configuration/ , https://stock-sun.com/column/lp-first-view/ , https://stock-sun.com/column/lpo/ , https://stock-sun.com/column/lp-bounce-rate/ , https://stock-sun.com/column/lp-production-points/ （StockSun）
- https://imitsu.jp/matome/hp-design/landingpage-constitution （アイミツ）
- https://mieru-ca.com/heatmap/blog/cv-up-lp/ （ミエルカヒートマップ）
- https://web-kanji.com/posts/landing-page-how-to-make
- https://www.kwm.co.jp/blog/firstview/ （KWM）
- https://www.canva.com/ja_jp/learn/what-is-first-view/
- https://www.lycbiz.com/jp/column/ly-ads/marketing/landing-page/ （LINEヤフー for Business）
- https://sienca.jp/?p=28617 （LPOチェックリスト）
- https://www.issoh.co.jp/service/web/lp/ , https://www.issoh.co.jp/column/details/17284/ （ISSOH）
- https://ppc-master.jp/wp-content/uploads/2023/09/lpo_taizen-1.pdf , https://ppc-master.jp/cms2025/wp-content/uploads/2026/04/【公式】LPO大全.pdf （LPO大全）
- https://gihyo.jp/assets/files/book/2023/978-4-297-13489-1/9784297134891-01.pdf （技術評論社 書籍サンプル）
- https://coconala.com/blogs/3709106/587022 , https://coconala.com/blogs/6054805/749708 , https://coconala.com/blogs/4908762/788273 , https://coconala.com/blogs/5021131/754054 , https://coconala.com/blogs/5021131/765009 , https://coconala.com/blogs/4649977/552381 （個人制作者ブログ。経験則扱い）

### 縦長LPのデータ
- https://webtan.impress.co.jp/n/2019/10/28/34329 , https://ecnomikata.com/ecnews/24023/ （WACUL調査）
- https://ecnomikata.com/column/36458/ , https://markezine.jp/article/detail/60433 （売れるネット広告社）
- https://netshop.impress.co.jp/node/14474 （スワイプ型LP）

### ベネフィット
- https://crexgroup.com/ja/marketing/strategy-analysis/sell-the-hole-not-the-drill/
- https://www.kaonavi.jp/dictionary/benefit/ , https://news.allabout.co.jp/articles/o/74754/ , https://dime.jp/genre/1995229/
- https://renue.co.jp/posts/usp-toha （USP/3C）

### 記事LP・規制
- https://stock-sun.com/column/article_lp/ , https://stock-sun.com/example/ad/article-lp-cvr-improvement-beauty-d2c/
- https://imitsu.jp/matome/hp-design/7842380782502619 , https://imitsu.jp/matome/hp-design/2832590634498191
- https://netshop.impress.co.jp/node/6061 （ネイティブ広告でCVR 2.87倍の事例）
- https://www.shopowner-support.net/customer_attraction_information/web/tie-up-advertisements-production/article-lp-necessity/
- https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing （消費者庁 ステマ規制）
- https://netshop.impress.co.jp/node/11429 , https://webtan.impress.co.jp/e/2023/07/11/45094

### クロージング・緊急性
- https://news.livedoor.com/article/detail/30548413/ （リスクリバーサル）
- https://cxl.com/creating-urgency/ （海外。緊急性の実験）
