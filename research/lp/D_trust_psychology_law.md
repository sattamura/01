# D. 信頼形成・心理トリガー・法規制（日本国内LP設計）

調査日: 2026-12-02
調査方法: WebSearch（消費者庁・厚労省・国民生活センター・自治体・法律事務所・業界メディア）。
注記: この調査環境では caa.go.jp 等の本文取得（WebFetch）がネットワーク制限で失敗したため、一次資料は検索結果の抜粋・公表ページ要旨で確認した。数値・条番号のうち「要原典確認」と付したものは、検索で裏付けが取りきれず調査者の既存知識で補ったもの。最終判断の前に原典を確認すること。

根拠の強さの凡例:
- **法令** = 法律・告示・行政ガイドライン（消費者庁・厚労省）による拘束・基準
- **データあり** = 実験・定量調査の裏付けあり
- **複数ソースの定説** = 複数の実務ソースで一致
- **経験則・俗説** = 単一ソース、または定量根拠が弱い

---

## 0. 全体の結論（設計原則）

1. 日本のLPで心理トリガーを使うときの前提は「**事実であること＋根拠資料を持っていること＋誤認させない見せ方**」の3つ。景表法の不実証広告規制（7条2項）では、根拠資料を出せなければ優良誤認と「みなされる」。
2. 2023年10月からステマ規制、2024年10月から景表法改正（優良誤認・有利誤認の直罰、確約手続、課徴金の加算）が始まった。2024年9月にはNo.1表示の実態調査報告書が出ている。2024〜2026年は「社会的証明」「緊急性」の演出に対する執行が強まった時期にあたる。
3. 消費者庁のダークパターン調査では、「社会的証明（お客様の声、No.1、アクティビティ通知）」と「緊急性（在庫わずか、カウントダウン）」が**ダークパターンの類型として明記されている**。LPの定番施策がそのまま規制側の監視リストに載っている。
4. 業種別の上乗せ規制がある。医薬品・化粧品・医薬部外品は薬機法、健康食品は健康増進法と景表法、医療機関は医療法の医療広告ガイドライン、通販は特商法が適用され、心理施策のうち使えないもの（体験談、Before/After、医師推薦など）が業種で大きく変わる。

---

## 1. 心理効果とLPでの実装

### 社会的証明（Social Proof）／バンドワゴン効果
- 原則: 「多くの人・自分に似た人が選んでいる」ことを見せると、選択の不安が下がる。LPでは件数、レビュー、導入社数、ランキングとして実装する。
- 具体ルール/数値:
  - Spiegel Research Center（ノースウェスタン大）の調査では、レビューが5件ある商品は0件の商品より購買可能性が270%高かった。低価格品では+190%、高価格品では+380%。
  - 同調査によると、レビュー数の効果は一定数を超えると急速に逓減する。平均★5.0は「出来すぎ」で疑われやすい。
  - 実装では、件数を具体的な数字で出し（「累計12,345件」など）、集計期間・集計方法を注記する。
- なぜ効くか: 不確実な状況では、他者の行動を正解の手がかりにする（Cialdini）。ターゲットと属性が近い人の声ほど効く。
- 根拠の強さ: データあり（270%は「5件 vs 0件の購買可能性」であり、CVR改善率ではない点に注意）。
- 出典: https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales / https://cleancommit.io/blog/do-product-reviews-increase-conversion-rate/ / https://webtan.impress.co.jp/u/2019/11/18/34584
- 例外・注意:
  - 「★4.2〜4.5が最適」という説はベンダーページが出典で、Spiegelの原典では確認できなかった（俗説扱い）。
  - 「○人が閲覧中」「○分前に購入されました」等の**アクティビティ通知**は、消費者庁のダークパターン分類で「社会的証明」型として挙がっている。虚偽なら景表法・特商法上のリスクがある。
  - 件数や満足度の数値は景表法の根拠資料が必要（→No.1表示の項）。

### 権威性（Authority）
- 原則: 専門家の監修、資格、公的機関・メディアの評価で「判断を委ねられる相手」であることを示す。
- 具体ルール/数値:
  - 実装例: 監修者の氏名・肩書・顔写真、受賞歴（主催者・年・部門）、メディア掲載（媒体名・掲載日）。
  - 「医師の○%が推奨」等の**高評価%表示**は、No.1表示報告書（2024）で同じ枠組みの審査対象とされた。回答者の選定（その分野の専門家か、商品を知っているか）が問われる。
- なぜ効くか: 権威者の判断は認知コストを下げる近道（ヒューリスティック）として働く。
- 根拠の強さ: 複数ソースの定説（効果）／法令（制約）。
- 出典: https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey/assets/representation_cms216_240926_02.pdf / https://compliance-ad.jp/control/2024/ （「専門家の○％が推奨」も注意） / https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/02koukokukijyun-pdf-1
- 例外・注意:
  - 薬機法66条2項は、医師その他の者が効能効果を保証したと誤解されるおそれのある記事を禁じている。医薬品等適正広告基準でも、医薬関係者等が推薦・指定している旨の広告は原則不可。医薬品・化粧品・医薬部外品のLPでは「医師推奨」「皮膚科医監修で効果を保証」型の表現は避ける（「監修」の表示範囲は要原典確認）。
  - 受賞・掲載は事実と年を明記する。古い実績を最新のように見せる、主催者が実質的に自社関係者である、といった場合は優良誤認やステマの論点になりうる。

### 希少性・限定性（Scarcity）
- 原則: 数量限定・会員限定・地域限定にすると、価値が高く感じられる。
- 具体ルール/数値:
  - Worchel, Lee & Adewole（1975）のクッキー実験では、2枚しか入っていない瓶のクッキーのほうが、10枚入りの瓶より高く評価された。豊富な状態から希少になった場合に評価が最も高かった。
  - LPでの実装: 「先着○名」「初回ロット○個」。在庫数は実在庫と連動させる。
