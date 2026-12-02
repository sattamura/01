# E. EFO・LPO・計測と改善サイクル（国内LP設計 調査メモ）

調査日: 2026-12-02 / 方法: WebSearch中心（国内ベンダー・LPO支援会社・マーケ系メディア優先、定量の一次ソースが国内に乏しい項目は海外一次ソースで補完）。

> 調査上の制約: この環境では一部ドメイン（efo.showcase-tv.com, prtimes.jp, wexal.jp 等）の本文取得がネットワーク制限でできなかった。そのため本文の数値は検索結果の要約から引用しており、**一次資料での再確認が必要な数値には「要原典確認」**と付記した。

## 全体サマリ（先に結論）

1. **国内LPの「平均CVR」「FV離脱率」「読了率」を、調査母数つきで公開している国内一次データはほぼ存在しない**。出回る「FVで7割離脱」「フォーム離脱70%」の多くは出典不明か、ベンダー自社データ。母数と時期が明示された数値は海外（Unbounce、Baymard、NN/g、Google/SOASTA）が中心。
2. EFOで最も確度が高い打ち手は「**項目を減らす**」→「**入力を代行する（住所補完・autocomplete）**」→「**エラーをその場で示す**」の順。これは国内複数ソースで一致する定説。
3. LPOの優先順位は「FV（訴求・オファー）→ CTA → コンテンツ／フォーム」が国内の定説。ただし実務的には「**到達率の落差が最大の区間から**」が正しく、固定順ではない。
4. ABテストは**事前にサンプルサイズを計算**するのが前提。CVR2%・相対20%改善の検出に各群約2万セッション必要で、中小LPでは有意差を待つのが現実的でない場合が多い。
5. 表示速度とCVRの関係は Google/SOASTA（2016）と Rakuten 24（web.dev）で**データあり**。ただし多くは相関であり、因果はA/Bで確認すべき。

---

## 1. ベンチマーク数値

### LPの平均CVR（業界・流入別）
- 原則: 「平均CVR」は業種・流入経路（指名検索／一般検索／ディスプレイ／SNS）・CV定義（購入／資料請求／無料DL）で桁が変わる。自社比較の基準は「同業種×同流入×同CV定義」でのみ使う。
- 具体ルール/数値:
  - 国内目安（出典は支援会社ブログ、母数非公開）: EC物販1〜3%、BtoB問い合わせ1〜2%（一創）。日本EC 1〜2%（StockSun）。指名キーワード10%前後、一般キーワード1〜2%（StockSun）。
  - 海外データ: Unbounce Conversion Benchmark Report 2024 = 約41,000LP・5,700万CVの**中央値6.6%**。SaaS 3.8%、金融サービス8.3%。2020年版は中央値3.2%で、版によって集計法が違うため版を跨いだ比較は不可。
- なぜ効くか: 目標設定の基準になる。ただし平均値と比べるより、自社LPの経時比較やファネル内の比較のほうが判断に使いやすい。
- 根拠の強さ: 海外＝データあり（Unbounce、母数明示）／国内＝経験則・俗説（母数非公開）
- 出典: https://www.issoh.co.jp/column/details/15417/ , https://stock-sun.com/column/cvr-benchmark-improvement-10/ , https://stock-sun.com/column/lp-listingad/ , https://unbounce.com/conversion-benchmark-report/ , https://unbounce.com/industry/methodology/ , https://www.meltwater.com/jp/blog/cvr
- 例外・注意: Unbounceの値は「Unbounceで作られたLP」のバイアスがあり、記事LP→商品LP型の国内D2C/単品通販とは構造が違う。Meltwaterの業界別表は元データの出所が確認できなかった。

### FV（ファーストビュー）離脱率・読了率
- 原則: 注意の大半はFVと次の1画面に集中する。長いLPでも後半はほとんど読まれない。
- 具体ルール/数値:
  - NN/g（2018、視線追跡）: 閲覧時間の**57%がファーストビュー内**、**74%が最初の2画面（〜2160px）**。2010年は80%。FV直下で注意が急落するパターンは2010年と同じ。
  - 国内で流通する「FVで7割離脱」は、検索した範囲では**一次データが確認できず**、LPO記事内の仮定の例えとして使われているケースがある。
  - ヒートマップの実務観察として「長いページでも最初の部分しか読まれない」（KWM）。具体値なし。
