# G. BtoB（法人向け）・PCメインLPの深掘り

調査日: 2026-12-02 / 担当: G
最終成果物（BtoB・PCメインLPのデザインシステム集）向けの調査メモ。

## 調査方法と信頼度の注記

- WebSearch を 25 回前後実行し、30件以上の情報源を確認した（国内優先、補足として海外の一次調査）。
- **WebFetch はこのセッションでは全ドメインで名前解決に失敗した**（webtan.impress.co.jp、markezine.jp、sairu.co.jp、issoh.co.jp で確認。ネットワーク許可外）。そのため**本文の数値・主張はすべて検索結果の抜粋に基づいており、原則「要原典確認」**。特に重要な数値には個別に【要原典確認】を付けた。
- 才流（sairu.co.jp）の一次資料は取得できなかった。才流のメソッドは、Speaker Deck の資料タイトルと二次記事から分かる範囲に限って記載した。「才流の勝ちパターン」の細部はこの調査では検証できていない。
- 根拠の強さは3段階で示す。
  - **データあり**: 定量調査や実測がある（母数や偏りの注記つき）
  - **複数ソースの定説**: 3つ以上の独立した国内外ソースで一致する
  - **経験則・俗説**: 単一ソース、制作会社のコラムのみ、または推論

---

## 1. BtoB購買プロセスとLP

### 1-1. 読み手（担当者）と決め手（決裁者）を分けて設計する
- 原則: LPを読むのは担当者で、決めるのは上長と決裁者。担当者は「社内を説得する材料」を探しており、LPのURLや資料はそのまま上長に転送される前提で設計する。
- 具体ルール/数値:
  - 1枚のLPに2つのレイヤーを置く。担当者向けには課題への共感と機能、決裁者向けには金額・効果（ROI）・リスク・導入実績。
  - ネオマーケティングの2026年調査（BtoB稟議に関わった540名、2026年8月実施）では、直近の稟議で**差し戻しを経験した人が57.2%**、過去1年に**稟議が通らず導入を断念した人が57.8%**。稟議を動かす根拠の上位は「営業提案書」と「自社の実績データ」【要原典確認】。
  - アイティメディアの2023年調査では、**約9割が提供会社以外のサイトからも情報を集め、8割以上が入手した情報を同僚や上司と共有**していた【要原典確認】。
- なぜ効くか: 稟議の差し戻しや却下の理由（なぜ今か、何と比べたか、ROI、失敗リスク）に、LPと配布資料の段階で先回りして答えられる。担当者が「転送しやすい」ことが社内伝播の起点になる。
- 根拠の強さ: データあり（稟議の実態と情報共有）＋ 複数ソースの定説（担当者と決裁者の分離）
- 出典: https://markezine.jp/news/detail/77609 / https://www.issoh.co.jp/column/details/16288/ / https://www.zaikei.co.jp/releases/2146159/ / https://funnel-ai.jp/media/crm-ringi-doc/
- 例外・注意: 少額のSaaSや部門の決裁で完結する商材は、担当者が決裁者を兼ねる。その場合は決裁者向けの情報を厚くしすぎず、トライアルへの導線を優先する。

### 1-2. 社内共有用の素材（稟議キット）をLPに組み込む
- 原則: 「説明しやすさ」も成果物として扱う。担当者が社内で使える素材を、ダウンロードできる形で提供する。
- 具体ルール/数値:
  - 稟議資料の推奨構造は「課題 → 比較結果 → 投資対効果 → 移行リスク → 運用体制」（funnel-ai）【要原典確認】。
  - LP上の素材の例: サービス紹介資料（PDF、10〜20枚程度）、競合や従来手段との比較表、ROI試算（シミュレーター、またはExcelテンプレート）、セキュリティチェックシートへの回答集、導入スケジュール表、料金表。
  - ITセレクトによれば、詳細な検証は**2〜3社に絞って**行うのが一般的【要原典確認】。比較表は「候補2〜3社と現状維持」を前提に作ると稟議資料に転記しやすい（ここは推論）。
- なぜ効くか: 担当者は複数人に同じ説明を繰り返す。資料にしておけば、営業がいない場面でも説得が進む。
- 根拠の強さ: 複数ソースの定説（一創、funnel-ai、ITmedia系ブログ、Cone調査の記事）
- 出典: https://funnel-ai.jp/media/crm-ringi-doc/ / https://blogs.itmedia.co.jp/three-view/2024/04/salesproposal-template.html / https://webtan.impress.co.jp/n/2026/04/06/52431 / https://www.itmedia.co.jp/itselect/article/news/9374/
- 例外・注意: 比較表で競合を名指しするのはリスクが高い（景表法の比較広告ルール、品位の問題）。「従来手段（Excel・紙）との比較」や「機能の観点別比較」にとどめるのが無難。

### 1-3. 検討段階ごとにオファー（CV地点）を使い分ける
- 原則: 検討期間は数週間から数か月にわたる。1種類のCTAで全員を受け止めず、検討の温度ごとに出口を用意する。
- 具体ルール/数値（推奨の対応づけ。複数ソースから整理）:

  | 検討段階 | 主なオファー | ハードル | フォーム項目の目安 |
  |---|---|---|---|
  | 課題認知・情報収集 | お役立ち資料・ホワイトペーパー、ウェビナー（録画視聴） | 低（マイクロCV） | 4〜6項目 |
  | 比較検討 | サービス紹介資料DL、料金表DL、事例集、比較資料 | 中 | 5〜7項目 |
  | 選定・評価 | 無料トライアル、デモ予約、個別相談会、見積もり依頼 | 高（本CV） | 7〜10項目＋日程予約 |
  | 稟議・社内調整 | セキュリティ資料、稟議用資料、導入スケジュール | — | 既存リードに送る |

  - WACUL（2020年、有効回答47社）: 「サービス資料請求」と「ホワイトペーパーDL」の件数自体は受注率の高い企業と低い企業で差がなく、**差が出たのはその後のフォロー**【要原典確認・母数小】。
  - ホワイトペーパー実態調査（2026年）: 約63%の企業でDL数が増えた一方、**ホワイトペーパー経由リードの商談化率は約7割が5%未満**【要原典確認】。
  - 米国のB2B SaaS 5,625社のCTA分析（Navattic）では、デモ型CTAが約40.1%、トライアル型が約12.2%。デモCTAはCVRが高く、トライアルCTAはCTRが高い傾向（Martech.org）【海外データ】。
  - TorchUp（国内）は、トライアルとデモ・個別相談の選び分けを「4つの導入負荷（初期設定、データ連携、権限設計、業務変更）」で判断する枠組みを提示。導入負荷が高い商材を一律にトライアルへ誘導すると、価値を体験する前につまずく【要原典確認】。
- なぜ効くか: 温度の低い層は「営業されない、軽いオファー」なら連絡先を出す。温度の高い層に資料DLしか出さないと商談化までが長引く。
- 根拠の強さ: 複数ソースの定説（使い分けの考え方）／データあり（ホワイトペーパーの商談化率、CTA分布）
- 出典: https://webtan.impress.co.jp/n/2020/09/18/37532 / https://prtimes.jp/main/html/rd/p/000000166.000149156.html / https://navattic.com/blog/trial-demo-product-tour / https://martech.org/free-trial-vs-demo-whats-more-effective-in-b2b-saas-ads / https://www.tv-tokyo.co.jp/plus/external-pr/entry/305193.html / https://stock-sun.com/column/btob-company-white-paper/
- 例外・注意: 広告LP（特にリスティング）は「1LP・1オファー」が原則とされる（1-4）。複数オファーを並べるのはサービスサイトやオーガニック流入LP向き。広告LPでは「主CTA＋控えめな副CTA1つ」までにとどめる。