- なぜ効くか: 心理的リアクタンス（選択の自由が奪われることへの反発）と、「希少＝他人が価値を知っている」という推論が働く。
- 根拠の強さ: データあり（古典実験）。ただし国内では再現しなかった卒業研究もあり、効果の大きさは状況に左右される。
- 出典: https://stafforini.com/works/worchel-1975-effects-supply-demand/ / https://www.kochi-tech.ac.jp/library/ron/pdf/2020/03/15/a1210426.pdf / https://yougov.com/articles/39188-landing-page-copies-convey-fomo-and-scarcity-drive
- 例外・注意: 虚偽の「残りわずか」は有利誤認、ダークパターン（偽の希少性）、さらに特商法の誇大広告にあたるおそれがある。

### 緊急性（Urgency）／期間限定・カウントダウン
- 原則: 期限を示して先延ばしを防ぐ。
- 具体ルール/数値:
  - 期間限定の特典・価格は、**表示した期間の外では実施しないこと**が前提。パソコン工房（ユニットコム）は2025年3月27日に措置命令を受けた。「決算特別感謝祭」等で期間限定とうたった特典を、実際は期間外にも付与していたため有利誤認とされた。
  - 消費者庁のICPEN関連資料は、「残り○分」と表示しながら期間後も同じ条件が続く表示をダークパターンとして例示している。
  - 期間限定販売では、特商法の最終確認画面に申込期間を表示する義務がある（→特商法の項）。
- なぜ効くか: 損失回避と現在バイアス（今決めないと損をする、と感じる）。
- 根拠の強さ: 法令（制約）／複数ソースの定説（効果）。
- 出典: https://netshop.impress.co.jp/node/13734 / https://www.caa.go.jp/policies/policy/consumer_research/international_affairs/icpen_2023/ / https://www.caa.go.jp/policies/future/icprc/research_002/assets/caa_futurer_cms201_260618_01.pdf
- 例外・注意: アクセスごとにリセットされるエバーグリーン型カウントダウンは、ほぼ「偽の緊急性」に該当すると考えるべき。

### 返報性（Reciprocity）
- 原則: 先に価値を渡すと、お返しとして行動してもらいやすくなる。LPでは無料資料、診断、サンプル、特典として実装する。
- 具体ルール/数値:
  - 認知段階のLPでは「無料情報提供」（返報性）、購入段階では「レビュー」（社会的証明）というように、ファネル段階に合わせて1〜2個に絞る運用が推奨されている。
  - 景品（プレゼント特典）は景表法の**景品規制**の対象。総付景品の上限は、取引価額1,000円未満なら200円、1,000円以上なら取引価額の2/10（要原典確認）。
- なぜ効くか: 受けた恩を返さないと不快に感じる社会規範が働く。
- 根拠の強さ: 複数ソースの定説。
- 出典: https://www.koukoku.jp/service/suketto/marketer/marketing/ （行動心理学×マーケティング完全ガイド） / https://webtan.impress.co.jp/u/2019/11/18/34584
- 例外・注意: 「無料」をうたって実際は定期購入の入口になっている設計は、特商法の定期購入規制とダークパターンの典型例（→特商法の項）。

### 一貫性（Commitment & Consistency）／フット・イン・ザ・ドア
- 原則: 小さな行動（診断、チェックリスト、マイクロコンバージョン）を先に取らせると、次の大きな行動につながりやすい。
- 具体ルール/数値: 実装例は「当てはまる項目にチェック」「3問診断→結果→CTA」、EFO（入力フォーム最適化）での段階入力。
- なぜ効くか: 自分の過去の行動と一貫していたいという動機が働く。
- 根拠の強さ: 複数ソースの定説（実験研究はあるが、LP単体での定量データは乏しい）。
- 出典: https://webtan.impress.co.jp/u/2019/11/18/34584 / https://crexgroup.com/ja/marketing/?p=14834
- 例外・注意: 解約の段階的妨害（何度も引き止めて離脱させない）はダークパターン（解約妨害）にあたる。消費者庁の2026年資料も、解約フェーズでの心理的誘導を確認している。

### 損失回避（Loss Aversion）
- 原則: 同じ大きさなら、利得より損失のほうが強く効く。「得する」より「損しない」で訴求する。
- 具体ルール/数値: 実装例は「放置すると年間○円の損失」「今申し込まないと特典がなくなる」。
- なぜ効くか: プロスペクト理論（Kahneman & Tversky）による。
- 根拠の強さ: データあり（学術的に確立）。LP上の効果量は状況に依存する。
- 出典: https://www.koukoku.jp/service/suketto/marketer/marketing/ / https://webtan.impress.co.jp/u/2019/11/18/34584
- 例外・注意: 恐怖を過度にあおる表現（「このままでは病気に」等）は、健康食品・医薬品LPで健康増進法・薬機法上の虚偽誇大に当たりやすい。ダークパターンの「感情のゆさぶり（confirmshaming）」型も含まれる。

### アンカリング（Anchoring）
- 原則: 最初に見た数字が判断の基準になる。通常価格、競合価格、高額プランを先に提示する。
- 具体ルール/数値:
  - 二重価格では、比較対照価格が「最近相当期間にわたって販売されていた価格」なら不当表示のおそれはない。一般的には直近8週間の過半で販売実績があり、その期間が通算2週間以上、最後の販売から2週間以内、が目安とされる（2週間要件は要原典確認）。
  - 将来の販売価格（「セール後は○円」）を比較対照にする場合は、その価格で実際に販売する確実な予定が必要。販売実績が伴わなければ有利誤認となる（消費者庁の執行方針・価格表示ガイドライン）。
  - 競合価格をアンカーにする場合は、出典の明示と事実確認が必須。根拠のない「業界最安値」は景表法上のリスクがある。
- なぜ効くか: 調整不足ヒューリスティック（最初の数字から十分に離れられない）。
- 根拠の強さ: データあり（心理学）／法令（制約）。
- 出典: https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/double_price / https://ecnomikata.com/ecnews/27947/ / https://www.commercepick.com/?p=73279 / https://www.koukoku.jp/service/suketto/marketer/ （アンカリング効果とは）
- 例外・注意: 「メーカー希望小売価格」との比較は、実在するメーカー希望価格に限られる。ジャパネットたかたの事例のように、セール価格の比較では二重価格の落とし穴が多い。

