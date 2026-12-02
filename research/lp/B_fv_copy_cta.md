# B. ファーストビュー・キャッチコピー・CTA 調査メモ（日本国内LP）

- 調査日: 2026-12-02
- 方法: WebSearch（国内LP制作会社・LPO/ABテストツールベンダー・マーケ系メディア・消費者庁資料）。
- 制約: この環境ではWebFetchで本文を取得できなかった（stock-sun.com、mieru-ca.com、sienca.jp、businesslawyers.jp などがネットワーク設定で許可されていない）。そのため本文の確認は検索結果の抜粋までに限られる。数値は「どのソースが言っているか」を明記し、一次データを確認できていないものはその旨を書いた。
- 根拠の強さの区分:
  - **データあり**: 公的調査、または条件付きで数値を公開しているABテスト事例
  - **複数ソースの定説**: 3社以上の国内ソースが同じ主張をしているが、実験データはない
  - **経験則・俗説**: 単一ソースのみ、出典不明の数値、または孫引き

---

## 1. ファーストビュー（FV）

### 1-1. FVの役割と離脱率の目安
- 原則: FVは「自分に関係があるか」「何が得られるか」を数秒で判断させる場所。ここで関心を引けないとスクロールされない。
- 具体ルール/数値:
  - 「FVで約7割が離脱」「ユーザーは3秒で判断する」は国内記事で非常によく使われるが、**出典が明確でないと指摘する記事もある**（swipekit / tryhatch 系の解説）。
  - 「LPの直帰率は70%以上、コーポレートサイトは40〜60%」とする説（pantograph）と、「直帰率は40%以下が理想」とする記事がある。LPは1ページで完結するため、フォーム送信や電話タップも直帰として計上されることがある。
  - 表示速度: 「3秒以上かかると53%が離脱（Google調査として引用）」「3秒で32%、5秒で90%」などが引用されるが、どれも孫引きで一次資料は確認していない。
- なぜ効くか: 注意資源は限られており、最初の画面で関連性を判断できないとスクロールのコスト（労力）が上回る。
- 根拠の強さ: 「FVが最重要」は**複数ソースの定説**。「7割」「3秒」という数値は**経験則・俗説**（一次データ未確認）。
- 出典:
  - https://lab.tryhatch.co.jp/lp/first-view/
  - https://swipekit.link/lp/first-view/
  - https://pantograph.co.jp/blog/uiux/firstview_design.html
  - https://lismotech.co.jp/knowledge/first-view-design/
  - https://acqua-weboffice.com/lp-production/lp-first-view-design-5-principles/
  - https://stock-sun.com/column/lp-first-view/
- 例外・注意: 「7割」は自社の目標値として使わないこと。GA4のスクロール率（例: 25%地点の到達率）、エンゲージメント率、ヒートマップの離脱ラインで自社のベースラインを測る方が確実。

### 1-2. FVの構成要素
- 原則: FVの核は **キャッチコピー（メイン＋サブ）／メインビジュアル／CTA** の3つ。これに **権威付け（実績・No.1・導入社数）** と **オファー（初回価格・無料など）** を加えて「4〜5要素」とする整理もある。
- 具体ルール/数値:
  - メインコピーは「どんな悩みが解決するか」を一言で言い切る。社内用語は使わない（StockSun）。
  - サブコピーはメインを補足し、具体的な価値・特徴・対象者を示す。
  - 要素を絞る。カルーセル（スライダー）は非推奨（StockSun）。
  - 推奨サイズの目安（StockSun）: PCは幅1000〜1200px・高さ550〜650px、スマホは幅350〜365px・高さ600〜650px。CTAまたはオファーがこの範囲に収まるように設計する。
- なぜ効くか: 「誰向けか → 何が得られるか → なぜ信じてよいか → 何をすればよいか」を1画面で完結させると、判断に必要な情報がそろう。
- 根拠の強さ: 3要素は**複数ソースの定説**（StockSun、Canva、Sienca、Xserver、ミエルカなど）。権威付けをFVの独立要素とする扱いは、検索した範囲では明示が少なく**経験則**（実務ではよく見られる）。
- 出典:
  - https://stock-sun.com/column/lp-first-view/
  - https://www.canva.com/ja_jp/learn/what-is-first-view/
  - https://sienca.jp/?p=30580
  - https://www.xserver.ne.jp/bizhp/first-view/
  - https://swipekit.link/lp/first-view/