### 1-4. マイクロCVと本CVの二層CTA
- 原則: 主CTA（本CV。例: 資料請求、デモ予約）と副CTA（マイクロCV。例: 料金表だけDL、録画ウェビナー）を、見た目の強弱をつけて並べる。
- 具体ルール/数値:
  - 主CTAは塗りボタン（ブランドのアクセント色）、副CTAはアウトラインかテキストリンク。並べるのは最大2つ。
  - 文言は「今すぐ申し込む」より「資料をダウンロード（無料）」「3分でわかるサービス資料」のように行動と中身を示す。比較段階の担当者を逃さないため（kwm、start-link）【要原典確認】。
  - SaaS LPは「1サービス・1目的」に絞り、次の一歩（資料請求、無料トライアル）を促すページと整理されている（onamae.com）。
- なぜ効くか: 検討初期の訪問者が多いBtoBでは、強いCTAだけだと「まだ早い」と感じた層がそのまま離脱する。
- 根拠の強さ: 複数ソースの定説（CTAの強弱、文言の具体化）／経験則（2つまで）
- 出典: https://www.kwm.co.jp/blog/lp-header / https://start-link.jp/hubspot-ai/btob-marketing/website-cro/btob-lp-optimization-guide / https://www.onamae.com/business/article/335567/
- 例外・注意: マイクロCVのリードは商談化率が低い（1-3）。KPIはCV数ではなく商談化率や受注に結びつけて見る（5-3）。

### 1-5. 「営業に会わずに判断したい」買い手への対応（セルフサーブ）
- 原則: 買い手は営業接触の前に自分で調べを進める。LP上で料金感・事例・デモ映像・セキュリティ情報まで自己完結できるようにする。
- 具体ルール/数値: Gartner（2025年6月発表、B2Bバイヤー632名）では、**61%が営業担当者を介さない購買体験を好み**、**73%が的外れなアプローチをしてくる売り手を意図的に避ける**【海外データ・要原典確認】。
- なぜ効くか: 「資料を落とすとすぐ電話が来る」ことへの警戒がフォーム送信を妨げる。情報の自己完結性を上げると、本CVの質が上がる。
- 根拠の強さ: データあり（海外）
- 出典: https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience / https://blogs.itmedia.co.jp/business20/2025/07/b2b.html
- 例外・注意: 日本の高額商材では「営業担当者」が情報源の最上位という国内調査もある（zaikei、2238324）。営業を排除するのではなく、「呼べば来る」状態にしておく。IDEATECH調査では、DL直後のテレアポは逆効果という指摘がある【要原典確認】。

---

## 2. BtoB LPの標準構成

### 2-1. 標準セクション順（PC・BtoB）
- 原則: 「FV → 課題 → 解決策 → 機能・特徴 → 実績・事例 → 料金 → 導入の流れ・サポート → セキュリティ → FAQ → 最終CTA → 会社情報」。複数ソースで一致する定型。
- 具体ルール/数値（推奨テンプレート）:
  1. **ヘッダー**（ロゴ、アンカーナビ3〜5項目、CTA 1〜2個、追従）
  2. **FV**（2カラム: 左にコピーとCTA、右にプロダクトUI。下部に導入社数・継続率・ロゴ帯）
  3. **課題提起**（「こんなお悩みありませんか」3〜4項目。ペルソナの業務名で書く）
  4. **解決策・コンセプト**（1文と図）
  5. **主要機能・特徴**（3〜6個。スクリーンショットと説明を交互に配置）
  6. **導入効果・数値**（削減時間・削減コストなどの定量KPI）
  7. **導入事例**（業種・規模・課題・定量効果。ロゴと担当者写真）＋ **中間CTA**
  8. **料金**（公開、レンジ表示、または「料金表DL」）
  9. **導入の流れ**（3〜5ステップ＋期間の目安）＋ サポート体制
  10. **セキュリティ・認証**（ISMS、Pマーク、SOC2、ISMAP、IPアドレス制限、SSO など）
  11. **FAQ**（アコーディオン 6〜12問）
  12. **最終CTA**（資料DLフォームを直に埋め込むことも多い）
  13. **会社情報・フッター**（運営会社、所在地、資本金、プライバシーポリシー）
  - start-link のテンプレートでは、事例は「2〜3社が目安」【要原典確認】。
- なぜ効くか: 担当者の「自分の課題か」から決裁者の「安全か・いくらか」まで、問いの順番に沿っている。
- 根拠の強さ: 複数ソースの定説（start-link、一創、funnel-ai、stock-sun、onamae、ferret One）
- 出典: https://start-link.jp/hubspot-ai/btob-marketing/website-cro/btob-lp-optimization-guide / https://www.issoh.co.jp/column/details/16288/ / https://funnel-ai.jp/media/btob-lp-wireframe-cvr-improvement/ / https://www.onamae.com/business/article/335567/ / https://ferret-one.com/__/download/60b45889ae9af85c85ddec3a/ferretOne-LPO.pdf
- 例外・注意: **WACUL（2019年、B2B LP 30件をランダム抽出）では、ページの長さとCVRの相関はほぼなく（相関係数 約-0.23）、FVで完結しているLPはそうでないLPよりCVRが1.64倍高かった**【要原典確認・母数小】。長く作ること自体に価値はない。FVだけで「何のサービスか、誰向けか、CTA」がそろっていることが先。下のセクションは読み込みたい人向けの「辞書」と位置づける。

### 2-2. FV: 課題とベネフィットのコピー、サービス名、CTA、実績
- 原則: FVで「誰の・どんな課題を・どう解決するサービスか」と「次の行動」が完結していること。
- 具体ルール/数値:
  - 必須要素は、サービス名とカテゴリ（例: 「クラウド人事労務ソフト」）、ベネフィットのコピー（30字前後の見出し＋60〜80字のサブコピー）、主CTA（＋副CTA）、実績の数字（導入社数・継続率・シェア。注記つき）、ロゴ帯（6〜10社）。
  - WACUL: FVで**サービス名・概要・CTAボタン**がそろうLPほどCVRが高い傾向【要原典確認】。
  - 「誰に」を明示すると、対象顧客が自分ごととして読む（coconala ほか）。
- なぜ効くか: 指名検索や広告から来た訪問者の多くは、スクロール前に「対象内かどうか」を判断する。WACULの2020年分析（B2Bサイト21件）では**直行CV率58.0%**。興味のある人をそのままCVへ流す設計が重要【要原典確認】。
- 根拠の強さ: データあり（WACUL、母数小）＋ 複数ソースの定説
- 出典: https://webtan.impress.co.jp/n/2019/10/28/34329 / https://ecnomikata.com/ecnews/24023/ / https://webtan.impress.co.jp/n/2020/08/19/37145 / https://coconala.com/blogs/3851/784450
- 例外・注意: 「No.1」「シェアトップ」などの表記は、調査機関・調査時期・対象範囲の注記が必須（景表法・優良誤認。D担当の調査を参照）。継続率は算出方法（金額か社数か、期間）を注記する。

### 2-3. 導入企業ロゴと導入社数
- 原則: ロゴは「導入している事実」を示す社会的証明。事例や定量効果と組み合わせて初めて説得力が出る。
- 具体ルール/数値:
  - FV直下に横一列のロゴ帯（PCでは6〜10社、グレースケールで統一するのが慣例）。業種別に並べ替えるか、訪問者の業種に近い企業を前に出す。
  - 導入社数は「○○社以上」＋時点の注記。