### ハロー効果（Halo Effect）
- 原則: 目立つ特徴（有名人起用、受賞、デザインの質）の印象が、全体の評価に波及する。
- 具体ルール/数値: 実装例はタレント・有名人起用、FV（ファーストビュー）での受賞バッジ、デザイン品質への投資。起源はThorndike（1920）とされる。
- なぜ効くか: 一つの属性から全体を推論する認知の省力化。
- 根拠の強さ: 複数ソースの定説。
- 出典: https://www.koukoku.jp/service/suketto/marketer/marketing/ （ハロー効果とは） / https://crexgroup.com/ja/marketing/?p=14834
- 例外・注意: 有名人やインフルエンサーの起用は、広告であることの明示が必要（ステマ規制）。有名人による効能保証は薬機法66条2項にも抵触しうる。

### カリギュラ効果
- 原則: 禁止されると、かえって見たく・試したくなる。コピー例は「○○な人は読まないでください」「本気の人以外はお断り」。
- 具体ルール/数値: 定量データは見つからなかった。主にヘッドラインやメルマガ件名で使われる手法。
- なぜ効くか: 心理的リアクタンス。
- 根拠の強さ: 経験則・俗説（名称の列挙が中心で、検証データはなかった）。
- 出典: https://webtan.impress.co.jp/u/2019/11/18/34584 / https://library.libecity.com/articles/01HXBH5HST6R4H06J6ASPAMGNP
- 例外・注意: 多用すると不信感や煽り感が出る。BtoBやラグジュアリー領域とは相性が悪い、という指摘がある（経験則）。

### 単純接触効果（ザイオンス効果）
- 原則: 接触回数が増えるほど好感が高まる。LP単体よりも、リターゲティング広告、ステップメール、LP内でのロゴ・キービジュアルの反復で効く。
- 具体ルール/数値: LP固有の数値は見当たらなかった。原典はZajonc（1968）の実験。
- なぜ効くか: 処理流暢性（見慣れたものは処理しやすく、好ましく感じる）。
- 根拠の強さ: データあり（実験心理学）／LP適用は経験則。
- 出典: https://webtan.impress.co.jp/u/2019/11/18/34584 / https://crexgroup.com/ja/marketing/?p=14834
- 例外・注意: 過剰なリターゲティングは逆効果（嫌悪）になることがある。

### ウィンザー効果（第三者情報の信頼）
- 原則: 本人の主張より、第三者の口から出た情報のほうが信頼される。根拠として口コミ、メディア記事の引用、第三者機関の評価を使う。
- 具体ルール/数値: 定量データなし。
- なぜ効くか: 情報発信者に利害関係がないと推定される。
- 根拠の強さ: 複数ソースの定説。
- 出典: https://www.koukoku.jp/service/suketto/marketer/marketing/ / https://webtan.impress.co.jp/u/2019/11/18/34584
- 例外・注意: 第三者を装った事業者表示はステマ規制の直接の対象（下記）。

---

## 2. 信頼形成コンテンツの実装

### お客様の声（顔写真・属性・具体性）
- 原則: 「誰が（属性）」「どんな課題で」「何をして」「どう変わったか（具体）」を、実在が確認できる形で示す。
- 具体ルール/数値:
  - 実務ソースでは、氏名、顔写真、役職、会社名を明記した声は匿名より信憑性が高いとされる。また「顔・属性・具体的変化がわかる声を3件」程度が推奨されている（件数は経験則）。
  - 掲載許諾は書面で取る。個人情報と景表法への配慮が必要。
  - 実装例: ターゲットと同じ属性（年代、職種、悩み）の人を選ぶ。抽象的な賞賛は避け、Before状態とAfter状態を書く。配置はメインメッセージの下やCTAの直前。
- なぜ効くか: 類似性による社会的証明とウィンザー効果。写真付きの情報は信憑性が高く評価されやすい。
- 根拠の強さ: 複数ソースの定説（形式面）／法令（内容面）。
- 出典: https://www.kwm.co.jp/blog/lp-trust-contents/ / https://coconala.com/blogs/3851/757482 / https://contentsquare.com/ja-ja/blog/testimonials-guide/ / https://seahawkmedia.com/ja/ （推薦ページデザイン）
- 例外・注意:
  - **「個人の感想です」「効果を保証するものではありません」と添えても打消しにはならない。** 消費者庁の打消し表示実態調査報告書（2017年7月）は、体験談で効果を示す場合、効果が出た人の割合など、実際にどの程度の人に効果があるかを明瞭に示すべきだとしている（詳細文言は要原典確認）。
  - 体験談は景表法上の合理的根拠にはならない。効果の主張には別途、客観的な実証資料が必要。
  - 謝礼を払って書いてもらった声、事業者が作文した声で、それを明示しないものはステマ規制の論点になる。
  - 医療機関は、治療効果に関する体験談の広告そのものが禁止（医療広告ガイドライン）。
  - 医薬品・化粧品等は、体験談を通じて承認範囲外の効能を暗示すると薬機法違反になる。

### Before/After（ビフォーアフター）
- 原則: 変化を視覚的に示す。ただし規制が最も厳しい表現の一つ。
- 具体ルール/数値:
  - 医療機関: 治療内容、費用、主なリスク・副作用等の詳細な説明がない術前術後写真は禁止。加工・修正した写真は虚偽広告とされる。厚労省「医療広告規制におけるウェブサイト等の事例解説書」は第6版（2026年3月）まで改訂されている。
  - 化粧品: 承認範囲外の効果（シワが消える、シミが消える等）を写真で示すのはNG。化粧品で標榜できるのは56項目の効能範囲内のみ（56項目は要原典確認）。
  - 健康食品・ダイエット: 体型変化の写真は優良誤認、健康増進法上の虚偽誇大の典型的な論点。運動・食事制限の併用を小さく打ち消す見せ方は打消し表示の問題にもなる。