- 例外・注意: 高単価・検討期間の長いBtoB商材では、FVでCVを迫るより「資料DL」「事例を見る」など軽いCTAの方が合う場合がある（主従を付けた2CTAにする）。

### 1-3. メインビジュアル
- 原則: ターゲットが「自分ごと」と感じられる人物・利用シーン、または使った後の状態（ベネフィット）を見せる。
- 具体ルール/数値（ABテスト事例）:
  - スタジオマリオ（キタムラ）: 性別ごとにメインビジュアルを出し分けて **CVR +28.9%**（DLPO公開事例）。
  - 結婚情報サイト: トップ画像を季節に合ったものに変え、キャッチに客観的な数字を入れたパターンで **CVR +140%**。画像とコピーを同時に変えたパターンが最も良かった（ferret）。
- なぜ効くか: 自己関連付け（self-reference）と、利用後の状態を想像しやすくすることによる効果。
- 根拠の強さ: **データあり**（ベンダー公開事例。母数・有意性は記事上では未確認）。
- 出典:
  - https://dlpo.jp/lpo/lpo5.php
  - https://ferret-plus.com/90
- 例外・注意: 画像とコピーを同時に変えた事例では、どちらが効いたのか切り分けられない。

### 1-4. 権威付け・実績バッジ（No.1／〇万人突破／導入社数）
- 原則: 抽象的な「多くの方に」ではなく、具体的な数字（累計◯万人、導入◯社、継続率◯%）で社会的証明を示す。
- 具体ルール/数値:
  - 消費者庁の調査（2024年9月）では、No.1表示や高評価%表示が購入の意思決定に「影響する」と答えた消費者は約5割。「約85%」と紹介する民間解説もあり、設問の切り方で数値が異なる。
  - GMOリサーチ＆AIの調査では、約6割が「No.1表記が購入動機に影響する」と回答。景表法違反で摘発された企業について「今後利用しない」は約9割。
  - 「累計購入者3万人が選んだ理由」型への変更でCVRが1.4倍（TMS Partners、単一事例）。
- なぜ効くか: 社会的証明（バンドワゴン効果）と権威性。不確実な状況では、多数派や第三者の評価を判断の手がかりにする。
- 根拠の強さ: 消費者への影響は**データあり**（消費者庁・GMO調査）。CVR改善幅は**経験則**（単一事例）。
- 出典:
  - https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey/assets/representation_cms216_240926_02.pdf
  - https://webtan.impress.co.jp/n/2024/06/25/47243
  - https://www.pref.co.jp/en/knowledge/lp-cvr-improvement
  - https://tms-partners.com/media/18056-2/
  - https://raksul.com/magazine/column/catch-copy-figure-effective-way/
- 例外・注意: 効果が大きい分、違反すると信頼を失うリスクも大きい（約9割が「利用しない」）。規制は 6章を参照。数字の根拠（集計期間・対象）はバッジのすぐ近くに注記する。

---

## 2. キャッチコピー

### 2-1. ベネフィット訴求（機能よりも得られる結果）
- 原則: スペックや機能ではなく、「使うとどうなるか」「どの悩みが消えるか」を書く。
- 具体ルール/数値:
  - 借金相談サイトで、機能説明のコピーを利用者のメリットを示すコピーに替えたところ、離脱率とCVRが改善した（SiTest。数値の詳細は未確認）。
  - FVのABテストは、文言の微修正ではなく **訴求軸（機能↔ベネフィット、価格、実績、立地など）を大きく変える案から始める** よう推奨されている（MarTechLab、LeadPlus）。
  - あるツール会社の記事では「テストの73%がFVかCTAのコピー」「訴求軸の変更でCVRが2倍以上」としている（curumi。自社データで検証不能）。
- なぜ効くか: ユーザーは製品ではなく、自分の課題の解決に関心がある（ジョブ理論）。
- 根拠の強さ: **複数ソースの定説**＋一部事例。
- 出典:
  - https://sitest.jp/blog/?p=16593
  - https://martechlab.gaprise.jp/archives/optimizely/18069/
  - https://www.leadplus.co.jp/blog/lp-ab-test-method
  - https://curumi.co.jp/blog/ab-test-landing-page-optimization
- 例外・注意: 比較検討の最終段階にいるユーザー（指名検索・比較サイト経由）には、スペックや価格の訴求が勝つこともある。流入元ごとにFVを出し分ける前提で考える。