- なぜ効くか: 稟議では「同業他社・大手での実績」が通りやすい（稟議の根拠の上位が「実績データ」）。
- 根拠の強さ: 複数ソースの定説（ロゴ単体の効果を示す国内の定量データは見つからなかった）
- 出典: https://funnel-ai.jp/media/lp-cvr/ / https://start-link.jp/hubspot-ai/btob-marketing/website-cro/cvr-improvement-btob-15 / https://markezine.jp/news/detail/77609
- 例外・注意: ロゴ掲載には顧客の許諾が必要。許諾が取れない場合は「業種名＋規模」で匿名表記する。グレースケールの統一は経験則。

### 2-4. 導入事例（業種・規模別、定量効果）
- 原則: 事例は「自社と似た会社が、どんな課題を、どれだけ改善したか」を示す。数値で語り、業種・規模で探せるようにする。
- 具体ルール/数値:
  - **WACUL Lab（BtoB SaaSの事例ページ調査）: 事例掲載が12件を超えるとCVRが急速に上がるため、最低12件を推奨。30件を超えると1件追加あたりの改善は逓減。事例の近くに資料請求の導線を置き、業界・課題別に探せるUIを用意する**ことを提言【要原典確認】。
  - LP内では2〜3社をカード表示し、「事例をもっと見る（業種別）」で事例一覧ページか事例集PDFのDLへつなぐ。
  - カードの要素: 企業ロゴ、業種、従業員規模、導入前の課題（1行）、定量効果（大きな数字。例: 「工数 70%削減」）、担当者の顔写真・役職・コメント。
  - ベーシック調査（2025年、BtoBマーケ担当者330名）では約8割が導入事例でROIを実感。事例の記事広告は平均滞在時間が2倍以上という報告もある【要原典確認】。
- なぜ効くか: 稟議では「同規模・同業での成功」が最も強い材料になる。数字は社内資料にそのまま転記できる。
- 根拠の強さ: データあり（WACUL Lab。ただしサンプル詳細は未確認）＋ 複数ソースの定説
- 出典: https://markezine.jp/news/detail/30744 / https://minkabu.jp/news/4169519 / https://webtan.impress.co.jp/r/prtimes/items/000000604.000006585 / https://webtan.impress.co.jp/u/2020/04/20/35835
- 例外・注意: 「12件」はWACULの単一調査。1枚のLPに12件並べるという意味ではなく、サイト全体（事例一覧）の件数と読むのが妥当。

### 2-5. 料金（公開か非公開か）
- 原則: 顧客規模で判断する。SMB向けやセルフサーブなら公開、エンタープライズ向けなら「下限価格の提示」か「料金表DL」のハイブリッド。
- 具体ルール/数値:
  - 海外の分析（2018年、SaaS 250社）では約80%が具体的な料金を公開していない（古いデータ）【要原典確認】。
  - 非公開の理由: 安さだけで比較されるのを避ける、値引きの柔軟性を保つ、プランが複雑。
  - 中間策は「月額○万円〜」の下限表示、「初期費用＋月額の内訳だけ公開」、「料金表はDL」（料金表DLは本CVへの入口にもなる）。
  - 評価は、受注率・商談期間・リード品質・獲得コストで四半期ごとに見直す。
- なぜ効くか: 予算感の不一致による無駄な商談を減らせる。決裁者は金額がないと判断を始められない。
- 根拠の強さ: 複数ソースの定説（海外中心）。国内の公開・非公開別の定量データは見つからなかった。
- 出典: https://www.saastr.com/dear-saastr-why-do-so-many-b2b-vendors-not-show-prices-for-enterprise-plans / https://learn.g2.com/software-pricing-transparency / https://nexaflow.io/blog/pricing/pricing-transparency-strategy / https://www.cross-m.co.jp/report_all/btob-pricing-strategy
- 例外・注意: 「お問い合わせください」だけで終わると、SMBの見込み客は離脱しやすい。非公開にするなら「料金表DL」というマイクロCVに変えて、リード化の機会として使う。

### 2-6. セキュリティ・認証
- 原則: 情報システム部門と稟議の審査を通すために、セキュリティを独立したセクション（または専用ページ）として出す。
- 具体ルール/数値:
  - 掲載の候補: ISMS（ISO/IEC 27001）、ISO/IEC 27017・27018（クラウド）、プライバシーマーク（JIS Q 15001）、SOC2 Type2、ISMAP（官公庁向け）。機能面では、通信と保存データの暗号化、IPアドレス制限、SSO/SAML、2要素認証、権限管理、ログ監査、データセンターの所在国、稼働率（SLA）。
  - 認証マークはアイコン＋取得範囲＋登録番号で示す。「セキュリティチェックシート回答済み資料」をDLできるようにする。チェックシートへの個別回答はベンダーの負担が大きいため、標準回答の公開が推奨されている。
- なぜ効くか: 導入可否の最終関門が情報システム部門のチェックであることが多い。先に情報を出せば、稟議の差し戻しを減らせる。
- 根拠の強さ: 複数ソースの定説（ITreview SaaSセキュアチェック、セキュリティ講演資料、自治体のチェックリスト）
- 出典: https://www.itreview.jp/saas-securecheck/products/salesforce-sales-cloud / https://docswell.com/slide/5MXY1W/7RG91E4K/download / https://www.city.hamamatsu.shizuoka.jp/documents/171272/09_aspsaaschekkrisuto.pdf
- 例外・注意: 認証は導入の必須条件とは限らない（浜松市のチェックリストは「参考」扱い）。取得範囲が一部の事業所や部門に限られる場合は、範囲を正直に書く。

### 2-7. 導入ステップ・サポート体制
- 原則: 導入後の不安（移行の手間、定着、社内教育）を、時間軸と担当体制で見せる。
- 具体ルール/数値: 3〜5ステップ（お問い合わせ → ヒアリング → デモ・トライアル → 契約 → 初期設定支援 → 運用開始）。各ステップに期間の目安（例: 最短2週間）。サポートは「専任CS、チャット・電話、ヘルプセンター、オンボーディング研修」をアイコンで示す。
- なぜ効くか: 稟議で問われる「移行リスク」と「運用体制」への回答になる（1-2の稟議構造と対応）。
- 根拠の強さ: 複数ソースの定説
- 出典: https://funnel-ai.jp/media/crm-ringi-doc/ / https://start-link.jp/hubspot-ai/btob-marketing/website-cro/btob-lp-optimization-guide
- 例外・注意: 「最短○日」は条件を注記する。

### 2-8. FAQ・会社情報
- 原則: FAQは「導入可否の判断に必要な疑問」に絞る。会社情報は「運営主体の実在性」を示す。
- 具体ルール/数値: FAQは6〜12問（料金・契約期間・解約、最低利用人数、既存システムとの連携、データ移行、セキュリティ、サポート時間、トライアル条件）。アコーディオンにし、最初の1〜2問だけ開いておく。会社情報は社名、所在地、設立、代表者、資本金、上場区分、認証。
- なぜ効くか: 担当者が上長から受ける質問への想定回答集になる。BtoCにおけるFAQの役割（不安解消）がそのまま転用できる。
- 根拠の強さ: 複数ソースの定説
- 出典: https://start-link.jp/hubspot-ai/btob-marketing/website-cro/btob-lp-optimization-guide / https://www.onamae.com/business/article/335567/
- 例外・注意: 回答が「お問い合わせください」ばかりのFAQは逆効果（経験則）。

---

## 3. BtoBフォーム

