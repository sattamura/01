# I. 色のメリハリ（コントラスト・視覚階層）の勝ち筋ロジック

- 対象: BtoB・PCメインのLP（BtoCの知見は「BtoBへの読み替え」を付けて収録）
- 既存調査との分担: 「配色70:25:5」（C-01）、「CTA色はコントラストと孤立」（B-13 / C-03）、「BtoB配色はコーポレートカラー基軸」（C-29）は収集済みのため扱わない。本ファイルはその**下位ロジック**（なぜ・どこまで・どう測るか）を深掘りする。
- 調査日: 2026-12-02
- **原典確認の制約**: 本セッションでは www.nngroup.com / web.dev / www.w3.org が WebFetch で名前解決できず（ネットワーク許可外）、他ドメインの本文取得も行っていない。数値・主張はすべて WebSearch の検索抜粋による。
- **追記（原典確認）**: その後 curl で www.nngroup.com / baymard.com / cxl.com / web.dev の本文を読み、I-02, I-03, I-04, I-05, I-09, I-11, I-13, I-14 を confirmed に更新した（JSONの check を参照）。残り9件は許可ドメイン外の出典のため unreachable のまま。WCAGの閾値などは複数の独立ソース（WebAIM、MDN、Stanford、EU出版局、web.dev抜粋）で一致しているため実質的な信頼度は高い。

---

## I-01 孤立効果（フォン・レストルフ効果）は「唯一性」で効かせる

- **原則**: CTAを目立たせる力は色そのものではなく「周囲と違うのはそれだけ」という状態から生まれる。主CTAの色・形はページ内の他要素で使い回さない。
- **具体ルール・数値**
  - Hedwig von Restorff（1933）の記憶実験: 同質なリストの中で1つだけ異なる項目が想起されやすい。
  - 主CTA色＝ページ内で他に使わない色（リンク色、見出し装飾、アイコン、図版のハイライトにも使わない）。
  - 効くのは「相対的な孤立」。周囲がすべて目立とうとしている（ノイズが多い）と効果は打ち消される。余白は孤立を作る手段。
  - 「乱用すると価値が下がり混乱を招く」（複数の実務記事で共通の注意）。
- **なぜ効くか**: 前注意的処理で「異物」は探さなくても目に入る。同じ色が他にあると「異物」ではなくなり、検索コストが上がる。
- **根拠の強さ**: 心理学的現象としては確立（consensus）。CTAのCVRへの効果量を孤立効果だけで切り出した対照実験は見つからず、「CVが2倍」などの数字は出典不明の体験談。
- **出典**: Convertize（https://www.convertize.com/von-restorff-effect）、Attention Insight（https://attentioninsight.com/the-cognitive-science-of-visual-hierarchy-why-your-users-eyes-skip-your-cta/）、UX Planet（https://uxplanet.org/memorable-ui-elements-are-those-that-stand-out-from-the-rest-851841264c5）
- **BtoB読み替え**: BtoBは「資料請求」「お問い合わせ」「デモ予約」と副CTAが多くなりがち。孤立色は主CVの1種類だけに割り当て、副CTAはアウトライン/ゴーストボタンに落とす。
- **例外・注意**: 「CTA色は〇〇色が最強」は俗説（B-14参照）。色の選定より「他で使っていないか」の監査が先。

## I-02 視覚階層は色相ではなく明度・彩度の差で作る

- **原則**: 何が強いかを決めるのは「明度（value）と彩度の差」。同じ明度の別色相を並べても階層は生まれない。
- **具体ルール・数値**
  - NN/gは、階層は要素と周囲の明度・彩度の差から生まれ、色相自体からではないとする。
  - CXLの見解: CVを動かすのは色相ではなく「ページの他の部分に対してどれだけ際立つか（コントラスト）」。EyeQuantも「色の影響はページの視覚階層への影響次第」と紹介。
  - 実務: 主CTAは「ページで最も彩度が高い」か「ページで最も明度差が大きい」のどちらか（できれば両方）にする。
- **なぜ効くか**: 周辺視野・ぼかした状態では色相の差は弱く、明暗差が残る。色覚多様性やグレースケール環境でも明度差は保たれる。
- **根拠の強さ**: consensus（NN/g、CXL、EyeQuant）。
- **出典**: NN/g 動画 Contrast（https://www.nngroup.com/videos/visual-principle-contrast/）、CXL（https://cxl.com/blog/which-color-converts-the-best/）、EyeQuant（https://www.eyequant.com/blog/button-color-on-websites）
- **BtoB読み替え**: コーポレートカラーが青系で、CTAも別の青系にしたい場合、色相を変えるより明度・彩度を大きく変える（濃紺地に明るいオレンジ、白地に彩度の高い青など）。
- **例外・注意**: 赤いページに赤いCTAは目立たない。色の効果は常に「そのページの他の色」との相対で決まる。

## I-03 強弱はサイズ・明度・彩度・余白の4軸を組み合わせ、段階を絞る