### 2-2. 数字を入れる型
- 原則: 「多くの」「すぐに」を具体的な数字に置き換える（例: 年間126万人、最短3分、93%が継続）。
- 具体ルール/数値: 結婚情報サイトの事例では、数字入りのコピーと画像の変更で CVR +140%（1-3参照）。数字入りのコピーで CVR 1.4倍（TMS Partners）。
- なぜ効くか: 具体性があると主観的な感想が客観的な根拠に見え、記憶にも残りやすい。数字は文字列の中で目を引く（視認性）。
- 根拠の強さ: **複数ソースの定説**（ラクスル、GMO TECH、Grill、TMS Partners）。CVRの数値は単一事例。
- 出典:
  - https://raksul.com/magazine/column/catch-copy-figure-effective-way/
  - https://gmotech.jp/semlabo/webmarketing/blog/how-to-make-slogan/
  - https://grill.co.jp/marketing-log/3088/
  - https://tms-partners.com/media/18056-2/
- 例外・注意: 根拠のない数字は景表法上の優良誤認のリスクがある。根拠を併記すること（GMO TECH、ラクスル）。

### 2-3. その他の型（ターゲットの呼びかけ・問題提起・限定性・比較）
- 原則: 「〇〇でお悩みの40代の方へ」のようにターゲットを呼びかけて自分ごと化する型。ほかに問題解決型、緊急性・限定性型、比較・競合訴求型、感情訴求型がある。
- 具体ルール/数値: 技術評論社の書籍サンプルでは、LPのキャッチコピーを5つの型（利益訴求、感情訴求、問題解決、緊急性・限定性訴求、比較・競合訴求）に分類している。「13文字以内」などの文字数ルールは、今回の調査範囲では根拠のあるソースを確認できなかった。
- なぜ効くか: 呼びかけはカクテルパーティー効果（自分に関係する情報に注意が向く）。限定性は希少性の原理。
- 根拠の強さ: 型の分類は**複数ソースの定説**。文字数ルールは**経験則・俗説**。
- 出典:
  - https://gihyo.jp/assets/files/book/2023/978-4-297-13489-1/9784297134891-01.pdf
  - https://simplique.jp/lp-catchcopy-examples/
  - https://spc-jpn.co.jp/blog/663/
- 例外・注意: 「期間限定」「残りわずか」は、実態がなければ有利誤認（景表法）にあたる。カウントダウンタイマーを毎回リセットする手法はダークパターンとして批判されている。

---

## 3. CTAボタン設計

### 3-1. 文言（ボタンラベル）
- 原則: 「送信」「申し込む」のような手続きを表す言葉ではなく、**得られるものと行動** を書く（例:「無料で診断結果を見る」「0円で登録」）。
- 具体ルール/数値（マイクロコピー.org などの事例集。多くは海外事例の紹介）:
  - HighRise: 「無料」を外して具体的な文言にしたところ、CVR +9.52%（見出しでは「200%」と煽っている）。
  - Empire Flippers: ボタンのマイクロコピーの変更だけで CVR +33.1%。
  - au PAYカード LP: 「最大10,000ポイントもらえる カンタン申し込み」のように、特典と手軽さをボタンに入れた案を比較。
  - ECサイトA社: ボタン文言の変更で2週間でCVR 1.8倍（KOHIMOTO LABO。詳細条件は不明）。
  - 「色より文言の方がCTRへの影響が大きい」（data-push ほか）。
- なぜ効くか: ボタンを押した後に何が起こるかが分からない不安を減らし、得られる成果を最後にもう一度示すことになる。
- 根拠の強さ: **データあり**（公開事例。ただし多くは海外の事例を孫引きしたもの）＋**複数ソースの定説**。
- 出典:
  - https://microcopy.org/case_studies/abtest-highrise/
  - https://microcopy.org/case_studies/cvr33-cta/
  - https://microcopy.org/case_studies/aupay-abtest/
  - https://kohimoto.com/labo/web/system/18681/
  - https://service.data-push.jp/media/column/click-cta/
  - https://kaizenplatform.com/contents/cta-button
- 例外・注意: 「無料」は万能ではない。安っぽく見えたり、質の低いリードが増えたりすることがある（HighRiseの事例は「無料」を外して勝った例）。