### 3-1. リードの質と量のトレードオフ
- 原則: フォームの項目数は量と質のつまみ。ただし「質の判定はフォーム以外（後工程・エンリッチメント）でもできる」ので、まずは項目を減らす方向が定説。
- 具体ルール/数値:
  - 国内のBtoBコラム: 必須項目は**会社名・氏名・メール・種別・内容の5つ程度**が基準。部署・役職・従業員数は必須にしない【要原典確認】。
  - **WACUL: フォーム通過後（サンクスページ）のアンケートに約6割が回答**。必須でない項目は送信後に回す改善を推奨【要原典確認・自社データ】。
  - Clearbit（海外）の事例: Gong がフォームを短くし、裏側で企業情報を補完して振り分ける方式に変えたところ、デモ申込のCVが70%増【海外・ベンダー事例】。
  - 用途（資料請求・問い合わせ・セミナー申込）ごとにフォームを分け、項目と通知先を変える。
- なぜ効くか: 項目数は離脱要因の上位（EFO記事では「項目数が多すぎる」が35%。出典不明確）。質の情報は後から取れる。
- 根拠の強さ: 複数ソースの定説（項目を絞る）＋ データあり（WACULの約6割、海外事例）
- 出典: https://markezine.jp/news/detail/31320 / https://speakerdeck.com/sairu_inc/btobsaitonohuomupezizuo-cheng-gai-shan-nopointo / https://clearbit.com/blog/lead-forms / https://pipeline.zoominfo.com/marketing/web-form-optimization / https://start-link.jp/hubspot-ai/btob-marketing/website-cro/efo-form-optimization-20
- 例外・注意: 営業リソースが少なく、全リードに架電できない場合は、従業員規模や導入時期を必須にして絞り込む判断もありうる（経験則）。デモ予約のような本CVは、項目が多くても温度が高いので通過率が落ちにくい（経験則）。

### 3-2. 推奨項目セット（オファー別）
- 原則: オファーのハードルに比例させる。
- 具体ルール/数値（調査に基づく推奨。項目の配分は経験則）:
  - **ホワイトペーパー・お役立ち資料**: 会社名、氏名、会社メール、（電話番号）、（従業員規模はプルダウン）。4〜5項目。
  - **サービス資料DL**: 上記に部署・役職（プルダウン）、電話番号。5〜7項目。
  - **デモ・相談・トライアル**: 上記に導入検討時期、課題（チェックボックス）、自由記述（任意）、日程予約。7〜10項目。
  - 共通: 確認画面を挟まない。フォームページではヘッダーとフッターのリンクを外し、「何のフォームか」の見出しは残す。最初の項目は迷わず答えられるもの（会社名やメール）にする。氏名は1欄にまとめるか、姓・名を横並びにする。役職と従業員規模は自由記述ではなくプルダウンにする。
  - 才流のSpeaker Deck資料（「BtoBサイトのフォームページ作成・改善のポイント」）の抜粋でも、「入力内容確認のページは作らない」「ヘッダーやフッターのリンクを外す」が挙がっている【要原典確認】。
- なぜ効くか: 離脱を減らしつつ、営業が最低限必要とする情報（連絡先と振り分け）は確保できる。
- 根拠の強さ: 複数ソースの定説（才流、Web担「勝手にEFO分析」、WACUL）
- 出典: https://speakerdeck.com/sairu_inc/btobsaitonohuomupezizuo-cheng-gai-shan-nopointo / https://webtan.impress.co.jp/e/2015/04/17/17004 / https://markezine.jp/news/detail/31320
- 例外・注意: 電話番号を必須にするかは議論が分かれる（下の「矛盾・論争点」を参照）。

### 3-3. フリーメールを弾くか
- 原則: **一律に弾かず、フラグを付けて別扱いにする**のが穏当。ホワイトペーパーでは許可し、デモや見積もりでは会社ドメインを要求する、という段階的な運用がよい。
- 具体ルール/数値:
  - HubSpot はフォーム設定で無料メールプロバイダーや特定ドメインをブロックできる。Marketo はフリーメールのドメインを条件にアラート・削除などの処理を組める（競合ドメインにも同じ方法を使える）。
  - 弾く場合は、入力時にエラー文で「会社のメールアドレスをご入力ください」と明示する。送信後に黙って捨てない。
  - 営業目的の送信（フォーム営業）対策としては、受信後にフリーメール、URL件数、テンプレ文面などでフラグを立てて隔離する運用が紹介されている。
- なぜ効くか: 個人事業主、小規模企業、個人Gmailで調べる担当者もいるため、一律に弾くと取りこぼしが出る。一方で、デモや商談の枠を競合や営業メールに消費されるのは防げる。
- 根拠の強さ: 複数ソースの定説（実装方法）／経験則（どこで弾くかの判断）。国内でCVRや商談化率への影響を測ったデータは見つからなかった。
- 出典: https://knowledge.hubspot.com/ja/forms/block-form-submissions-from-specific-email-domains / https://experienceleaguecommunities.adobe.com/marketo-japan-31/%E3%83%95%E3%82%A9%E3%83%BC%E3%83%A0%E5%85%A5%E5%8A%9B%E3%81%AE%E9%9A%9B%E3%81%AB%E7%89%B9%E5%AE%9A%E3%82%AD%E3%83%BC%E3%83%AF%E3%83%BC%E3%83%89%E3%81%AE%E5%85%A5%E5%8A%9B%E5%88%B6%E9%99%90%E3%82%92%E3%81%8B%E3%81%91%E3%82%8B%E6%96%B9%E6%B3%95-233908 / https://funnel-ai.jp/media/contact-form-sales-block/ / https://keiyaku-watch.jp/download/01012_32/
- 例外・注意: 士業や中小企業向けの商材では、顧客自身がフリーメールを使うことが多い。弾くと母集団そのものを失う。

### 3-4. MA連携（HubSpot / Marketo / SATORI ほか）
- 原則: LPのフォームはMAのネイティブフォーム（または連携フォーム）で受け、流入元・閲覧ページ・DL資料をリード属性として記録する。後工程のスコアリングと商談化率の計測が前提。
- 具体ルール/数値:
  - 隠しフィールドで utm_source、utm_campaign、LP名、オファー名を渡す。資料DLは「サンクスページで即DL表示」と「メールでDLリンク送付」を併用する（メール到達で連絡先の正しさを確かめる）。
  - 広告の流入から受注までをID（GCLIDなど）で突き合わせる計測を整えないと、A/Bテストが「クリックされやすいデザイン」の選別に終わる（aurant）【要原典確認】。
  - ウェビナーは視聴ログ（視聴時間）をMAやSFAに連携して検討度の判断に使う（Salesforce）。
- なぜ効くか: BtoBのLP評価はCV数ではなく商談化率や受注率で行う必要があり、その前提がデータ連携だから。
- 根拠の強さ: 複数ソースの定説
- 出典: https://aurant-technologies.com/?p=3273 / https://www.salesforce.com/jp/small-business/btob-marketing/ / https://ferret-one.com/__/download/63bf637bd4c47d26d1e3893c/ferret%20One%20MA-ご紹介資料.pdf
- 例外・注意: 埋め込みフォームのデザインはMA側の制約を受けやすい（iframe型ではCSSが効かない場合がある）。デザインシステムでは「MAフォームの上書きCSS」をトークンとして用意しておくとよい（実装上の経験則）。

### 3-5. カレンダー予約の埋め込み（即時商談化）
- 原則: 本CV（デモ・相談）のフォームを送信した直後に、その場で日程予約まで完了させる。
- 具体ルール/数値:
  - immedio などのツールは、条件に合うリード（企業規模など）にだけ送信直後のポップアップで日程調整を出す。ベンダー公表値では「商談化率を最大33%向上」。導入事例ではタイミーのSDR商談化率が最大97.8%（導入前は全体46%）、rakumo は商談数が初年度に144%【いずれもベンダーのPR・要原典確認】。
  - 実装パターン: (a) フォームの下にカレンダーを埋め込む、(b) サンクスページにカレンダーを置く、(c) 条件分岐のモーダル。資料DLフォームでは (b) か (c) を使い、DLの完了を優先する。
