# C. ビジュアル・デザインシステム（日本国内LP）調査

調査日: 2026-12-02
方法: WebSearch（国内のデザイン会社ブログ、LP制作会社、UIデザイン系メディア、LPギャラリー運営会社の分析記事を優先）。
注記: この環境では WebFetch による本文取得が rdlp.jp / nsgraphics.jp / neu-brains.co.jp などでネットワーク制限によって失敗しました。そのため、本文は検索エンジンの抜粋で確認しています。数値は抜粋に出たものだけを採り、出典ごとに幅がある場合は幅のまま記しました。

根拠の強さの凡例:
- **データあり**: 集計・A/Bテスト・アイトラッキング・公式ガイドラインなど、定量的な裏付けがある。
- **複数ソースの定説**: 独立した3件以上の国内ソースでほぼ一致している。
- **経験則・俗説**: 単一ソースのみ、またはデザイナーの経験則で、検証データがない。

---

## 1. 配色

### 1-1. 配色比率（ベース70：メイン25：アクセント5）
- 原則: 色は3役に分け、面積比に強い差をつける。ベースは背景・余白、メインは見出し・帯・主要パーツ、アクセントは CTA など「最も目立たせたい1点」に使う。
- 具体ルール/数値:
  - 70:25:5（ベース:メイン:アクセント）が定番。
  - 同じ考え方を 6:3:1 と表す資料もある。
  - アクセント（5%）はCTAボタン、価格、限定訴求に限定する。
  - 色数はベース・メイン・アクセントの3色＋無彩色（文字の黒・グレー）に抑える。
- なぜ効くか: 面積の小さい色ほど「異物」として目に入る（孤立効果／フォン・レストルフ効果）。アクセントを乱用すると、強調する力が薄まる。
- 根拠の強さ: 複数ソースの定説（ただし比率そのものの効果検証データはない）。
- 出典:
  - https://jp.ext.hp.com/techdevice/technologysc/creator_018/
  - https://g-hill.jp/lp/4940/
  - https://rdlp.jp/lp-article/183/
  - https://speakerdeck.com/i35_267/web-desin-marketing （6:3:1）
- 例外・注意:
  - 呼び方が出典によって揺れる。5%の色を「メイン」と呼ぶ資料（台湾 The News Lens）と、「アクセント」と呼ぶ資料（HP）がある。社内では「役割名＋比率」で定義しておくこと。
  - 比率は厳密な面積ではなく目安として扱う。粗密をつけると等分にはならない。
  - 写真の多いLPでは、写真の色も面積に含まれる。

### 1-2. 業種・ターゲット別の色の傾向
- 原則: 第1色・第2色は業種を問わず「白＋青」系が多い。業種の個性は第3色以降に出る。
- 具体ルール/数値:
  - LPアーカイブ掲載46,670件の集計（Ryuki Design、2026年11月）では、全体で白とブルーが多い。
  - 美容はピンク、健康食品はグリーンが多い。
  - 高級感を狙うLPはブラック＋ゴールドが多い。
  - イメージ（20種）は全体では「シンプル」が最多。業種別では住宅・不動産が「信頼・安心」、美容が「キレイ」、スポーツが「かっこいい」。
  - 一般的な色の対応: 青は信頼（金融・士業・BtoB）、緑は健康・安心（医療・食品）。BtoBは「コーポレートカラー＋アクセント1色＋多めの余白」。
- なぜ効くか: 業種で慣れた色を使うと、カテゴリーを瞬時に認識してもらえる（処理流暢性）。色が持つ連想（青→誠実、緑→自然）も働く。
- 根拠の強さ: データあり（ギャラリー掲載作の出現頻度。CVRとの相関ではない）。色彩心理の部分は複数ソースの定説。
- 出典:
  - https://rdlp.jp/lp-article/200317/
  - https://rdlp.jp/lp-article/79134/
  - https://pc.watch.impress.co.jp/docs/release/atpress/2154964.html
  - https://ferret-plus.com/14782
  - https://nsgraphics.jp/lp-color-scheme/
  - https://lp-web.com/blog/beauty-clinic-lp/
- 例外・注意:
  - 出現頻度は「よく使われている」ことを示すだけで、「成果が出る」ことの証明ではない。
  - 競合と同じ色にすると埋もれるという指摘もある。
  - 年齢層別の色の嗜好について、国内の定量ソースは今回見つからなかった。

### 1-3. CTAボタンの色
- 原則: 「何色が勝つか」より、背景・周囲とのコントラスト、およびページ内でその色がCTAにしか使われていないこと（孤立）が重要。
- 具体ルール/数値:
  - メインカラーの補色、またはページ内で最も目立つ色を使う。例: メインが青ならオレンジ。
  - 国内LPでは緑とオレンジが定番。
  - 赤はエラー・警告の連想があるため、オレンジ寄りを推す記事がある。
  - タップ領域は 44〜48px 以上（Apple 44pt、WCAG 44px、Google 48px）。隣のボタンとは 8px 以上離す。
- なぜ効くか: 色そのものより、周囲から浮くこと（顕著性）が視線を集める。海外で有名な HubSpot/Performable の「赤が緑に21%勝った」事例も、CXLはコントラストと孤立の効果として解釈している。
- 根拠の強さ:
  - 色の優劣: 経験則・俗説（A/Bテストの結果は事例ごとに逆向きにもなる。Midaの集計では「普遍的な勝ち色はない」）。
  - コントラスト重視: 複数ソースの定説。
  - タップサイズ: データあり（公式ガイドライン）。
- 出典:
  - https://www.webgaku.jp/column-detail/4be9c8ff-18d4-4fa9-a9fb-9ed0582c55f0
  - https://naoq.net/cta-button-color/
  - https://zero-s.jp/labo/?p=10926
  - https://swipekit.link/lp/cta-button/
  - https://sts-d.com/blog/web-asset/lpo/lp-cta-optimization-guide/
  - https://cxl.com/blog/which-color-converts-the-best/
  - https://mida.so/change-types/cta-color
  - https://web.dev/articles/accessible-tap-targets?hl=ja
- 例外・注意:
  - 単発の事例（例: 建設SaaSでオレンジ→緑に変えて問い合わせ+31%）は再現性が保証されない。
  - 色だけを変えるテストより、文言・配置・視覚的な重さを含めた検証のほうが効果が大きいとされる。

---

## 2. 和文タイポグラフィ

### 2-1. スマホ本文のフォントサイズ
- 原則: スマホ本文は 16px を基準にする。14px は下限で、長文には向かない。
- 具体ルール/数値:
  - 本文 16px（推奨）。下限 14px とする記事もある。
  - 高齢者・子ども向けは 17〜18px。
  - 補足・注釈は 12〜14px。10px は避ける。
  - 単位は rem/em が推奨される（ブラウザの文字拡大に追従させるため）。
- なぜ効くか: iOS Safari は 16px 未満の入力欄でズームしてしまう。モバイルの標準サイズとして 16px が広く推奨されている。14px は「読めるが読む気をなくす」という評価がある。
- 根拠の強さ: 複数ソースの定説（16px）。14px を許容するかどうかは意見が割れる。
- 出典:
  - https://rdlp.jp/qa/lp-font-size-lineheight-0219
  - https://rdlp.jp/qa/smartphone-lp-ui-size-0436
  - https://sts-d.com/blog/web-asset/lp-production/mobile-first-lp-design/
  - https://withcode.tech/media/webdesign-fontsize-optimization-description/
  - https://omniweb.jp/74-2/
  - https://note.com/takerc/n/nfee75a2d4708
  - https://brainy.ink/paper/mobile-font-size/ja
- 例外・注意:
  - 画像書き出しLP（750px幅で書き出し、表示は375px）では、デザインデータ上の文字は 2 倍で作る。表示時に 16px 相当にするには、データ上 32px 程度が必要。デザインデータ上の数字のまま「24pxで十分」と誤解しやすい。
  - 薬機法・景表法の注釈は小さくしすぎない。小さすぎると「打消し表示」として不適切とされるリスクがある（法務の論点。詳細は別担当）。