- **原則**: 視覚的重みは色だけでなくサイズ・明度・彩度・余白（周囲の空き）で決まる。1つの軸だけで差をつけず、重要度の段階ごとに複数軸を揃えて変える。段階は少なく（目安3段階）。
- **具体ルール・数値**
  - NN/g: 階層の道具は「色とコントラスト」「スケール（相対サイズ）」「グルーピング」。大きいものほど注意を引き、重要度を示す。
  - NN/g本文: サイズは小・中・大の「3つまで」（見出し・小見出し・本文）。「すべてをコントラストすると何も目立たない」。
  - 実務上の段階設計例:
    - レベル1（主CTA・主見出し）: 大きい／最も高彩度or最大明度差／周囲に広い余白
    - レベル2（セクション見出し・実績数字）: 中／メインカラーまたは濃色／標準余白
    - レベル3（本文・注記）: 標準〜小／黒〜濃グレー（4.5:1以上）
  - 「すべてを強調するとすべてが弱くなる」（複数資料）。
- **なぜ効くか**: 複数の軸が同じ方向を指すと、ぼかしても縮小しても順位が崩れない（冗長性）。
- **根拠の強さ**: consensus（NN/gの本文で「サイズは3つまで」を確認）。
- **出典**: NN/g Visual Hierarchy（https://www.nngroup.com/articles/visual-hierarchy-ux-definition/）、NN/g Scale（https://www.nngroup.com/videos/scale-visual-principle/）、NN/g Principles of Visual Design（https://www.nngroup.com/articles/principles-visual-design/）
- **BtoB読み替え**: PCの広い画面では余白を確保しやすいので、色の強さに頼らず「余白で孤立させる」比率を上げると、落ち着いたBtoBトーンのまま主CTAを立てられる。
- **例外・注意**: NN/gは、設計した階層が意図どおりに読まれるかをターゲットユーザーで確認するよう勧めている。

## I-04 「薄いグレー文字」で弱めない。弱めたいなら情報を減らす

- **原則**: 優先度の低い要素を淡いグレーにして弱めるのはNG。読めない・見つからない・アクセシブルでない。弱めるなら情報量を減らすか、サイズ・位置で下げる。
- **具体ルール・数値**
  - NN/g（Katie Sherwin「Low-Contrast Text Is Not the Answer」）: 低コントラスト文字は流行だが「判読できない、見つけられない、アクセシブルでない」。大手がやっているから検証済みと誤解して広がる。
  - 本文・注記・フォームのラベル・フッターも4.5:1以上（I-05）。
  - 代替: 情報密度を下げる、文字サイズ・ウェイト・配置で階層をつける。
- **なぜ効くか**: 知覚できない要素は使えない。明るい環境のノートPCや外部モニタの設定差で、淡いグレーは容易に消える。
- **根拠の強さ**: consensus（NN/g＋WCAG）。
- **出典**: NN/g（https://www.nngroup.com/articles/low-contrast/）、NN/g動画（https://www.nngroup.com/videos/alternatives-low-contrast-text/）
- **BtoB読み替え**: BtoBは料金の注記、契約条件、導入社数の注釈など「小さいが読まれるべき情報」が多い。決裁者層は高年齢寄りのこともあり、淡グレー注記は特に避ける。
- **例外・注意**: 無効状態（disabled）のUIはWCAGのコントラスト要件の対象外だが、LPでは無効ボタン自体を出さない方がよい。

## I-05 テキストのコントラスト比: 4.5:1 / 3:1 / 7:1

- **原則**: 文字と背景のコントラスト比はWCAG 2.x AAで通常文字4.5:1以上、大きな文字3:1以上。読ませる本文はAAA 7:1を狙う。
- **具体ルール・数値**
  - 通常文字: 4.5:1以上（AA, 1.4.3）。
  - 大きな文字: 3:1以上。大きな文字＝18pt（約24px）以上、または14pt（約18.5px）以上の太字。
  - AAA（1.4.6）: 通常7:1、大きな文字4.5:1。web.devは弱視・色覚多様性の利用者のため7:1を推奨。
  - 丸め禁止: 4.47:1は不合格（WebAIM）。
  - 国内: デジタル庁デザインシステム（DADS）はJIS X 8341-3:2016とWCAG 2.2に準拠と明記。
- **なぜ効くか**: 4.5:1は視力約20/40相当の視力低下を補う水準として設定された。
- **根拠の強さ**: law/基準（WCAG・JIS）。数値は多数ソースで一致。
- **出典**: W3C Understanding 1.4.3（https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html）、web.dev（https://web.dev/articles/color-and-contrast-accessibility）、WebAIM（https://webaim.org/articles/contrast/）、MDN（https://developer.mozilla.org/en-US/docs/Web/Accessibility/Understanding_WCAG/Perceivable/Color_contrast）、デジタル庁（https://www.digital.go.jp/policies/servicedesign/designsystem）
- **BtoB読み替え**: 官公庁・自治体・大企業向け、また公共調達ではJIS X 8341-3準拠を求められることがある。LPでもAAを最低ラインとしておけば後から作り直さずに済む。
- **例外・注意**: ロゴ・装飾的なテキスト・画像内の偶発的なテキストは対象外。ただし「画像で作った見出しバナー」は対象。

## I-06 非テキストのコントラスト 3:1（ボタン輪郭・入力欄・アイコン・グラフ）

