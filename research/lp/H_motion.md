# H. セクションの切り替え・動き（モーション）の勝ち筋ロジック

調査日: 2026-12-02 / 担当: H
最終成果物（BtoB・PCメインLP）向けの調査メモ。BtoCの知見は、BtoBへの読み替えを付けて収録した。

## 調査方法と信頼度の注記

- WebSearch を約17回実行した。一次資料（NN/g 12本、Baymard 2本、web.dev 9本、Apple HIG・App Store Connect、Material Components、CXL）は、本文を取得して数値と主張を確認した。
- WebFetch はこのセッションでは名前解決に失敗したため、許可された経路（curl）で本文を取得した。**w3.org、unbounce.com（403）、recart.com は読めなかった**。これらの数値には【要原典確認】を付けた。
- 国内の知見は、制作会社のコラム（KWM、Xserver）と実装例に限られた。国内では、動きとCVRの関係を定量的に検証した公開資料は見つからなかった。
- 根拠の強さ: データあり（ユーザーテストや計測）／複数ソースの定説（ガイドライン間で一致）／経験則（単一ソース、または数値が筆者の目安）／公的基準（WCAG）。
- JSON: /home/user/01/research/lp/data/H.json（17件、すべて check.status=confirmed。未読の部分は note に記載）

## 結論サマリ（BtoB・PCメインLPの既定値）

| 項目 | 既定値 |
|---|---|
| セクション区切り | 背景2〜3トーンの交互＋統一余白。罫線・斜め区切りは最小限 |
| 境界 | 次セクションの見出しを画面内にのぞかせ、偽の底を作らない |
| レイアウトのリズム | 本文は中央コンテナ、全幅は背景・帯CTA・写真のみ |
| duration | フィードバック100〜150ms／開閉200〜300ms／出現300〜400ms／500msは超えない |
| easing | 入場 cubic-bezier(0.2,0,0,1)、退場 (0.3,0,1,1)。linear・バウンスは使わない |
| スクロール演出 | translateY≦24px＋opacityで一度だけ。FV・料金表・フォームには付けない |
| パララックス／スクロールジャック／背景動画／自動カルーセル | 原則使わない |
| 性能 | transformとopacityのみ。FVはopacity 0から始めない（LCP 2.5s、CLS 0.1、INP 200ms） |
| アクセシビリティ | prefers-reduced-motionで必須でない動きを停止。5秒を超える自動の動きには停止ボタン |
| CTA | 常時パルスはしない。押下とフォーカスは100〜150msで反応、ホバーは150〜200msの遅れ |

## 1. セクションの切り替えとレイアウトのリズム

### H-01 セクション切替は背景トーン＋統一余白
- 原則: セクションの区切りは、罫線や装飾より「背景トーンの切り替え（白／淡いグレーorブランド淡色の2〜3トーン）」と「全セクション共通の上下余白」で表す。斜め・波形の区切りはブランド上の理由があるときに限り、全体で1〜2か所までにする。
- 具体ルール/数値:
  - 背景トーンは2〜3種類に限定（例: 白→淡グレー→白→濃色CTA帯）。同じ色が隣り合わない並びを、ページ全体で規則的に繰り返す
  - セクション上下の余白はトークン化して全セクションで統一する（PCでは目安96〜160px。目安は経験則）
  - KWM: 余白はコンテンツを区切る効果があり、各コンテンツ前後の余白の高さや行間は統一する（本文確認）
  - 斜め区切りは擬似要素（::before＋border/clip-path）で実装でき、画像は不要（CodePenの実装例）【要原典確認】
  - 濃色（反転）帯は「CTA」「数字実績」など強調したいセクションだけに使い、3〜4セクションに1回程度にとどめる（経験則）
- なぜ効くか: 背景トーンが変わるとセクションのまとまりが一目で分かり、余白が揃っていればリズムが生まれて流し読みしやすい。区切り装飾が多いと視線が止まり、そこがページの終わりに見える。
- 根拠の強さ: 経験則（原典確認: KWMの本文で「余白はコンテンツを区切る効果がある」「余白の高さや行間を統一する」を確認。トーン数と余白のpx値は経験則で、出典はない。CodePenは未読。）
- BtoB適合: BtoBの核。PCの横長画面では、セクション境界が全幅の背景トーンで見えるほうが「いまどの話か」が伝わる。BtoBでは装飾的な斜め区切りより、静かなトーン差のほうが信頼感と合う。
- 出典: https://www.kwm.co.jp/blog/lp-design/ / https://codepen.io/tips-web/pen/dyrKjYB / https://www.nngroup.com/articles/illusion-of-completeness/
- 例外・注意: 濃色帯や太い罫線を多用すると「偽の底」（H-02）を作るので、境界のすぐ下に次の見出しを置く。

### H-02 偽の底（False Floor）を作らない
- 原則: 全幅の太い罫線、過大な余白、全画面ヒーロー（動画）は、ページがそこで終わったように見える「偽の底」を作る。セクションの境界では次のセクションの頭（見出しやカードの上端）を画面内にのぞかせて、スクロールを促す。
- 具体ルール/数値:
  - NN/g（2016年1月）: 全画面の自動再生ヒーロー動画のサイトで、8人中6人が下へスクロールできると気づかなかった（本文確認）
  - 同記事が挙げる「完結の錯覚」を生むパターン: 大きなヒーロー画像・動画／ページ幅いっぱいの明確な横線／コンテンツ間の広すぎる余白／広告などによる流れの中断（本文確認）
  - 推奨: ヒーローでは次のコンテンツを折り目の上にのぞかせる。コントラストの強い線や広大な余白に注意する（本文確認）
  - NN/g（2018年）: 閲覧時間の57%がファーストビュー、74%が最初の2画面（〜2160px）に集中（本文確認）