### 3-2. マイクロコピー（ボタン周辺）
- 原則: ボタンの上下に、不安を解消する短い文を置く（例:「最短60秒で完了」「クレジットカード登録不要」「いつでも解約OK」「しつこい営業はしません」）。
- 具体ルール/数値: 「時効10年」と「簡単10秒」のポップアップ比較など、所要時間やリスクの低さを伝えるマイクロコピーの事例がある。CVR +29.8% の中小企業の事例（microcopy.org）。ContentsquareはCTAの直前にサポートテキストを置くことを推奨している。
- なぜ効くか: 行動直前に生まれる摩擦（時間・お金・営業への不安）を取り除く。
- 根拠の強さ: **複数ソースの定説**＋事例。
- 出典:
  - https://microcopy.org/case_studies/buttonpopuap-abtest/
  - https://microcopy.org/case_studies/plain_clicktrigger/
  - https://contentsquare.com/ja-ja/blog/cta-best-practices/
- 例外・注意: 「いつでも解約OK」などは、特商法（定期購入）の表示や実際の解約導線と一致させること。

### 3-3. 色
- 原則: **「何色が良いか」ではなく「背景・周囲の色とのコントラストで目立つか」**。ブランド色との関係で決める。
- 具体ルール/数値:
  - 「緑→赤でCVR +21%」（米Performable社）は国内記事で最もよく引用される事例だが、海外事例の孫引き。
  - 逆に「赤→緑」で改善した事例もある（BtoBコンサル会社）。
  - 「色だけでCVRが大きく動くことは少ない」（data-push）。
- なぜ効くか: フォン・レストルフ効果（孤立効果）。周囲と違うものが目立つ。
- 根拠の強さ: 「コントラストが重要」は**複数ソースの定説**。「赤が最強」は**経験則・俗説**（結果が逆の事例があり、再現性がない）。
- 出典:
  - https://sitest.jp/blog/?p=19709
  - https://www.maxmouse.co.jp/tips/2021/0611/
  - https://apollo-optimize.com/blog/case-abtest-cta/
  - https://mouseflow-jp.com/abtest-10-cta-color/
  - https://service.data-push.jp/media/column/click-cta/
- 例外・注意: 国内の通販LPでは、オレンジ・赤・緑のグラデーションに立体感を付けたボタンが定番になっている。これは業界の慣習であり、データで裏付けられた最適解ではない。

### 3-4. 形・サイズ（タップ領域）
- 原則: 押せることが一目で分かる形（角丸・影・矢印アイコン）。スマホでは十分なタップ領域を確保する。
- 具体ルール/数値:
  - タップ領域: Google（web.dev）は約48×48 CSS px、隣接要素との間隔は約8px。iOSは44pt、Androidは48dp。WCAG 2.2 AAは24×24 px（最低限）、WCAG 2.1 AAAは44×44 px。主要なCTAは高さ48〜56pxが目安（海外ベンダー記事）。
  - 角丸: 一般的に4〜8px（start-link）。角丸と直角の比較では、B2Cは角丸が平均19%勝ち、B2Bは直角が平均15%勝ったというまとめ（data-push。出典不明）。曲線的なCTAがCTRを高めたとする論文紹介（16実験、note）。丸型が角丸型より有意にクリックされやすかったという360人アンケート（imaconnect）。
  - スマホでは画面幅いっぱい（左右に余白）のボタンが一般的。
- なぜ効くか: アフォーダンス（押せそうに見えること）と、フィッツの法則（大きく近いものほど速く正確に押せる）。
- 根拠の強さ: タップ領域は**データあり／公式ガイドライン**。形状の効果は**経験則**（結果がまちまち）。
- 出典:
  - https://web.dev/articles/accessible-tap-targets?hl=ja
  - https://shopify.dev/docs/storefronts/themes/best-practices/performance/increase-tap-target-size
  - https://start-link.jp/hubspot-ai/website-cro/cta-design-click-rate-3x
  - https://service.data-push.jp/media/column/click-cta/
  - https://note.com/satoshi_konno971/n/n7b93ad6dd8e1
  - https://imaconnect.jp/media/ima8/
- 例外・注意: タップ領域の数値は規格によって異なる。どの規格（WCAG 2.1 AAA／2.2 AA／Material Design）に準拠するかを先に決めておく。