- **原則**: 操作に必要なUI部品（ボタンの境界、入力欄の枠、チェックボックス）と意味を持つ図形（グラフ、アイコン）は隣接色に対して3:1以上（WCAG 2.1〜 1.4.11、AA）。
- **具体ルール・数値**
  - フォームの入力欄枠: 白背景で薄いグレー枠（#E0E0E0等）は3:1未満になりやすい。
  - ゴースト/アウトラインの副CTA: 枠線と背景の比が3:1以上。
  - グラフの系列色・実績図表: 隣接系列・背景と3:1以上、または色以外の手がかり（ラベル・パターン）。
  - DADS: ドロップシャドウではコントラスト比を確保できないため、コントラストを確保するボーダーを引く。
- **なぜ効くか**: 「そこにボタン/入力欄がある」と認識できなければ操作されない。
- **根拠の強さ**: law/基準（WCAG 1.4.11、DADS）。
- **出典**: W3C Understanding 1.4.11（https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html）、デジタル庁 DADS資料（https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/79b783f4-5265-4044-a374-f8f6ccd6e5da/d3abed7f/20260806_meeting_How-to-use-DADS_outline_04.pdf）
- **BtoB読み替え**: BtoBはLP内フォーム（資料請求）が主CVのことが多い。入力欄の枠の薄さはEFOの一部として監査する。
- **例外・注意**: 塗りボタンでラベル文字が4.5:1を満たし、ボタン形状がテキストで判別できる場合、塗りと背景の3:1は必須ではないという解釈もある。迷ったら3:1を満たす。

## I-07 APCAは「参考の物差し」。基準はWCAG 2.xで判定する

- **原則**: APCA（WCAG 3候補のコントラスト算法）は暗色域・中間色の判定でWCAG 2.xより知覚に近いとされるが、正式基準ではない。合否はWCAG 2.x、デザイン判断の補助にAPCAを使う。
- **具体ルール・数値**
  - APCA作者（Myndex）のガイド: 本文カラムはLc 75以上（18px/400以上）、流暢に読ませる本文はLc 90推奨、非本文はLc 60、大見出しはLc 45。必要Lcはフォントサイズとウェイトで変わる。
  - 目安の対応: Lc 45≒WCAG 3:1、Lc 75≒7:1（作者による）。二次解説では「Lc 60≒4.5:1」とする例もあり、資料で揺れる。
  - WCAG 2.xの弱点（作者の主張）: 黒に近い暗色の組み合わせでコントラストを過大評価（不当に合格）、白文字では過小評価（不当に不合格）。例: オレンジ系の組み合わせがWCAG 2.97:1で不合格、APCAではLc 61で可読。
  - W3C自身、WCAG 3草案は成熟しておらず権威あるものとして扱わないよう注記。
- **なぜ効くか**: 白文字＋オレンジCTAや、ダーク帯上の濃グレー文字など、LPで頻出する組み合わせの「数値と実感のズレ」を説明できる。
- **根拠の強さ**: heuristic〜consensus未満（作者中心の資料。論争あり）。
- **出典**: Myndex APCA（https://github.com/Myndex/apca-introduction）、Why APCA（https://www.github.com/Myndex/SAPC-APCA/blob/master/documentation/WhyAPCA.md）、W3C WCAG3 How-to（https://www.w3.org/WAI/GL/WCAG3/2022/how-tos/visual-contrast-of-text）、Dan Hollick（https://typefully.com/DanHollick/wcag-3-and-apca-sle13GMW2Brp）
- **BtoB読み替え**: ダーク帯（I-09）を使う場合、WCAG 2.xでは合格でもAPCAで低い暗色×暗色の組み合わせ（濃紺地に濃グレー文字など）を避ける判断に使う。
- **例外・注意**: 契約・調達要件でアクセシビリティ準拠を問われるのはWCAG 2.x / JIS。APCAで「合格」でもWCAG 2.xで不合格なら不合格として扱う。

## I-08 セクション背景の明度切り替えで区切りとリズムを作る

- **原則**: 白→淡色（ごく薄いグレー/ブランド色の極薄ティント）→白→濃色帯、のように背景明度を段階的に切り替え、罫線なしでセクションの区切りと読み進めるリズムを作る。
- **具体ルール・数値**
  - Anthony Hobday「Change background to contrast content」: ページ途中で背景色を切り替える。白っぽいスクリーンショットが白背景に溶ける場面で特に有効。切り替えは「ドラマチックにする必要は通常ない」。
  - 実務の型（本調査の整理）: 基本は白、比較・機能・FAQなど情報が密なブロックは淡色、実績数字・事例・最終CTAは濃色帯（I-09）。
  - 淡色の振れ幅は小さく（白との明度差はわずか）。淡色同士を連続させると区切りが消える。
  - 濃色帯は多くても2〜3回まで（使いすぎるとリズムでなく分断になる。経験則）。