- なぜ効くか: ユーザーは続きがあると思わなければスクロールしない。境界のデザインが「終わり」のシグナルになるか「続き」のシグナルになるかで、下部の情報（事例・料金・FAQ）が見られるかどうかが決まる。
- 根拠の強さ: データあり（原典確認: NN/gの本文で「8人中6人が気づかなかった」、横線と広い余白の警告、閲覧時間57%／74%を確認。）
- BtoB適合: BtoBの核。BtoB LPは決裁者向けの情報（事例・料金・セキュリティ）が下部にあるため、偽の底は致命的。PCの1画面（例: 1440×900）で、FVの下端に次セクションの見出しが入るか必ず確認する。
- 出典: https://www.nngroup.com/articles/illusion-of-completeness/ / https://www.nngroup.com/articles/scrolling-and-attention/
- 例外・注意: のぞかせる量が小さすぎると気づかれないので、見出しやカード上端など意味のある要素をのぞかせる。

### H-03 全幅ブロックと中央コンテナのリズム
- 原則: 本文は中央コンテナ（最大幅を固定）に収め、背景と強調ブロック（FV、ロゴ帯、CTA帯、事例の写真帯）だけを全幅にする。全幅と中央を交互に置くと、PCの広い画面でも行長が伸びずにリズムが出る。
- 具体ルール/数値:
  - 本文コンテナの最大幅を1つ決め（例: 1080〜1200px）、テキストブロックはさらに狭く（例: 640〜760px、1行あたり全角35〜45字目安）する（経験則）
  - 全幅にするのは背景・写真・帯状CTAなど「読ませない」要素に限る（経験則）
  - 横スクロールで内容を見せる全幅ブロックは、デスクトップでは想定されにくい操作で、強い手がかりが要る（NN/g、本文確認）
- なぜ効くか: PCのワイド画面で本文まで全幅にすると行長が長くなり、読みにくい。全幅の帯は区切りとして働くので、中央コンテナの本文と交互に置くと、セクションの切り替えが自然に伝わる。
- 根拠の強さ: 経験則（原典確認: NN/gの本文で、横スクロールはデスクトップでは想定されにくく、強い手がかりが必要という記述を確認。幅と字数の数値は経験則（出典なし）。）
- BtoB適合: BtoBの核。BtoBはPCで閲覧されることが多く、文章量も多い。テキストを中央の狭いカラムに収め、全幅は区切りと強調だけにするのが基本形。
- 出典: https://www.nngroup.com/articles/illusion-of-completeness/ / https://www.kwm.co.jp/blog/lp-design/
- 例外・注意: 数値（コンテナ幅・字数）は経験則。ブランドの書体や本文サイズに合わせて調整する。

## 2. 動きの原則: 目的・長さ・イージング

### H-04 動きは目的があるときだけ
- 原則: アニメーションは「操作のフィードバック」「状態の変化」「位置関係（どこから来てどこへ行くか）」「押せることの合図」に限って使い、装飾や演出のための動きは入れない。
- 具体ルール/数値:
  - NN/g（2020年1月）: UXのアニメーションは目立たず・短く・控えめに。用途はフィードバック、状態変化、ナビゲーションのメタファー、シグニファイアの強化（本文確認）
  - NN/g: 遷移中の時間を埋めるだけのアニメーションは、むしろユーザーを苛立たせることが多い（本文確認）
  - Apple HIG: 動きのための動きを足さない。過剰なアニメーションは気を散らし、身体的な不快感を与えることもある（本文確認）
  - Apple HIG: 重要な情報を動きだけで伝えない。動きを省略可能にする（本文確認）
  - Apple HIG: 頻繁に起きる操作には動きを足さない。アニメーションの完了を待たせず、中断できるようにする（本文確認）
- なぜ効くか: 人の周辺視野は動きに敏感で、動きは必ず注意を奪う。目的のない動きは本文やCTAから注意をそらす。
- 根拠の強さ: 複数ソースの定説（原典確認: NN/gの本文（2020-01-12）とApple HIG Motionの本文で、目的の限定・控えめさ・中断可能性を確認。）
- BtoB適合: BtoBの核。BtoBの読み手は比較検討のための情報を探している。動きは「プロダクトがどう動くか」「何が起きたか」を説明する用途に絞る。
- 出典: https://www.nngroup.com/articles/animation-purpose-ux/ / https://developer.apple.com/design/human-interface-guidelines/motion
- 例外・注意: ブランド体験を主目的とするキャンペーンサイトは別。ただしCVを目的とするLPには当てはまらない。

### H-05 duration（長さ）は100〜400msが基本
- 原則: UIアニメーションの長さは100〜400msを基本とし、500msを上限の目安にする。小さな反応ほど短く、移動距離・面積が大きいほど長くする。表示は退出よりやや長くする。
- 具体ルール/数値:
  - NN/g（2020年2月）: 大半のアニメーションは100〜500ms。多くの場合は100〜400msが適切で、400msは大画面での大きな移動にだけ使う「かなり遅い」値（本文確認）
  - NN/g: チェックボックスやトグルなどの単純なフィードバックは約100ms。モーダルの出現など大きな画面変化は200〜300ms（本文確認）
  - NN/g: 500msになると、もたつきが煩わしく感じられ始める。短すぎるより長すぎる失敗のほうがはるかに多い（本文確認）
  - NN/g: 出現は退出より少し長く（例: 表示300ms、消去200〜250ms）。頻繁に見る動きほど短く控えめにする（本文確認）
  - Material（M3）のdurationトークン: Short1 50ms〜ExtraLong4 1000msの16段階（Short2 100ms、Short4 200ms、Medium2 300ms、Medium4 400ms、Long2 500ms）。面積や移動距離が大きいほど長くする（本文確認）
  - web.dev: ease-out／ease-inは200〜500ms、バウンスや弾性のイージングは800〜1200ms（本文確認）