### 3-5. 配置・数
- 原則: **FV・中間（コンテンツの区切りごと）・末尾** の複数箇所に置く。同じページの中では主要CTAを1つに絞り、補助CTA（資料DL・LINE・電話）は小さく淡く（ゴーストボタンなど）して主従を付ける。
- 具体ルール/数値:
  - 「何個が最適か」という数値の根拠は見つからなかった（Contentsquare、Zoho、StockSun、MarkeZine を確認）。実務では「説得のブロックを1つ読み終えたらCTA」が多く、長尺の通販LPでは5〜10箇所もある（これは経験則）。
  - Vodafone: CTAボタンを上に移動して CVR +19%（95%信頼）。
- なぜ効くか: 購入を決めるタイミングは人によって違う。どこで決めてもすぐ行動できるようにする（摩擦を減らす）。
- 根拠の強さ: 複数配置は**複数ソースの定説**。個数は**経験則**。
- 出典:
  - https://contentsquare.com/ja-ja/blog/cta-best-practices/
  - https://www.zoho.com/academy/cta-buttons/best-practices-for-cta-placement.html
  - https://markezine.jp/article/detail/49050
  - https://microcopy.org/case_studies/abtest-vodafone/
  - https://dlpo.jp/blog/gtt-cta-button-location.php
- 例外・注意: 種類の違うCTAを横に並べると、選択肢が多すぎて選べなくなる（ヒックの法則）。

### 3-6. 追従CTA（フローティング／固定フッター）・親指ゾーン
- 原則: スマホでは、親指が届きやすい **画面下部** にCTAを固定（スティッキー）して、常に見える状態にするのが定番。
- 具体ルール/数値:
  - ガリバー: スクロールで見えなくなるCTAを追従型に変えて改善（KAIZEN PLATFORM系の事例紹介）。
  - 「フッター固定でCTR +60%、CVR +35%」（TETORIのレポートとしてブログに引用）、「スマホ比率が高いサイトで追従CTAによりCVR +30%」――どちらも**一次データ未確認**。
  - **逆の事例**: 追従ボタンを外したらCVRが約20%改善した（イメージウェーブ）。原因は、Safariで2回タップしないと反応しなかったこと、ページ内のボタンと重なっていたこと。
- なぜ効くか: 意思決定した瞬間にすぐ押せる（摩擦の除去）。親指が届く範囲は操作の負荷が低い。
- 根拠の強さ: 「下部固定が定番」は**複数ソースの定説**。効果の大きさは**経験則**。プラスとマイナスの事例が両方ある。
- 出典:
  - https://squadbeyond.com/blog/tsuijyu_button/
  - https://kaizenplatform.com/contents/cta-button
  - https://blog.imagewave.jp/post-3146
  - https://sienca.jp/blog/cro/sp-lpo
  - https://stock-sun.com/column/smartphone-site-lpo/
- 例外・注意: 本文を隠す、ページ内のCTAやフォームと重なる、FVのCTAと同時に表示されて二重になる、といった問題は逆効果になる。FVを過ぎてから表示し、フォームに近づいたら隠す制御が推奨される。実装後は実機（iOS Safari）で検証する。

---

## 4. オファー設計（初回割引・無料・返金保証）

### 4-1. オファーの種類と役割
- 原則: オファー＝取引条件の提示（初回限定割引、無料お試し、無料サンプル、全額返金保証、特典）。商品の価値そのものとは別に「今申し込む理由」と「失敗しても損しない保証」を与える。FVに入れるのが通販LPの定石。
- 具体ルール/数値:
  - 美容・D2Cでは「初回割引＋全額返金保証」の組み合わせが定番。「実際の返金率は数%以下なので、CVR向上効果に比べてコストは小さい」（squadbeyond。実測データの提示はない）。
  - 返金保証や初回割引単体の、CVR倍率を伴う国内ABテスト事例は今回の検索では見つからなかった。
  - 評価指標はCVRだけでなく、平均注文額（AOV）、継続率、LTVも見る（issoh）。
- なぜ効くか: 損失回避（プロスペクト理論）。リスクの引き受け手が売り手に移ることで、知覚リスクが下がる。限定性は希少性の原理。
- 根拠の強さ: **複数ソースの定説**。効果の大きさは**未確認**。
- 出典:
  - https://addness.co.jp/media/marketing-offer
  - https://squadbeyond.com/blog/purchase_offer/
  - https://www.issoh.co.jp/column/details/4736