- **なぜ効くか**: 背景の変化はゲシュタルトの「共通領域」として機能し、見出しを読まずに「ここから別の話」と分かる。スクリーンショットや白いカードの輪郭も立つ。
- **根拠の強さ**: heuristic（デザイン実務の定説。効果量データはなし）。
- **出典**: Anthony Hobday（https://anthonyhobday.com/sideprojects/visualtechniques/techniques/background/change-background-to-contrast-content）、Hobday Visual concepts（https://anthonyhobday.com/sideprojects/visualconcepts/）
- **BtoB読み替え**: BtoB SaaSは管理画面のスクリーンショットが白基調なので、製品画面を載せるセクションは淡色背景にするのが定石。PCの横長画面では背景帯を全幅、中身は最大幅で揃える。
- **例外・注意**: 背景を切り替えるたびに文字色・リンク色・ボタン色のコントラストを再確認する（同じリンク色が淡色背景で4.5:1を割ることがある）。

## I-09 ダーク帯（濃色背景）の使いどころと作り方

- **原則**: 濃色帯は「ここは別格」という合図。実績数字、導入ロゴ・事例の要約、最終CTAなど、ページの山場に限定して使う。長文の説明は明るい背景に置く。
- **具体ルール・数値**
  - NN/gの文献レビュー: 通常視力の利用者では一般に明るい背景（ポジティブ極性）の方が読みやすく、文字が小さいほどその差が出る。→長文はダーク帯に置かない。
  - Material Designのダークテーマ: 真っ黒ではなく濃いグレー（#121212）を推奨。影・奥行きを表現でき、目の疲れを減らす。アクセント色は彩度を落とす。ブランドの色味を出すなら主色を低不透明度（例8%）で重ねる。
  - ダーク帯の文字: 白（またはごく淡い色）で4.5:1以上。暗色×暗色の組み合わせはAPCAでも確認（I-07）。
  - ダーク帯上のCTA: ページで最も明るい/彩度の高い要素にする。ボタン塗りとダーク帯で3:1、ボタン文字とボタン塗りで4.5:1（I-17）。
- **なぜ効くか**: ページの大半が明るい中で暗い帯は明度の孤立（I-01）を起こし、スクロール中でも「重要ブロック」と知覚される。
- **根拠の強さ**: 可読性はdata（NN/gが参照する研究）、配置は経験則（heuristic）。
- **出典**: NN/g Dark Mode（https://www.nngroup.com/articles/dark-mode/）、Material Dark theme（https://m2.material.io/design/color/dark-theme）、Google Codelab（https://codelabs.developers.google.com/codelabs/design-material-darktheme）
- **BtoB読み替え**: BtoBでは「導入社数・継続率・削減時間」の実績帯と、ページ末尾の「資料請求/デモ予約」帯の2か所がダーク帯の定位置。濃色はコーポレートカラーの最暗部（濃紺など）を使うとブランドと矛盾しない。
- **例外・注意**: 白内障など一部の低視力ユーザーには暗い背景が有利という指摘もある（NN/g）。ダーク帯自体は問題ではなく「長文をダーク帯に置く」のが問題。

## I-10 数字の強調は「サイズ＋濃色」で、CTA色は使わない

- **原則**: 実績数字（導入社数、削減率など）は大きさと太さで強調し、色はメインカラー/濃色（またはダーク帯上の白）にする。CTAのアクセント色を数字に使うと主CTAの孤立が崩れる。
- **具体ルール・数値**（経験則として整理）
  - 数字は本文の2〜4倍程度のサイズ、単位（社・%・時間）は数字の40〜60%程度に縮める。
  - 数字の直下に「何の数字か」「母数・時点」の注記を4.5:1以上で置く（景表法の観点はD章参照）。
  - 1ブロックに並べる数字は3〜4個程度。全部を同じ強さにせず、最も訴求したい1つを大きくする選択肢もある。
- **なぜ効くか**: 数字は具体性で信頼を作るが、色まで強いとCTAと視線を奪い合う。アクセント色は「押す場所」の記号として温存する。
- **根拠の強さ**: heuristic（国内LPの実例で数字を大きく掲示する傾向は確認できるが、色の使い分けの検証データはない）。
- **出典**: 国内LP支援会社の実績表示例（https://stock-sun.com/service/lp-consulting/ ※本文未確認）、Red Hat ブランドカラー（https://www.redhat.com/ja/about/brand/standards/color）
- **BtoB読み替え**: BtoBの数字は「決裁資料に転記される」前提で、注記（調査時期・母数）とセットで強調する。数字だけ大きく注記が薄いのは信頼を損なう。
- **例外・注意**: 料金表の「おすすめプラン」等でアクセント色を使う場合も、CTAボタンと同じ色は避け、枠・ラベルで区別する。

## I-11 アクセント色の使用面積と「使いすぎ」の弊害

- **原則**: アクセント色・塗りボタンは1画面（1セクション）に1つ。使うほど1つあたりの誘目性が落ち、「どこを押すべきか」が分からなくなる。
- **具体ルール・数値**
  - Baymard: 主ボタンに注目を集めるには「固有のスタイル・目立ち・一貫した配置・説明的なマイクロコピー」が必要で、ECサイトの48%がいずれかを欠いている。色は主ボタンを他のボタンから際立たせる重要な手がかり。
  - デザインシステムの規定例: 英国赤十字「主ボタンはページ/セクションに1つ」、UW Medicine「同じ視覚領域に複数の塗り（主）ボタンを置かない」。
  - Red Hat ブランド基準: 1つの構成で使う二次色は1〜2色まで。
  - 副ボタンはアウトライン、淡い塗り、グレースケールで差をつける（Balsamiq）。