- なぜ効くか: 最初の数秒で「自分に関係があるか」を判断する（関連性判断）。FVで離脱した人には、下の要素をいくら改善しても届かない（母数の問題）。
- 根拠の強さ: NN/g＝データあり／「7割」＝経験則・俗説（出典不明）
- 出典: https://www.nngroup.com/articles/scrolling-and-attention/ , https://stock-sun.com/column/lp-first-view/ , https://www.kwm.co.jp/blog/firstview/ , https://www.issoh.co.jp/column/details/17284/
- 例外・注意: NN/gは一般Webページが対象で、広告流入の縦長LP（スマホ）に限った数値ではない。スマホの記事LPはスクロールが前提なので、FVの役割は「離脱させずにスクロールさせる」ことになる。

### 入力フォームの離脱率
- 原則: フォームまで来た人の相当数が完了しない。業種・入力負荷で差が大きいので、全業種平均ではなく同業種と比べる。
- 具体ルール/数値:
  - ショーケース（Form Assist、累計6,000件超のフォーム改善実績、2026年8月公表）: 業種別の離脱率は**約20〜70%**（最大70%）。入力項目数・審査の有無が影響し、金融・保険など入力負荷の高いフォームほど高い。住所入力補助で**CVR約16.8%改善**の事例。（要原典確認）
  - 「平均40〜50%」「6割」「50〜80%」「70%以上」は複数記事にあるが、いずれも出典が示されていない。
  - 海外: Baymard（2024）では決済フローの平均は**5.1ステップ・11.3項目**（2019年12.7→2021年11.8→減少傾向）。「決済が長い・複雑」を理由に**17%**が離脱経験あり。カート放棄率の平均は70.19%。
- なぜ効くか: 入力は「労力×不安（個人情報）」のコストで、確定直前に負荷が最大になる。
- 根拠の強さ: ショーケース・Baymard＝データあり（ベンダー自社データ）／40〜80%の各値＝経験則・俗説
- 出典: https://prtimes.jp/main/html/rd/p/000000569.000003483.html , https://efo.showcase-tv.com/column/efo/abandonment-rate , https://www.onamae.com/business/article/45263/ , https://baymard.com/research-articles/checkout-flow-average-form-fields , https://baymard.com/learn/reduce-cart-abandonment
- 例外・注意: 「離脱率」の分母定義（フォーム到達者か、入力開始者か）が出典ごとに違う。EFOツールは「直帰（触れずに離脱）」「準直帰（触れたが未入力）」「途中離脱」を分けて計測しており、比較の際は定義を揃える必要がある。

---

## 2. EFO（入力フォーム最適化）

### 項目数の削減（最優先）
- 原則: 必要ない項目を削るのが最も確実で、工数も小さい。EFOで最初にやること。
- 具体ルール/数値:
  - Baymard: 「ステップ数より**項目数**のほうがユーザビリティに大きく影響する」。
  - Expedia: 任意項目「会社名」1つを削除して**年1,200万ドル**の利益改善（同社VPの発言、二次報道）。
  - 国内記事で「15項目→5項目で完了率約160%向上」と引用されるが、元研究は確認できず（要原典確認）。
  - 国内の実務指摘: BtoBは営業部門の要望で項目が増えがち。
- なぜ効くか: 入力の手間と、個人情報を渡す不安の両方が減る。項目が少ないと見た目の負荷も小さく、入力を始めやすい。
- 根拠の強さ: 複数ソースの定説（数値はBaymard等の海外データあり）
- 出典: https://www.issoh.co.jp/column/details/17288/ , https://mieru-ca.com/heatmap/blog/efo-cvr-improve/ , https://baymard.com/research-articles/checkout-flow-average-form-fields , https://themarysue.com/expedia-12-million-field-delete , https://jinrai.co.jp/blog/contact-form-improvement/
- 例外・注意: BtoBでは項目を減らすとリードの質が下がり、営業効率が落ちることがある。CVRだけでなく商談化率・受注率まで見て判断する。紛らわしい項目（Expediaの「会社名」）は、任意であっても誤入力やエラーの原因になる。

### 必須/任意の扱い
- 原則: 必須は最小限（名前・連絡先・内容など）にする。任意項目は削除を第一に検討し、残すなら「任意」と明示する。
- 具体ルール/数値: 「すべて必須」のフォームはスマホで特に離脱の原因になる（国内支援会社）。必須項目の色付けで入力箇所を明示する機能はEFOツールの標準機能（EFO CUBE等）。電話番号の任意化に限ったA/B数値は見つからなかった。
- なぜ効くか: 必須項目が多いと「全部埋めないと進めない」という負担を感じる。任意項目は残しておくと結局入力されるため、負担の軽減は小さい。
- 根拠の強さ: 複数ソースの定説（定量は弱い）
- 出典: https://jinrai.co.jp/blog/contact-form-improvement/ , https://sienca.jp/blog/cro/efo-tool , https://www.itreview.jp/products/efo-cube/profile
- 例外・注意: 電話番号を任意にするとCVは増えても、架電型の営業では接続率が下がる。