- なぜ効くか: 100ms前後は即時に感じられ、操作との因果がつながる。500msを超えると「待たされている」と感じられ、もたつきが目立つ。
- 根拠の強さ: 複数ソースの定説（原典確認: NN/gの本文（2020-02-09）で100〜500ms・100〜400ms・100ms・200〜300ms・出現300ms／退出200〜250msを確認。M3トークン値はMaterial ComponentsのMotion.mdで、web.devの値は本文で確認。）
- BtoB適合: BtoBの核。LPでは、ボタンやフォームの反応は100〜200ms、アコーディオンやタブの開閉は200〜300ms、セクションの出現は300〜400msを上限にトークン化して全体で揃える。
- 出典: https://www.nngroup.com/articles/animation-duration/ / https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md / https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration / https://web.dev/articles/choosing-the-right-easing
- 例外・注意: 250msと300msでも体感は違うため、数値は実機で確認して決める。

### H-06 イージングはease-out基本
- 原則: 画面に入ってくる要素は減速カーブ（ease-out）を既定にし、退出する要素は加速カーブ（ease-in）にする。linear（等速）は進捗バーなど以外では使わず、バウンス・弾性はBtoBでは使わない。
- 具体ルール/数値:
  - NN/g: 最も多用すべきはease-out（素早く動き出し、最後に減速）。入場はease-out、退場はease-in。linearは不自然に見える（本文確認）
  - web.dev: 自然界に等速で動くものはなく、linearは機械的で違和感を与える。UIはease-outが良い既定値（本文確認）
  - M3のイージング: standard cubic-bezier(0.2,0,0,1)、standard-decelerate（入場）(0,0,0,1)、standard-accelerate（退場）(0.3,0,1,1)、emphasized-decelerate (0.05,0.7,0.1,1)、emphasized-accelerate (0.3,0,0.8,0.15)（本文確認）
  - web.dev: バウンスや弾性はプロジェクトが遊び心を意図するときだけ使う（本文確認）
- なぜ効くか: 減速カーブでは要素が止まる位置を目が予測できるため、動き出しが速くて反応が良く感じられ、着地も落ち着いて見える。
- 根拠の強さ: 複数ソースの定説（原典確認: NN/g・web.dev・Material Components Motion.mdの本文で、easingの推奨とcubic-bezier値を確認。）
- BtoB適合: BtoBの核。CSSトークンとして、入場は cubic-bezier(0.2,0,0,1) か (0,0,0,1)、退場は (0.3,0,1,1) の2〜3種類に絞って全体で統一する。
- 出典: https://www.nngroup.com/articles/animation-duration/ / https://web.dev/articles/the-basics-of-easing / https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md
- 例外・注意: ease-in-outはゆっくり始まるぶん反応が鈍く感じられやすい。画面内で位置を移す動き以外には使わない。

## 3. スクロール連動の演出

### H-07 スクロール連動の出現は一度・控えめ
- 原則: スクロールで要素をフェードイン・スライドインさせるなら、移動量は小さく（数十px以内）、一度表示したら最終位置に残す。素早くスクロールしても本文が空白にならないよう、早めに発火させる。
- 具体ルール/数値:
  - NN/g（2019年1月）: 多くのユーザーはパララックスの演出を待たず、キーワードを拾いながら素早くスクロールする（本文確認）
  - NN/g: Appleのページでは、演出がまだ動いていないためにユーザーがほぼ空白の画面を見て、各セクションの頭までスクロールし直していた（本文確認）
  - NN/g: 一度表示した要素は最終位置に残し、上下にスクロールするたびに再アニメーションさせない（本文確認）
  - NN/g: 一般ユーザーは演出に感心しない。誘導して尋ねたときだけ「かわいい」と褒めるが、行動上は苦戦するか無視していた（本文確認）
  - 実装の目安: 移動はtranslateY 16〜24px＋opacity、duration 300〜400ms、要素の上端がビューポートの85〜90%に入った時点で発火（経験則）
- なぜ効くか: 目的を持つ読み手は演出を待たない。表示が遅れると本文を読めない時間が生まれ、ページが壊れているように感じられる。
- 根拠の強さ: データあり（原典確認: NN/gの本文（2019-01-20）で、素早いスクロール、空白画面、最終位置に残す推奨、ユーザーの無関心を確認。具体的なpxやms値は経験則。）
- BtoB適合: BtoBの核。BtoB LPでは見出し・カード群の出現程度にとどめ、料金表・比較表・フォームには付けない。動かさなくても成立するデザインを先に作る。
- 出典: https://www.nngroup.com/articles/parallax-usability/
- 例外・注意: IntersectionObserverが動かない環境やprefers-reduced-motion時には、初期状態から表示しておく（JSの失敗で本文が隠れたままにならないよう、非表示は「JSで付けるクラス」側に書く）。