- **なぜ効くか**: 孤立効果は「他に同じものがない」ことに依存する（I-01）。強調の総量が増えると相対差が縮む。
- **根拠の強さ**: data（Baymard 48%、ただし色単独の数字ではない）＋consensus（各デザインシステム）。
- **出典**: Baymard（https://baymard.com/blog/button-design）、British Red Cross DS（https://design.redcross.org.uk/components/buttons）、UW Medicine（https://depts.washington.edu/uwmmktg/uwmedicineorg-style-guide/buttons）、Red Hat（https://www.redhat.com/ja/about/brand/standards/color）、Balsamiq（https://balsamiq.com/blog/button-design-best-practices/）
- **BtoB読み替え**: 「資料請求」「デモ予約」「お問い合わせ」「料金を見る」を全部同色の塗りボタンにしない。主CV1種だけ塗り、他はアウトライン/テキストリンク。
- **例外・注意**: Baymardの48%はEC・チェックアウト文脈で、色だけの欠落率ではない。

## I-12 色覚多様性（P型・D型）への配慮: 色だけで区別させない

- **原則**: 色の違いだけで情報（必須/任意、エラー、グラフの系列、比較表の○×）を伝えない。明度差・形・ラベルを併用し、P型・D型のシミュレーションで確認する。
- **具体ルール・数値**
  - 日本人男性の約5%（約20人に1人）、女性の約0.2%が色弱とされる（自治体ガイド・CUDO）。男性ではP型約1.5%、D型約3.5%。
  - P型は赤、D型は緑の感じ方に影響。赤と緑、赤と黒/濃灰、緑と茶・オレンジの組み合わせは混同しやすい。
  - WCAG 1.4.1（A）: 色だけで情報を伝えない。本文中のリンクを色だけで区別する場合は周囲の文字と3:1以上の差＋ホバー/フォーカスで下線などの追加手がかり。
  - シミュレーション画像は「見分けにくさ」の再現であり、実際の見え方の完全再現ではない。
- **なぜ効くか**: 明度差は色覚タイプに関係なく保たれる（I-02）。BtoBの意思決定者層（男性比率が高い職層）では該当者が一定数いる。
- **根拠の強さ**: data（疫学的割合）＋law（WCAG 1.4.1）。
- **出典**: 北海道新聞（https://www.hokkaido-np.co.jp/article/1171627/）、福島県CUDガイド（https://www.pref.fukushima.lg.jp/sec/16005c/ud-cudguide08.html）、鳥取県CUD資料（https://www.pref.tottori.lg.jp/secure/954753/CUD01_08.pdf）、山梨県CUDガイド（https://www.pref.yamanashi.jp/documents/52487/yamanashicudg.pdf）、W3C 1.4.1（https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html）
- **BtoB読み替え**: 比較表の「○/×」を緑/赤の色だけで示す、グラフの自社/他社を赤/緑で塗る、フォームのエラーを赤枠だけで示す、はBtoB LPで頻出の失敗。アイコン・テキストを必ず併記。
- **例外・注意**: 女性の割合は資料により0.2%と0.002%で食い違いがある（0.2%が一般的）。

## I-13 グレースケールテスト・ぼかしテスト（squint test）で階層を検品する

- **原則**: 完成前にスクリーンショットをぼかす／グレースケールにして、主見出し→主CTA→実績の順に目が行くかを確認する。色を付ける前にモノクロで階層が成立しているべき。
- **具体ルール・数値**
  - NN/g: squint test（目を細める）は注意を引く要素を特定し、視覚階層を評価する方法。
  - Creative Bloq: スクリーンショットに5〜10pxのガウスぼかしをかける（CSSの filter: blur() でも可）。
  - 確認項目（Polypane）: ページの主たる焦点が明確か／関連要素がぼかしても関連して見えるか。
  - 「色なしで設計し、色を付ける前にぼかしテストをする。コントラストだけで階層が強くなければ色を足す前に直す」（Dribbble）。
  - グレースケール化（filter: grayscale(1)）は色覚多様性の簡易確認にもなる（明度差の有無が分かる）。
- **なぜ効くか**: ぼかしは周辺視野・流し見の状態を近似し、色相に頼った強調を無効化する。
- **根拠の強さ**: consensus（NN/gほか）。ただし定量検証ではない。
- **出典**: NN/g Squint Test（https://www.nngroup.com/videos/squint-test/）、Polypane（https://polypane.app/blog/debug-your-visual-hierarchy-with-the-squint-test/）、Creative Bloq（https://creativebloq.com/netmag/quick-trick-test-your-sites-visual-hierarchy-121413515）、Dribbble（https://dribbble.com/shots/3424644-Blur-Test）
- **BtoB読み替え**: PCの1画面（1440×900程度）単位でスクショ→ぼかし→「主CTAがどこか3秒で分かるか」を社内レビューの定例チェックにする。
- **例外・注意**: ぼかしテストは階層の検査で、可読性（文字が読めるか）は検査できない。コントラスト比の測定と併用。

