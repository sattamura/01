"""Merge research/lp/data/[A-G].json into research/lp/site/rules.json.

Duplicates across research tracks are folded into one kept rule:
sources and specifics are unioned and the folded ids are kept in `merged`.
"""
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent / "site" / "rules.json"

# folded id -> kept id
MERGE = {
    "E-03": "B-02",   # 「FVで7割離脱」は俗説
    "B-17": "A-19",   # CTAの複数配置
    "F-18": "G-03",   # 主CV＋検討段階別の副CV
    "F-20": "G-09",   # ロゴは事例とセット
    "D-17": "G-09",
    "F-21": "G-01",   # 決裁者向け情報も同一ページに
    "F-19": "E-07",   # フォーム項目は商談化率で判断
    "A-23": "D-24",   # ステマ規制
    "B-27": "D-24",
    "B-25": "D-22",   # No.1表示の4要件
    "A-18": "F-11",   # LPの長さの決め方
    "A-12": "B-01",   # FVで自分ごと化
    "B-06": "A-21",   # ベネフィットを書く
    "B-24": "E-24",   # ベンダー公表値は参考値
    "F-23": "E-24",
    "D-18": "A-16",   # FAQで反論処理
    "D-05": "B-09",   # 偽の限定性・カウントダウン
}
MERGE.update(json.loads((HERE / "merge_extra.json").read_text()) if (HERE / "merge_extra.json").exists() else {})

FIT_RANK = {"core": 0, "adapt": 1, "avoid": 2, "b2c": 3}


def main():
    rules, debates, transfer, phrasebook, observation = [], [], [], [], None
    for f in sorted(HERE.glob("[A-K].json")):
        d = json.loads(f.read_text())
        rules += d["rules"]
        for x in d.get("debates", []):
            x["track"] = f.stem
            debates.append(x)
        transfer += d.get("transfer", [])
        phrasebook += d.get("phrasebook", [])
        observation = d.get("observation", observation)

    by_id = {r["id"]: r for r in rules}
    missing = [k for k, v in MERGE.items() if k not in by_id or v not in by_id]
    if missing:
        sys.exit(f"unknown ids in MERGE: {missing}")

    for src_id, dst_id in MERGE.items():
        src, dst = by_id[src_id], by_id[dst_id]
        dst.setdefault("merged", []).append(src_id)
        seen = set(dst.get("specifics", []))
        for s in src.get("specifics", []):
            if s not in seen:
                dst.setdefault("specifics", []).append(s)
                seen.add(s)
        urls = {s.get("url") for s in dst.get("sources", [])}
        for s in src.get("sources", []):
            if s.get("url") not in urls:
                dst.setdefault("sources", []).append(s)
                urls.add(s.get("url"))
        if src.get("check", {}).get("status") in ("confirmed", "corrected") and not dst.get("check"):
            dst["check"] = src["check"]
        dst["verify"] = bool(dst.get("verify") and src.get("verify")) if dst.get("check") else bool(dst.get("verify") or src.get("verify"))

    kept = [r for r in rules if r["id"] not in MERGE]
    for r in kept:
        assert r["category"] in {
            "strategy", "structure", "fv", "copy", "cta", "color", "type", "layout",
            "trust", "psychology", "form", "measure", "law", "industry", "motion", "microcopy"}, r["id"]
        assert r["evidence"] in {"data", "consensus", "heuristic", "myth", "law"}, r["id"]
        assert r["btob"] in FIT_RANK, r["id"]

    urls = {s.get("url") for r in kept for s in r.get("sources", []) if s.get("url")}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(
        {"rules": kept, "debates": debates, "transfer": transfer,
         "phrasebook": phrasebook, "observation": observation,
         "meta": {"raw": len(rules), "kept": len(kept), "sources": len(urls)}},
        ensure_ascii=False, separators=(",", ":")))
    checks = {}
    for r in kept:
        st = r.get("check", {}).get("status", "none")
        checks[st] = checks.get(st, 0) + 1
    print("checks", checks, "verify", sum(1 for r in kept if r.get("verify")))
    print(f"raw={len(rules)} kept={len(kept)} debates={len(debates)} "
          f"transfer={len(transfer)} sources={len(urls)} bytes={OUT.stat().st_size}")


if __name__ == "__main__":
    main()
