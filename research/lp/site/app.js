(function () {
  "use strict";

  var CATS = [
    ["strategy", "前提・戦略"],
    ["structure", "構成・ストーリー"],
    ["fv", "ファーストビュー"],
    ["copy", "コピー"],
    ["cta", "CTA・オファー"],
    ["microcopy", "マイクロコピー"],
    ["color", "配色・メリハリ"],
    ["motion", "動き・セクション遷移"],
    ["type", "タイポグラフィ"],
    ["layout", "レイアウト・画像"],
    ["trust", "信頼・事例"],
    ["psychology", "心理トリガー"],
    ["form", "フォーム・EFO"],
    ["measure", "計測・LPO"],
    ["law", "法規制"],
    ["industry", "業種別の型"]
  ];
  var CAT_LABEL = {};
  CATS.forEach(function (c) { CAT_LABEL[c[0]] = c[1]; });

  var EV = {
    data: "データあり",
    consensus: "複数ソースの定説",
    heuristic: "経験則",
    law: "法令・公的資料",
    myth: "俗説（要注意）"
  };
  var FIT = {
    core: "BtoBの核",
    adapt: "読み替えて使う",
    b2c: "BtoC固有・参考",
    avoid: "BtoBでは避ける"
  };
  var SRC = {
    A: "構成", B: "FV・CTA", C: "ビジュアル", D: "信頼・法規制",
    E: "EFO・計測", F: "業種別", G: "BtoB・PC",
    H: "動き・遷移", I: "色のメリハリ", J: "マイクロコピー", K: "20社観察"
  };

  var state = { q: "", cat: "all", ev: {}, fit: {}, verifyOnly: false };
  var rules = [];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function loadState() {
    try {
      var s = JSON.parse(localStorage.getItem("lp-ds-filter") || "null");
      if (s && typeof s === "object") {
        state.fit = s.fit || {};
        state.ev = s.ev || {};
      }
    } catch (e) { /* storage unavailable */ }
  }
  function saveState() {
    try {
      localStorage.setItem("lp-ds-filter", JSON.stringify({ fit: state.fit, ev: state.ev }));
    } catch (e) { /* storage unavailable */ }
  }

  function haystack(r) {
    return [r.title, r.rule, (r.specifics || []).join(" "), r.why, r.btob_note, r.caution]
      .join(" ").toLowerCase();
  }

  function matches(r) {
    if (state.cat !== "all" && r.category !== state.cat) return false;
    var evOn = Object.keys(state.ev).filter(function (k) { return state.ev[k]; });
    if (evOn.length && evOn.indexOf(r.evidence) < 0) return false;
    var fitOn = Object.keys(state.fit).filter(function (k) { return state.fit[k]; });
    if (fitOn.length && fitOn.indexOf(r.btob) < 0) return false;
    if (state.verifyOnly && !r.verify) return false;
    if (state.q) {
      var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      var h = r._h;
      for (var i = 0; i < words.length; i++) if (h.indexOf(words[i]) < 0) return false;
    }
    return true;
  }

  function card(r) {
    var d = el("details", "rule");
    d.id = "r-" + r.id;
    d.dataset.fit = r.btob;
    var s = el("summary");
    var top = el("div", "rule-top");
    top.appendChild(el("span", "chip fit fit-" + r.btob, FIT[r.btob] || r.btob));
    top.appendChild(el("span", "chip ev ev-" + r.evidence, EV[r.evidence] || r.evidence));
    var st = r.check && r.check.status;
    if (st === "confirmed" || st === "corrected") top.appendChild(el("span", "chip checked", st === "corrected" ? "原典で修正済み" : "原典確認済み"));
    else if (r.verify) top.appendChild(el("span", "chip verify", st === "unreachable" ? "要原典確認（本文取得不可）" : "要原典確認"));
    top.appendChild(el("span", "rule-id", r.id));
    s.appendChild(top);
    s.appendChild(el("h4", "rule-title", r.title));
    s.appendChild(el("p", "rule-lead", r.rule));
    d.appendChild(s);

    var body = el("div", "rule-body");
    if (r.btob_note) {
      var bn = el("div", "btob-note");
      bn.appendChild(el("span", "label", "BtoB・PCでは"));
      bn.appendChild(el("p", null, r.btob_note));
      body.appendChild(bn);
    }
    if (r.specifics && r.specifics.length) {
      body.appendChild(el("span", "label", "具体ルール・数値"));
      var ul = el("ul", "specifics");
      r.specifics.forEach(function (x) { ul.appendChild(el("li", null, x)); });
      body.appendChild(ul);
    }
    if (r.why) {
      body.appendChild(el("span", "label", "なぜ効くか"));
      body.appendChild(el("p", null, r.why));
    }
    if (r.caution) {
      body.appendChild(el("span", "label", "例外・注意"));
      body.appendChild(el("p", "caution", r.caution));
    }
    if (r.sources && r.sources.length) {
      body.appendChild(el("span", "label", "出典"));
      var ol = el("ul", "sources");
      r.sources.forEach(function (x) {
        var li = el("li");
        if (x.url && /^https?:\/\//.test(x.url)) {
          var a = el("a", null, x.label || x.url);
          a.href = x.url; a.target = "_blank"; a.rel = "noopener";
          li.appendChild(a);
        } else {
          li.textContent = x.label || x.url || "";
        }
        ol.appendChild(li);
      });
      body.appendChild(ol);
    }
    if (r.check && r.check.note) {
      var ck = el("div", "check-note");
      ck.appendChild(el("span", "label", "原典確認（" + (r.check.date || "2026-12") + "）"));
      var cp = el("p", null, r.check.note + " ");
      if (r.check.url && /^https?:\/\//.test(r.check.url)) {
        var ca = el("a", null, "確認したページ");
        ca.href = r.check.url; ca.target = "_blank"; ca.rel = "noopener";
        cp.appendChild(ca);
      }
      ck.appendChild(cp);
      body.appendChild(ck);
    }
    body.appendChild(el("p", "from", "調査メモ: " + (SRC[r.id.charAt(0)] || "") + "（" + r.id.charAt(0) + "）"));
    d.appendChild(body);
    return d;
  }

  function renderList() {
    var list = document.getElementById("rule-list");
    var count = document.getElementById("rule-count");
    list.textContent = "";
    var shown = rules.filter(matches);
    count.textContent = shown.length + " / " + rules.length + " 件";
    if (!shown.length) {
      list.appendChild(el("p", "empty", "条件に合うルールがありません。絞り込みを外すか、別の言葉で検索してください。"));
      return;
    }
    var order = state.cat === "all" ? CATS.map(function (c) { return c[0]; }) : [state.cat];
    var fitRank = { core: 0, adapt: 1, avoid: 2, b2c: 3 };
    order.forEach(function (cat) {
      var group = shown.filter(function (r) { return r.category === cat; });
      if (!group.length) return;
      group.sort(function (a, b) { return (fitRank[a.btob] - fitRank[b.btob]) || a.id.localeCompare(b.id); });
      var sec = el("section", "rule-group");
      var h = el("h3", "group-title");
      h.appendChild(document.createTextNode(CAT_LABEL[cat] || cat));
      h.appendChild(el("span", "group-n", String(group.length)));
      sec.appendChild(h);
      var grid = el("div", "rule-grid");
      group.forEach(function (r) { grid.appendChild(card(r)); });
      sec.appendChild(grid);
      list.appendChild(sec);
    });
  }

  function chipToggle(container, dict, map, key) {
    Object.keys(map).forEach(function (k) {
      var b = el("button", "toggle " + key + "-" + k, map[k]);
      b.type = "button";
      b.setAttribute("aria-pressed", dict[k] ? "true" : "false");
      b.addEventListener("click", function () {
        dict[k] = !dict[k];
        b.setAttribute("aria-pressed", dict[k] ? "true" : "false");
        saveState();
        renderList();
      });
      container.appendChild(b);
    });
  }

  function buildControls() {
    var catSel = document.getElementById("f-cat");
    var counts = {};
    rules.forEach(function (r) { counts[r.category] = (counts[r.category] || 0) + 1; });
    catSel.appendChild(new Option("すべてのカテゴリ（" + rules.length + "）", "all"));
    CATS.forEach(function (c) {
      if (counts[c[0]]) catSel.appendChild(new Option(c[1] + "（" + counts[c[0]] + "）", c[0]));
    });
    catSel.addEventListener("change", function () { state.cat = catSel.value; renderList(); });

    chipToggle(document.getElementById("f-fit"), state.fit, FIT, "fit");
    chipToggle(document.getElementById("f-ev"), state.ev, EV, "ev");

    var v = document.getElementById("f-verify");
    v.addEventListener("change", function () { state.verifyOnly = v.checked; renderList(); });

    var q = document.getElementById("f-q");
    var t;
    q.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () { state.q = q.value.trim(); renderList(); }, 120);
    });

    document.getElementById("f-reset").addEventListener("click", function () {
      state.q = ""; q.value = "";
      state.cat = "all"; catSel.value = "all";
      Object.keys(state.fit).forEach(function (k) { state.fit[k] = false; });
      Object.keys(state.ev).forEach(function (k) { state.ev[k] = false; });
      state.verifyOnly = false; v.checked = false;
      document.querySelectorAll(".toggle").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      saveState();
      renderList();
    });

    document.getElementById("f-expand").addEventListener("click", function () {
      var all = document.querySelectorAll("#rule-list details");
      var anyClosed = Array.prototype.some.call(all, function (d) { return !d.open; });
      all.forEach(function (d) { d.open = anyClosed; });
      this.textContent = anyClosed ? "すべて閉じる" : "すべて開く";
    });
  }

  function renderStats() {
    var by = {};
    rules.forEach(function (r) { by[r.evidence] = (by[r.evidence] || 0) + 1; });
    var fit = {};
    rules.forEach(function (r) { fit[r.btob] = (fit[r.btob] || 0) + 1; });
    var verify = rules.filter(function (r) { return r.verify; }).length;
    var checked = rules.filter(function (r) { return r.check && (r.check.status === "confirmed" || r.check.status === "corrected"); }).length;
    var ck = document.getElementById("stat-checked"); if (ck) ck.textContent = checked;
    var box = document.getElementById("ev-bar");
    if (!box) return;
    box.textContent = "";
    ["data", "law", "consensus", "heuristic", "myth"].forEach(function (k) {
      if (!by[k]) return;
      var seg = el("span", "seg ev-" + k);
      seg.style.flexGrow = by[k];
      seg.title = EV[k] + " " + by[k] + "件";
      box.appendChild(seg);
    });
    var leg = document.getElementById("ev-legend");
    leg.textContent = "";
    ["data", "law", "consensus", "heuristic", "myth"].forEach(function (k) {
      if (!by[k]) return;
      var li = el("li");
      li.appendChild(el("span", "dot ev-" + k));
      li.appendChild(document.createTextNode(EV[k] + " "));
      li.appendChild(el("b", "num", String(by[k])));
      leg.appendChild(li);
    });
    var n = document.getElementById("stat-total"); if (n) n.textContent = rules.length;
    var c = document.getElementById("stat-core"); if (c) c.textContent = fit.core || 0;
    var vv = document.getElementById("stat-verify"); if (vv) vv.textContent = verify;
  }

  function renderDebates(debates) {
    var box = document.getElementById("debate-list");
    if (!box) return;
    debates.forEach(function (d) {
      var art = el("details", "debate");
      var s = el("summary");
      s.appendChild(el("span", "trk", (d.track || "") + " " + (SRC[d.track] || "")));
      s.appendChild(el("span", "debate-topic", d.topic));
      art.appendChild(s);
      var ul = el("ul", "positions");
      (d.positions || []).forEach(function (p) { ul.appendChild(el("li", null, p)); });
      art.appendChild(ul);
      if (d.takeaway) {
        var t = el("p", "takeaway");
        t.appendChild(el("span", "label", "BtoBでの判断"));
        t.appendChild(document.createTextNode(d.takeaway));
        art.appendChild(t);
      }
      box.appendChild(art);
    });
  }

  function renderMyths() {
    var box = document.getElementById("myth-list");
    if (!box) return;
    rules.filter(function (r) { return r.evidence === "myth"; }).forEach(function (r) {
      var li = el("li");
      var a = el("a", null, r.title);
      a.href = "#r-" + r.id;
      li.appendChild(a);
      li.appendChild(el("span", null, "　" + r.rule));
      box.appendChild(li);
    });
  }

  function renderTransfer(rows) {
    var body = document.getElementById("transfer-body");
    if (!body) return;
    var V = { core: "そのまま使う", adapt: "読み替えて使う", avoid: "避ける" };
    var rank = { core: 0, adapt: 1, avoid: 2 };
    rows.slice().sort(function (a, b) { return rank[a.verdict] - rank[b.verdict]; }).forEach(function (t) {
      var tr = el("tr");
      tr.appendChild(el("th", null, t.technique));
      var td = el("td");
      td.appendChild(el("span", "verdict " + t.verdict, V[t.verdict] || t.verdict));
      tr.appendChild(td);
      tr.appendChild(el("td", null, t.how));
      body.appendChild(tr);
    });
  }

  function renderPhrasebook(rows) {
    var box = document.getElementById("phrase-body");
    if (!box || !rows.length) return;
    rows.forEach(function (p) {
      var tr = el("tr");
      tr.appendChild(el("th", null, p.scene));
      var g = el("td"); var ug = el("ul", "phr good");
      (p.good || []).forEach(function (x) { ug.appendChild(el("li", null, x)); }); g.appendChild(ug); tr.appendChild(g);
      var b = el("td"); var ub = el("ul", "phr bad");
      (p.bad || []).forEach(function (x) { ub.appendChild(el("li", null, x)); }); b.appendChild(ub); tr.appendChild(b);
      tr.appendChild(el("td", "why", p.why || ""));
      box.appendChild(tr);
    });
  }

  function barList(id, rows, key, total, unit) {
    var box = document.getElementById(id);
    if (!box || !rows) return;
    var max = rows.reduce(function (m, r) { return Math.max(m, r.count); }, 1);
    rows.forEach(function (r) {
      var li = el("li");
      li.appendChild(el("span", "bl-name", r[key]));
      var track = el("span", "bl-track");
      var fill = el("span", "bl-fill");
      fill.style.width = (r.count / max * 100) + "%";
      track.appendChild(fill);
      li.appendChild(track);
      li.appendChild(el("span", "bl-n num", r.count + (unit || "") + (total ? " / " + total : "")));
      box.appendChild(li);
    });
  }

  function renderObservation(o) {
    if (!o) return;
    var n = document.getElementById("obs-n"); if (n) n.textContent = o.n_sites;
    barList("obs-mid", (o.mid_cta_after || []).slice(0, 10), "section", null, "社");
    barList("obs-labels", (o.cta_labels || []).slice(0, 10), "label", null, "社");
    barList("obs-presence", (o.section_presence || []).slice(0, 14), "section", o.n_sites, "");
    var box = document.getElementById("obs-sites");
    if (!box) return;
    (o.sites || []).forEach(function (s) {
      var d = el("details", "site");
      var sm = el("summary");
      sm.appendChild(el("strong", null, s.name));
      sm.appendChild(el("span", "num", " CTA " + (s.ctas || []).length));
      d.appendChild(sm);
      var ol = el("ol", "site-flow");
      var ctaAfter = {};
      (s.ctas || []).forEach(function (c) { (ctaAfter[c.after] = ctaAfter[c.after] || []).push(c); });
      (s.sections || []).forEach(function (sec) {
        var li = el("li", null, sec);
        (ctaAfter[sec] || []).forEach(function (c) {
          li.appendChild(el("span", "chip cta-" + (c.role || "secondary"), c.label));
        });
        ol.appendChild(li);
      });
      d.appendChild(ol);
      if (s.url) { var a = el("a", "note", s.url); a.href = s.url; a.target = "_blank"; a.rel = "noopener"; d.appendChild(a); }
      box.appendChild(d);
    });
  }

  function openRule(id) {
    var target = document.getElementById("r-" + id);
    if (!target) {
      document.getElementById("f-reset").click();
      target = document.getElementById("r-" + id);
    }
    if (target) {
      target.open = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#r-"]');
    if (!a) return;
    e.preventDefault();
    openRule(a.getAttribute("href").slice(3));
  });

  function progress(msg) {
    var p = document.getElementById("rule-count");
    if (p) p.textContent = msg;
  }

  function load() {
    loadState();
    progress("ルールを読み込み中…");
    fetch("rules.json").then(function (res) {
      if (!res.ok) throw new Error(res.status);
      var reader = res.body && res.body.getReader ? res.body.getReader() : null;
      if (!reader) return res.json();
      var chunks = [], got = 0;
      function pump() {
        return reader.read().then(function (x) {
          if (x.done) {
            var all = new Uint8Array(got), off = 0;
            chunks.forEach(function (c) { all.set(c, off); off += c.length; });
            return JSON.parse(new TextDecoder("utf-8").decode(all));
          }
          chunks.push(x.value); got += x.value.length;
          progress("ルールを読み込み中… " + Math.round(got / 1024) + " KB");
          return pump();
        });
      }
      return pump();
    }).then(function (data) {
      rules = data.rules.map(function (r) { r._h = haystack(r); return r; });
      buildControls();
      renderStats();
      renderList();
      renderDebates(data.debates || []);
      renderMyths();
      renderTransfer(data.transfer || []);
      renderPhrasebook(data.phrasebook || []);
      renderObservation(data.observation);
      var ss = document.getElementById("stat-sources");
      if (ss && data.meta) ss.textContent = data.meta.sources;
      if (location.hash && location.hash.indexOf("#r-") === 0) openRule(location.hash.slice(3));
    }).catch(function () {
      progress("ルールを読み込めませんでした。ページを再読み込みしてください。");
    });
  }

  load();
})();