### H-09 パララックスは原則使わない
- 原則: パララックス（背景と前景の速度差）は、BtoB LPでは原則使わない。使うなら、本文ではなく背景や周辺の画像にだけ弱くかけ、reduce-motion時は無効にする。
- 具体ルール/数値:
  - NN/g（2019年）: パララックスは読み込みが遅い・読みにくいなどのユーザビリティ問題を生みやすい。多くの要素や文字を動かすと、めまいや気分の悪さを引き起こしうる（本文確認）
  - NN/g: 目的を持つユーザーには「コンテンツ優先」。パララックスは背景・周辺画像に限り、ページ内ナビゲーションを用意する（本文確認）
  - NN/g: iOS 7のパララックスがめまい・吐き気を引き起こし、Appleが「視差効果を減らす」設定を追加した経緯がある（本文確認）
  - Apple（App Store Connect）: パララックスを含む奥行きの表現、多軸・多速度の動き、回転・渦巻きは、Reduce Motion時に無効化または変更すべき（本文確認）
  - web.dev: パララックスは背景と前景が異なる速度で動くため、前庭障害の反応（めまい、吐き気、片頭痛）を誘発しうる（本文確認）
- なぜ効くか: 速度差のある動きは視覚と前庭感覚の食い違いを生み、一部の人に身体的な症状を起こす。一般ユーザーには評価されず、制作と保守のコストに見合わない。
- 根拠の強さ: 複数ソースの定説（原典確認: NN/g・Apple App Store Connect Help・web.devの本文で、パララックスの問題、iOS 7の経緯、Reduce Motion時の無効化を確認。）
- BtoB適合: BtoBでは避ける。BtoBではタスク志向の読み手が多く、パララックスの利点は小さい。奥行きを出したいなら、静的な重なり（影やレイヤー）で表現する。
- 出典: https://www.nngroup.com/articles/parallax-usability/ / https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria / https://web.dev/articles/prefers-reduced-motion
- 例外・注意: ブランドサイトや採用サイトなど、タスクのない回遊が主目的のページでは、弱いパララックスは許容されうる。

### H-10 スクロールジャック・固定ストーリーは短く
- 原則: スクロール量で画面内の内容を切り替えるスティッキーなスクロールストーリー（スクロールジャック）は、使うなら1ページ1か所・数ステップに限る。読ませるテキストと組み合わせず、スクロール速度は変えない。
- 具体ルール/数値:
  - NN/g（2023年8月）: スクロールジャックは、ユーザーのコントロール、発見しやすさ、注意、効率、タスク成功を大きく脅かす（本文確認）
  - NN/g: 参加者の大半が少なくとも軽い見当識の喪失を示し、長いスクロールジャックはバグと解釈されることもあった。短いもの（BBC）は許容された（本文確認）
  - NN/g: スクロール速度や持続時間を変えたうえでテキストを読ませるページで、最も深刻な問題が起きた。BtoBのReachdeskでは、ソリューションを評価していた参加者が「見込み客なら苛立って離脱する」と発言（本文確認）
  - NN/g: 1〜2回のスクロール操作で画面の変化が見えると、見当識の喪失が少ない。スティッキーなナビゲーションがあると、そこから抜け出せた（本文確認）
  - NN/g: 段階的に開示して認知負荷を下げる機能的な目的がある場合だけ使い、通常のスクロールと組み合わせる（本文確認）
- なぜ効くか: スクロールは身体化された操作で、速度や方向を奪われると「壊れた」と感じる。タスク志向のユーザーほど我慢しない。
- 根拠の強さ: データあり（原典確認: NN/gの本文（2023-08-06）で、大半が見当識を失ったこと、Reachdeskの発言、短いものは許容されたこと、ガイドラインを確認。）
- BtoB適合: BtoBでは避ける。BtoB SaaSの「機能を順番に見せる」用途では、スティッキーにした左テキストと右スクリーンショットを、通常スクロールで切り替える形（スクロール速度は変えない）を推奨。完全なスクロールジャックは避ける。
- 出典: https://www.nngroup.com/articles/scrolljacking-101/
- 例外・注意: モバイルではさらに長く・重くなるため、スマホ版では通常の縦積みに切り替える。

## 4. 性能とアクセシビリティ

### H-08 FVは動かさずLCP・CLSを守る
- 原則: FVの見出し・メイン画像（LCP要素）にはフェードインや遅延表示をかけない。アニメーションはtransformとopacityだけで作り、top/left/width/heightやmarginを動かさない。
- 具体ルール/数値:
  - web.dev: 良好なLCPは2.5秒以下（75パーセンタイル）（本文確認）
  - web.dev: Chromiumではopacity 0の要素はLCP候補から除外される。FVをopacity 0からフェードインさせると、LCPが表示完了時まで後ろにずれうる（本文確認、ずれは推論）
  - web.dev: 良好なCLSは0.1以下、0.25超は不良。入力から500ms以内のシフトは除外される（本文確認）
  - web.dev: レイアウトシフトを起こさないため、サイズ変更はtransform: scale()、移動はtransform: translate()を使う（本文確認）
  - web.dev: 良好なINPは200ms以下、500ms超は不良（本文確認）
  - web.dev: Lighthouseの「Avoid non-composited animations」監査はCSSアニメーションしか検出しない。JS駆動のアニメーションは検出されないが、性能には悪い（本文確認）