- なぜ効くか: BtoBでは「資料を渡してから電話」までのタイムラグで温度が下がり、つながらなくなる。予約を即時に確定させれば、そのロスが消える。
- 根拠の強さ: データあり（ただしベンダーの自社発表のみ。独立した検証はない）
- 出典: https://webtan.impress.co.jp/r/prtimes/items/000000235.000106428 / https://webtan.impress.co.jp/r/prtimes/items/000000240.000106428 / https://saas.imitsu.jp/cate-scheduling-tool/service/4385 / https://ascii.jp/elem/000/004/401/4401636/
- 例外・注意: 全リードにカレンダーを出すと、情報収集段階の人にとっては心理的負担になる。条件分岐（規模、検討時期、「相談希望」の回答）で出し分ける。

---

## 4. PCメインのレイアウト

### 4-1. BtoBでもPCとSPの両対応は必須。ただし設計の主役はPC
- 原則: BtoBの最終CVと社内共有はPCで行われやすいが、検討段階のSP閲覧も無視できない。**PCファーストでデザインし、SPでも破綻しないこと**を品質基準にする。
- 具体ルール/数値:
  - ITコミュニケーションズ調査（2018年、意思決定関与者445名）: BtoB商材でも検討段階では**SPでのWebサイト閲覧が約5割（49.7%）**。PCとSPを使い分けて情報収集している【要原典確認・古い】。
  - BtoBサービス提供企業の注力先は、PCのみが82%、PCとSPの両方が14%（企業側の施策の重点であり、閲覧比率ではない）【要原典確認】。
  - 「BtoBサイトはPC 7割・SP 3割」という定番の数字の一次出典は見つからなかった（俗説扱い）。
- なぜ効くか: 移動中にSPで「見つけ」、社内のPCで「読み込み・CV・共有」する、というクロスデバイスの行動に合う。
- 根拠の強さ: データあり（古い単発調査）＋ 経験則（比率）
- 出典: https://markezine.jp/news/detail/30175 / https://newscast.jp/smart/news/0888048 / https://ecnomikata.com/pr/13074/ / https://webtan.impress.co.jp/u/2020/06/29/36538
- 例外・注意: SNS広告（Facebook・LinkedIn・X）経由のLPはSP比率が高くなりやすい。流入チャネルごとに実測し、SP主体の場合は設計の優先度を入れ替える。

### 4-2. 想定ビューポートとコンテンツ幅
- 原則: 1920×1080 が最多。1366〜1536px級のノートPCでもFVが崩れない（CTAが見える）ことを確認する。
- 具体ルール/数値:
  - StatCounter（日本のデスクトップ、2026年7月）: **1920×1080 が 23.32%** で首位、1536×864 が 7.5%、2560×1440 が 5.85%、**1366×768 が 4.36%**【要原典確認・月ごとに変動】。1536×864 は「1920×1080 のノートを表示倍率125%で使う」ケースに当たり、実際のCSS幅は1536px級が多いと考えるのが妥当（ここは推論）。
  - 検証すべきビューポート: **1280 / 1366 / 1440 / 1536 / 1920**。高さは 1366×768 の場合、ブラウザのUIを引くと**表示領域は約 650〜680px**しかない。FVの主要要素（見出し・CTA・実績）はこの高さに収める（推論、経験則）。
  - コンテンツ幅（max-width）の推奨: **1080〜1200px**（本文テキストの段はさらに狭く。4-3参照）。左右の余白は最低 24〜40px。背景色や画像は全幅（フルブリード）、テキストは中央のコンテナに入れる。
  - ブレークポイントの例: 1200 / 992 / 768 / 576px。
- なぜ効くか: 大画面で行が伸びすぎると読みにくく、小さいノートPCではFVのCTAが折り返しより下に落ちる。その両方を防ぐため。
- 根拠の強さ: データあり（解像度シェア）＋ 経験則（1080〜1200pxという幅は、公的基準ではなく業界の慣習）
- 出典: https://gs.statcounter.com/screen-resolution-stats/desktop/japan / https://zenn.dev/waka25/articles/ecfa01453ecf1e / https://allabout.co.jp/gm/gc/454493/3 / https://seahawkmedia.com/ja/
- 例外・注意: StatCounter はスマホ相当の解像度が混ざる集計もあり、注意が必要。最終的には自社のGA4のデータで確認する。

### 4-3. 本文タイポグラフィ（PC）
- 原則: ブラウザ標準の16pxを基準にする。日本語の横組みは1行40字以内。
- 具体ルール/数値:
  - 本文 **16px**（PCでは16〜18px。補足文は14px。注記は12px以上）。
  - 行長: **1行あたり全角35〜40字以内**。JLREQ は横組みで最大40字程度、WCAG（1.4.8）は CJK で40字以内。16pxで40字なら本文の段は**最大約640px**。2カラムの片側やカード内の本文はおのずとこの範囲に収まる。1200pxのコンテナを本文だけで使い切らない。
  - 行間: 日本語の本文は **1.7〜1.9**（行長が長いほど広げる）。見出しは 1.3〜1.5。
  - 見出しの目安（PC）: H1 32〜44px、H2 28〜36px、H3 20〜24px（経験則）。
- なぜ効くか: 行が長すぎると、行頭に戻るときに目が迷う。BtoBは読み込む量が多いため、読みやすさが離脱率に直結する。
- 根拠の強さ: 複数ソースの定説（JLREQ、WCAG、web.dev）。行間の具体値は経験則。
- 出典: https://github.com/w3c/jlreq-d/discussions/110 / https://web.dev/learn/accessibility/typography?hl=ja / https://www.env.go.jp/other/gyosei-johoka/web_gl/02_2.html
- 例外・注意: 「16px・35字・1.8」という組み合わせを一体で推奨した一次資料はない。要素ごとの根拠を組み合わせたもの。

### 4-4. 2カラムFV（左にコピー、右にビジュアル）とプロダクトUIの見せ方
- 原則: 左にコピー・CTA・実績、右にプロダクトのUI（実際の画面）を置く。BtoB SaaSでは「実際の画面」を見せることが期待されている。
- 具体ルール/数値:
  - 比率はテキスト 5：ビジュアル 7、または 1：1。CTAは左カラムのコピーの直下に置く（F型の視線の始点に合わせる）。
  - Baymard（海外）: テストした SaaS の販売サイトは、すべてスクリーンショットか動画でUIを見せていた。BtoBのユーザーは「実際にどう見えるか」をつかむ必要がある。抽象的な図だけのサイトもあった【海外・要原典確認】。
  - UIの見せ方: ブラウザやPCのフレームに入れる。要所に注釈（吹き出し）を付ける。架空データで見せる（実在する顧客データは使わない）。画面を簡略化した「デフォルメUI」も可。
  - 動画デモ: FVでは5〜15秒のミュートループ（自動再生・無音・字幕）。詳しいデモ（1〜3分）は機能セクションか「デモ動画を見る」モーダルに置く。静止画のスクリーンショットは「クリックすると何が起きるか」に答えにくい。
- なぜ効くか: 画面を見せることで、担当者は「自社で使えるか」を想像でき、決裁者は「現場で回るか」を判断できる。
- 根拠の強さ: 複数ソースの定説（UIを見せることの重要性）／経験則（比率や秒数）
- 出典: https://baymard.com/blog/highlight-saas-ui / https://www.seedance.tv/ja/blog/seedance-saas-hero-videos-2026 / https://framia.converge.ai/page/ja-JP/blog/saas-demo-seisaku-gaido / https://insivia.com/saas-screenshots-product-tours-for-conversion
- 例外・注意: 動画は重く、LCP（表示速度）が悪化しやすい。ポスター画像、遅延読み込み、圧縮が必須。UIのない商材（コンサル、人材、製造業の部材など）は、人物写真や図解、成果の数字をビジュアルの主役にする。