### 入力補助（住所自動入力・autocomplete・キーボード切替・全半角自動変換）
- 原則: 入力をシステムに代行させる。項目削減の次に効く。
- 具体ルール/数値:
  - 住所補助でCVR約16.8%改善の事例（ショーケース、要原典確認）。
  - autofill利用で「フォーム入力が最大30%速くなる」（Googleの発言とされ、Cloud Four 2016経由の二次引用）。
  - web.dev: `autocomplete="email"`、`new-password`/`current-password` 等の適切な値を指定すると、ブラウザが最適な自動入力候補を出せる。
  - 国内の定番: 郵便番号→住所補完、`type="tel"`/`inputmode` で数字キーボードに切替、全角/半角の自動変換、ふりがな自動入力。
- なぜ効くか: 打鍵数が減り、入力の誤りも減る。スマホでは特に効果が大きい。
- 根拠の強さ: 複数ソースの定説（単発の数値データあり）
- 出典: https://www.issoh.co.jp/column/details/17288/ , https://web.dev/learn/forms/autofill , https://cloudfour.com/thinks/autofill-what-web-devs-should-know-but-dont/ , https://www.aspicjapan.org/asu/service/16749
- 例外・注意: `autocomplete="off"` を付けたまま放置しているフォームが多い。郵便番号補完は事業所番号や大口番号に対応しているか確認する。

### リアルタイムエラー表示・入力完了マーク
- 原則: エラーは送信後にまとめて出さず、項目ごとに入力した直後に示す。正しく入力できた項目には完了マークを付ける。
- 具体ルール/数値: Gyro-n EFOはリアルタイム入力チェック、エラーアラート、文字変換補助、ステップ形式への自動変換を提供。2018年の記事では「入力成功時にマークを出すと達成感が生まれ、途中離脱を防ぐ」とされる。効果の定量データは公開されていない。
- なぜ効くか: 送信後に複数のエラーを一度に返されると、徒労感と「どこが間違っているか分からない」ストレスで離脱する。完了マークは進捗が見えることによる動機づけになる（ゴール勾配効果）。
- 根拠の強さ: 複数ソースの定説（定量は弱い）
- 出典: https://webtan.impress.co.jp/n/2018/10/29/30837 , https://www.aspicjapan.org/asu/service/16749 , https://admina.moneyforward.com/jp/database/gyro-n-efo
- 例外・注意: 入力途中（まだ打っている最中）にエラーを出すのは逆効果。フォーカスが外れた時点（blur）で判定するのが通例。

### ステップフォーム（分割）
- 原則: 項目が多いフォーム（会員登録・申込）は複数の画面に分けると完了率が上がりやすい。メールアドレスのみのような短いフォームは1画面のままにする。
- 具体ルール/数値: HubSpotブログでは単一ステップから複数ステップにして**CV+59.2%**の1事例（条件非公開）。一方Baymardは「ステップ数より項目数が重要」としている。
- なぜ効くか: 1画面あたりの見た目の負荷が下がる。最初に答えやすい質問を置くと一貫性の原理（フット・イン・ザ・ドア）が働く。
- 根拠の強さ: 経験則（単発のベンダー事例）
- 出典: https://blog.hubspot.com/marketing/multi-step-forms , https://baymard.com/research-articles/checkout-flow-average-form-fields
- 例外・注意: 分割しても総項目数が同じなら、本質的な負荷は変わらない。進捗バーを付けずに分割すると、ゴールが見えず逆効果になることがある。

### チャットフォーム（会話型フォーム）
- 原則: 一問一答の会話形式で、1回に1項目だけ見せる。D2C単品通販や中高年向けで採用が多い。
- 具体ルール/数値: BOTCHAN EFOは「平均CVR改善率130%」と紹介。CommChatの公開事例に、中高年向けLPでCVR210%、記事LP→商品LPのチャット導線でCVR168%など。いずれもベンダーの自社公表で、比較条件やA/Bの有無は不明。
- なぜ効くか: 1回に見える負荷が最小で、人と会話しているような体験になる。答えに応じて分岐し、アップセルも差し込める。
- 根拠の強さ: 経験則（ベンダー自社データのみ）
- 出典: https://kigyolog.com/tool.php?id=2011 , https://docs.channel.io/commchat-help/ja/articles/CommChat%E6%B4%BB%E7%94%A8%E3%82%A2%E3%82%A4%E3%83%87%E3%82%A3%E3%82%A2%E9%9B%86-d68ec85f , https://mustang.vc/blog/2026/02/25/ , https://botchan.chat/wp-content/uploads/2020/11/botchan_cvrchecklist.pdf
- 例外・注意: 項目が全部見えないので「あと何問か」が分からず、項目が多いとかえって離脱しやすい。BtoBや比較検討型の商材で効果があるかは不明。