- なぜ効くか: FVの表示がアニメーションの完了まで遅れると、LCPが悪化し、ユーザーにも遅いページと受け取られる。合成（compositor）だけで動くtransform/opacityはレイアウトを再計算させないので、CLSやINPを悪化させにくい。
- 根拠の強さ: データあり（原典確認: web.devの各本文で、LCP 2.5s、opacity 0の除外、CLS 0.1/0.25、500msの除外、transformの推奨、INP 200/500msを確認。）
- BtoB適合: BtoBの核。広告流入のBtoB LPでは、FVは即時表示を原則にする。重いアニメーションライブラリを読み込むなら、遅延読み込みにする。
- 出典: https://web.dev/articles/lcp / https://web.dev/articles/optimize-lcp / https://web.dev/articles/cls / https://web.dev/articles/css-web-vitals / https://web.dev/articles/inp
- 例外・注意: LCPへの影響はブラウザの実装に依存する。RUMやCrUXの実測で確認する。

### H-11 reduce-motion対応と自動の動きの停止手段
- 原則: prefers-reduced-motion: reduceのときは、パララックス・拡大縮小・スライドインなど必須でない動きを無効化する（opacityのみの短いフェードに置換するか、動きなし）。5秒を超えて自動で動く要素（カルーセル、ループ動画、アニメーション背景）には一時停止の手段を付ける。
- 具体ルール/数値:
  - web.dev: 40歳までに35%以上の成人が何らかの前庭機能障害を経験する（本文確認）
  - web.dev（WCAG 2.2.2 Pause, Stop, Hide＝レベルA）: 自動で始まり、5秒を超えて続き、他のコンテンツと並んで表示される、必須でない動き・点滅・スクロールには、一時停止・停止・非表示の手段が必要（本文確認）
  - WCAG 2.3.3 Animation from Interactions（レベルAAA）: 操作が引き金の動きは、必須でなければ無効化できるようにする。十分な達成方法の例はC39（CSSのreduce-motionクエリ）【w3.orgは未読・要原典確認】
  - web.dev: prefers-reduced-motionはChrome 74、Firefox 63、Safari 10.1以降で対応（本文確認）
  - MDN: reduceは「すべてのアニメーションを消す」ではなく、必須でない動きを外すという意味【要原典確認】
- なぜ効くか: 前庭障害のある人にとって、視差やズームはめまい・吐き気の原因になる。OS設定を尊重すれば、ユーザーに追加の手間をかけさせずに配慮できる。
- 根拠の強さ: 公的基準（W3C/WCAG）（原典確認: web.devの本文で、35%（40歳まで）、2.2.2の5秒条件、ブラウザ対応を確認。w3.orgはこのセッションでは名前解決できず未読のため、2.3.3の文言は検索抜粋に基づく。）
- BtoB適合: BtoBの核。公共調達や大企業の購買ではアクセシビリティ要件（JIS X 8341-3、WCAG 2.x AA）を確認されることがある。2.2.2はレベルAなので必須として扱い、2.3.3（AAA）もCSSで低コストに満たせるため標準実装にする。
- 出典: https://web.dev/learn/accessibility/motion / https://web.dev/articles/prefers-reduced-motion / https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions / https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide / https://developer.mozilla.org/ja/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion
- 例外・注意: reduce時にopacityのフェードまで消す必要はない。状態変化のフィードバックは残す。

## 5. マイクロインタラクション（CTA・フォーム）と注意を引く動き

### H-12 ボタンの状態変化は100〜150ms
- 原則: CTAボタンには通常・ホバー・フォーカス・押下・無効・処理中の状態を用意する。押下とフォーカスのフィードバックは100〜150ms以内に出し、ホバーは150〜200msの遅れを入れて、カーソルが通過しただけで反応しないようにする。
- 具体ルール/数値:
  - NN/g（2025年4月）: 押下状態は100〜150ms以内に出す。遅いとユーザーは何度も押し、問題を起こしうる（本文確認）
  - NN/g: フォーカス状態はキーボード操作から約100〜150msで出す（本文確認）
  - NN/g: マウスがただ通過したときに色が変わらないよう、ホバーには約150〜200msの遅れを入れる（本文確認）
  - NN/g: ホバーはマウスを使わないユーザーには見えないため、ホバーにしか出ない情報を作らない（本文確認）
  - 推奨の表現: ホバーは背景の明度を5〜10%変える、または影の強調／押下はtranslateY(1px)か軽い縮小（scale 0.98）／送信中はスピナーと二重送信の防止（経験則）
- なぜ効くか: 押した瞬間の手応えがないと、ユーザーは操作が届いたか分からず連打する。状態ごとの見た目が揃っていれば、押せる要素であることが一目で分かる。
- 根拠の強さ: 複数ソースの定説（原典確認: NN/gの本文（2025-04-25）で、押下・フォーカス100〜150ms、ホバー遅延150〜200msを確認。表現の具体値は経験則。）
- BtoB適合: BtoBの核。PCメインのBtoBではホバーが効く。ただし資料請求ボタンは「押せる見た目」が静止状態でも成立するようにし、ホバーは確認の役割にとどめる。
- 出典: https://www.nngroup.com/articles/button-states-communicate-interaction/
- 例外・注意: フォーカスリングを消さない（outline: noneにするなら代替のフォーカス表示を必ず用意する）。

### H-13 フォームのフィードバックは即時・静か
- 原則: 入力欄は、ユーザーが入力を終えた時点（フォーカスアウト）でインライン検証し、エラーはアイコンの小さな動きで気づかせる。エラーの文章そのものは動かさない。送信中・完了は状態の変化として明示する。
- 具体ルール/数値:
  - NN/g: 検証は理想的にはすべてインラインで、入力を終えた時点でエラー表示を出す。パスワードなど複雑な入力は、入力中に即時検証する（本文確認）
  - NN/g: エラーアイコンの控えめなパルスやバウンスは注意を引くのに使えるが、複数のエラーを同時に動かさない。テキストを動かすと読みにくい（本文確認）
  - Baymard（2019年）: ECサイトの31%はインライン検証がなく、4%は実装を誤っている。早すぎる検証は避け、修正されたらエラーを消し、正しい入力にはポジティブな検証を出す（本文確認）
  - NN/g（2023年）: スピナーは2〜10秒の待ち時間に、スケルトンスクリーンは10秒未満のページ全体の読み込みに使い、10秒以上はプログレスバーを使う（本文確認）
