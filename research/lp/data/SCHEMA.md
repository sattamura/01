# 抽出スキーマ（research/lp/data/*.json）

```json
{
  "source_file": "A_structure.md",
  "rules": [
    {
      "id": "A-01",
      "category": "strategy|structure|fv|copy|cta|color|type|layout|trust|psychology|form|measure|law|industry",
      "title": "短い名詞句（20字程度）",
      "rule": "結論を1〜2文。何をどうするか。",
      "specifics": ["具体ルール・数値を1項目1行。数値には調査母数や時期を併記"],
      "why": "なぜ効くか（1〜2文）",
      "evidence": "data|consensus|heuristic|myth|law",
      "verify": true,
      "btob": "core|adapt|b2c|avoid",
      "btob_note": "BtoB・PCメインでの使い方・読み替え（1〜2文）。b2c/avoidならその理由",
      "caution": "例外・注意（任意、1文）",
      "sources": [{"label": "媒体名・社名", "url": "https://..."}]
    }
  ],
  "debates": [
    {"topic": "論点", "positions": ["立場A（出典）", "立場B（出典）"], "takeaway": "BtoB・PCでの判断指針"}
  ]
}
```

- category: strategy=前提・LPの長さ・ターゲット/認知段階, structure=セクション構成・型, fv=ファーストビュー, copy=コピー, cta=CTA・オファー, color=配色, type=タイポグラフィ, layout=レイアウト・余白・画像・実装形式, trust=信頼・社会的証明・事例, psychology=心理トリガー, form=フォーム・EFO, measure=計測・LPO・ABテスト・速度, law=法規制, industry=業種別の型
- evidence: data=定量データあり, consensus=複数ソースの定説, heuristic=単一ソース/経験則, myth=出典不明の俗説（否定・注意喚起として残す）, law=法令・公的資料
- verify: 数値が検索抜粋のみで原典未確認ならtrue
- btob: core=BtoBでそのまま核になる, adapt=BtoCの知見だが読み替えれば使える, b2c=BtoC固有（参考のみ）, avoid=BtoBでは逆効果/避ける