- なぜ効くか: 視覚的な証拠であり、変化後の自分を想像しやすい。
- 根拠の強さ: 法令。
- 出典: https://www.mhlw.go.jp/content/001683116.pdf / https://www.kokusen.go.jp/news/data/n-20180524_1.html / https://www.city.kobe.lg.jp/documents/60037/iryoukoukokukiseinojireikaisetushodai5ban.pdf / https://www.pref.kyoto.jp/yakumu/documents/1201507857850.pdf
- 例外・注意: 医療の「限定解除」の4要件（①患者が自ら求めて入手する情報を表示するウェブサイト等、②問い合わせ先の記載、③自由診療の内容・費用、④主なリスク・副作用）を満たしても、治療効果に関する体験談は不可（要件の文言は要原典確認）。

### メディア掲載・受賞・専門家監修
- 原則: 第三者の評価を「媒体名・年月・内容」付きで示す。
- 具体ルール/数値:
  - 実務での定番配置はFV直下（ロゴ帯）。受賞は主催者、年、部門を明記する。
  - 有料の「アワード」「ランキング」の購入型、つまり主催者に費用を払って取得したNo.1や受賞は、No.1報告書の問題意識（調査会社任せの恣意的な調査）と同じ構図にある。
- なぜ効くか: 権威性とハロー効果。
- 根拠の強さ: 複数ソースの定説（効果）／法令（制約）。
- 出典: https://www.kwm.co.jp/blog/lp-trust-contents/ / https://compliance-ad.jp/control/2024/ / https://www.ushijima-law.gr.jp/client-alert_seminar/client-alert/20241011no1/
- 例外・注意: 医薬品等では医薬関係者の推薦・監修表現に制約がある（権威性の項）。「○○で紹介されました」は掲載事実の範囲にとどめ、掲載媒体が効果を認めたかのような表現は避ける。

### 導入企業ロゴ（BtoB）
- 原則: 業界内で知名度の高いロゴを並べて、「同業他社も使っている」ことを示す。
- 具体ルール/数値: FV付近に置くと第一印象の信頼、CTAやフォーム付近に置くと最後の後押しになる。ロゴ単体より導入事例（課題→成果の数値）と組み合わせるほうが効果的。
- なぜ効くか: 社会的証明（特に業界の類似性）と権威性。
- 根拠の強さ: 複数ソースの定説（定量データは確認できなかった）。
- 出典: https://funnel-ai.jp/media/lp-cvr/ / https://www.kwm.co.jp/blog/lp-trust-contents/
- 例外・注意: ロゴ掲載は相手企業の許諾が必要（商標・契約上の問題）。トライアルのみ、解約済みの企業を「導入企業」とすると優良誤認の論点になりうる。「導入社数○社」の定義（累計か現在か）を注記する。

### FAQ（不安解消／反論処理）
- 原則: 購入をためらわせる反論（価格、効果、解約、サポート、他社との違い）を先回りして解消する。
- 具体ルール/数値: 実装例はLP下部、CTAの直前に5〜10問。解約方法、返品条件、定期縛りの有無を正直に記載する。全部を載せればよいわけではなく、選別が必要。
- なぜ効くか: 知覚リスク（金銭・機能・社会的リスク）を下げる。
- 根拠の強さ: 複数ソースの定説／経験則（件数）。
- 出典: https://www.kwm.co.jp/blog/lp-trust-contents/ / https://coconala.com/blogs/5021131/761009
- 例外・注意: FAQの回答に効能効果を書くと薬機法・景表法の表示とみなされる（表示はページ全体で判断される）。重要な解約条件をFAQの奥だけに置くと、打消し表示や特商法の表示義務の問題になる。

### 保証（返金保証・全額返金）
- 原則: リスクを事業者側が引き受けて、購入の心理的ハードルを下げる。
- 具体ルール/数値:
  - 「全額返金保証」に条件（期間、開封の有無、定期回数の縛り、申請手順）がある場合、それを強調表示の近くに明瞭に表示する。条件が実質的に満たせない設計なら有利誤認となりうる。
  - 通販では、返品特約（返品の可否・条件）の表示が特商法で必要（要原典確認）。
- なぜ効くか: 損失回避の裏返しで、「損しない」保証が知覚リスクを下げる。
- 根拠の強さ: 法令（制約）／経験則（効果。国内の定量データは見つからなかった）。
- 出典: https://www.kokusen.go.jp/news/data/n-20220609_1.html / https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey （打消し表示）
- 例外・注意: 国民生活センターには「いつでも解約可能」と表示しながら実際は条件付きだった定期購入の相談事例がある。保証や解約の表示は相談・処分が多い領域。

### 比較表
- 原則: 自社の優位点を一覧で示す。ただし公正さが要件。
- 具体ルール/数値: 消費者庁の比較広告ガイドラインの3要件。
  1. 比較広告で主張する内容が客観的に実証されている（第三者機関による調査が望ましい）
  2. 実証されている数値・事実を正確かつ適正に引用する（調査機関、調査時点、調査場所などを示す）
  3. 比較の方法が公正（一部項目だけで全体の優位を示さない、同等でないものを同等に比較しない）
- なぜ効くか: アンカリングと判断の簡略化（比較コストを肩代わりする）。
- 根拠の強さ: 法令（ガイドライン）。
- 出典: https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/comparative_advertising/ / https://www.shopowner-support.net/customer_attraction_information/online/comparison_website/comparative-ad-marketing-case-studies/
- 例外・注意: 「A社」「B社」と匿名化しても、比較の公正性は同じように求められる。比較時点を明記して定期的に更新する（競合の価格改定で虚偽になる）。

---

## 3. 法規制

### 景品表示法：優良誤認・有利誤認と2024年改正
- 原則: 品質等を実際より著しく優良と示す表示（優良誤認、5条1号）、価格・取引条件を著しく有利と示す表示（有利誤認、5条2号）は禁止。故意・過失がなくても措置命令の対象となる。
- 具体ルール/数値:
  - 課徴金は対象売上の3%。2024年改正で、繰り返し違反には加算（1.5倍）が導入された（加算率は要原典確認）。
  - 2024年10月1日施行の改正で、故意による優良誤認・有利誤認に直罰（100万円以下の罰金、48条）が新設された。法人には両罰規定がある。確約手続も導入された。
  - 措置命令件数: 2024年26件、2025年13件、2026年は9月30日時点で7件（消費者庁資料）。
  - 不実証広告規制（7条2項）: 消費者庁が根拠資料の提出を求め、期限内（通常15日、要原典確認）に合理的根拠が出なければ、優良誤認とみなされる。合理的根拠の要件は、①客観的に実証された内容であること、②表示内容と実証内容が適切に対応していること、の2つ。