### LP一体型フォーム（フォーム一体型LP）
- 原則: LP内にフォームを埋め込み、ページ遷移をなくす。
- 具体ルール/数値: StockSunは別ページ遷移型と比べて「平均23%、優秀な事例では160%」のCVR向上と主張（母数・条件不明）。MarkeZineは「スクロールせずにCVまで一直線に進めるか」がCVRを左右し、ボタンでの遷移を挟まない埋め込みを推奨。
- なぜ効くか: ページ遷移のたびに読み込みの待ちと離脱の機会が生じる。LPで高まった購入意欲を冷まさずに入力へ進める。
- 根拠の強さ: 経験則（単一ソースの数値）
- 出典: https://stock-sun.com/column/lp-form/ , https://markezine.jp/article/detail/49050 , https://www.aspicjapan.org/asu/article/39814
- 例外・注意: フォームの計測（どこまで入力したか）が別ページ型より難しくなるので、EFOツールやイベント計測を整える必要がある。一体型への切替はA/Bで単独の効果を測る。

### 離脱防止アラート／ポップアップ
- 原則: 閉じる・戻る操作や、フォーム入力途中での離脱に、クーポン・特典・確認ダイアログを出して引き止める。
- 具体ルール/数値: LPでのCVR改善を数値で示した独立データは見つからなかった。注意点として「何度も表示する」「訪問直後に表示する」と不快感から離脱を招く。
- なぜ効くか: 損失回避（「今やめると特典を失う」）と、離脱直前に思い直すきっかけを与える。
- 根拠の強さ: 経験則・俗説
- 出典: https://lme.jp/media/system/pop-up-tool/ , https://media-radar.jp/detail34688.html , https://boxil.jp/mag/?p=25221
- 例外・注意: Googleはモバイルで本文を覆う割り込み型のインタースティシャルを推奨していない（ページ体験の観点）。「戻る」ボタンを乗っ取る実装は、ブラウザの仕様や広告媒体の審査に抵触するおそれがある。

---

## 3. LPO・ABテスト

### テストの優先順位（どこから試すか）
- 原則: CVRへの影響が大きく、通過人数が多い場所から試す。国内の定説は「FV（訴求・オファー）→ CTA → コンテンツ／フォーム」。
- 具体ルール/数値:
  - 電通デジタル: 改善ポイントは「FV・CTA・コンテンツ」の3つ。複数社の施策経験から「それ以外を直してもCVRへの影響は小さい」。
  - 一創: LPで直せる変数は「訴求（コピー・FV画像・価格／特典）」「導線（CTA位置・数・離脱防止）」「入力フォーム」の3つ。**最初に触るのは思いついた改善案ではなく、到達率の落差が最も大きい区間**。
  - 母数の論理: FVで大半が離脱しているLPで下部のボタン文言を変えても、影響を受けるのは残りの少数のみ。
  - 国内事例: FVのコピーを端的にしてCVRが上昇（ミエルカ）。
- なぜ効くか: 改善の効果量は「その要素を通過する人数×効果の大きさ」で決まる。FVは全員が通り、オファーは購買の判断そのものに効く。
- 根拠の強さ: 複数ソースの定説（改善インパクトを数値で比べたデータはない）
- 出典: https://webtan.impress.co.jp/e/2021/10/28/41817 , https://www.issoh.co.jp/column/details/17284/ , https://www.kwm.co.jp/blog/improvements-in-lpo/ , https://mieru-ca.com/heatmap/blog/cv-up-lp/
- 例外・注意: フォーム到達後の離脱が大きい場合は、EFOを先にしたほうが早く効く（フォームは購入意欲が最も高い人が集まる場所）。そもそも広告のターゲティングや商品の価格がずれている場合は、LPを直しても改善しない。