- 例外・注意: 初回割引で獲得したCVは、継続率・LTVが下がりやすい（CPA最適化とLTVはトレードオフ）。返金保証は条件（期間・開封済み可否・初回のみ）を明示しないと、有利誤認やトラブルの原因になる。

### 4-2. 定期購入・「初回無料」と特商法
- 原則: 定期購入が条件となる「初回◯円」「初回無料」は、総額・回数の縛り・解約条件を分かりやすく表示する。
- 具体ルール/数値: 2022年6月1日施行の改正特商法で、最終確認画面（申込みを確定する直前の画面）に注文内容（分量、支払総額、期間、解約条件など）を表示することが義務化された。消費者を誤認させる表示も禁止。
- なぜ効くか（規制の背景）: 「初回だけ安い」と誤認させる詐欺的な定期購入商法の相談が急増したため。
- 根拠の強さ: **法令（一次情報は消費者庁の特商法ガイドで確認すること）**。
- 出典:
  - https://www.kokusen.go.jp/news/data/n-20220609_1.html
  - https://netshop.impress.co.jp/node/9750
  - https://webtan.impress.co.jp/n/2022/05/10/42652
- 例外・注意: LPのFVで「初回0円」を大きく見せ、定期の条件を小さく書くと、打消し表示が不十分と判断されるリスクがある。

---

## 5. ABテスト運用上の目安
- 原則: 1回のテストで変える要素は1つ（多変量テストを除く）。統計的有意性を確保してから判断する。
- 具体ルール/数値:
  - CVR 2.0% のページで相対20%の改善（2.0→2.4%）を検出するには、各群約21,100セッションが必要。週2,000セッションなら約5か月かかる（StartLink）。
  - 目安は各パターン200クリック以上、2週間以上、95%信頼（start-link）。
  - 流入が少ない場合は、文言の微修正より大きな差が期待できる案（訴求軸の変更）や、CV手前の指標（CTR）で判断する。
- 根拠の強さ: **データあり（統計的な計算）**。
- 出典:
  - https://start-link.jp/hubspot-ai/btob-marketing/website-cro/ab-test-complete-guide
  - https://start-link.jp/hubspot-ai/website-cro/cta-design-click-rate-3x
  - https://tms-partners.com/media/18056-2/
- 例外・注意: 他社の成功施策をそのまま移植してCVRが下がった例や、複数要素を同時に変えて原因を特定できなかった例も報告されている（curumi）。

---

## 6. No.1表記・強調表示の規制動向

### 6-1. 消費者庁「No.1表示に関する実態調査報告書」（2024年9月26日）
- 原則: No.1表示には **客観的な調査に基づく合理的な根拠** が必要。主観評価（顧客満足度など）を指標にする場合は、次の4要件を満たすこと。①比較対象の商品等が適切に選ばれている、②調査対象者が適切に選ばれている（実際の利用者か）、③調査が公平な方法で行われている、④表示内容と調査結果が適切に対応している。
- 具体ルール/数値:
  - 広告物から368サンプルを収集。消費者1,000人へのアンケート（2024年8月1〜9日）と、広告主15社へのヒアリングを実施。
  - 4割を超える消費者が「実際の利用者に調査している」と思っており、「顧客満足度No.1」「人気No.1」ではその割合が5割を超える。
  - **イメージ調査**（サイトのリンクを並べ、使ったことのない人に「満足度が高そうなもの」を選ばせる調査）を根拠にした「満足度No.1」は、客観的な調査とはいえない。注記を付けても、表示内容と調査結果が対応しているとは認められない。
  - 自社の選択肢を上位に固定するなど、有利になるように設計した調査はNG。
  - 「医師の90%が推奨」型の高評価%表示も同じ考え方で対象になる。
  - 調査会社に依頼したことは免責理由にならない。表示の責任は広告主が負う。
- 執行状況: 令和5年度（2023年度）の措置命令44件のうち13件がNo.1表示関連（民間解説。件数の記述は記事によって多少異なる）。2024年3月には、オンライン家庭教師事業者に約6,346万円の課徴金納付命令が出たと報じられている。2024年10月1日施行の改正景表法で、悪質な優良誤認・有利誤認に直罰（100万円以下の罰金）が新設された。
- なぜ重要か: No.1表示は消費者の判断に大きく影響するため、そのぶん誤認させたときの不当性も大きいと評価される。
- 根拠の強さ: **データあり（公的調査・法令）**。
- 出典:
  - https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey/assets/representation_cms216_240926_02.pdf
  - https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey/assets/representation_cms216_240926_03.pdf
  - https://netshop.impress.co.jp/node/12962
  - https://www.nagashima.com/publications/publication20241004-1/
  - https://www.jmra-net.or.jp/activities/trend/domestic/20241119.html
  - https://www.gojo-partners.com/column-ps/5375/
  - https://www.corporate-legal.jp/news/5856
  - https://gmo-research.ai/research-column/number-one