- なぜ効くか（規制理由）: 一般消費者の自主的・合理的な選択を守るため。
- 根拠の強さ: 法令。
- 出典: https://www.caa.go.jp/policies/policy/representation/fair_labeling/ / https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/misleading_representation/not_demonstrated_ad / https://www.japaneselawtranslation.go.jp/ja/notices/view/123 / https://www.caa.go.jp/notice/assets/information_other_260930_01.pdf / https://www.all-senmonka.jp/moneyizm/management/80296
- 例外・注意: 措置命令の件数は減っているが、確約手続での処理が増えている可能性がある。件数の減少を「規制が緩んだ」と解釈するのは早計。

### No.1表示・高評価%表示（消費者庁 実態調査報告書 2024年9月26日）
- 原則: 「顧客満足度No.1」「医師の○%が推奨」等の主観的評価を指標とする表示は、調査の内容と方法が適切でなければ優良誤認・有利誤認となる。
- 具体ルール/数値:
  - 調査は、消費者1,000人へのアンケート（2024年8月1〜9日）と事業者15社へのヒアリング。No.1表示・高評価%表示が購入判断に影響すると答えた人はそれぞれ約5割だった。
  - 合理的根拠と認められるための4要件:
    1. 比較対象の商品等が適切に選定されている（主要な競合を除外しない）
    2. 調査対象者が適切に選定されている（利用経験のない人を対象にしない、利用経験を確認しない選定はNG）
    3. 調査が公平な方法で行われている（自社の選択肢を上位に固定する等はNG）
    4. 表示内容と調査結果が適切に対応している
  - NGの典型は、サイトを見せて印象を聞く「イメージ調査」で「満足度No.1」をうたうこと。「〜と思う」「〜したい」という言い回しにすればイメージ調査でも足りる、という理解は誤り。
  - 執行例: エクスコムグローバル（イモトのWiFi）に2024年3月1日措置命令、2026年3月12日に約1億7,000万円の課徴金納付命令。「お客様満足度No.1」等に合理的根拠がないと判断された。
  - 表示の際は、調査機関、調査時期、調査対象、比較対象を近接して表示する。
- なぜ効くか: 社会的証明と権威性の複合。消費者の約半数が影響を受けると回答していることが規制の理由になっている。
- 根拠の強さ: 法令（行政の考え方）＋データあり（消費者調査）。
- 出典: https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey/assets/representation_cms216_240926_02.pdf / https://www.caa.go.jp/notice/entry/039459/ / https://www.ushijima-law.gr.jp/client-alert_seminar/client-alert/20241011no1/ / https://www.nagashima.com/publications/publication20241004-1/ / https://www.kokusen.go.jp/wko/pdf/wko-202506_03.pdf / https://gentosha-go.com/articles/-/77051 / https://www.gojo-partners.com/column-ps/5375/
- 例外・注意: 売上シェア等の客観指標によるNo.1も、出典・期間・市場の範囲を明記しなければ問題になる。調査会社から「No.1取得パッケージ」を購入する手法は、2024年以降、高リスクとみるべき。

### 打消し表示
- 原則: 強調表示（「たった○日で」「全額返金」「0円」）に例外や条件があるなら、打消し表示を強調表示と同じくらい認識できるように示す。認識できなければ、強調表示だけで一般消費者の認識が形成されたものとして判断される。
- 具体ルール/数値:
  - 2017年7月の報告書（Web版）と2018年5月の報告書（スマホ版）は、文字の大きさ、強調表示との文字サイズのバランス、配置場所、背景との区別を判断要素としている。報告書は、小さな文字での打消しが多い実態を示した。
  - スマホでは、強調表示と打消し表示が同じ画面内に入らない（スクロールしないと見えない）と認識されにくい。
  - 動画では、強調表示と同時に、十分な時間表示する。
  - 「個人の感想です」は、体験談の打消しとして不十分。
  - 東京都の調査では、問題ありと判断された打消し表示が96.2%に上った。
- なぜ効くか（規制理由）: 消費者は強調表示に引きずられ、注記を読まない。
- 根拠の強さ: 法令（行政の考え方）＋データあり（消費者調査 n=1,000）。
- 出典: https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey / https://www.cao.go.jp/consumer/iinkai/2018/279/doc/20180705_shiryou1_1.pdf / https://www.cao.go.jp/consumer/iinkai/2018/279/doc/20180705_shiryou1_2.pdf / https://www.shouhiseikatu.metro.tokyo.lg.jp/chousa/t_chosain/documents/b3kekka.pdf / https://psych.or.jp/wp-content/uploads/2018/10/83-17-20.pdf
- 例外・注意: 「何ポイント以上」といった数値基準は報告書にない（総合判断）。打消しの内容が強調表示と矛盾するほど大きい場合は、表示の工夫では救えず、強調表示自体が不当表示となる。

### ステルスマーケティング規制（2023年10月1日施行）
- 原則: 事業者の表示であるのに、一般消費者がそれを判別しにくい表示は不当表示（景表法5条3号の告示）。
- 具体ルール/数値:
  - 告示は2023年3月28日指定、運用基準とあわせて2023年10月1日施行。
  - 「広告」「宣伝」「プロモーション」「PR」等を明瞭に表示する。周囲より小さい・薄い文字や、大量のハッシュタグに埋もれた表示は、明示として認められにくい。
  - 規制対象は広告主（事業者）で、インフルエンサーは対象外。
  - 執行例:
    - 医療法人社団祐真会（2024年6月7日、第1号）。Googleマップで★5・★4の投稿を条件にワクチン接種費用を割り引いていた。
    - 医療法人社団スマイルスクエア（2025年3月）。★5投稿を条件に5,000円のQUOカードまたは5,000円の治療費割引を提供していた。