### 2-2. 行間（line-height）
- 原則: 和文は欧文より行間を広めに取る。本文は 1.7〜1.8 前後を基準にする。
- 具体ルール/数値:
  - 本文 1.5〜2.0。中心は 1.7〜1.8（1.7〜1.9 とする記事もある）。
  - 見出しは 1.2〜1.5 程度に詰める（2行以上の見出しが間延びしないように）。
- なぜ効くか: 和文は字面が正方形で密度が高く、行が詰まると次の行頭を見失いやすい。
- 根拠の強さ: 複数ソースの定説。
- 出典:
  - https://nextage-tech.com/blog/2026/05/26/post-6573/
  - https://naoq.net/line-height-length-typography/
  - https://withcode.tech/media/css-line-height-letter-spacing/
  - https://www.remedia.co.jp/blog/posts/2023-05-web-typography/
  - https://github.com/w3c/jlreq-d/discussions/110
- 例外・注意: 1行の文字数が少ない（スマホ）ときに行間を広げすぎると、段落がばらけて見える。スマホは 1.6〜1.8 に収めるのが無難。

### 2-3. 字間（letter-spacing）と約物詰め
- 原則: 本文の字間はごく僅か（0〜0.05em）。見出しは palt で約物を詰め、締まった印象にする。
- 具体ルール/数値:
  - 本文 0.05em を推す派と、0〜0.02em を推す派がある。
  - 見出しは `font-feature-settings: "palt"` で約物・かなを詰める。詰まりすぎたら letter-spacing で戻す。
- なぜ効くか: 和文フォントは全角ボックスで設計されている。見出しサイズでは約物（「」、。）の空きが目立ち、間延びして見える。
- 根拠の強さ:
  - 字間の数値: 経験則（出典間で不一致）。
  - palt: 複数ソースの定説（技術仕様あり）。
- 出典:
  - https://www.kumifont.com/article/letter-spacing-japanese
  - https://wunderstand.net/379/
  - https://sakitoo.com/letter-spacing-keisan/
  - https://www.hpbuild.net/blog/css/2025-12-21-css-letter-spacing
  - https://ics.media/en/entry/14087/
  - https://lists.w3.org/Archives/Public/public-i18n-japanese/2023JanMar/0004.html
- 例外・注意:
  - palt の効き方は、ブラウザ（Safari と Chrome/Firefox）やフォントによって差がある。
  - 長い本文に palt をかけると読みにくくなるという意見がある。

### 2-4. 1行の文字数
- 原則: PCの本文は 35〜40 字。スマホは画面幅で物理的に決まり、余白が 16px なら全角で約 20〜21 字。
- 具体ルール/数値:
  - PC: 全角 35〜40 字前後。
  - スマホ（375px幅、左右余白16px、本文16px）: 343 ÷ 16 ≒ 21 字（※この計算は本調査によるもの）。
  - メール分野では 20 字前後が目安とされる。
- なぜ効くか: 行が長すぎると行頭に戻る視線移動が負担になる。短すぎると改行が多くなり、文のまとまりが崩れる。
- 根拠の強さ: PCは複数ソースの定説。スマホは計算による推定と、単一分野の目安。
- 出典:
  - https://naoq.net/line-height-length-typography/
  - https://withcode.tech/media/css-line-height-letter-spacing/
  - https://www.benchmarkemail.com/jp/blog/blogsgood_text_email_for_smart_phone/
  - https://diamond.jp/articles/-/330098 （神田昌典氏の著作抜粋。改行位置で読まれる確率が変わる）
- 例外・注意:
  - `<br>` で固定改行すると、端末幅が変わったときに「ガタガタ」の折り返しになる。改行はメディアクエリで制御するか、`word-break: auto-phrase`（対応ブラウザ限定）を使う。
  - 1行の字数が少なすぎ、改行ばかりの文章は、かえって読みにくい（神田）。

### 2-5. 見出しのジャンプ率
- 原則: LPはジャンプ率（見出しサイズ÷本文サイズ）を高くして、インパクトと情報の階層を明確にする。高級・士業・BtoBは低めにする。
- 具体ルール/数値:
  - LP・広告のファーストビュー: 3〜4 倍。
  - 記事などの読み物: 1.5〜2.5 倍。
  - 高級ブランド・士業・コーポレート: 1.0〜1.5 倍。
  - スマホの実寸例: H1 24〜28px、中見出し 18〜22px、本文 16〜18px、補足 12〜14px。
- なぜ効くか: ジャンプ率が高いとダイナミック・ポップ・若々しい印象になる。低いとフォーマル・上品・落ち着いた印象になる。サイズ差は情報の優先順位を一瞬で伝え、流し読みを助ける。
- 根拠の強さ: 複数ソースの定説（数値の幅は出典ごとに差がある）。
- 出典:
  - https://www.brother.co.jp/product/printer/home/magazine/kiji65/
  - https://rdlp.jp/lp-article/70111/
  - https://l-works.design/blog/jump-rate/
  - https://webdesign-mame.com/design-basics/jump-rate/
  - https://mo-no.design/blog/article/jumps/
  - https://envision-inc.jp/insights/column20
- 例外・注意: スマホは横幅が狭いため、見出しを 3 倍（48px）にすると 1 行 7 字前後で改行が増える。スマホの見出しは 1.5〜2 倍（24〜32px）が実用上の上限になりやすい。

### 2-6. フォント選定（游ゴシック / Noto Sans JP / ヒラギノ / システムフォント）
- 原則: 表示速度を優先するなら、OS標準フォントのスタック（Webフォントを読み込まない）。見た目の統一を優先するなら Noto Sans JP をサブセット化して自前でホストする。
- 具体ルール/数値:
  - 速度優先の例: `font-family: "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", Meiryo, sans-serif;`
    - iOS/Mac はヒラギノ、Android は Noto（OSに搭載済み）で表示される。
  - 游ゴシックは Windows で細く表示される問題（Regular の細さ）がある。使う場合は `font-weight: 500` を指定するなどの対策が必要。
  - 和文Webフォントの容量:
    - 欧文フォントは約 200KB。和文フォントはフルセットで数MB〜20MB前後。
    - 実例: Noto Sans 3ウェイトで計 6.05MB。
    - サブセット化で 90% 以上削減できる。
- なぜ効くか: 和文フォントは漢字が数千字あるため重く、LCP の悪化に直結する。
- 根拠の強さ: データあり（実サイトでの計測例）。フォント選定の好みは複数ソースの定説。
- 出典:
  - https://ics.media/entry/250718/
  - https://zenn.dev/tak_dcxi/articles/588fbc205251043dc357
  - https://vhcinfo.org/post-5846/
  - https://www.r-jc.jp/news-blog/2454/
  - https://notes.ideamans.com/posts/2026/japanese-webfont-optimization.html
  - https://qiita.com/miyanaga/items/27c50ff9b53a799d05a8
  - https://hasegawahiroshi.jp/4659
- 例外・注意: 見出しだけに装飾的なWebフォントを使う場合は、使う文字だけでサブセットを作るか、その部分を画像やSVGにする。和文フォントの重さは、日本で「文字を画像にする」文化が生まれた技術的背景の一つ（→ 6-1）。

### 2-7. 明朝体とゴシック体の使い分け
- 原則: スマホ本文はゴシック体が基本。明朝体は見出しやキャッチに限定して使い、高級感・女性らしさ・和・伝統を表現する。
- 具体ルール/数値:
  - 明朝体の連想: 高級感・大人・女性的・和・伝統。
  - ゴシック体の連想: 力強さ・視認性・カジュアル。
  - スマホで細い明朝体を小さいサイズで使うと、横線がかすれて読みにくい（Adobe）。
  - 1ページ内で明朝とゴシックを無秩序に混ぜない。見出しは明朝、本文はゴシック、のように役割で分ける。
- なぜ効くか: 書体には連想があり（ブランドの人格づけ）、画面上での可読性はストロークの太さで決まる。
- 根拠の強さ: 複数ソースの定説（印象面）。可読性は技術的な根拠あり。
- 出典:
  - https://webtan.impress.co.jp/u/2014/10/31/18576
  - https://www.fujifilm.com/fb/ja/support/colorprint/howto/design/seminar-05
  - https://www.benchmarkemail.com/jp/blog/how-to-choose-a-font-for-your-news-letter/
  - https://www.adobe.com/jp/creativecloud/roc/blog/design/web-fonts.html
  - https://atmarkit.itmedia.co.jp/ait/articles/2008/13/news003.html