### テスト設計（サンプルサイズ・期間・有意差）
- 原則: テスト前に「ベースラインCVR・検出したい最小効果（MDE）・有意水準・検出力」を決め、必要なサンプル数を計算する。途中で結果を見て止めない。
- 具体ルール/数値:
  - 標準: 有意水準95%（α=0.05）、検出力80%。
  - 必要数の目安（MDE相対20%）: CVR2%なら各群約19,000〜21,100、CVR1%なら各群約38,000。週2,000セッションのページだと約5か月かかる試算。
  - 期間: 必要なサンプル数に達すること＋**曜日の変動を最低1周分含める**（1〜2週間以上）。「2週間」という固定ルールに統計的な根拠はない。
  - 判定: p値だけでなく、効果量と信頼区間で判断する。「有意差なし」は「効果なし」ではなく、検出力不足の可能性がある。
- なぜ効くか: サンプル不足や途中で止める（peeking）と、偽陽性が増えて「勝ったはずの施策」が本番で再現しない。
- 根拠の強さ: データあり（統計学の標準）／期間ルールは複数ソースの定説
- 出典: https://www.issoh.co.jp/column/details/17286/ , https://start-link.jp/hubspot-ai/btob-marketing/website-cro/ab-test-complete-guide , https://www.cio.com/article/4106193/ , https://doc.sitecore.com/sai/ja/users/sitecoreai/test-metrics-and-calculations.html , https://mixpanel.com/ja/platform/experiments/sample-size-calculator/
- 例外・注意: 流入の少ない中小LPでは、統計的な有意差を待つのが現実的でない。その場合は (1) 差が大きくなる変更（訴求の切り口や、オファーそのもの）をテストする、(2) CVの手前の指標（CTAクリック率、フォーム到達率）で判定する、(3) 有意水準を90%に緩めて意思決定のリスクを受け入れる、のいずれかを選ぶ。季節・キャンペーン・報道などの外部要因でも結果がぶれる。

### 一度に1要素・広告×LPの組み合わせテスト
- 原則: 何が効いたかを分けて特定するため、変更は1テストにつき1つの要素に絞る。D2Cでは広告クリエイティブと記事LPの組み合わせ単位でもテストする。
- 具体ルール/数値: SquadBeyond利用の事業者（サイバーエース）は、広告クリエイティブと記事LPの組み合わせテストを行い、「組み合わせひとつで広告効果は2倍も3倍も変わる」と述べている（MarkeZine）。KWM: フォーム改善も1回に1つの施策に絞る。
- なぜ効くか: 要素を混ぜると、効いた原因が分からず学びが残らない。広告で約束した内容とLPの訴求が合っているかが成果を大きく左右する。
- 根拠の強さ: 複数ソースの定説
- 出典: https://markezine.jp/article/detail/39346 , https://www.kwm.co.jp/blog/lpo/ , https://stock-sun.com/column/lpo-abtest/
- 例外・注意: 流入が少ない場合は、1要素ずつテストするより「訴求の方向性が違う丸ごと別案」で大きな差を狙うほうが早い。

---

## 4. 計測・ヒートマップ

### ファネル計測（区間ごとの通過率）
- 原則: LPを縦に区切って、各地点の通過率（スクロール到達率）を計測する。CTAはボタンごとにクリックを分けて計測する。
- 具体ルール/数値: GA4の標準スクロールイベント（90%到達）だけでは粒度が足りないため、カスタムイベントで25/50/75%到達や各セクション到達を取る（一創）。EFOツールで項目ごとの離脱・エラー発生数を取る。
- なぜ効くか: 「どこで落ちているか」が分からないと、改善の優先順位を決められない。
- 根拠の強さ: 複数ソースの定説
- 出典: https://www.issoh.co.jp/column/details/17284/ , https://mieru-ca.com/heatmap/blog/lp-analysis/ , https://www.issoh.co.jp/column/details/17288/
- 例外・注意: 実装によってはヒートマップが一部正しく計測されないことがある（スワイプLP、遅延読み込み、iframeフォーム等）。

### ヒートマップの読み方（熟読・離脱・クリック）
- 原則: 3種類を組み合わせて読む。
  - **スクロール（到達・離脱）**: 到達率がガクッと落ちる箇所＝離脱ポイント。その直前のセクションに、期待とのずれや退屈な内容がある。
  - **熟読（アテンション）**: よく読まれているのに次に進まない場所は、関心は高いが不安や疑問が残っている。CTAや根拠を近くに置く。想定外に読まれている箇所からは、運営者が気づいていないニーズが分かる。
  - **クリック**: リンクでない画像や文字がタップされている（期待されているのに応えていない）。押されないCTAは文言や見た目を見直す。