### 4-5. 視線（F型・Z型）とレイアウトの原則
- 原則: テキストの多い領域はF型（上部と左端に注視が集まる）、FVのように要素が少ない領域はZ型を前提に配置する。
- 具体ルール/数値:
  - NN/g（2006年に232名でアイトラッキング、11年後に再確認、PCとSPの両方）: 注視は上部と左側に集中する。小見出し、段落、箇条書きの**冒頭に情報を担う語**を置く。F型は「強い手がかりがないときのデフォルト」で、デザインで防ぐべきものとされる。
  - 実装: 左揃えの見出し、太字のキーワード、箇条書き、数字の強調。「交互配置（画像左・文字右 → 逆）」は機能紹介で多用されるが、長く続けると単調になるので3〜4ブロックまで（経験則）。
- なぜ効くか: BtoBの読み手は流し読みで「自分に関係する箇所」だけを探す。
- 根拠の強さ: データあり（NN/g のアイトラッキング）
- 出典: https://www.nngroup.com/articles/F-shaped-pattern-reading-web-content/ / https://nngroup.com/articles/text-scanning-patterns-eyetracking/
- 例外・注意: Z型については、F型ほど強い実証データは見つからなかった（定説扱い）。

### 4-6. 追従ヘッダーCTA・アンカーナビ・ホバー
- 原則: PCではヘッダーを追従させ、CTA（資料DL）を常に見えるようにする。長いLPにはアンカーナビを付ける。
- 具体ルール/数値:
  - ヘッダーの高さ 56〜72px（追従時は縮めてもよい）。要素は「ロゴ ＋ アンカーナビ（機能・事例・料金・FAQ） ＋ 副CTA（アウトライン） ＋ 主CTA（塗り）」。
  - ホバー: ボタンは色の濃淡と影の変化（150〜200ms）。カード全体をクリック可能にし、ホバーでわずかに浮かせる。ホバーはタッチ端末には存在しないため、ホバーでしか見えない情報は作らない。
  - ヒートマップ（Microsoft Clarity など）で、CTAのクリック率とスクロール到達率を確認する。CTAのクリックが全体の2%未満だった事例もある【要原典確認】。
- なぜ効くか: BtoBの読み手は必要な箇所（料金・事例）へ飛ぶため、アンカーナビで探す手間が減る。追従CTAは「読み終わった場所」からすぐCVできる。
- 根拠の強さ: 複数ソースの定説（ヘッダーの構成）／経験則（数値）。追従ヘッダーの効果を検証したA/Bデータは見つからなかった。
- 出典: https://www.kwm.co.jp/blog/lp-header / https://stock-sun.com/column/lp-heatmap/
- 例外・注意: 広告LPで外部リンクの多いグローバルナビを置くと離脱が増える。LP内のアンカーリンクに限る。フォームページではナビを外す（3-2）。

---

## 5. 国内BtoB LPの成果データ・メディアの知見

### 5-1. WACULのB2B LP・サイト研究（まとめ）
- 原則: 「長さ」より「FVの完結性」と「CVへの直行」が大事。事例は量、フォームは最小限。
- 具体ルール/数値【いずれも要原典確認・母数小】:
  - B2B LP 30件: 長さとCVRの相関はほぼない（約-0.23）。FVで完結しているLPはCVRが1.64倍（2019年）。
  - B2Bサイト21件: 直帰率38.2%、直行CV率58.0%（2020年）。
  - SaaSの事例ページ: 12件以上で急上昇、30件以上で逓減。
  - フォーム: 送信後のアンケートに約6割が回答。入力ステップと項目を最小限に絞るのが「勝ちパターン」。
  - 資料請求とホワイトペーパー（47社）: 件数ではなくその後の対応で差がつく。
- なぜ効くか: すでに興味を持った人を迷わせずCVさせることが、BtoBの成果の中心だから。
- 根拠の強さ: データあり（ただし一社の調査で母数が小さい）
- 出典: https://webtan.impress.co.jp/n/2019/10/28/34329 / https://ecnomikata.com/ecnews/24023/ / https://webtan.impress.co.jp/n/2020/08/19/37145 / https://markezine.jp/news/detail/30744 / https://markezine.jp/news/detail/31320 / https://webtan.impress.co.jp/n/2020/09/18/37532
- 例外・注意: 「縦長LPは不要」と読むのは誤り。FVで完結させたうえで、下部は検討を深める層の参照用と考える。

### 5-2. 才流（サイル）の知見（取得できた範囲）
- 原則: BtoBサイトやLPは「事業成果（商談・受注）から逆算」し、フォームと資料（営業資料・お役立ち資料）を型に沿って作る。
- 具体ルール/数値:
  - Speaker Deck「BtoBサイトのフォームページ作成・改善のポイント」: 確認画面を作らない、フォームページではヘッダーとフッターのリンクを外す、などのEFOチェック項目【要原典確認】。
  - 「営業資料のチェックリスト」「お役立ち資料の作成テンプレート」など、資料の型を公開している。LPと資料DLの連動を前提にした方法論。
  - e-BOOK『BtoBサイト改善ガイドブック2024』（NTTドコモビジネスの記事の執筆者紹介で言及）。
- なぜ効くか: 型があれば、制作の属人性を減らして成果を再現できる。
- 根拠の強さ: 経験則（コンサルの実務知見。今回は一次資料を確認できていない）
- 出典: https://speakerdeck.com/sairu_inc/btobsaitonohuomupezizuo-cheng-gai-shan-nopointo / https://speakerdeck.com/sairu_inc/document-sales-material-checklist / https://speakerdeck.com/sairu_inc/oyi-li-tizi-liao-falsezuo-cheng-tenhureto-zong-xing / https://www.ntt.com/bizon/d/00649.html
- 例外・注意: **「才流のBtoB LP勝ちパターン」の全体像（セクションの型やコピーの型）は今回は検証できていない**。sairu.co.jp/method への直接アクセスが必要。

### 5-3. 評価指標は「CVR」ではなく「商談化率・受注」
- 原則: BtoB LPの評価は商談化率から逆算する。CVRだけを最適化すると、商談につながらないリードが増える。
- 具体ルール/数値:
  - BtoB LPの平均CVRは2〜5%程度、最適化されたもので10%超（start-link。出典不明確、参考値）【要原典確認】。BtoBサイトのCVR目標は1%以上（NTTドコモビジネス）。
  - ホワイトペーパー経由の商談化率は約7割の企業で5%未満（2026年調査）。IDEATECH調査ではDLした資料に「がっかり」した人が9割弱（タイトルと中身の乖離）【要原典確認】。
  - ferret One配布の調査では、月間DLが501件以上の企業は年10本以上・1本30万円以上の制作をしている傾向【要原典確認】。
- なぜ効くか: BtoBは1件の受注単価が大きく、CV数より質のほうが売上に直結する。
- 根拠の強さ: 複数ソースの定説（指標の考え方）＋ データあり（ホワイトペーパーの商談化率）
- 出典: https://www.issoh.co.jp/column/details/16288/ / https://prtimes.jp/main/html/rd/p/000000166.000149156.html / https://webtan.impress.co.jp/n/2026/02/17/52160 / https://ferret-one.com/__/download/68087bfd4135b726ff4edcad/BtoBマーケティング%20調査データ2025%20ホワイトペーパー編.pdf / https://www.ntt.com/bizon/d/00649.html
- 例外・注意: ホワイトペーパーLPでは「タイトル詐欺」を避ける。LP上で目次や中身のサンプル（数ページ分）を見せると、期待とのずれが減る（推論）。