- 例外・注意: 印刷物では「長文は明朝」が定説だが、Web・スマホでは逆にゴシックが本文の標準になっている。紙のルールをそのまま持ち込まないこと。

### 2-8. 強調表現（マーカー・太字・色文字）
- 原則: 強調は「少数・役割固定」が鉄則。全部を強調すると、何も強調されていないのと同じになる。
- 具体ルール/数値:
  - 強調する箇所は全体の 1 割以下。
  - 記事LPでは、太字やマーカーは見出し（セクション）ごとに 1 つ程度。
  - 装飾は「太字＋マーカー1〜2色」までに絞る。
  - 赤文字は価格・キャンペーン・注意など「役割」を決めて使う。
  - 長文の強調は、太字より色を変えるほうが効くという説がある。
- なぜ効くか: 孤立効果。強調が多いと「押し売り感」が出る。視線の行き先もばらけて、落ち着かなくなる。
- 根拠の強さ: 複数ソースの定説。数値（1割、1見出し1つ）は経験則。
- 出典:
  - https://rdlp.jp/qa/lp-emphasis-expression-0223
  - https://x-buzz.co.jp/lp/blog-lp/8519/
  - https://nsgraphics.jp/lp-font-size/
  - https://www.toyobijutsu-prt.co.jp/com-design/graphic-190/
  - https://note.timewitch.jp/n/ne211e34883e5
  - https://attonote.com/
- 例外・注意:
  - 単品通販の記事LPでは、黄色マーカーと赤太字を多用する文法が今も広く使われている。読み手層（シニア、流し読みの層）によっては、強調だけを拾い読みすれば意味が通る設計が有効、という実務感覚もある。ただし検証データはなく、論争点（→ 主要な矛盾）。
  - 色弱者への配慮として、強調を赤色だけに頼らず、太さも併用する。

---

## 3. 余白・グリッド・スマホファースト

### 3-1. スマホ基準幅（375px）と書き出しサイズ
- 原則: デザインは 375px（iPhone の論理幅）で作り、画像は 2 倍の 750px で書き出す。
- 具体ルール/数値:
  - スマホLPの横幅は 640〜750px が一般的。全幅の画像は 750〜828px（DPR 2x）。
  - スワイプLPツールの例: 780×1400px（Retina 対応）。
  - 高解像度端末には srcset で複数サイズを出し分ける。
  - 360px 端末で左右 16px 取ると、コンテンツ幅は 328px。360px での表示確認も必須。
- なぜ効くか: 日本はiPhoneのシェアが高く、375px（〜393px）が最頻の画面幅帯。2倍で書き出せば Retina でもぼやけない。
- 根拠の強さ: 複数ソースの定説。
- 出典:
  - https://rdlp.jp/lp-article/41607/
  - https://rdlp.jp/lp-article/200111/
  - https://soreiine.jp/magazine/design/smartphone-design-size-2026/
  - https://lab.tryhatch.co.jp/lp/smartphon/
  - https://swipekit.link/lp/smartphon/
  - http://swipe-lp-builder.net/
  - https://blog.hubspot.jp/website/landing-page-smartphone
- 例外・注意:
  - 最近の iPhone は論理幅 390〜430px。375px 固定で作ると、大きい端末で間延びする。可変幅を前提にする。
  - 3倍書き出しは容量が増え、LCP を悪化させる。

### 3-2. 余白とグリッド
- 原則: 余白は 8px の倍数（4px の補助単位）で体系化する。スマホの左右余白は 16〜20px。
- 具体ルール/数値:
  - 左右パディング: 16〜24px。375px 基準なら 16px が扱いやすい。
  - コンポーネント間の余白: 8 / 16 / 24 / 32px。
  - セクション間の余白: PC 80〜96px。スマホはこれを段階的に縮める（48〜64px程度が多いが、出典によって差がある）。
  - タップ要素の間隔: 8px 以上。
- なぜ効くか: 一定の単位で刻むと、リズムが揃って「なんとなくダサい」感じが消える。デザイナーと実装者の間の解釈のずれも減る。左右の余白がないと、文字が画面端に張り付いて読みにくい。
- 根拠の強さ: 複数ソースの定説（8pxグリッドはデザインシステム業界で標準）。セクション間の具体値は経験則。
- 出典:
  - https://withcode.tech/media/web-design-multiples-of-8/
  - https://rkpg.net/web-design-whitespace/
  - https://note.com/sui_pro/n/ndf1f8cefd36b
  - https://note.com/takerc/n/nfee75a2d4708
  - https://fastcoding.jp/blog/all/html-css/css-spacing-design/
  - https://shimizu-create.com/2024/04/4299/
- 例外・注意: 日本の単品通販LPは、意図的に余白を詰めて情報密度を高めることが多い。「余白＝高級」「詰め＝お得・活気」というトンマナの判断と表裏一体になっている（→ 7）。

### 3-3. タップ領域・固定（追従）CTA
- 原則: 押せる要素は 44〜48px 以上にする。スマホでは画面下部に追従する CTA を置き、親指が届く範囲に配置する。
- 具体ルール/数値:
  - 48×48px で Lighthouse の監査に通る。WCAG 44px、Apple 44pt。
  - 間隔は 8px 以上。
  - スマホのファーストビューはデスクトップの約半分の面積。
- なぜ効くか: 誤タップを減らせる。スクロールのどの位置からでも行動できる。
- 根拠の強さ: データあり（公式ガイドライン）。
- 出典:
  - https://web.dev/articles/accessible-tap-targets?hl=ja
  - https://developer.chrome.com/docs/lighthouse/seo/tap-targets?hl=ja
  - https://cdn.woobox.com/articles/mobile-landing-page-optimization
- 例外・注意: 追従バナーが本文を覆う面積が大きすぎると、閲覧の邪魔になって離脱を招く。高さは 60px 前後に収める（経験則）。

---

## 4. 画像・視線誘導

### 4-1. 視線パターン（Z型 / F型 / N型）
- 原則: 図版主体のファーストビューやバナーはZ型、テキスト主体の長文はF型を前提に、重要な要素を配置する。縦書きならN型。
- 具体ルール/数値:
  - Z型: 左上 → 右上 → 左下 → 右下。終点（右下）にCTAを置く。
  - F型: 左端に沿って縦に流し読みし、ところどころ横に読む。行頭・左側に要点を置く。
  - アイトラッキングの検証（NeUro+）では、視線の順番は配色よりも配置が優先される傾向があった。Z/N型は条件によって効き方が変わる。
- なぜ効くか: 横書き文化の読み順に沿っている。F型は Nielsen Norman Group のアイトラッキングで知られた知見。
- 根拠の強さ: データあり（F型はNN/g、Z/N型は国内アイトラッキング。ただし条件依存）。
- 出典:
  - https://neu-brains.co.jp/neuro-plus/information/column/2317/
  - https://anagrams.jp/blog/visual-guidance/
  - https://www.glad-cube.com/blog/?p=61643
  - https://rdlp.jp/lp-article/41604/
  - https://www.faxdmya.com/saleswords/eyeflow
- 例外・注意:
  - スマホ縦1カラムでは、Z型を作る横幅がほとんどない。実質は「上から下への1列の流れ」になる。Z/F型は主にPCとファーストビュー内のレイアウトで使う知識。
  - 「Z型が普遍的」という説には、検証によっては否定的な結果もある（条件依存）。

### 4-2. 人物写真と視線誘導
- 原則: 人物の視線や顔の向きを、コピーやCTAのほうへ向ける。顔がページの外側を向かないようにする。
- 具体ルール/数値:
  - モデルの「目線の先」にキャッチコピーやボタンを置く。
  - アイトラッキングの比較: 顔が内側（文字の方向）を向いている場合、文字を読む途中で顔へ視線が移る割合が高い。外側向きでは顔への遷移が少ない。
  - 人物はターゲットと同じ年齢層・同じ雰囲気のモデルにする。