- 具体ルール/数値: ミエルカの利用者レビュー「熟読箇所と離脱箇所が明確になり、訴求の順番を入れ替えてすぐテストでき、CVR改善が早まった」「練った文章が読み飛ばされ、タップできない箇所がタップされていた」。Ptengineはクリック／アテンション／分析ヒートマップを提供し、2026年以降AIヒートマップに統合。
- なぜ効くか: 数値分析（GA）は「どこで」は分かっても「なぜ」は分からない。ヒートマップで仮説を作り、A/Bテストで確かめる役割分担になる。
- 根拠の強さ: 複数ソースの定説（読み方の判定基準を数値化した資料はない）
- 出典: https://www.itreview.jp/products/mierucaheatmap/reviews/171309 , https://helps.ptengine.com/insight/smart-heatmap , https://webtan.impress.co.jp/u/2020/03/19/35593 , https://www.sungrove.co.jp/heatmap-tool/ , https://www.koukoku.jp/service/suketto/marketer/?p=21715
- 例外・注意: 「熟読率」の定義（滞在時間の算出方法）はツールごとに違い、ツールを跨いで比較できない。熟読されている＝理解されているとは限らず、「分かりにくいので止まって読んでいる」可能性もある。サンプルが少ないうちは色の濃淡に意味がないため、最低でも数百〜千セッション程度は貯めてから読むのが実務の目安（経験則）。

---

## 5. 表示速度・Core Web Vitals

### 表示速度と直帰・CVR
- 原則: 遅いほど直帰が増え、CVRが下がる。モバイルで特に影響が大きい。
- 具体ルール/数値:
  - Google/SOASTA（Think with Google、2016年）: モバイルの読み込み時間が1秒→3秒で**直帰の確率+32%**、1→5秒で+90%、1→10秒で+123%。
  - 同系の引用: モバイルで3秒以上かかると**訪問の53%が離脱**（Chrome公式ブログでも「半分以上が放棄される場合がある」と言及）。
  - Rakuten 24（web.dev事例）: Core Web Vitalsへの投資で**訪問者あたり収益+53.37%、CVR+33.13%**（一部LPを最適化し、元のページと1か月A/B比較）。LCPが良好だとCVRが最大61.13%高い、LCP≤1秒でユーザーあたり収益+26.09%（相関分析）。
  - 2018年以降、Google検索・Google広告とも、表示速度をランディングページの評価要素にしている。
- なぜ効くか: 待ち時間で離脱が増えるほか、広告の品質評価（ランディングページの利便性）を通じてCPCにも効く。
- 根拠の強さ: データあり（Google一次資料、web.dev事例）
- 出典: https://www.thinkwithgoogle.com/_qs/documents/39/mobile-page-speed-load-time.pdf , https://developer.chrome.com/blog/search-ads-speed?hl=ja , https://web.dev/case-studies/rakuten?hl=ja , https://web.dev/case-studies/milliseconds-make-millions?hl=ja , https://developers.google.com/speed/docs/insights/mobile?hl=ja-JP
- 例外・注意: 「6秒で106%」などの派生値は原典で確認できなかった。Rakutenの数値の多くは相関で、因果ではない。国内の縦長LPは画像が重くLCPが悪化しやすいので、FV画像の最適化（サイズ、WebP/AVIF形式、`fetchpriority="high"`、FV画像は遅延読み込みしない）が最初の対策になる。ABテストツールの「ちらつき防止スニペット」はLCPを悪化させる。

---

## 6. 広告とLPのメッセージマッチ

### 広告訴求とFVの一致
- 原則: 広告のキーワードやクリエイティブで約束した内容を、LPのFVでそのまま受け止める。
- 具体ルール/数値: 広告グループごとにLPを紐づけ、LPを分けられなくても**最低限FVのコピーは広告グループごとに合わせる**（StockSun）。Google広告の品質評価では、ユーザーの意図との関連性とモバイルでの使いやすさが重要な要素（Google公式）。記事LPと広告クリエイティブの組み合わせで成果が2〜3倍変わる（MarkeZine/SquadBeyond利用者）。
- なぜ効くか: クリック後に「思っていたページと違う」と感じると即離脱する（期待の不一致）。一致していれば、広告でかけた期待をそのまま購入意欲につなげられる。
- 根拠の強さ: 複数ソースの定説（品質評価の要素はGoogle公式）
- 出典: https://stock-sun.com/column/lp-listingad/ , https://support.google.com/google-ads/answer/6167132?hl=ja , https://markezine.jp/article/detail/39346 , https://coconala.com/blogs/3709106/597729 , https://www.issoh.co.jp/column/details/17284/
- 例外・注意: Squad beyond等のツールで、流入元パラメータごとにFVを出し分ける（動的置換）こともできるが、出し分けのパターンが増えるほど各パターンのサンプルが減ってテストしにくくなる。