### 5-4. 個社事例（SmartHR、freee、Sansan、kintone、ベルフェイス、ストックマーク）
- 原則: 該当なし（調査の限界）。
- 具体ルール/数値: 今回の検索では、**SmartHR・freee・kintone・ベルフェイス・ストックマークのLP改善の定量事例（CVRやA/B結果）は見つからなかった**。Sansan は KARTE を Sansan事業で小さく検証し、成果を確認してから Bill One や Contract One に横展開したという進め方の事例のみ（MarkeZine）。
- なぜ効くか: —
- 根拠の強さ: —
- 出典: https://markezine.jp/article/detail/46934
- 例外・注意: これらの企業のLPは、実在する参考デザインとして目視で分析する価値はある（FVの2カラム、導入社数、ロゴ帯、セキュリティのページなど）。ただし公開された成果データはない。最終成果物で「○○社の勝ちパターン」と書く場合は、観察に基づくものだと明記すること。

---

## 6. BtoCの手法のBtoBへの転用

### 6-1. 煽り・限定性・派手な装飾
- 原則: BtoBの判断は論理・ROI・リスクに寄る。偽の緊急性や過剰な装飾は信頼を損なう方向に働きやすい。
- 具体ルール/数値: BtoBはシンプルなデザイン、BtoCはターゲット層に合わせた装飾、という対比が一般的（stock-sun）。Gartnerでは、73%が的外れな売り手を避ける。
- なぜ効くか: 稟議では「なぜ今か」を論理で説明する必要があり、煽り文句は社内資料に転記できない。
- 根拠の強さ: 経験則・俗説（**BtoBで限定訴求が逆効果になることを示すA/Bデータは見つからなかった**）
- 出典: https://stock-sun.com/column/btob-company-lp/ / https://www.issoh.co.jp/column/details/16288/
- 例外・注意: 実在する期限（キャンペーンの締め切り、ウェビナーの開催日、補助金・助成金（IT導入補助金など）の申請期限、価格改定の告知）は正当な緊急性として有効。「理由のある期限」は転用できる。

---

## BtoC→BtoB 転用マトリクス

| BtoCの手法 | BtoBでの扱い | 転用の仕方・注意 | 根拠の強さ |
|---|---|---|---|
| FVで完結させる（ベネフィット＋CTA） | **◎ そのまま転用** | WACULの1.64倍。サービスのカテゴリ名と「誰向けか」を足す | データあり |
| 社会的証明（利用者数・ロゴ・レビュー） | **◎ 強化して転用** | 個人の口コミではなく「企業ロゴ・導入社数・業種別事例・定量効果」 | 複数ソース |
| 権威（受賞・メディア掲載・No.1） | **○ 転用** | ITreview Grid Award、BOXIL などの第三者評価、認証。No.1表記は注記が必須 | 複数ソース |
| FAQ | **◎ 転用** | 稟議の想定問答として。セキュリティ・契約・連携を厚く | 複数ソース |
| EFO（項目削減・確認画面なし・ナビ除去） | **◎ 転用** | 会社名・部署は追加するが、最小主義は同じ。任意項目は送信後へ | データあり |
| CTAの反復配置・追従CTA | **○ 転用** | PCヘッダーに追従。文言は「資料DL（無料）」など低圧に | 経験則 |
| 限定性・希少性（残りわずか・今だけ） | **× 原則不可** | 理由のある期限（補助金・開催日・価格改定）のみ可 | 経験則 |
| 煽り・恐怖訴求（「損してます」） | **△ 慎重に** | 課題提起は「業務の課題」を事実ベースで。法改正対応（インボイス・電帳法）のような客観的な期限は有効 | 経験則 |
| 派手な装飾・手書き風・赤黄の強調 | **× 逆効果になりやすい** | 信頼感重視の落ち着いた配色。強調はアクセント色1色＋数字の大きさで | 経験則 |
| 体験談（顧客の声・顔写真） | **○ 転用** | 個人の感想ではなく「役職・企業名・定量成果」つきの事例に | 複数ソース |
| 価格の訴求（割引・初回無料） | **△** | 無料トライアルや初期費用無料は有効。値引き訴求は安さだけで比較されるリスク | 経験則 |
| 即時購入・カート | **× 置き換え** | 「資料DL／デモ予約／トライアル」の多段CVに置き換える | 複数ソース |
| 縦長ストーリーLP（漫画・物語） | **△** | 長さとCVRに相関なし（WACUL）。ストーリーは「事例」の形で | データあり |
| 退出時ポップアップ | **△** | 「資料だけでも」のマイクロCVなら可。過剰な表示は品位を損なう | 経験則 |
| チャットボット | **○** | 導入相談・料金質問の窓口として。営業時間外の対応を明示 | 経験則 |
| SPファーストの1カラム | **△ 置き換え** | PCファースト＋レスポンシブ。SPでも最低限CVできること | データあり（SP閲覧5割） |

---

## 主要な矛盾・論争点

1. **LPの長さ: 「縦長で網羅」か「FVで完結」か**
   - 制作会社のテンプレートは10セクション以上の網羅型が主流。一方、WACULの調査（30件）は長さとCVRの相関はほぼない（-0.23）、FVで完結すれば1.64倍とする。
   - 整理: 両立できる。FVでCVできる状態を作り、下部は決裁者向けの参照用として置く。WACULの母数は小さいため、決定的な証拠とは言えない。

2. **フォームの項目数: 量か質か**
   - 「5項目程度に絞る」（国内コラム、WACUL）と、「役職・規模を取らないと営業が回らない」（現場の実務）がぶつかる。
   - 整理: 送信後のアンケート（約6割が回答）、データ補完、オファーごとの段階設計で緩和できる。電話番号を必須にするかは、架電前提の組織かどうかで決まり、統一した正解はない。

3. **フリーメールを弾くか**
   - 弾けば商談の効率は上がるが、取りこぼしが出る。国内で影響を測ったデータはない。
   - 整理: ホワイトペーパーは許可してフラグ付け、デモや見積もりでは会社ドメインを要求する段階運用。ターゲットがSMBや士業なら弾かない。

4. **料金を公開するか**
   - 公開は予算不一致の商談を減らす。非公開は大型案件の柔軟性と値引き余地を守る。海外ではエンタープライズの約8割が非公開（古いデータ）。
   - 国内データはない。整理: 下限表示か料金表DLのハイブリッド。

5. **ホワイトペーパーを量産するか**
   - DLは増えるが、商談化率5%未満が約7割。「DLされても質が低い」「DL後の電話は逆効果」という指摘もある。
   - 整理: 評価をDL数から商談化率に変え、本CV（デモ予約）への即時導線（カレンダー）を併設する。

6. **SPの重要度**
   - 「BtoBはPC中心」（企業の82%がPCに注力）と、「検討段階ではSP閲覧が約5割」（2018年調査）が食い違う。「PC 7割」という定番の数字は一次出典を確認できなかった。
   - 整理: PCでデザインし、SPは必須の品質基準として扱う。流入チャネル別の実測で判断する。

7. **無料トライアルかデモか**
   - 海外では、トライアルはCTRが高く、デモはCVRが高い。CTAの数はデモ型が約40%、トライアル型が約12%。国内では「導入負荷が高い商材にトライアルは不向き」という枠組み（TorchUp）がある。
   - 整理: 初期設定やデータ連携の負荷で選ぶ。併記する場合は、主と副を明確に分ける。