- 例外・注意（実務対応）: 実際の利用者を対象に、競合を公平に選んだ調査を自社で設計し、No.1の近くに調査機関・調査期間・対象・比較対象を明記する。根拠を出せない場合は、No.1の代わりに「実数（累計◯件）」や「実名のお客様の声」で社会的証明をする方が安全（koepost などが代替策として推奨）。

### 6-2. ステマ規制（2023年10月1日施行）
- 原則: 事業者が内容の決定に関与した口コミ・インフルエンサー投稿を、第三者の自発的な声のように見せると違反になる。LPに転載するお客様の声・SNS投稿も対象になりうる。
- 具体ルール/数値: 「広告」「PR」であることを明示する。施行前に公開した投稿も対象になりうるという指摘がある。消費者庁は2023年10月2日から情報提供フォームを設けている。
- 根拠の強さ: **法令**。
- 出典:
  - https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing
  - https://www.advertimes.com/20231204/article440236/
  - https://netshop.impress.co.jp/node/11429
- 例外・注意: FVに置く「インフルエンサー愛用」バッジや、口コミの抜粋をメインコピーにする場合は特に注意する。

---

## 主要な矛盾・論争点

1. **「FVで7割離脱」「3秒ルール」の真偽**: 国内記事の大多数が定説として使っているが、一次データにたどり着けず、出典不明だと自ら注記する記事もある。設計方針（FVを最重要視する）は妥当だが、数値は自社の計測に置き換えるべき。
2. **CTAの色（赤 vs 緑）**: 「緑→赤で+21%」と「赤→緑で改善」の両方の事例がある。結論は「色の絶対値ではなくコントラスト」で、複数ソースがおおむね一致している。
3. **「無料」という文言の効果**: 「0円で登録」のように無料を前に出すのが良いとする主張と、「無料」を外して改善した事例（HighRise）が対立する。商材や想定する客層によって変わる。
4. **追従CTAは効果があるか**: 「CVR +30〜35%」とする引用と、「外したらCVR約20%改善」の事例がある。効果は実装品質（重なり・iOSでの挙動・表示タイミング）しだい。
5. **角丸 vs 直角**: B2Cは角丸、B2Bは直角が勝ったとするまとめがある一方、丸型の方が優位とする調査もあり、一般化はできない。
6. **No.1表示の扱い**: マーケティング上の効果（購入判断に約5割〜8割強が影響）と、法的リスクのトレードオフ。2024年の報告書以降、「イメージ調査型のNo.1」は事実上使えない。民間解説では「満足度No.1の大半が違法」などの強い表現も見られるが、これは調査会社の宣伝を兼ねた主張なので割り引いて読む。
7. **初回割引の是非**: CVRは上がるが継続率・LTVは下がりうる。CPAを重視するかLTVを重視するかで評価が分かれる。
8. **事例数値の信頼性全般**: 国内のABテスト事例の多くは、ベンダーの宣伝か海外事例の孫引きで、母数・期間・有意性が書かれていないことが多い。「DLPO・KAIZENなどツールベンダーの公開事例」と「ブログの二次引用」は分けて扱う必要がある。

---

## 出典一覧

**公的機関・法令**
- 消費者庁「No.1表示に関する実態調査報告書」（2024/9/26）: https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey/assets/representation_cms216_240926_02.pdf
- 同 概要: https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey/assets/representation_cms216_240926_03.pdf
- 消費者庁 ステルスマーケティング: https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing
- 国民生活センター（改正特商法）: https://www.kokusen.go.jp/news/data/n-20220609_1.html
- web.dev タップターゲット: https://web.dev/articles/accessible-tap-targets?hl=ja