---

## 7. 国内ツールが公開している知見（まとめ）

| ツール | 主な公開知見・機能 | 数値の性質 |
|---|---|---|
| フォームアシスト（ショーケース） | 6,000件超の改善実績から、業種別のフォーム離脱率は約20〜70%、住所補助でCVR約16.8%改善、入力補助機能50種類（2026年7〜8月） | 自社データ |
| Gyro-n EFO | リアルタイムチェック、エラーアラート、入力完了マーク、ステップ化、ログ解析 | 定量の公表なし |
| EFO CUBE（エフ・コード） | 入力支援＋分析レポート。導入363社・3,749フォーム（2019年2月時点） | 古い導入数のみ |
| ミエルカヒートマップ | 熟読・離脱・クリックの3種類。FVコピー改善の事例 | 事例ベース |
| Ptengine | クリック／アテンション／分析ヒートマップ → AIヒートマップに統合 | 機能情報 |
| Squad beyond | LP・記事LP・スワイプLP制作、配信割合の変更、広告×LPの組み合わせテスト | 利用者の発言 |
| Kaizen Platform | A/Bテスト（KAIZEN UX）、2018年時点で「2万回以上のサイト改善」 | 勝率等の公開値は見つからず |
| BOTCHAN EFO / CommChat | チャットフォーム。平均CVR改善130%、事例で168〜210% | 自社公表 |

出典: https://prtimes.jp/main/html/rd/p/000000569.000003483.html , https://www.aspicjapan.org/asu/service/16749 , https://www.itreview.jp/products/efo-cube/profile , https://helps.ptengine.com/insight/smart-heatmap , https://markezine.jp/article/detail/39346 , https://www.atpress.ne.jp/news/161945/print , https://it-trend.jp/abtest_tool/22076 , https://kigyolog.com/tool.php?id=2011

---

## 主要な矛盾・論争点

1. **「FVで7割離脱」の根拠**: 国内で定説のように語られるが、一次データは見つからなかった。NN/g（2018）は「閲覧時間の57%がFV」であり、「訪問者の7割が離脱」とは別の指標。**「FVで◯割離脱」は自社の計測値で語るべき**。
2. **フォーム離脱率の「平均」**: 40〜50%、6割、50〜80%、70%以上と記事ごとにバラバラで、ほとんど出典がない。唯一母数があるショーケースは「業種で20〜70%と幅があり、平均を一律に語れない」としており、**「平均」という概念自体に疑問を呈している**。
3. **ステップ分割 vs 項目削減**: HubSpotは分割でCV+59.2%（単発事例）、Baymardは「ステップ数より項目数が重要」。両立する解釈は「総項目数を減らすのが本質で、分割は見た目の負荷を下げる補助策」。
4. **チャットフォームの効果**: ベンダーの自社公表（+30〜210%）のみで、条件をそろえた比較がない。項目が見えないことでかえって離脱するという反論もあり得る。商材・年齢層に依存する。
5. **LPOの優先順位は固定か**: 「FV→CTA→コンテンツ」（電通デジタル等）と「到達率の落差が最大の区間から」（一創）の2つの流派がある。後者が前者を含む一般形で、FVの離脱が最大のLPが多いために結果として前者になりやすい。
6. **AB有意差の扱い**: 統計の教科書どおり（95%・検出力80%・必要サンプル数を満たすまで止めない）だと、中小規模のLPでは数か月かかる。実務では90%への緩和や手前の指標での判定が行われており、厳密さとスピードの間でトレードオフがある。
7. **速度データの因果性**: Google/SOASTAは機械学習モデル、Rakutenは主に相関分析（A/Bは一部）。「速度を◯秒改善すればCVRが◯%上がる」という一般化はできない。
8. **項目削減とリードの質（BtoB）**: CVRは上がっても商談化率が下がる可能性があり、「CVR最大化」がLTVや営業効率の最大化と一致しない。

---

## 出典一覧