- なぜ効くか: 人は他人の視線の先を無意識に追う（共同注意）。顔は最も強く視線を集める刺激。ターゲットとモデルが似ていると、自分ごととして受け取りやすい。
- 根拠の強さ: データあり（国内アイトラッキング、海外の視線研究）。年齢一致は複数ソースの定説。
- 出典:
  - https://neu-brains.co.jp/neuro-plus/information/column/2317/
  - https://anagrams.jp/blog/visual-guidance/
  - https://note.com/serene_ram573/n/nc5d6a7e816c6
  - https://vrz-design.com/eye-tracking-psychology-design/
  - https://blog.acworks.co.jp/lp-image-selection-guide/
- 例外・注意: 顔は強く視線を奪うため、コピーを読ませたいエリアの近くに正面を向いた顔を置くと、本文の読了を邪魔することがある。

### 4-3. 写真 vs イラスト、素材の質
- 原則: 信頼・リアリティは写真、抽象的な概念・無形サービス・親しみやすさはイラスト。人が関わるサービス（医療・美容・転職）は実写を基本にする。
- 具体ルール/数値:
  - 実際の商品・スタッフ・実績の写真は、信頼を高める。
  - 「よく見るフリー素材」は、フリー素材感で信頼を下げる。
  - 顔写真が出せない口コミは、業種アイコンやイニシャルのアバターで実在感を補う。
  - 解像度の低い画像は信頼を損なう。
- なぜ効くか: 実在する証拠は社会的証明として働く。使い回しの素材は「作り物」と見抜かれる。
- 根拠の強さ: 複数ソースの定説（CVRへの定量データは今回見つからず）。
- 出典:
  - https://blog.acworks.co.jp/lp-image-selection-guide/
  - https://rdbnr.jp/article/59
  - https://www.mktg-support.co.jp/lp-image/
  - https://undergraffiti.com/insights/brand-visual-selection-three-layers
  - https://squadbeyond.com/blog/widget_introduction_2/
- 例外・注意:
  - AI生成の人物画像は商用利用の条件や「実在の人物」と誤認されるリスクがある（https://leango.co.jp/dejam/blog/article0375/）。
  - 体験談に架空の人物写真を使うことは、景表法・ステマ規制の論点になる（詳細は別担当）。

### 4-4. 装飾要素（吹き出し・帯・矢印・リボン・図解）
- 原則: 装飾は「情報の構造を示す記号」として使う。単なる飾りとして重ねない。
- 具体ルール/数値:
  - 帯（色ベタの見出し帯）: セクションの区切りを示す。
  - 矢印・三角: 次のセクションやCTAへ誘導する。
  - 吹き出し: 悩みの声や口コミの「会話感」を出す。
  - リボン・バッジ: 「No.1」「限定」などの権威・希少性を示す。
  - 図解: 比較や仕組みを説明する。
  - 記事LPの健康・美容系では、3〜5 行に 1 枚の画像（図解含む）を入れることが推奨される。
- なぜ効くか: スマホの流し読みでは、文字より記号のほうが速く処理される（形・色によるチャンク化）。吹き出しは一人称の声を可視化し、共感を生む。
- 根拠の強さ: 経験則（装飾の種類ごとの検証データは今回見つからず）。画像の頻度は単一ソース。
- 出典:
  - https://squadbeyond.com/blog/kijilp_sakusei/
  - https://x-buzz.co.jp/lp/blog-lp/8519/
  - https://article-pro.com/column/article-design/article-lp-design/
  - https://rdlp.jp/lp-article/70111/
- 例外・注意:
  - 「No.1」リボンなどは、根拠の表示がないと景表法上のリスクがある。
  - 装飾が多すぎると、強調過多と同じ問題（2-8）が起きる。

---

## 5. ファーストビュー

### 5-1. ファーストビューの設計
- 原則: スマホの1画面（論理高さ 約667〜844px）の中に、キャッチ・ベネフィット・ビジュアル・権威づけ（またはCTA）を収める。
- 具体ルール/数値:
  - WACUL（2019、BtoBのLP30件）: 縦の長さとCVRの相関は約 -0.23 で、明確な傾向はなかった。ファーストビューで内容が完結しているLPは、CVRが 1.64 倍。
  - 縦の長さよりも、ファーストビューで価値が伝わるかどうかが重要。
- なぜ効くか: ファーストビューで価値を判断できないと、スクロールされずに離脱される。
- 根拠の強さ: データあり（ただしサンプルは30件と小さく、BtoB限定）。
- 出典:
  - https://webtan.impress.co.jp/n/2019/10/28/34329
  - https://ecnomikata.com/ecnews/24023/
  - https://anagrams.jp/blog/lp-firstview-7-tips/
  - https://rdlp.jp/lp-article/200111/
- 例外・注意: 通販系では、縦長LPのほうがROASが高いという実務報告がある（1200回以上のA/Bテストに基づくと主張）。業態によって逆の結論になりうる（→ 矛盾）。

---

## 6. 実装形式

### 6-1. 画像主体LP（画像書き出し） vs テキストHTML LP
- 原則: 現在の推奨は折衷案。見出し・本文・CTA・価格は HTML テキストにし、デザイン性の高いキャッチやビジュアルだけを最適化した画像（WebP/AVIF）にする。
- 具体ルール/数値:
  - 画像LPのメリット:
    - デザインを再現しやすい。
    - 和文Webフォントの重さを回避できる。
    - 端末ごとの崩れがない。
    - LPツールで差し替えやA/Bテストが容易。
  - 画像LPのデメリット:
    - テキストがSEOに効かない。
    - alt が不十分だとアクセシビリティが低い。
    - 容量が大きく LCP が悪化しやすい。
    - 文字の修正に再書き出しが要る。
    - ユーザーが文字を拡大・翻訳・コピーできない。
  - 表示速度とCVRの事例:
    - モバイルの表示時間を 6.2 秒 → 2.8 秒に改善したところ、直帰率が 47% → 31%、CVR が 1.2% → 2.1%（人材紹介、単一事例）。
    - LCP の基準は 2.5 秒以下。
    - JPEG/PNG を WebP にすると 30〜50% 削減。
    - LCP 要素の画像に loading="lazy" を付けない。
- なぜ効くか:
  - 日本で画像LPが広まった背景:
    - 和文フォントは数MB〜20MBと重く、Webフォントが使いにくかった時代が長い。
    - 単品通販の広告LPは自然検索をほぼ狙わない（広告流入が前提）。
    - 紙のチラシ・DMの文法をそのまま移植しやすい。
    - LPツールで画像を差し替えるだけでA/Bテストを回せる。
  - HTML化を推す理由: Core Web Vitals、アクセシビリティ、SEO、運用の改修性。
- 根拠の強さ:
  - 速度とCVRの関係: データあり（ただし単一事例が中心）。
  - 「画像LP vs HTML LP」のCVRを直接比較したデータ: 今回見つからず。
  - 普及の背景: 複数ソースからの推論。
- 出典:
  - https://www.sungrove.co.jp/lp-attracting-customers/
  - https://developers.google.com/search/docs/advanced/guidelines/google-images?hl=ja
  - https://squadbeyond.com/blog/lp_hyoujisokudo/
  - https://x-buzz.co.jp/lp/blog-lp/16034/
  - https://notes.ideamans.com/posts/2026/lcp-image-priority-loading.html
  - https://e-pace.co.jp/column/lp-improvement/
  - https://hasegawahiroshi.jp/4659
  - https://ja.wix.com/blog/2023/02/what-is-web-font/
  - https://web.dev/articles/choose-the-right-image-format?hl=ja
- 例外・注意:
  - 広告審査では、画像内の文字もOCRなどで確認される前提で表現を管理する。
  - 画像化した注釈（※個人の感想です 等）は、小さすぎると打消し表示として不適切とされるリスクがある。
  - スワイプ型LPは画像主体が多く、CVRが 1.3 倍〜2.5 倍以上になった事例がある一方、シナリオの順序が悪いと下がるという報告もある（https://netshop.impress.co.jp/node/14474）。

---

## 7. トンマナと「情報量」

