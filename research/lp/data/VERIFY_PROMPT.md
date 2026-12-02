# 原典確認タスク（共通手順）

対象ファイル（担当分）の rules のうち `"verify": true` のルールについて、出典の本文を実際に読んで数値・主張を確認し、同じJSONファイルを上書き更新する。スキーマは /home/user/01/research/lp/data/SCHEMA.md の「追加（v2）」の `check` に従う。

手順:
1. 対象ルールの sources の URL を WebFetch で開く（WebFetch が使えなければ `curl -s -m 30 URL` で取得し、HTMLからテキストを読む）。
2. 403・タイムアウト・ブロックの場合、User-Agent偽装など回避策は使わない。代わりに WebSearch で同じ数値の一次資料（調査会社のプレスリリース、公的資料、元のレポート）を探し、許可されたドメインで読めればそれで確認する。
3. 結果を `check` に記録し、confirmed/corrected なら `verify` を false にする。corrected は本文どおりに rule/specifics の数値を直す。specifics 内の【要原典確認】の文言も、確認できたものは【原典確認済み】に置き換える。
4. 新しく本文で見つけた、BtoB・PCのLPに有用な具体的事実があれば、該当ルールの specifics に「（本文確認）」付きで1〜2行まで追記してよい。ないものを作らない。
5. JSONとして壊さないこと。書き出し後に `python3 -c "import json;json.load(open(PATH))"` で検証。

このネットワーク環境で読める主なドメイン: webtan.impress.co.jp と stock-sun.com はサイト側が自動アクセスを403で拒否する。www.caa.go.jp, www.cao.go.jp, markezine.jp, wacul-ai.com, sairu.co.jp, www.sairu.co.jp, gs.statcounter.com, www.nngroup.com, baymard.com, start-link.jp, www.issoh.co.jp, rdlp.jp, efo.showcase-tv.com, ferret-one.com, microcopy.org, prtimes.jp, speakerdeck.com, blogs.itmedia.co.jp, www.kwm.co.jp, unbounce.com, netshop.impress.co.jp, www.sungrove.co.jp, coconala.com, ferret-plus.com, www.ntt.com, dlpo.jp, wexal.jp, navattic.com, martech.org, cxl.com, mieru-ca.com, sienca.jp, www.itreview.jp, boxil.jp, web.dev, note.com, helps.ptengine.com, ecnomikata.com。これ以外は読めない可能性が高い（読めなければ unreachable）。

最終返答は「confirmed n / corrected n / unreachable n / not_found n」と、corrected の要点（旧値→新値）を箇条書きで最大5行。