### 国内（ベンダー・支援会社・メディア）
- ショーケース（Form Assist）業種別フォーム離脱率レポート（2026/8）: https://prtimes.jp/main/html/rd/p/000000569.000003483.html / https://efo.showcase-tv.com/column/efo/abandonment-rate
- 一創 EFO: https://www.issoh.co.jp/column/details/17288/
- 一創 LPO: https://www.issoh.co.jp/column/details/17284/
- 一創 ABテスト: https://www.issoh.co.jp/column/details/17286/
- 一創 CVR平均: https://www.issoh.co.jp/column/details/15417/
- ミエルカ EFO: https://mieru-ca.com/heatmap/blog/efo-cvr-improve/
- ミエルカ LP分析: https://mieru-ca.com/heatmap/blog/lp-analysis/
- ミエルカ CVアップLP: https://mieru-ca.com/heatmap/blog/cv-up-lp/
- ミエルカヒートマップ レビュー: https://www.itreview.jp/products/mierucaheatmap/reviews/171309
- Ptengine ヘルプ: https://helps.ptengine.com/insight/smart-heatmap
- Gyro-n EFO（Web担 2018）: https://webtan.impress.co.jp/n/2018/10/29/30837
- Gyro-n EFO（ASPIC）: https://www.aspicjapan.org/asu/service/16749
- EFO CUBE（ITreview）: https://www.itreview.jp/products/efo-cube/profile
- EFOツール比較（sienca）: https://sienca.jp/blog/cro/efo-tool
- 電通デジタル LP改善3ポイント（Web担）: https://webtan.impress.co.jp/e/2021/10/28/41817
- KWM LPO: https://www.kwm.co.jp/blog/improvements-in-lpo/ / https://www.kwm.co.jp/blog/firstview/ / https://www.kwm.co.jp/blog/lpo/
- StockSun: https://stock-sun.com/column/lp-first-view/ / https://stock-sun.com/column/lp-form/ / https://stock-sun.com/column/lp-listingad/ / https://stock-sun.com/column/cvr-benchmark-improvement-10/ / https://stock-sun.com/column/lpo-abtest/
- MarkeZine（Squad beyond利用者対談）: https://markezine.jp/article/detail/39346
- MarkeZine（一体型フォーム）: https://markezine.jp/article/detail/49050
- ネットショップ担当者フォーラム EFO事例（2018）: https://netshop.impress.co.jp/node/5527
- お名前.com EFO: https://www.onamae.com/business/article/45263/
- jinrai フォーム改善: https://jinrai.co.jp/blog/contact-form-improvement/
- start-link ABテストガイド: https://start-link.jp/hubspot-ai/btob-marketing/website-cro/ab-test-complete-guide
- BOTCHAN EFO: https://kigyolog.com/tool.php?id=2011 / https://botchan.chat/wp-content/uploads/2020/11/botchan_cvrchecklist.pdf
- CommChat 事例: https://docs.channel.io/commchat-help/ja/articles/CommChat%E6%B4%BB%E7%94%A8%E3%82%A2%E3%82%A4%E3%83%87%E3%82%A3%E3%82%A2%E9%9B%86-d68ec85f
- Kaizen Platform: https://www.atpress.ne.jp/news/161945/print / https://it-trend.jp/abtest_tool/22076
- ポップアップ: https://lme.jp/media/system/pop-up-tool/ / https://media-radar.jp/detail34688.html
- Meltwater CVR: https://www.meltwater.com/jp/blog/cvr

### Google・公式
- Think with Google（モバイル速度、2016）: https://www.thinkwithgoogle.com/_qs/documents/39/mobile-page-speed-load-time.pdf
- Chrome Developers（速度がLP評価要素に）: https://developer.chrome.com/blog/search-ads-speed?hl=ja
- web.dev Rakuten 24: https://web.dev/case-studies/rakuten?hl=ja
- web.dev ミリ秒の差が数百万ドル: https://web.dev/case-studies/milliseconds-make-millions?hl=ja
- web.dev autofill: https://web.dev/learn/forms/autofill
- Google広告 品質: https://support.google.com/google-ads/answer/6167132?hl=ja
- PageSpeed Insights モバイル: https://developers.google.com/speed/docs/insights/mobile?hl=ja-JP

### 海外（定量の補完）
- NN/g Scrolling and Attention（2018）: https://www.nngroup.com/articles/scrolling-and-attention/
- Unbounce Conversion Benchmark Report: https://unbounce.com/conversion-benchmark-report/ / https://unbounce.com/industry/methodology/
- Baymard 項目数: https://baymard.com/research-articles/checkout-flow-average-form-fields
- Baymard カート放棄: https://baymard.com/learn/reduce-cart-abandonment
- HubSpot multi-step forms: https://blog.hubspot.com/marketing/multi-step-forms
- Expedia 会社名フィールド削除: https://themarysue.com/expedia-12-million-field-delete
- Cloud Four autofill: https://cloudfour.com/thinks/autofill-what-web-devs-should-know-but-dont/
- CIO（ABテストの落とし穴）: https://www.cio.com/article/4106193/