### 7-1. トンマナ設計
- 原則: ターゲットと提供価値から、コンセプト語（例:「やすらぎ」「安心」）を言語化する。そこから色・書体・ジャンプ率・余白・写真のトーン・文体を一貫させる。
- 具体ルール/数値: 一つの軸からまとめて決めると一貫しやすい。

  | 軸 | 色 | ジャンプ率 | 書体 | 余白 |
  |---|---|---|---|---|
  | 高級・信頼 | 低彩度・黒金・白 | 低（1.0〜1.5倍） | 明朝 | 多め |
  | 活気・お得 | 高彩度・赤黄 | 高（3〜4倍） | 太ゴシック | 詰め気味 |

  あわせて、広告クリエイティブ（バナー）とLPのトンマナを一致させる（広告とLPの一貫性）。
- なぜ効くか: 一貫性は処理流暢性と信頼を生む。広告とLPがずれていると「違うページに来た」と感じて離脱する。基準が明文化されていれば、制作時のすり合わせや修正工数も減る。
- 根拠の強さ: 複数ソースの定説。
- 出典:
  - https://www.kwm.co.jp/blog/tone-and-manner/
  - https://webtan.impress.co.jp/e/2021/06/23/40364
  - https://www.lycbiz.com/jp/column/yahoo-ads/marketing/what-is-tone_manner/
  - https://speakerdeck.com/i35_267/web-desin-marketing
- 例外・注意: トンマナを「業種の定番」に寄せすぎると差別化できない（1-2参照）。

### 7-2. 日本で「情報量の多い」デザインが好まれる理由
- 原則: 日本の消費者向けLP（特に通販・シニア向け）は、テキスト・装飾・バナーの密度が高い。これは「誠実に説明している」「不安が解消される」という受け取られ方と結びついている。
- 具体ルール/数値（説明仮説）:
  1. 紙媒体の文法の継承: 新聞・チラシ・通販カタログは、紙面いっぱいに見出しの階層と段組みを詰める。
  2. リスク回避の傾向: 購入前に多くの情報を求め、Q&A・比較・保証で不安を潰す。
  3. 社内の合意形成: 関係部署の「これも載せて」が積み重なる。
  4. 技術的背景: 和文フォントの制約で文字を画像化し、デザイン文字を多用した。
  5. 漢字の情報密度: 漢字は少ない面積で多くの意味を運べるため、密に見えても流し読みしやすい（一般に言われる説）。
  6. 慣性: 大手サイトが2000年代から大きく変わらず、ユーザーの期待が固定化している。
- なぜ効くか: 情報が多いことが「網羅性・誠実さ・安心」のシグナルになる。比較検討しながらの流し読みにも向く。
- 根拠の強さ: 経験則・俗説（ブログや論考レベル。学術的な検証は今回見つからず）。
- 出典:
  - https://news.livedoor.com/article/detail/23282128/
  - https://www.s-bokan.com/blog/post-43034/
  - https://galactus.co.jp/blog/japanese-website-information-density/
  - https://note.com/tishow/n/n550e4f5e971e
  - https://note.com/hiradairaheipei/n/n37741f67f91f
  - https://replware.substack.com/p/context
- 例外・注意:
  - 「ハイコンテクスト文化だから情報が多い」という説明は論理的に逆向きである（ハイコンテクストなら説明は少なくて済むはず）。直接の裏付けもない。
  - BtoB の WACUL 調査では、縦長であることとCVRに相関はなかった。
  - 若年層向け・D2C・ブランド系では、余白の多いミニマルなLPも増えている。情報量の多さは「業態とターゲット次第」と捉えるべき。

---

## 8. PC・BtoB向けの目安

最終成果物の対象（BtoB・PCメイン）に合わせた追補です。1〜7のスマホの知見はそのまま有効で、この章はPCでの目安を上書き・補足します。追加調査も WebSearch の抜粋ベースです（WebFetch は一部ドメインで不可）。

### 8-1. 想定ビューポート（1366 / 1440 / 1920）
- 原則: デザインは 1920px 幅で作る。ただし検証は「実際に表示される幅と高さ」で行う。BtoBの閲覧者は会社支給のWindowsノートPC（表示倍率125%）が多いと想定し、1366〜1536px 幅でも崩れず、ファーストビューが収まることを必須条件にする。
- 具体ルール/数値:
  - 日本のデスクトップ解像度シェア（StatCounter、2026年6〜7月）:

    | 解像度 | シェア |
    |---|---|
    | 1920×1080 | 約20〜23%（最多） |
    | 1536×864 | 約7%（1920のノートPCを125%拡大表示したときの論理解像度） |
    | 2560×1440 | 約5.5% |
    | 1366×768 | 約4% |
    | 1280×720 | 約4% |

  - 1440×900（MacBook系）は上位に出ないが、デザイナーの作業環境としては多い。
  - 確認すべき幅: 1280 / 1366 / 1440 / 1536 / 1920px。
  - 見えている高さ: 1536×864 の画面でも、ブラウザのUIを除くと実際に見えるのは約 700〜750px（本調査による推定）。
  - PCファーストビューの高さの目安: 550〜650px、または 550〜750px（出典によって差がある）。
- なぜ効くか: ファーストビューの評価は「実際に見える領域」で決まる。フルHDのモニターでも、ブラウザを全画面で見ているとは限らない。
- 根拠の強さ:
  - 解像度シェア: データあり（StatCounter）。
  - 「BtoBは社用ノートPCが多い」: 経験則（BtoB閲覧者に限った端末データは今回見つからず）。
- 出典:
  - https://gs.statcounter.com/screen-resolution-stats/desktop/japan
  - https://gs.statcounter.com/screen-resolution-stats/desktop-tablet-console/japan
  - https://wacul-ai.com/blog/access-analysis/lp-fastreview/
  - https://spirits-ltd.com/media/lp-first-view/
  - https://note.com/wacul/n/naa1009fb9614
- 例外・注意:
  - StatCounter は全サイトの集計で、BtoBの閲覧者に限ったものではない。自社の GA4 で解像度とビューポートを必ず確認する。
  - 2560px 以上の大画面では、背景は全幅で伸ばし、コンテンツ幅は固定する。

### 8-2. コンテンツ幅
- 原則: 背景は全幅、コンテンツは 1000〜1200px で中央寄せにする。本文テキストのブロックはさらに狭く、640〜800px に制限する。
- 具体ルール/数値:
  - コンテンツ幅 1000〜1200px（1200px 前後が一般的）。1366px の画面で左右に余白が残るよう、1080〜1160px にする選択肢もある。
  - 本文の段落幅は最大 640〜720px 程度。16px × 40字 = 640px（この上限は本調査による計算）。
  - 左右の最小パディングは 24〜40px（経験則）。
- なぜ効くか: 1行が長すぎると、行頭へ戻る視線移動が増えて読みにくい。
- 根拠の強さ: 複数ソースの定説（コンテンツ幅）。段落幅は 2-4 の行長からの推論。
- 出典:
  - https://rdlp.jp/lp-article/41607/
  - https://swipekit.link/lp/first-view/
  - https://lab.tryhatch.co.jp/lp/first-view/
  - https://monochrome17.com/webdesign/web-design-strory07/
  - https://shimizu-create.com/2024/04/4299/
- 例外・注意: 比較表や料金表、プロダクトのスクリーンショットは、1200px いっぱいまで使ってよい。幅を制限するのは文章ブロックだけにする。

### 8-3. 本文サイズ・行長・行間（PC）
- 原則: PC本文は 16px（〜18px）。1行は全角 35〜40 字、行間は 1.7〜1.8。
- 具体ルール/数値:
  - 本文: 16px 以上（意思決定層・中高年の読者が多いBtoBでは 16〜17px も可）。
  - キャッチコピー: 24px 以上。
  - 注釈: 12〜13px。
  - 行間: 本文 1.7〜1.8。見出し 1.3〜1.5。
  - 行長: 全角 35〜40 字（約 560〜720px）。
  - 字間: 0〜0.05em（2-3 と同じ）。
- なぜ効くか: PCは視距離が長いため、16px でも小さく感じない。行長の制限は可読性の基本。
- 根拠の強さ: 複数ソースの定説。
- 出典:
  - https://swipekit.link/lp/first-view/
  - https://lab.tryhatch.co.jp/lp/first-view/
  - https://rdlp.jp/qa/lp-font-size-lineheight-0219
  - https://naoq.net/line-height-length-typography/
  - https://withcode.tech/media/css-line-height-letter-spacing/