- LPへの影響: 「お客様の声」「インフルエンサーの紹介」「比較サイト経由の流入」の作り方に直結する。謝礼を払ったレビューは広告である旨を明示する。アフィリエイトの記事LP（記事型LP）は、事業者の表示とされる可能性が高い。
- 根拠の強さ: 法令。
- 出典: https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing / https://www.caa.go.jp/notice/entry/031926/ / https://webtan.impress.co.jp/n/2024/06/11/47164 / https://www.advertimes.com/20240620/article464268/2/ / https://webtan.impress.co.jp/n/2025/03/21/48857 / https://www.commercepick.com/?p=33638
- 例外・注意: 対価なしの自発的な第三者の口コミは対象外。ただし事業者が内容を指示・編集した場合は、事業者の表示とされる。

### 薬機法（医薬品・医薬部外品・化粧品・医療機器）
- 原則: 名称、製造方法、効能、効果、性能について、明示か暗示かを問わず虚偽・誇大な広告をしてはならない（66条）。未承認品の効能を広告してはならない（68条）。
- 具体ルール/数値:
  - 66条の「何人も」には、新聞社、雑誌社、インターネット媒体社、アフィリエイター等も含まれる（東京都資料）。
  - 医薬品等適正広告基準の対象は、Web、SNSを含むすべての媒体。
  - 化粧品の効能は56項目の範囲内に限られる。改善や治療を標榜するのは不可（要原典確認）。
  - 2021年8月から課徴金制度（対象売上の4.5%）が導入されている（要原典確認）。
  - 医師等が効能を保証したと誤解されるおそれのある広告は不可（66条2項）。
- LPへの影響: 体験談、Before/After、権威性（医師推奨）、FAQの回答文のすべてで効能表現が審査される。健康食品に医薬品的な効能（「血糖値が下がる」等）を書くと、未承認医薬品の広告となる。
- 根拠の強さ: 法令。
- 出典: https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/02koukokukijyun-pdf-1 / https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/kijyun_2 / https://www.pref.kyoto.jp/yakumu/documents/1201507857850.pdf / https://mhlw-grants.niph.go.jp/system/files/2018/183041/201824001A_upload/201824001A0006.pdf
- 例外・注意: 機能性表示食品や特定保健用食品は、届出・許可された範囲でのみ機能表示ができる。

### 健康増進法（健康食品等の虚偽誇大表示）
- 原則: 食品として販売するものについて、健康保持増進効果等で著しく事実に相違する表示や、著しく人を誤認させる表示をしてはならない（65条）。景表法の優良誤認と重ねて適用される。
- 具体ルール/数値:
  - 消費者庁「健康食品に関する景品表示法及び健康増進法上の留意事項について」（2022年12月5日一部改定）が現行版。特定の用語を一律に禁止するのではなく、表示全体から個別に判断する。
  - 対象は錠剤・カプセルに限らず、野菜、果物、調理品も含む。
- 根拠の強さ: 法令。
- 出典: https://www.caa.go.jp/policies/policy/representation/extravagant_advertisement/ / https://www.city.minato.tokyo.jp/kenkouzukuri/kenko/kenko/eyo/kigyo/documents/ryuijikou_sasshi.pdf / https://kouseikyoku.mhlw.go.jp/kantoshinetsu/gyomu/bu_ka/shokuhin/documents/kenkoshokuhinryuijikoh.pdf
- 例外・注意: 「個人の感想」の注記や「※イメージです」で全体の印象は覆らない。全体印象で判断するという考え方は、打消し表示の考え方と一貫している。

### 医療広告ガイドライン（医療法）
- 原則: 医療機関のWebサイト・LPも広告規制の対象。虚偽、比較優良、誇大、体験談、詳細説明のないBefore/After写真などが禁止される。
- 具体ルール/数値:
  - 治療等の内容・効果に関する体験談は禁止（限定解除でも不可）。
  - 術前術後写真は、治療内容、費用、リスク・副作用等の詳細説明がなければ禁止。加工写真は虚偽広告。
  - 自由診療は限定解除の4要件（上記）を満たす必要がある。
  - 厚労省「医療広告規制におけるウェブサイト等の事例解説書」第6版（2026年3月）。
- 根拠の強さ: 法令。
- 出典: https://www.mhlw.go.jp/content/001683116.pdf / https://www.mhlw.go.jp/content/001439423.pdf / https://www.kokusen.go.jp/news/data/n-20180524_1.html / https://www.city.kobe.lg.jp/documents/60037/iryoukoukokukiseinojireikaisetushodai5ban.pdf
- 例外・注意: 美容医療LPは社会的証明（症例数・口コミ）の使い方が他業種と大きく異なる。Googleマップの口コミ誘導は、ステマ規制の執行第1号・第2号の題材になっている。

### 特定商取引法（2022年6月1日施行の改正：最終確認画面）
- 原則: 通販の申込みの最終確認画面（カートの最終画面、LP一体型フォームの確定直前画面）に、契約の重要事項を表示する義務（12条の6）。
- 具体ルール/数値:
  - 表示事項は、分量、販売価格・対価、支払の時期・方法、引渡・提供時期、申込期間（期限がある場合）、申込みの撤回・解除に関する事項（定期購入なら各回の分量・金額、支払総額、契約期間、解約条件）。
  - 定期購入なのに「お試し」「トライアル」だけを強調するなど、書面の送付・電子契約の申込みであることを誤認させる表示は禁止。
  - 違反表示で誤認して申し込んだ消費者には取消権がある。罰則（3年以下の懲役または300万円以下の罰金、法人は1億円以下）が設けられている（罰則の数値は要原典確認）。
  - 消費者庁「通信販売の申込み段階における表示についてのガイドライン」がある。
- LPへの影響: LP一体型フォーム（LP上で入力→確認→確定）では、確認画面に上記の事項を「簡単に確認できる」形で集約する必要がある。初回価格だけを大きく出して支払総額を見えにくくする設計は違法リスクが高い。
- 根拠の強さ: 法令。
- 出典: https://www.kokusen.go.jp/news/data/n-20220609_1.html / https://netshop.impress.co.jp/node/9583 / https://webtan.impress.co.jp/n/2022/05/10/42652 / https://support.a8.net/ec/doc/tokushoho_202206.pdf / https://www.pref.saitama.lg.jp/documents/221387/tool03_teikikonyu.pdf
- 例外・注意: 期間限定販売は、最終確認画面に販売期間を表示する必要があり、緊急性の訴求と連動する。