## I-14 ブランドカラーと機能色（成功・警告・エラー）を分離する

- **原則**: エラー=赤、警告=黄/橙、成功=緑、情報=青などの機能色（セマンティックカラー）はブランド色・CTA色と別トークンで定義し、混ぜない。
- **具体ルール・数値**
  - Material Design: primary/secondary（ブランド）とは別にerror役割を持ち、それぞれに「on」色（その上の文字色）を対で定義。エラー色はコントラストを満たし、警告・成功と区別できること。
  - 成功（success）はMaterial標準ロールではなく、多くのデザインシステムがカスタムで追加している。
  - ブランド色が赤系の場合: CTAを赤にするとエラー表示と意味が衝突する。エラーはアイコン＋文言で区別するか、CTAを別色にする。
- **なぜ効くか**: 色の意味が一貫していると学習コストが下がる。CTAと同じ色の「エラー」は、押すべきか避けるべきか判断を迷わせる。
- **根拠の強さ**: consensus（デザインシステムの定石）。
- **出典**: Material Color system（https://material.io/color）、Android Wear Color roles（https://developer.android.com/design/ui/wear/guides/styles/color/roles-tokens）、Dubai Design System（https://designsystem.dubai.ae/foundations/colors）
- **BtoB読み替え**: BtoB LPは製品UIのスクショを載せるため、スクショ内の機能色（赤いアラート等）がLPのアクセントと競合しないか確認する。フォームのエラー色はLP全体で1色に統一。
- **例外・注意**: 機能色も各自4.5:1（文字）/3:1（アイコン・枠）を満たす必要がある。黄色の警告文字は白背景でほぼ不合格になる。

## I-15 ホバー/フォーカスの色変化: 「色だけ」「同色」にしない

- **原則**: ホバー・フォーカスは状態が変わったことが明確に分かるようにする。フォーカスリングは隣接色に3:1以上、ホバーは色以外の手がかり（下線・影・境界）も添える。
- **具体ルール・数値**
  - WCAG 2.4.7（AA）: キーボードフォーカスを可視化。1.4.11（AA）: フォーカス表示は隣接色に対し3:1以上。
  - WCAG 2.4.13 Focus Appearance（AAA, 2.2）: フォーカス表示の面積は「2 CSS pxの太さの外周」以上、かつフォーカス時と非フォーカス時の同じピクセル間で3:1以上。
  - 落とし穴: ブランド青のボタン＋ブランド青のフォーカスリング＝コントラスト1:1で見えない（Sara Soueidan）。ホバー時の背景色も含めて全状態で確認。
  - 2色リング: 互いに9:1以上の2色（例: 白と黒/濃紺）を組み合わせれば、どんな単色背景でも少なくとも片方が3:1を満たす（W3C技法C40）。
  - ホバーは明度を少し下げる（暗く）＋影/下線等。色相だけを変えるホバーは色覚多様性で気づかれにくい。
- **なぜ効くか**: PCではマウスホバーが「押せる」の確認行為になり、キーボード操作者にはフォーカス表示が唯一の現在地。
- **根拠の強さ**: law/基準（WCAG）＋consensus。ホバーの具体ルールは経験則。
- **出典**: W3C 2.4.13（https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance）、Sara Soueidan（https://sarasoueidan.com/blog/focus-indicators/）、Level Access（https://www.levelaccess.com/blog/focus-indicators-wcag-requirements-and-best-practices/）、DAISY KB（https://kb.daisy.org/publishing/docs/wcag/focus-appearance.html）
- **BtoB読み替え**: PCメインのBtoB LPではホバー状態の設計がCVボタンの「押せる感」に直結する。`outline: none` でフォーカスを消すCSSリセットは必ず監査。
- **例外・注意**: 2.4.13はAAAで必須ではないが、実装コストは低いので推奨。

## I-16 BtoB SaaSサイトの配色傾向

- **原則**: 開発者向け・技術系SaaSは「ダーク基調（dark-first）」が多く、一般業務向けBtoBは「白基調＋濃色帯」が主流。自社の読み手（決裁者か開発者か）で基調を選ぶ。
- **具体ルール・数値**
  - SaaSFrame のDevOps/Developer Experienceカテゴリ: Vercel、Supabase、Resend、Evervault、Linearなどダーク基調のLPが多数。ダークはトグルではなくブランドアイデンティティとして設計される。
  - 実績の横帯（データバンド）や統計表示は多くのSaaSテンプレートに組み込まれている。
  - 国内BtoBは白＋青系が主流（C-02参照）。