- 例外・注意: 行間 1.5 を目安とする出典もある。和文では 1.5 はやや詰まって見えるため、1.7 前後を推奨する。

### 8-4. 見出しのジャンプ率（PC・BtoB）
- 原則: BtoB は「信頼・論理」のトンマナのため、ジャンプ率は中程度にする。ファーストビューのキャッチだけを大きくし、セクション見出しは抑える。
- 具体ルール/数値（本文 16px の場合）:

  | 要素 | サイズ | ジャンプ率 |
  |---|---|---|
  | ファーストビューのキャッチ（H1） | 36〜48px | 2.25〜3倍 |
  | セクション見出し（H2） | 28〜32px | 1.75〜2倍 |
  | H3 | 20〜22px | — |
  | 本文 | 16px | 1倍 |

  - 一般論として、LP全体は 3〜4 倍、士業・コーポレートは 1.0〜1.5 倍。BtoB の LP はその中間に置く。
- なぜ効くか: ジャンプ率が高すぎると、ポップで煽った印象になり、BtoB の信頼感と衝突する。低すぎると、流し読みで情報の階層が伝わらない。
- 根拠の強さ: 経験則（BtoB に特化した数値は、2-5 の一般則からの推論）。
- 出典:
  - https://l-works.design/blog/jump-rate/
  - https://envision-inc.jp/insights/column20
  - https://webdesign-mame.com/design-basics/jump-rate/
  - https://www.brother.co.jp/product/printer/home/magazine/kiji65/
- 例外・注意: 広告流入向けのリード獲得LP（資料DL目的）では、キャッチを 3 倍超にして「課題＋ベネフィット」を一言で打ち出す例も多い。

### 8-5. 2カラムのファーストビュー
- 原則: PCのファーストビューは、左にテキスト（課題・キャッチ・ベネフィット・実績数字・CTA）、右にビジュアル（プロダクトUI）を置く2カラムが定番。リード獲得型では、右側をフォームにする「フォーム一体・ファーストビュー完結型」も有力。
- 具体ルール/数値:
  - ファーストビューの要素はキャッチ・ビジュアル・CTA の3つに絞る。
  - 信頼要素（導入社数・シェアなどの数字、導入企業ロゴ3〜5社）をファーストビュー内かその直下に置く。ロゴは社名テキストではなく画像で見せる。
  - CVは1つに絞る（例: 資料DLのみ）。
  - WACUL の調査: ファーストビューで内容が完結するLPは、CVR が 1.64 倍（5-1）。
  - 左右の比率は 5:5〜6:4 程度（経験則）。
  - フォーム一体型の場合: 項目は最小限に絞る。フォームの高さが 1366×768 の画面で見切れないようにする。
- なぜ効くか:
  - F型・Z型の視線では左上から読み始めるため、テキストが左にあると最初に読まれる。
  - 右の画面イメージは「何のツールか」を一瞬で伝える。
  - フォーム一体型は、スクロールせずに行動へ移れる。
- 根拠の強さ:
  - 2カラムは複数ソースの定説。
  - ファーストビュー完結: データあり（WACUL、BtoB 30件）。
  - フォーム一体型の効果: 単一ソース（制作会社の推奨）。
- 出典:
  - https://shakou-inc.co.jp/lp/btob-lp-create/
  - https://renue.co.jp/posts/btob-landing-page-creation-high-cvr-structure-design-guide
  - https://dmcj.jp/list/lp/lp-btob-create/
  - https://stock-sun.com/column/btob-company-lp/
  - https://x-buzz.co.jp/lp/blog-lp/3975/
  - https://semuis.jp/btob-landing-page/
  - https://stock-sun.com/column/lp-first-view/
  - https://webtan.impress.co.jp/n/2019/10/28/34329
- 例外・注意:
  - スマホでは1カラムに落とす。順序はテキスト → ビジュアル → CTA で、フォームはファーストビューの下に置く。
  - フォーム一体型は、検討初期の訪問者には「押しつけ」に見える可能性がある。資料DLのような軽いCVと組み合わせるのが無難。

### 8-6. 固定ヘッダーのCTA
- 原則: PCではスクロールしても上部に残る固定ヘッダーの右端にCTAを置き、どの位置からでも行動できるようにする。主CTA（例: 資料DL）を塗りボタン、副CTA（例: 問い合わせ・デモ）を線ボタンにして、2つまでに抑える。
- 具体ルール/数値（いずれも経験則）:
  - ヘッダーの高さ 60〜80px。ボタンの高さ 40〜48px。
  - 主CTAはアクセント色（1-3）で塗る。
  - スマホの下部追従CTA（3-3）に当たるのが、PCでは固定ヘッダー。
- なぜ効くか: BtoB の閲覧者は比較検討のために長く読み進める。読み終えた位置ですぐ行動できると、CVの取りこぼしが減る。
- 根拠の強さ: 経験則（固定CTA は LP チェックリストの定番だが、PC の固定ヘッダーCTA に関する国内の定量データは見つからず）。
- 出典:
  - https://cdn.woobox.com/articles/mobile-landing-page-optimization （sticky primary CTA）
  - https://local-mp.co.jp/media/columns/btob-lp-design/
  - https://studio-goro.com/column/knowledge/btob_lp
- 例外・注意:
  - 広告用LPでは、グローバルナビ（他ページへのリンク）を置くと離脱の出口になる。ヘッダーにはロゴとCTAだけを置く。
  - 1366×768 の画面では縦の領域が貴重なので、ヘッダーは低めにする。

### 8-7. BtoBの配色とトンマナ（青系＝信頼の是非、コーポレートカラーとの関係）
- 原則:
  - 青・ネイビー系は「信頼・誠実・知性」の定番で、BtoB・IT・金融・製造で多く使われる。
  - ただし同業が青だらけのため、差別化にはならない。
  - 「ベースは白・ライトグレー、メインはコーポレートカラー、アクセントは CTA 専用の1色」で、信頼と識別性を両立させる。
- 具体ルール/数値:
  - ベース（約70%）: 白・ライトグレー。
  - メイン（約25%）: 青・ネイビー・グリーン、または自社のコーポレートカラー。
  - アクセント（約5%）: オレンジ・紫・ターコイズなどで革新性を出し、CTA に使う。
  - トンマナ: 余白は多め、ジャンプ率は中、写真は実在の人物・オフィス・実画面、文体は「です・ます」で数字を多く使う。
- なぜ効くか: 青は信頼の連想が強い（ただし冷たい印象も伴う）。業界の慣習に従うとカテゴリーを認識してもらいやすい。アクセント色はCTAの孤立効果と、ブランドの識別に効く。
- 根拠の強さ:
  - 青＝信頼: 複数ソースの定説。
  - LPアーカイブ46,670件で白と青が最多（1-2）: 出現頻度のデータあり（CVRとの相関ではない）。
  - 配色の CVR 効果: 実証データなし。
- 出典:
  - https://itto-create.co.jp/column/koukoku-sikisai_sinrigaku/
  - https://the-bridge.jp/homepage-color-impression/
  - https://ddm-cosmo.com/hp_column/22509/
  - https://coosy.co.jp/blog/corporate-site-color/
  - https://g-hill.jp/lp/4940/
  - https://g-hill.jp/homepage/5260/
  - https://web-tantou.com/article/article16/
  - https://rdlp.jp/lp-article/200317/
- 例外・注意:
  - コーポレートカラーが青でない場合は、無理に青へ寄せず、コーポレートカラーをメインにする（ブランドとの一貫性を優先）。
  - コーポレートカラーとCTA色が近い場合は、CTA専用の補色系を別に定める。
  - プロダクトUIの配色とLPの配色をそろえると、スクリーンショットがなじむ。