8. **カレンダー即時予約の効果**
   - 商談化率97.8%などの数値は、すべてベンダーのプレスリリース。独立した検証はない。

---

## 出典一覧

※WebFetchは全ドメインで失敗したため、以下はすべて検索結果の抜粋に基づく。数値は原典での確認を推奨する。

### 国内: 調査・データ
- WACUL「B2B LPの勝ちパターン」（FV完結で1.64倍）: https://webtan.impress.co.jp/n/2019/10/28/34329 / https://ecnomikata.com/ecnews/24023/
- WACUL 資料請求とホワイトペーパーDL（47社）: https://webtan.impress.co.jp/n/2020/09/18/37532
- WACUL B2Bサイトの直帰率・直行CV率（21サイト）: https://webtan.impress.co.jp/n/2020/08/19/37145
- WACUL Lab SaaS事例数（12件・30件）: https://markezine.jp/news/detail/30744 / https://minkabu.jp/news/4169519
- WACUL フォーム（送信後アンケートに約6割が回答）: https://markezine.jp/news/detail/31320 / https://markezine.jp/article/detail/31320
- ネオマーケティング 稟議実態調査2026（540名）: https://markezine.jp/news/detail/77609
- アイティメディア 製品導入時の情報収集: https://www.zaikei.co.jp/releases/2146159/ / https://zaikei.co.jp/releases/2238324/
- ITコミュニケーションズ BtoB購買行動（SP閲覧約5割）: https://markezine.jp/news/detail/30175 / https://newscast.jp/smart/news/0888048
- BtoB企業のデバイス注力先: https://ecnomikata.com/pr/13074/
- ホワイトペーパー実態調査2026: https://prtimes.jp/main/html/rd/p/000000166.000149156.html
- IDEATECH ホワイトペーパーへの失望: https://webtan.impress.co.jp/n/2026/02/17/52160 / https://webtan.impress.co.jp/n/2025/05/16/49172
- ベーシック（ferret One）調査レポート: https://ferret-one.com/__/download/68087bfd4135b726ff4edcad/ / https://webtan.impress.co.jp/r/prtimes/items/000000604.000006585
- Cone 営業資料調査: https://webtan.impress.co.jp/n/2026/04/06/52431
- immedio の事例（タイミー、rakumo）: https://webtan.impress.co.jp/r/prtimes/items/000000235.000106428 / https://webtan.impress.co.jp/r/prtimes/items/000000240.000106428 / https://ascii.jp/elem/000/004/401/4401636/
- TorchUp トライアルか商談か: https://www.tv-tokyo.co.jp/plus/external-pr/entry/305193.html
- StatCounter 日本のデスクトップ解像度: https://gs.statcounter.com/screen-resolution-stats/desktop/japan

### 国内: 方法論・解説
- 才流 Speaker Deck（フォーム、営業資料、お役立ち資料）: https://speakerdeck.com/sairu_inc/btobsaitonohuomupezizuo-cheng-gai-shan-nopointo / https://speakerdeck.com/sairu_inc/document-sales-material-checklist / https://speakerdeck.com/sairu_inc/oyi-li-tizi-liao-falsezuo-cheng-tenhureto-zong-xing
- NTTドコモビジネス BizOn（才流の執筆、BtoBサイト）: https://www.ntt.com/bizon/d/00648.html / https://www.ntt.com/bizon/d/00649.html / https://www.ntt.com/bizon/d/00650.html
- 一創 BtoB LP制作: https://www.issoh.co.jp/column/details/16288/
- start-link BtoB LP最適化、CVR改善、EFO: https://start-link.jp/hubspot-ai/btob-marketing/website-cro/btob-lp-optimization-guide / https://start-link.jp/hubspot-ai/btob-marketing/website-cro/cvr-improvement-btob-15 / https://start-link.jp/hubspot-ai/btob-marketing/website-cro/efo-form-optimization-20
- funnel-ai（稟議資料、LP CVR、ワイヤー、フォーム営業ブロック）: https://funnel-ai.jp/media/crm-ringi-doc/ / https://funnel-ai.jp/media/lp-cvr/ / https://funnel-ai.jp/media/btob-lp-wireframe-cvr-improvement/ / https://funnel-ai.jp/media/contact-form-sales-block/
- stock-sun（BtoB LP、ホワイトペーパー、ヒートマップ）: https://stock-sun.com/column/btob-company-lp/ / https://stock-sun.com/column/btob-company-white-paper/ / https://stock-sun.com/column/lp-heatmap/
- onamae.com SaaS LP: https://www.onamae.com/business/article/335567/
- kwm LPヘッダー: https://www.kwm.co.jp/blog/lp-header
- Web担「勝手にEFO分析」: https://webtan.impress.co.jp/e/2015/04/17/17004
- Web担 導入事例ページ: https://webtan.impress.co.jp/u/2020/04/20/35835
- Web担 クロスデバイス: https://webtan.impress.co.jp/u/2020/06/29/36538
- ferret One LPO資料: https://ferret-one.com/__/download/60b45889ae9af85c85ddec3a/ferretOne-LPO.pdf
- ITmedia オルタナティブ・ブログ（営業提案書、ホワイトペーパー、Gartner解説）: https://blogs.itmedia.co.jp/three-view/2024/04/salesproposal-template.html / https://blogs.itmedia.co.jp/business20/2025/07/b2b.html
- ITセレクト 製品選定: https://www.itmedia.co.jp/itselect/article/news/9374/
- MarkeZine Sansan KARTE: https://markezine.jp/article/detail/46934
- aurant BtoB CVR×LP: https://aurant-technologies.com/?p=3273
- クロス・マーケティング BtoB価格設定: https://www.cross-m.co.jp/report_all/btob-pricing-strategy
- ITreview SaaSセキュアチェック: https://www.itreview.jp/saas-securecheck/products/salesforce-sales-cloud
- 浜松市 ASP・SaaSチェックリスト: https://www.city.hamamatsu.shizuoka.jp/documents/171272/09_aspsaaschekkrisuto.pdf
- HubSpot ドメインブロック: https://knowledge.hubspot.com/ja/forms/block-form-submissions-from-specific-email-domains
- Marketo コミュニティ（入力制限）: https://experienceleaguecommunities.adobe.com/marketo-japan-31/
- JLREQ・WCAG（行長）: https://github.com/w3c/jlreq-d/discussions/110
- web.dev タイポグラフィ: https://web.dev/learn/accessibility/typography?hl=ja
- 環境省 ウェブサイト作成ガイドライン: https://www.env.go.jp/other/gyosei-johoka/web_gl/02_2.html
- zenn コンテンツ幅: https://zenn.dev/waka25/articles/ecfa01453ecf1e

### 海外（補足）
- Gartner 61%がrep-freeを好む: https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience
- NN/g F型パターン: https://www.nngroup.com/articles/F-shaped-pattern-reading-web-content/
- Baymard SaaS UIの提示: https://baymard.com/blog/highlight-saas-ui
- Navattic 5,625件のCTA分析: https://navattic.com/blog/trial-demo-product-tour
- Martech.org トライアルとデモ: https://martech.org/free-trial-vs-demo-whats-more-effective-in-b2b-saas-ads
- Clearbit リードフォーム: https://clearbit.com/blog/lead-forms
- ZoomInfo フォーム最適化: https://pipeline.zoominfo.com/marketing/web-form-optimization
- SaaStr 料金非公開: https://www.saastr.com/dear-saastr-why-do-so-many-b2b-vendors-not-show-prices-for-enterprise-plans
- G2 料金の透明性: https://learn.g2.com/software-pricing-transparency
- Insivia SaaSのスクリーンショット: https://insivia.com/saas-screenshots-product-tours-for-conversion