### ダークパターン
- 原則: 消費者を欺いたり、意思決定を不当に操作・誘導したりするUI。日本では包括的な単独の法律はなく、景表法、特商法、消費者契約法で個別に対処されている。消費者庁は実態調査を続けている。
- 具体ルール/数値:
  - 消費者庁は2024年5〜9月に国内の主要なECサイトを調査し、2025年に結果を公表した。最も多かったのは「事前選択」（チェック済みのオプション等）で、複数の手法を組み合わせるサイトも多かった（「102サイト」「28小分類」という数値は検索要旨でのみ確認、要原典確認）。
  - 分類には、「社会的証明」（アクティビティメッセージ、お客様の声、No.1表示・高満足度）と「緊急性」（在庫わずか、カウントダウンタイマー・期間限定）が含まれる。
  - 2026年の消費者庁資料は、契約・解約の両フェーズで心理的誘導（契約促進、解約妨害）を確認した。
- LPへの影響: 定番のCVR施策（カウントダウン、残り在庫、購入通知、事前チェックの定期オプション、確認を恥じらわせるような断り文言）が、規制当局から「ダークパターン候補」とみなされている。
- 根拠の強さ: 法令（個別法による）＋データあり（行政の実態調査）。
- 出典: https://www.caa.go.jp/policies/future/icprc/research_002/assets/caa_futurer_cms201_260618_01.pdf / https://www.caa.go.jp/policies/future/icprc/research_002/assets/caa_futurer_cms201_260618_02.pdf / https://www.commercepick.com/?p=64172 / https://scan.netsecurity.ne.jp/article/2025/04/14/52666.html / https://www.cao.go.jp/consumer/kabusoshiki/digital_technology/doc/006_240820_shiryou1.pdf
- 例外・注意: 「事実に基づく」在庫表示や期限表示そのものは違法ではない。問題は虚偽であることと、誤認させる見せ方。

---

## 主要な矛盾・論争点

1. **社会的証明・緊急性の「定番施策」と、消費者庁の「ダークパターン分類」が重なっている。** マーケ系メディアやLP制作会社はカウントダウン、在庫わずか、購入通知、No.1をCVR施策として推奨している。一方、消費者庁はこれらをダークパターン類型として明示している。両者を分けるのは表示が事実か虚偽かと、誤認を招く見せ方かどうかであり、手法そのものが禁止されているわけではない。ただし、エバーグリーン型タイマーや調査会社任せのNo.1は、ほぼ黒と考えるべき。
2. **「お客様の声」の効果と規制。** 実務ソースは「顔・実名・具体的な変化」で効果が最大化するとしている。しかし、具体的な効果の記述ほど優良誤認、薬機法、医療広告規制に抵触しやすい。「個人の感想です」の注記で回避できるという業界の通説は、消費者庁の見解で否定されている。
3. **数値の出所。** 「レビューでCVR270%向上」は、正確には「レビュー5件 vs 0件の購買可能性」の差。「★4.2〜4.5が最適」は原典を確認できなかった。「お客様の声は3件」「FAQは5〜10問」などの件数は、単一ソースの経験則。
4. **権威性の扱い。** 一般商材では「専門家監修」「医師推奨」が有効な権威付けとされる。しかし、薬機法の対象商品では医薬関係者の推薦表現が制限され、高評価%表示（「医師の○%が推奨」）は調査方法の妥当性が厳しく問われる。業種によって可否が逆転する。
5. **措置命令件数の減少（2024年26件→2025年13件）の解釈。** 規制の緩和ではなく、確約手続（2024年10月導入）や課徴金（イモトのWiFiの約1.7億円）など、手段が多様化したとみるのが妥当。この点は単一の解釈で、断定はできない。
6. **希少性効果の再現性。** Worchelらの古典実験は広く引用されているが、国内の卒業研究では希少性の効果を再現できなかった例がある。効果の大きさは文脈に依存する。
7. **カリギュラ効果・単純接触効果のLPでの有効性。** 名称の紹介記事は多いが、LP上での定量的な検証は見当たらなかった（俗説寄り）。

---

## 出典一覧