- なぜ効くか: エラーをその場で知らせれば、送信後に探して戻る手間がなくなる。動きは変化に気づかせるために使い、内容を読ませる部分は静止させる。
- 根拠の強さ: データあり（原典確認: NN/gの本文でインライン検証とアイコンアニメーションの注意を、Baymardの本文（タイトル）で31%／4%を、NN/g Skeletonの本文で2〜10秒を確認。）
- BtoB適合: BtoBの核。BtoBの資料請求・問い合わせフォームでは、法人メールアドレスや電話番号の形式エラーをフォーカスアウトで検証し、送信ボタンは押下後に「送信中…」と無効化して二重送信を防ぐ。
- 出典: https://www.nngroup.com/articles/errors-forms-design-guidelines/ / https://baymard.com/research-articles/inline-form-validation / https://www.nngroup.com/articles/skeleton-screens/
- 例外・注意: 入力途中（1文字目など）でエラーを出す「早すぎる検証」は逆効果。

### H-14 CTAの常時パルス・点滅はしない
- 原則: CTAの存在を目立たせる手段は、色のコントラスト・余白・配置で設計し、常時のパルスや揺れ、点滅は使わない。動かすなら、ユーザーの操作をきっかけにした一回限りの合図（例: フォームまでスクロールしたときの一度だけのハイライト）にとどめる。
- 具体ルール/数値:
  - NN/g: 自分で動く要素はユーザーに広告と見なされやすく、無視される傾向がある（auto-forwarding、本文確認）
  - NN/g: 広告が動きで注意を引くことを学習したユーザーの中には、意図的に動きを無視する人がいる（parallax、本文確認）
  - Recart: 最小化されたポップアップボタンにパルスをかけたテストで、多くのブランドで対照（パルスなし）が勝った【要原典確認】
  - WCAG 2.2.2: 5秒を超えて自動で続く動きには停止手段が必要。常時のパルスはこれに抵触しうる（web.dev、本文確認）
  - web.dev: 光過敏性発作のリスクがあるため、明暗の速い点滅は避ける（本文確認）
- なぜ効くか: 動きは一瞬は注意を引くが、繰り返すと「広告っぽさ」と煩わしさが勝つ。BtoBでは信頼感を損なう。
- 根拠の強さ: 経験則（原典確認: NN/gとweb.devの本文で、動く要素の広告視と5秒条件を確認。Recartは接続できず未読（結論は検索抜粋のみ）。）
- BtoB適合: BtoBでは避ける。BtoBでは、常に動いているCTAは押し売り感と安っぽさにつながる。スティッキーヘッダーのCTAとコントラストで十分に目立たせられる。
- 出典: https://www.nngroup.com/articles/auto-forwarding/ / https://www.nngroup.com/articles/parallax-usability/ / https://recart.com/laboratory/animated-pulse-for-collapsed-button-experiment / https://web.dev/learn/accessibility/motion
- 例外・注意: パルスがCVRを上げたという小規模な事例もあり、一律の禁止ではない。使うなら自社でA/Bテストする。

## 6. カルーセル・動画背景・BtoB SaaSでの動き

### H-15 自動カルーセルはFVに置かない
- 原則: FVやメッセージの要は1枚の静的なヒーローにする。カルーセルを使うなら手動送りにし、事例ロゴやスクリーンショットなど「見逃しても困らない補足」に限る。自動送りにする場合は、ホバーで停止・操作後は停止・5〜7秒以上の間隔・停止ボタンを満たす。
- 具体ルール/数値:
  - NN/g（2013年）: シーメンスの事例で、最大の割引訴求が5秒ごとに自動回転したため、ユーザーは見つけられなかった。各パネルが見える時間は20%（本文確認）
  - NN/g: カルーセルの枠は5つ以下。自動送りの時間は1秒あたり3語を目安に、読む時間から逆算する。モバイルでは自動送りしない（本文確認）
  - Baymard: ホームページのカルーセルの46%に実装上のユーザビリティ問題がある。大半のユーザーは一巡する前に去る（本文確認）
  - Baymard: 自動送りは見出し程度のスライドで5〜7秒、文字の多いスライドで最大10秒。ホバーで一時停止し、手動で操作したら停止する。モバイルでは自動送りを避ける（本文確認）
  - CXL: ノートルダム大学の計測で、カルーセルのクリックは全体の1%で、ほぼ1枚目に集中（本文確認）。1枚目が約89%という数値は二次情報【要原典確認】
  - web.dev: 非合成アニメーションの自動カルーセルは、CLSを無限に発生させうる。スライドはJSではなくHTMLで読み込む（本文確認）