**法律事務所・業界団体・報道**
- 長島・大野・常松: https://www.nagashima.com/publications/publication20241004-1/
- 日本マーケティング・リサーチ協会: https://www.jmra-net.or.jp/activities/trend/domestic/20241119.html
- ネットショップ担当者フォーラム: https://netshop.impress.co.jp/node/12962 / https://netshop.impress.co.jp/node/9750 / https://netshop.impress.co.jp/node/11429
- Web担当者フォーラム: https://webtan.impress.co.jp/n/2024/06/25/47243 / https://webtan.impress.co.jp/n/2022/05/10/42652
- 企業法務ナビ: https://www.corporate-legal.jp/news/5856
- 宣伝会議 AdverTimes: https://www.advertimes.com/20231204/article440236/
- GMOリサーチ＆AI: https://gmo-research.ai/research-column/number-one
- 五常パートナーズ: https://www.gojo-partners.com/column-ps/5375/
- MarkeZine: https://markezine.jp/article/detail/49050

**LPO/ABテストツールベンダー**
- DLPO: https://dlpo.jp/lpo/lpo5.php / https://dlpo.jp/blog/gtt-cta-button-location.php
- KAIZEN PLATFORM: https://kaizenplatform.com/contents/cta-button
- SiTest: https://sitest.jp/blog/?p=16593 / https://sitest.jp/blog/?p=19709
- Squad beyond: https://squadbeyond.com/blog/tsuijyu_button/ / https://squadbeyond.com/blog/purchase_offer/
- APOLLO Optimize: https://apollo-optimize.com/blog/case-abtest-cta/
- Mouseflow日本語: https://mouseflow-jp.com/abtest-10-cta-color/
- Contentsquare: https://contentsquare.com/ja-ja/blog/cta-best-practices/
- MarTechLab（ギャプライズ）: https://martechlab.gaprise.jp/archives/optimizely/18069/
- Sienca: https://sienca.jp/blog/cro/sp-lpo / https://sienca.jp/?p=30580

**LP制作会社・マーケ系メディア**
- StockSun: https://stock-sun.com/column/lp-first-view/ / https://stock-sun.com/column/smartphone-site-lpo/
- トライハッチ: https://lab.tryhatch.co.jp/lp/first-view/
- SwipeKit byGMO: https://swipekit.link/lp/first-view/
- パントグラフ: https://pantograph.co.jp/blog/uiux/firstview_design.html
- ferret: https://ferret-plus.com/90
- マイクロコピー.org: https://microcopy.org/case_studies/abtest-highrise/ / https://microcopy.org/case_studies/cvr33-cta/ / https://microcopy.org/case_studies/aupay-abtest/ / https://microcopy.org/case_studies/abtest-vodafone/ / https://microcopy.org/case_studies/plain_clicktrigger/ / https://microcopy.org/case_studies/buttonpopuap-abtest/
- KOHIMOTO LABO: https://kohimoto.com/labo/web/system/18681/
- data-push: https://service.data-push.jp/media/column/click-cta/
- StartLink: https://start-link.jp/hubspot-ai/btob-marketing/website-cro/ab-test-complete-guide / https://start-link.jp/hubspot-ai/website-cro/cta-design-click-rate-3x
- curumi: https://curumi.co.jp/blog/ab-test-landing-page-optimization
- LeadPlus: https://www.leadplus.co.jp/blog/lp-ab-test-method
- TMS Partners: https://tms-partners.com/media/18056-2/
- ラクスルマガジン: https://raksul.com/magazine/column/catch-copy-figure-effective-way/
- GMO TECH: https://gmotech.jp/semlabo/webmarketing/blog/how-to-make-slogan/
- Grill: https://grill.co.jp/marketing-log/3088/
- Preferred: https://www.pref.co.jp/en/knowledge/lp-cvr-improvement
- イメージウェーブ: https://blog.imagewave.jp/post-3146
- maxmouse: https://www.maxmouse.co.jp/tips/2021/0611/
- imaconnect: https://imaconnect.jp/media/ima8/
- addness: https://addness.co.jp/media/marketing-offer
- issoh: https://www.issoh.co.jp/column/details/4736
- 技術評論社（書籍サンプル）: https://gihyo.jp/assets/files/book/2023/978-4-297-13489-1/9784297134891-01.pdf
- Canva: https://www.canva.com/ja_jp/learn/what-is-first-view/
- Xserver: https://www.xserver.ne.jp/bizhp/first-view/
- Shopify Dev: https://shopify.dev/docs/storefronts/themes/best-practices/performance/increase-tap-target-size