- **なぜ効くか**: ダーク基調はIDE・ターミナルに慣れた開発者には「自分たち向け」というシグナルになる。決裁者・非技術職には明るい背景の方が読みやすく（I-09）、印刷・資料転記にも向く。
- **根拠の強さ**: heuristic（ギャラリーの観察。CVR比較データなし）。
- **出典**: SaaSFrame DevOps（https://www.saasframe.io/landing-page-examples/devops）、SaaSFrame Developer experience（https://www.saasframe.io/landing-page-examples/developer-experience）、AdminLTE（https://adminlte.io/blog/saas-landing-page-design-examples/）
- **BtoB読み替え**: 国内の一般業務BtoB（人事・経理・営業支援など）は白基調で、ダークは実績帯・最終CTA帯に限定する（I-09）のが安全。
- **例外・注意**: 海外の先進SaaSの見た目を模倣すると、国内の決裁者向けでは「読みにくい」「軽い」と受け取られる可能性がある。

## I-17 ダーク帯・写真上のCTAは「二重のコントラスト」を確認する

- **原則**: 背景が切り替わる位置（淡色帯・ダーク帯・写真背景）のCTAは、①ボタン塗りと背景の差（3:1以上）と、②ボタン文字と塗りの差（4.5:1以上）の両方を満たし、かつその帯の中で最も目立つ要素にする。
- **具体ルール・数値**
  - CTAは「ランディングページの配色に対してコントラストのある明るい色」（Zoho等の一般原則）。ダーク帯では「明るく高彩度の塗り＋濃い文字」または「白塗り＋濃色文字」。
  - CTAが周囲に溶け込むと見落とされる。最終CTA帯は余計な要素を置かない。
  - 白文字＋オレンジ/黄緑など中間明度のボタンはWCAG 2.xで不合格になりやすい（I-07）。文字を濃色にするか、塗りを暗くする。
  - 写真背景の上に置く場合は暗いオーバーレイ（Hobday: Darkened background for text contrast）で背景の明度を一定にする。
- **なぜ効くか**: 背景が変わると、白背景で合格していたボタン配色が帯の上で埋もれる・逆転することがある。
- **根拠の強さ**: consensus（基準＋実務）。
- **出典**: Zoho LP（https://www.zoho.com/landingpage/cta-button-tips.html）、HubSpot（https://blog.hubspot.com/marketing/landing-page-best-practices）、Anthony Hobday（https://anthonyhobday.com/sideprojects/visualtechniques）、W3C 1.4.11（https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html）
- **BtoB読み替え**: BtoBはページ末尾の「資料請求」帯を濃紺などで作ることが多い。そこに白背景用と同じボタンを置く前に、帯ごとのボタン配色バリエーション（on-light / on-dark）をトークンで用意しておく。
- **例外・注意**: 主CTAの色を帯ごとに変えすぎると「同じ行動」と認識されにくい。形・文言・アイコンは統一する。

---

## 論争点

1. **APCAとWCAG 2.xのどちらで判定するか**
   - APCA推進派: WCAG 2.xは暗色域を過大評価、白文字を過小評価し、中間明度での白黒の切替点が誤っている（Myndex）。
   - 慎重派: APCAは未承認の草案で、W3C自身「権威あるものとして扱うな」と注記。両方式とも2色モデルでページ背景の影響を考慮しないという指摘も（W3Cメーリングリスト）。
   - **判断指針**: 合否はWCAG 2.x AA（契約・調達要件もこちら）。APCAは暗色帯・中間明度のCTAでの補助チェックに使う。

2. **ダーク基調かライト基調か**
   - ダーク派: 開発者向けSaaSの見た目の標準になりつつあり、先進性のシグナル（SaaSFrameの実例）。
   - ライト派: 通常視力では明るい背景が読みやすく、文字が小さいほど差が出る（NN/gレビュー）。
   - **判断指針**: 国内BtoB・決裁者向けはライト基調＋ダーク帯をアクセントに。開発者向けでもダーク上の長文は文字サイズとコントラストを上げる。

3. **CTAは1つに絞るか、副CTAを置くか**
   - 単一派: 1ページ1CTA、主ボタンはセクションに1つ（各デザインシステム）。
   - 併置派: まだ行動できない訪問者のための副CTAが有効な場合がある。
   - **判断指針**: BtoBは検討段階が分かれるので副CTAは置く。ただし色は主CTAだけ、副はアウトライン/テキストにして視覚的に1つに見せる。

4. **ボタンの「色」は効くのか**
   - 色相派: 赤vs緑のA/Bテスト（HubSpot）など色変更で差が出た事例。
   - コントラスト派: 差の正体はコントラスト・目立ちの変化で、色相そのものではない（CXL、EyeQuant）。
   - **判断指針**: 色相のA/Bテストより、明度差・孤立・余白・サイズの改善を優先する。

5. **ぼかしテストの限界**
   - 推奨: 階層を素早く検品できる（NN/g、Polypane）。
   - 限界: 階層の検査であり、可読性やコントラスト比の合否は分からない。
   - **判断指針**: ぼかしテスト（階層）＋コントラスト測定（可読性）＋色覚シミュレーション（色依存）の3点セットで検品する。

---

## 出典一覧