- なぜ効くか: 複数の訴求を1か所で順番に見せると、どれも見られる確率が下がる。動く大きな枠はバナーと誤認され、自動送りは読んでいる途中やクリックの直前に内容を奪う。
- 根拠の強さ: データあり（原典確認: NN/g（2013年の2本）、Baymard、CXL、web.devの本文で、20%・5枠・3語/秒・46%・5〜7秒/10秒・1%・無限CLSを確認。89%は原典（Runyon）が未読。）
- BtoB適合: BtoBでは避ける。BtoBのFVは「誰の・何の課題を・どう解くか」を1メッセージで言い切る（B系ルール参照）。複数の訴求はスクロールで縦に並べる。ロゴの横流れ（マーキー）は低速・停止可能・reduce時は静止にする。
- 出典: https://www.nngroup.com/articles/auto-forwarding/ / https://www.nngroup.com/articles/designing-effective-carousels/ / https://baymard.com/research-articles/homepage-carousel / https://cxl.com/blog/dont-use-automatic-image-sliders-or-carousels/ / https://web.dev/articles/carousel-best-practices / https://www.xserver.ne.jp/bizhp/carousel/
- 例外・注意: ECの販促など「スライドの切り替えそのものに価値がある」場合を除く。手動カルーセルでも、重要な情報をカルーセル内だけに置かない。

### H-16 動画背景は原則使わない
- 原則: FVの全画面の自動再生動画背景は避け、静止画かプロダクトUIの静止スクリーンショットを基本にする。動画を使うなら、ミュート・短いループ・ポスター画像・停止ボタン・reduce時は静止にし、文字の可読性を保つオーバーレイを付ける。
- 具体ルール/数値:
  - NN/g（2016年）: 全画面の自動再生ヒーロー動画で、8人中6人がスクロールできると気づかなかった（本文確認）
  - Unbounce（約3.5万LPの分析）: 埋め込み動画のあるページはCVRの中央値が低く、背景動画のあるフォームページはわずかに高い程度。動画の影響は小さいか、むしろマイナス【要原典確認】
  - web.dev: video要素のLCPは、ポスター画像の読み込みと最初のフレーム表示の早いほうで計測される（本文確認）
  - WCAG 2.2.2: 5秒を超えて自動再生されるループ動画には、一時停止の手段が必要（web.dev、本文確認）
- なぜ効くか: 動画背景は重く、文字のコントラストを不安定にし、偽の底を作る。CVRを上げる根拠は弱い。
- 根拠の強さ: データあり（原典確認: NN/gとweb.devの本文で、6/8人、video要素のLCP計測、5秒条件を確認。Unbounceはcurlで403のため未読（数値は検索抜粋のみ）。）
- BtoB適合: BtoBでは避ける。BtoBで動きが価値を持つのは「プロダクトが実際にどう動くか」。装飾の背景動画ではなく、クリックで再生する説明動画（60〜90秒）や、操作画面の短いループ（無音・数秒）を、本文の横に置く。
- 出典: https://www.nngroup.com/articles/illusion-of-completeness/ / https://unbounce.com/landing-page-optimization/video-on-landing-pages / https://web.dev/articles/lcp / https://web.dev/learn/accessibility/motion
- 例外・注意: ブランド認知を目的とする大型キャンペーンでは、背景動画が採用されることもある。CV目的のLPでは採用前にA/Bテストする。

### H-17 BtoB SaaSの動きは「説明」に使う
- 原則: BtoB SaaSのLPでは、動きを「プロダクトの操作の流れを短く見せる」用途（数秒のUIループ、ホットスポット付きのインタラクティブデモ、タブ切り替え）に集中させ、装飾的な演出は最小限にする。
- 具体ルール/数値:
  - NN/g: 動きは機能を理解させ、メンタルモデルを作る用途で役立つ（本文確認）
  - NN/g: スクロールジャックは、段階的な開示で認知負荷を下げる場合に限って許容された。タスク志向のBtoB評価者には不評だった（Reachdeskの事例、本文確認）
  - Apple HIG: 短く正確なフィードバックアニメーションは、目立つアニメーションより情報を効果的に伝える（本文確認）
  - 実装の目安: UIループは5〜10秒・無音・自動再生ならreduce時は停止。重要な数値やコピーは動画の中ではなくHTMLテキストで併記する（経験則）
- なぜ効くか: BtoBの検討者は「自社の業務でどう使うか」を知りたい。操作画面の動きはその問いに直接答えるが、装飾の動きは答えない。
- 根拠の強さ: 経験則（原典確認: NN/gとApple HIGの本文で、動きによる理解の支援、短いフィードバック、Reachdeskの事例を確認。BtoB SaaS LPでの用い方は経験則。）
- BtoB適合: BtoBの核。機能説明のセクションは「左: 見出しと箇条書き（静止）／右: 該当機能のUIループ」が基本形。タブで機能を切り替えるUIはクリック起点にし、自動では切り替えない。
- 出典: https://www.nngroup.com/articles/animation-purpose-ux/ / https://www.nngroup.com/articles/scrolljacking-101/ / https://developer.apple.com/design/human-interface-guidelines/motion
- 例外・注意: 動画やGIFは重いので、ファーストビュー外は遅延読み込みにし、GIFではなくMP4/WebMを使う。

## 実装スニペット（参考）

```css
:root{
  --dur-feedback:120ms; --dur-toggle:240ms; --dur-enter:360ms; --dur-exit:240ms;
  --ease-standard:cubic-bezier(0.2,0,0,1);
  --ease-enter:cubic-bezier(0,0,0,1);
  --ease-exit:cubic-bezier(0.3,0,1,1);
  --section-space:clamp(64px,8vw,128px);
}
.section{padding-block:var(--section-space)}
.section--alt{background:var(--surface-2)}
/* JSが動いた時だけ隠す: 失敗しても本文は見える */
.js .reveal{opacity:0;transform:translateY(16px)}
.js .reveal.is-in{opacity:1;transform:none;transition:opacity var(--dur-enter) var(--ease-enter),transform var(--dur-enter) var(--ease-enter)}
.btn{transition:background-color var(--dur-feedback) var(--ease-standard),transform var(--dur-feedback) var(--ease-standard)}
.btn:active{transform:translateY(1px)}
@media (prefers-reduced-motion: reduce){
  .js .reveal{opacity:1;transform:none}
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}
```