### 8-8. プロダクトUIのスクリーンショットや動画の見せ方
- 原則: 「何ができるか」を実際の画面で証明する。ファーストビューの画面は1枚に絞り、他の画面は、その画面が証明する主張（機能説明）の隣に置く。
- 具体ルール/数値:
  - ファーストビューに複数のUI画像を並べない（ノイズになる）。
  - 過剰な装飾を避ける: 強いドロップシャドウ、光彩、傾けた3D、派手なグラデーション背景。
  - 見てほしい箇所だけに注釈（枠・番号・吹き出し）を入れる。
  - 機密データは、デモ環境のサンプルデータに置き換える。
  - 操作フローは短い動画にする。ファーストビューに置く場合は、ミュートで自動再生にする。
  - LPのトンマナを実際のプロダクトUIに合わせる。
  - 小さな文字がつぶれないよう、2倍の解像度で書き出す（3-1 と同じ考え方）。
- なぜ効くか: BtoB の購買者は「本当に使えるか」「現場で操作できるか」を確かめたい。実画面は具体的な証拠として働き、抽象的なコピーより信頼される。
- 根拠の強さ:
  - 1枚に絞る・装飾を抑える: 単一ソース（海外のLPデザイン解説）。
  - 実画面を見せること: 複数ソースの定説。
  - 動画の効果: 経験則（GIF と動画、デバイス枠の有無を比べた定量データは今回見つからず）。
- 出典:
  - https://wedesignlandingpages.com/blog/saas-lp-no-product-screenshot
  - https://www.geo-code.co.jp/webdev/mag/saas-landing-page-basics/
  - https://local-mp.co.jp/media/columns/saas-lp-design/
  - https://flagout.co.jp/btob-saas-lp-design/
  - https://grill.co.jp/marketing-log/10054/
  - https://nocoderi.co.jp/2025/05/01/
- 例外・注意:
  - 自動再生の動画やGIFは重く、LCP を悪化させる。ポスター画像を設定し、軽量な形式（MP4/WebM）にする。
  - UIが古いまま放置すると不信感につながる。プロダクトを更新したらLPの画面も差し替える運用を決めておく。
  - 抽象的なサービス（コンサル・SIなど）で見せる画面がない場合は、図解やイラストで代替する（4-3）。

### 8-9. 余白の取り方（PC・BtoB）
- 原則: BtoB では「余白多め＝整理されている・信頼できる」が基本のトンマナ。余白は 8px グリッドで体系化し、PC はスマホの 1.5〜2 倍程度にする。
- 具体ルール/数値:
  - セクション間の余白: PC 80〜120px（スマホ 48〜64px）。
  - 見出しと本文の間: 24〜40px。
  - カード同士の間: 24〜32px。
  - ファーストビューの直下に置くロゴ帯は、上下 40〜48px。
  - 8 / 16 / 24 / 32 / 48 / 64 / 80 / 96px の段階で揃える。
- なぜ効くか: 余白はグループ化（近接の法則）を明確にし、情報密度の高い BtoB の説明を整理して見せる。一方、余白が多すぎると冗長で、スクロールの負担が増える。
- 根拠の強さ: 複数ソースの定説（8pxグリッド）。具体的な px 値は経験則。
- 出典:
  - https://withcode.tech/media/web-design-multiples-of-8/
  - https://rkpg.net/web-design-whitespace/
  - https://fastcoding.jp/blog/all/html-css/css-spacing-design/
  - https://g-hill.jp/lp/4940/
- 例外・注意:
  - 7-2 の「日本は情報量が多い」傾向は、BtoB でも機能比較表・料金・セキュリティ要件・FAQ などで発揮される。余白を増やして情報を削るのではなく、情報は網羅したまま、余白でグループ化して整理するのが BtoB での落としどころ。
  - 1366×768 の画面では縦の余白が過大に見えやすい。ファーストビュー内の余白は控えめにする。

---

## 主要な矛盾・論争点

1. **CTAの色（緑・オレンジ・赤のどれが勝つか）**
   - 国内記事の多くは「緑・オレンジが効果的」と書く。
   - 一方、A/Bテストの集計（Mida）や CXL は「普遍的な勝ち色はない。周囲とのコントラストと孤立で決まる」とする。
   - 赤については「目立つから良い」と「エラーを連想させるから避ける」で意見が割れる。
   - → 色の指定ではなく、「アクセント色をCTA専用にし、背景とのコントラストを確保する」というルールにするのが安全。
2. **スマホ本文の最小サイズ（14px か 16px か）**
   - 16px を最低とする派と、14px を許容する派がある。
   - 画像書き出しLPでは、データ上の px と表示上の px の混同がさらに混乱を招いている。
3. **字間（letter-spacing）の値**
   - 0.05em を推す派と、0〜0.02em を推す派で一致しない。フォントやウェイトによって最適値が変わる。
4. **縦長LP vs ファーストビュー完結**
   - WACUL（BtoB、30件）は「縦の長さとCVRは無相関、ファーストビューで完結するLPがCVR 1.64倍」。
   - 通販系の制作会社は「縦長のほうがROASが高い」と主張する。
   - 業態・購買関与度・流入元によって答えが変わる可能性が高い。
5. **画像LP vs HTML LP**
   - 制作会社やLPツール側は、画像LPの運用性（差し替え・A/Bテストの速さ）を重視する。
   - 技術側は、Core Web Vitals・SEO・アクセシビリティの観点からHTMLを推す。
   - 両者のCVRを直接比較したデータは見つからなかった。現在の定説は折衷（テキストはHTML、ビジュアルは画像）。
6. **強調の量**
   - デザイン系は「強調は1割以下・見出しごとに1つ」とする。
   - 単品通販の記事LPは「マーカー・赤太字の多用」で拾い読みに対応する文法をとる。
   - 洗練と成果のどちらを取るかは、ターゲット（年齢・リテラシー）次第。
7. **配色比率の呼び方**
   - 70:25:5 の「5%」を「メイン」と呼ぶ資料と「アクセント」と呼ぶ資料がある。
   - 比率も 70:25:5 と 6:3:1 が並存している。
8. **「日本人は情報量の多さを好む」**
   - 文化論（ハイコンテクスト説）は論理的に逆向きで、裏付けもない。
   - 紙文化の継承、リスク回避、社内事情、和文フォントの技術制約といった複合要因の説明のほうが妥当。いずれも定量的な検証はない。
9. **Z型・F型の普遍性**
   - 定番の知識として広く流通している。
   - 一方、アイトラッキングでは条件によって効き方が変わり、配置が配色より優先されるという結果が出ている。
   - スマホ縦1カラムでは適用範囲が限られる。
10. **BtoBでの「青＝信頼」と差別化（追補）**
    - 青は定番だが、競合と同化しやすい。
    - コーポレートカラーとの一貫性を取るか、業界の慣習を取るかは判断が分かれる。
    - フォーム一体型のファーストビューも、「CV直結」と「検討初期の訪問者に押しつけ感」でトレードオフがある。

---

## 出典一覧

### 配色・CTA
- https://jp.ext.hp.com/techdevice/technologysc/creator_018/
- https://www.thenewslens.com/article/70718
- https://g-hill.jp/lp/4940/
- https://rdlp.jp/lp-article/183/
- https://rdlp.jp/lp-article/79134/
- https://rdlp.jp/lp-article/200317/
- https://pc.watch.impress.co.jp/docs/release/atpress/2154964.html
- https://ferret-plus.com/14782
- https://nsgraphics.jp/lp-color-scheme/
- https://lp-web.com/blog/beauty-clinic-lp/
- https://lp.tasky-ai.com/blog/ad-color-scheme
- https://www.webgaku.jp/column-detail/4be9c8ff-18d4-4fa9-a9fb-9ed0582c55f0
- https://naoq.net/cta-button-color/
- https://zero-s.jp/labo/?p=10926
- https://swipekit.link/lp/cta-button/
- https://sts-d.com/blog/web-asset/lpo/lp-cta-optimization-guide/
- https://willcloud.jp/blog/form/how-to-create-effective-cta-button/
- https://cxl.com/blog/which-color-converts-the-best/
- https://mida.so/change-types/cta-color
- https://blog.hubspot.com/marketing/ab-testing-ctas
- https://www.cross-m.co.jp/column/digital_marketing/dmc20231212