### 公的資料（一次資料・準一次資料）
- 消費者庁「No.1表示に関する実態調査報告書」（2024年9月26日）: https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey/assets/representation_cms216_240926_02.pdf
- 消費者庁 同報告書公表ページ: https://www.caa.go.jp/notice/entry/039459/
- 消費者庁 実態調査報告書一覧（打消し表示 2017・2018）: https://www.caa.go.jp/policies/policy/representation/fair_labeling/survey
- 消費者委員会資料（打消し表示・スマホ）: https://www.cao.go.jp/consumer/iinkai/2018/279/doc/20180705_shiryou1_1.pdf / https://www.cao.go.jp/consumer/iinkai/2018/279/doc/20180705_shiryou1_2.pdf
- 消費者庁 ステルスマーケティング: https://www.caa.go.jp/policies/policy/representation/fair_labeling/stealth_marketing
- 消費者庁 ステマ告示案・運用基準案 意見募集: https://www.caa.go.jp/notice/entry/031926/
- 消費者庁 景品表示法トップ: https://www.caa.go.jp/policies/policy/representation/fair_labeling/
- 消費者庁 不実証広告規制: https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/misleading_representation/not_demonstrated_ad
- 不実証広告ガイドライン（日本法令外国語訳DB）: https://www.japaneselawtranslation.go.jp/ja/notices/view/123
- 消費者庁 二重価格表示: https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/double_price
- 消費者庁 比較広告: https://www.caa.go.jp/policies/policy/representation/fair_labeling/representation_regulation/comparative_advertising/
- 消費者庁 景表法運用状況（2026年9月30日時点）: https://www.caa.go.jp/notice/assets/information_other_260930_01.pdf
- 消費者庁 健康増進法（誇大表示の禁止）: https://www.caa.go.jp/policies/policy/representation/extravagant_advertisement/
- 健康食品 留意事項 冊子（港区掲載）: https://www.city.minato.tokyo.jp/kenkouzukuri/kenko/kenko/eyo/kigyo/documents/ryuijikou_sasshi.pdf
- 厚生局 健康食品留意事項: https://kouseikyoku.mhlw.go.jp/kantoshinetsu/gyomu/bu_ka/shokuhin/documents/kenkoshokuhinryuijikoh.pdf
- 消費者庁 ダークパターン調査資料: https://www.caa.go.jp/policies/future/icprc/research_002/assets/caa_futurer_cms201_260618_01.pdf / https://www.caa.go.jp/policies/future/icprc/research_002/assets/caa_futurer_cms201_260618_02.pdf
- 消費者庁 ICPEN 2023: https://www.caa.go.jp/policies/policy/consumer_research/international_affairs/icpen_2023/
- 消費者委員会 デジタル技術ワーキング資料: https://www.cao.go.jp/consumer/kabusoshiki/digital_technology/doc/006_240820_shiryou1.pdf
- 厚労省 医療広告 事例解説書: https://www.mhlw.go.jp/content/001683116.pdf / https://www.mhlw.go.jp/content/001439423.pdf
- 神戸市 医療広告規制事例解説: https://www.city.kobe.lg.jp/documents/60037/iryoukoukokukiseinojireikaisetushodai5ban.pdf
- 東京都 医薬品等適正広告基準: https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/02koukokukijyun-pdf-1 / https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/kijyun_2
- 京都府 化粧品広告資料: https://www.pref.kyoto.jp/yakumu/documents/1201507857850.pdf
- 厚労科研 適正広告基準改定: https://mhlw-grants.niph.go.jp/system/files/2018/183041/201824001A_upload/201824001A0006.pdf
- 国民生活センター 特商法改正（最終確認画面）: https://www.kokusen.go.jp/news/data/n-20220609_1.html
- 国民生活センター 美容医療広告: https://www.kokusen.go.jp/news/data/n-20180524_1.html
- 国民生活センター No.1表示と高評価表示の問題点: https://www.kokusen.go.jp/wko/pdf/wko-202506_03.pdf
- 東京都 打消し表示調査: https://www.shouhiseikatu.metro.tokyo.lg.jp/chousa/t_chosain/documents/b3kekka.pdf
- 埼玉県 定期購入啓発: https://www.pref.saitama.lg.jp/documents/221387/tool03_teikikonyu.pdf

### 法律事務所・専門家
- 牛島総合法律事務所（No.1報告書）: https://www.ushijima-law.gr.jp/client-alert_seminar/client-alert/20241011no1/
- 長島・大野・常松法律事務所（No.1報告書）: https://www.nagashima.com/publications/publication20241004-1/
- 五常総合法律事務所: https://www.gojo-partners.com/column-ps/5375/
- リーパル法律事務所: https://leapal-law.com/archives/547
- 薬事法広告研究所: https://www.89ji.com/news/17.html
- compliance-ad.jp: https://compliance-ad.jp/control/2024/
- 浅見経営: https://www.asami-keiei.jp/blog/2024/10/03/16858/
- 幻冬舎ゴールドオンライン（イモトのWiFi課徴金）: https://gentosha-go.com/articles/-/77051
- 契約ウォッチ（不実証広告）: https://keiyaku-watch.jp/?p=26198

### 業界メディア・LP制作会社
- ネットショップ担当者フォーラム（No.1、ステマ、特商法、ユニットコム）: https://netshop.impress.co.jp/node/12962 / https://netshop.impress.co.jp/node/12404 / https://netshop.impress.co.jp/node/9583 / https://netshop.impress.co.jp/node/13734
- Web担当者Forum（ステマ措置命令、心理学26選）: https://webtan.impress.co.jp/n/2024/06/11/47164 / https://webtan.impress.co.jp/n/2025/03/21/48857 / https://webtan.impress.co.jp/u/2019/11/18/34584 / https://webtan.impress.co.jp/n/2022/05/10/42652
- AdverTimes（ステマ）: https://www.advertimes.com/20240620/article464268/2/
- commercepick（ステマ、ダークパターン、二重価格）: https://www.commercepick.com/?p=33638 / https://www.commercepick.com/?p=64172 / https://www.commercepick.com/?p=73279
- ECのミカタ（二重価格方針案、LP心理術）: https://ecnomikata.com/ecnews/27947/ / https://ecnomikata.com/column/34854/
- KWM（信用・信頼コンテンツ）: https://www.kwm.co.jp/blog/lp-trust-contents/
- funnel-ai（LP CVR）: https://funnel-ai.jp/media/lp-cvr/
- koukoku.jp（行動心理学×マーケ）: https://www.koukoku.jp/service/suketto/marketer/marketing/
- CREX（心理学21選）: https://crexgroup.com/ja/marketing/?p=14834
- contentsquare（推薦文ガイド）: https://contentsquare.com/ja-ja/blog/testimonials-guide/
- shopowner-support（比較広告）: https://www.shopowner-support.net/customer_attraction_information/online/comparison_website/comparative-ad-marketing-case-studies/
- A8.net 特商法改正資料: https://support.a8.net/ec/doc/tokushoho_202206.pdf
- ScanNetSecurity（ダークパターン）: https://scan.netsecurity.ne.jp/article/2025/04/14/52666.html

### 学術・海外データ
- Spiegel Research Center: https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales
- Clean Commit（270%の批判的検討）: https://cleancommit.io/blog/do-product-reviews-increase-conversion-rate/
- Worchel et al. 1975: https://stafforini.com/works/worchel-1975-effects-supply-demand/
- 高知工科大 卒業研究（希少性）: https://www.kochi-tech.ac.jp/library/ron/pdf/2020/03/15/a1210426.pdf
- 日本心理学会誌（打消し表示調査の紹介）: https://psych.or.jp/wp-content/uploads/2018/10/83-17-20.pdf
- YouGov（FOMO・希少性）: https://yougov.com/articles/39188-landing-page-copies-convey-fomo-and-scarcity-drive