## 論争点

### スクロール連動フェードインはCVRに効くか
- 国内のLP制作では「動きでリッチに見せる」ため、セクションごとのフェードインが定番（制作会社の作例）
- NN/gのテストでは、ユーザーは演出を待たず、空白画面や読み逃しを生む。演出に感心するのはデザイナーだけ（NN/g Parallax Usability 2019）
- 判断指針（BtoB・PC）: CVRを上げる直接の根拠はない。使うなら、短い（300〜400ms）・小さい（〜24px）・一度だけ・FVとフォームには付けない、という条件付き。静止でも成立するデザインを先に作る。

### カルーセルの自動送り: デスクトップで自動送りすべきか
- Baymard: デスクトップでは自動送りにすると各スライドに露出が分散し、カルーセルだと伝わる。ただしホバーで停止・操作後は停止が条件
- NN/g・CXL: 自動送りは見逃しと苛立ちを生み、クリックは1%程度。静的なヒーローのほうが良い
- 判断指針（BtoB・PC）: ECの販促ではBaymardの条件付き自動送りもあり得る。BtoB LPではFVのカルーセル自体を使わず、事例ロゴなど補足要素の手動カルーセルに限る。

### CTAのパルスなど注意を引くアニメーション
- 一部のA/B事例ではアニメーション付きボタンが勝った（Klaviyoコミュニティ等、小規模・未検証）
- Recartの検証ではパルスなしの対照が多数のブランドで勝った。NN/gは動く要素は広告視され無視されると指摘
- 判断指針（BtoB・PC）: BtoBでは常時の動きは採用しない。目立たせるのはコントラストと配置で行い、動きは操作に応じた一回限りの合図にとどめる。

### アニメーションの長さ: 200〜500msか100〜400msか
- web.dev: ease-out／ease-inは200〜500ms
- NN/g: 多くは100〜400msで、400msはかなり遅い。500msはもたつく。Material M3は50〜1000msのトークン
- 判断指針（BtoB・PC）: LPでは、フィードバック100〜150ms、開閉200〜300ms、出現300〜400msを上限とし、500msは超えない。大きな移動だけ長めにする。

## 出典一覧

- KWM LPデザインのコツ: https://www.kwm.co.jp/blog/lp-design/
- CodePen 背景交互＋斜め区切り実装例: https://codepen.io/tips-web/pen/dyrKjYB
- NN/g Illusion of Completeness: https://www.nngroup.com/articles/illusion-of-completeness/
- NN/g Scrolling and Attention (2018): https://www.nngroup.com/articles/scrolling-and-attention/
- NN/g The Role of Animation and Motion in UX: https://www.nngroup.com/articles/animation-purpose-ux/
- Apple HIG Motion: https://developer.apple.com/design/human-interface-guidelines/motion
- NN/g Executing UX Animations: Duration: https://www.nngroup.com/articles/animation-duration/
- Material Components Motion（M3トークン）: https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md
- Material 3 Easing and duration: https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration
- web.dev Choosing the right easing: https://web.dev/articles/choosing-the-right-easing
- web.dev The basics of easing: https://web.dev/articles/the-basics-of-easing
- NN/g Parallax Usability (2019): https://www.nngroup.com/articles/parallax-usability/
- Apple Reduced Motion evaluation criteria: https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria
- web.dev prefers-reduced-motion: https://web.dev/articles/prefers-reduced-motion
- NN/g Scrolljacking 101 (2023): https://www.nngroup.com/articles/scrolljacking-101/
- web.dev LCP: https://web.dev/articles/lcp
- web.dev Optimize LCP: https://web.dev/articles/optimize-lcp
- web.dev CLS: https://web.dev/articles/cls
- web.dev CSS for Web Vitals: https://web.dev/articles/css-web-vitals
- web.dev INP: https://web.dev/articles/inp
- web.dev Animation and motion (Learn Accessibility): https://web.dev/learn/accessibility/motion
- W3C Understanding SC 2.3.3: https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions
- W3C Understanding SC 2.2.2: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
- MDN prefers-reduced-motion: https://developer.mozilla.org/ja/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion
- NN/g Button States: Communicate Interaction (2025): https://www.nngroup.com/articles/button-states-communicate-interaction/
- NN/g Error-Message Guidelines for Forms: https://www.nngroup.com/articles/errors-forms-design-guidelines/
- Baymard Inline Form Validation: https://baymard.com/research-articles/inline-form-validation
- NN/g Skeleton Screens: https://www.nngroup.com/articles/skeleton-screens/
- NN/g Auto-Forwarding Carousels: https://www.nngroup.com/articles/auto-forwarding/
- Recart Conversion Lab: https://recart.com/laboratory/animated-pulse-for-collapsed-button-experiment
- NN/g Designing Effective Carousels (2013): https://www.nngroup.com/articles/designing-effective-carousels/
- Baymard Homepage Carousel: https://baymard.com/research-articles/homepage-carousel
- CXL Don't use automatic image sliders: https://cxl.com/blog/dont-use-automatic-image-sliders-or-carousels/
- web.dev Carousel best practices: https://web.dev/articles/carousel-best-practices
- Xserver カルーセル活用と注意点: https://www.xserver.ne.jp/bizhp/carousel/
- Unbounce Video on landing pages: https://unbounce.com/landing-page-optimization/video-on-landing-pages