### タイポグラフィ
- https://rdlp.jp/qa/lp-font-size-lineheight-0219
- https://rdlp.jp/qa/smartphone-lp-ui-size-0436
- https://rdlp.jp/lp-article/200271/
- https://sts-d.com/blog/web-asset/lp-production/mobile-first-lp-design/
- https://withcode.tech/media/webdesign-fontsize-optimization-description/
- https://omniweb.jp/74-2/
- https://ririan-dsn.com/archives/872
- https://brainy.ink/paper/mobile-font-size/ja
- https://nextage-tech.com/blog/2026/05/26/post-6573/
- https://naoq.net/line-height-length-typography/
- https://withcode.tech/media/css-line-height-letter-spacing/
- https://www.remedia.co.jp/blog/posts/2023-05-web-typography/
- https://www.kumifont.com/article/letter-spacing-japanese
- https://wunderstand.net/379/
- https://sakitoo.com/letter-spacing-keisan/
- https://www.hpbuild.net/blog/css/2025-12-21-css-letter-spacing
- https://ics.media/en/entry/14087/
- https://lists.w3.org/Archives/Public/public-i18n-japanese/2023JanMar/0004.html
- https://github.com/w3c/jlreq-d/discussions/110
- https://www.benchmarkemail.com/jp/blog/blogsgood_text_email_for_smart_phone/
- https://diamond.jp/articles/-/330098
- https://www.brother.co.jp/product/printer/home/magazine/kiji65/
- https://rdlp.jp/lp-article/70111/
- https://l-works.design/blog/jump-rate/
- https://webdesign-mame.com/design-basics/jump-rate/
- https://mo-no.design/blog/article/jumps/
- https://envision-inc.jp/insights/column20
- https://ics.media/entry/250718/
- https://zenn.dev/tak_dcxi/articles/588fbc205251043dc357
- https://vhcinfo.org/post-5846/
- https://www.r-jc.jp/news-blog/2454/
- https://notes.ideamans.com/posts/2026/japanese-webfont-optimization.html
- https://qiita.com/miyanaga/items/27c50ff9b53a799d05a8
- https://hasegawahiroshi.jp/4659
- https://webtan.impress.co.jp/u/2014/10/31/18576
- https://www.fujifilm.com/fb/ja/support/colorprint/howto/design/seminar-05
- https://www.benchmarkemail.com/jp/blog/how-to-choose-a-font-for-your-news-letter/
- https://www.adobe.com/jp/creativecloud/roc/blog/design/web-fonts.html
- https://atmarkit.itmedia.co.jp/ait/articles/2008/13/news003.html
- https://rdlp.jp/qa/lp-emphasis-expression-0223
- https://x-buzz.co.jp/lp/blog-lp/8519/
- https://nsgraphics.jp/lp-font-size/
- https://www.toyobijutsu-prt.co.jp/com-design/graphic-190/
- https://note.timewitch.jp/n/ne211e34883e5

### 余白・スマホ・タップ
- https://rdlp.jp/lp-article/41607/
- https://rdlp.jp/lp-article/200111/
- https://soreiine.jp/magazine/design/smartphone-design-size-2026/
- https://lab.tryhatch.co.jp/lp/smartphon/
- https://swipekit.link/lp/smartphon/
- http://swipe-lp-builder.net/
- https://blog.hubspot.jp/website/landing-page-smartphone
- https://withcode.tech/media/web-design-multiples-of-8/
- https://rkpg.net/web-design-whitespace/
- https://note.com/sui_pro/n/ndf1f8cefd36b
- https://note.com/takerc/n/nfee75a2d4708
- https://fastcoding.jp/blog/all/html-css/css-spacing-design/
- https://shimizu-create.com/2024/04/4299/
- https://web.dev/articles/accessible-tap-targets?hl=ja
- https://developer.chrome.com/docs/lighthouse/seo/tap-targets?hl=ja

### 画像・視線・装飾
- https://neu-brains.co.jp/neuro-plus/information/column/2317/
- https://anagrams.jp/blog/visual-guidance/
- https://anagrams.jp/blog/lp-firstview-7-tips/
- https://www.glad-cube.com/blog/?p=61643
- https://rdlp.jp/lp-article/41604/
- https://note.com/serene_ram573/n/nc5d6a7e816c6
- https://vrz-design.com/eye-tracking-psychology-design/
- https://www.faxdmya.com/saleswords/eyeflow
- https://blog.acworks.co.jp/lp-image-selection-guide/
- https://rdbnr.jp/article/59
- https://www.mktg-support.co.jp/lp-image/
- https://undergraffiti.com/insights/brand-visual-selection-three-layers
- https://squadbeyond.com/blog/widget_introduction_2/
- https://leango.co.jp/dejam/blog/article0375/
- https://squadbeyond.com/blog/kijilp_sakusei/
- https://article-pro.com/column/article-design/article-lp-design/

### 実装形式・速度
- https://www.sungrove.co.jp/lp-attracting-customers/
- https://developers.google.com/search/docs/advanced/guidelines/google-images?hl=ja
- https://web.dev/articles/choose-the-right-image-format?hl=ja
- https://squadbeyond.com/blog/lp_hyoujisokudo/
- https://x-buzz.co.jp/lp/blog-lp/16034/
- https://notes.ideamans.com/posts/2026/lcp-image-priority-loading.html
- https://e-pace.co.jp/column/lp-improvement/
- https://ja.wix.com/blog/2023/02/what-is-web-font/
- https://netshop.impress.co.jp/node/14474

### ファーストビュー・LPの長さ・トンマナ・情報量
- https://webtan.impress.co.jp/n/2019/10/28/34329
- https://ecnomikata.com/ecnews/24023/
- https://ecnomikata.com/column/36458/
- https://markezine.jp/article/detail/60433
- https://www.kwm.co.jp/blog/tone-and-manner/
- https://webtan.impress.co.jp/e/2021/06/23/40364
- https://www.lycbiz.com/jp/column/yahoo-ads/marketing/what-is-tone_manner/
- https://speakerdeck.com/i35_267/web-desin-marketing
- https://news.livedoor.com/article/detail/23282128/
- https://www.s-bokan.com/blog/post-43034/
- https://galactus.co.jp/blog/japanese-website-information-density/
- https://note.com/tishow/n/n550e4f5e971e
- https://note.com/hiradairaheipei/n/n37741f67f91f
- https://replware.substack.com/p/context

### PC・BtoB追補（8章）
- https://gs.statcounter.com/screen-resolution-stats/desktop/japan
- https://gs.statcounter.com/screen-resolution-stats/desktop-tablet-console/japan
- https://wacul-ai.com/blog/access-analysis/lp-fastreview/
- https://note.com/wacul/n/naa1009fb9614
- https://spirits-ltd.com/media/lp-first-view/
- https://swipekit.link/lp/first-view/
- https://lab.tryhatch.co.jp/lp/first-view/
- https://stock-sun.com/column/lp-first-view/
- https://monochrome17.com/webdesign/web-design-strory07/
- https://shakou-inc.co.jp/lp/btob-lp-create/
- https://renue.co.jp/posts/btob-landing-page-creation-high-cvr-structure-design-guide
- https://dmcj.jp/list/lp/lp-btob-create/
- https://stock-sun.com/column/btob-company-lp/
- https://x-buzz.co.jp/lp/blog-lp/3975/
- https://semuis.jp/btob-landing-page/
- https://local-mp.co.jp/media/columns/btob-lp-design/
- https://studio-goro.com/column/knowledge/btob_lp
- https://cdn.woobox.com/articles/mobile-landing-page-optimization
- https://itto-create.co.jp/column/koukoku-sikisai_sinrigaku/
- https://the-bridge.jp/homepage-color-impression/
- https://ddm-cosmo.com/hp_column/22509/
- https://coosy.co.jp/blog/corporate-site-color/
- https://g-hill.jp/homepage/5260/
- https://web-tantou.com/article/article16/
- https://wedesignlandingpages.com/blog/saas-lp-no-product-screenshot
- https://www.geo-code.co.jp/webdev/mag/saas-landing-page-basics/
- https://local-mp.co.jp/media/columns/saas-lp-design/
- https://flagout.co.jp/btob-saas-lp-design/
- https://grill.co.jp/marketing-log/10054/
- https://nocoderi.co.jp/2025/05/01/