| # | 出典 | URL | 取得状況 |
|---|---|---|---|
| 1 | NN/g Visual Hierarchy | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ | 検索抜粋（WebFetch不可） |
| 2 | NN/g Principles of Visual Design | https://www.nngroup.com/articles/principles-visual-design/ | 検索抜粋 |
| 3 | NN/g 動画 Contrast | https://www.nngroup.com/videos/visual-principle-contrast/ | 検索抜粋（WebFetch不可） |
| 4 | NN/g 動画 Scale | https://www.nngroup.com/videos/scale-visual-principle/ | 検索抜粋 |
| 5 | NN/g Low-Contrast Text | https://www.nngroup.com/articles/low-contrast/ | 検索抜粋 |
| 6 | NN/g Dark Mode | https://www.nngroup.com/articles/dark-mode/ | 検索抜粋 |
| 7 | NN/g Squint Test | https://www.nngroup.com/videos/squint-test/ | 検索抜粋 |
| 8 | W3C 1.4.3 / 1.4.11 / 1.4.1 / 2.4.13 | https://www.w3.org/WAI/WCAG22/Understanding/ | WebFetch不可 |
| 9 | web.dev Color and contrast | https://web.dev/articles/color-and-contrast-accessibility | 検索抜粋（WebFetch不可） |
| 10 | WebAIM Contrast | https://webaim.org/articles/contrast/ | 検索抜粋 |
| 11 | MDN Color contrast | https://developer.mozilla.org/en-US/docs/Web/Accessibility/Understanding_WCAG/Perceivable/Color_contrast | 検索抜粋 |
| 12 | Myndex APCA | https://github.com/Myndex/apca-introduction | 検索抜粋 |
| 13 | Why APCA | https://www.github.com/Myndex/SAPC-APCA/blob/master/documentation/WhyAPCA.md | 検索抜粋 |
| 14 | W3C WCAG3 How-to | https://www.w3.org/WAI/GL/WCAG3/2022/how-tos/visual-contrast-of-text | 検索抜粋 |
| 15 | Dan Hollick WCAG 3 and APCA | https://typefully.com/DanHollick/wcag-3-and-apca-sle13GMW2Brp | 検索抜粋 |
| 16 | CXL CTA button color | https://cxl.com/blog/which-color-converts-the-best/ | 検索抜粋 |
| 17 | EyeQuant | https://www.eyequant.com/blog/button-color-on-websites | 検索抜粋 |
| 18 | Baymard Button Design | https://baymard.com/blog/button-design | 検索抜粋 |
| 19 | British Red Cross DS | https://design.redcross.org.uk/components/buttons | 検索抜粋 |
| 20 | UW Medicine Style Guide | https://depts.washington.edu/uwmmktg/uwmedicineorg-style-guide/buttons | 検索抜粋 |
| 21 | Balsamiq | https://balsamiq.com/blog/button-design-best-practices/ | 検索抜粋 |
| 22 | Red Hat ブランドカラー | https://www.redhat.com/ja/about/brand/standards/color | 検索抜粋 |
| 23 | Convertize Von Restorff | https://www.convertize.com/von-restorff-effect | 検索抜粋 |
| 24 | Attention Insight | https://attentioninsight.com/the-cognitive-science-of-visual-hierarchy-why-your-users-eyes-skip-your-cta/ | 検索抜粋 |
| 25 | Anthony Hobday Visual techniques | https://anthonyhobday.com/sideprojects/visualtechniques/techniques/background/change-background-to-contrast-content | 検索抜粋 |
| 26 | Material Dark theme | https://m2.material.io/design/color/dark-theme | 検索抜粋 |
| 27 | Material Color system | https://material.io/color | 検索抜粋 |
| 28 | Android Wear Color roles | https://developer.android.com/design/ui/wear/guides/styles/color/roles-tokens | 検索抜粋 |
| 29 | デジタル庁デザインシステム | https://www.digital.go.jp/policies/servicedesign/designsystem | 検索抜粋 |
| 30 | デジタル庁 DADS活用資料 | https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/79b783f4-5265-4044-a374-f8f6ccd6e5da/d3abed7f/20260806_meeting_How-to-use-DADS_outline_04.pdf | 検索抜粋 |
| 31 | 北海道新聞 CUD | https://www.hokkaido-np.co.jp/article/1171627/ | 検索抜粋 |
| 32 | 福島県 CUDガイド | https://www.pref.fukushima.lg.jp/sec/16005c/ud-cudguide08.html | 検索抜粋 |
| 33 | 鳥取県 CUD資料 | https://www.pref.tottori.lg.jp/secure/954753/CUD01_08.pdf | 検索抜粋 |
| 34 | 山梨県 CUDガイド | https://www.pref.yamanashi.jp/documents/52487/yamanashicudg.pdf | 検索抜粋 |
| 35 | Polypane Squint test | https://polypane.app/blog/debug-your-visual-hierarchy-with-the-squint-test/ | 検索抜粋 |
| 36 | Creative Bloq Blur test | https://creativebloq.com/netmag/quick-trick-test-your-sites-visual-hierarchy-121413515 | 検索抜粋 |
| 37 | Sara Soueidan Focus indicators | https://sarasoueidan.com/blog/focus-indicators/ | 検索抜粋 |
| 38 | SaaSFrame DevOps | https://www.saasframe.io/landing-page-examples/devops | 検索抜粋 |
| 39 | Zoho LP CTA tips | https://www.zoho.com/landingpage/cta-button-tips.html | 検索抜粋 |
