(function () {
  "use strict";

  var UI = {
    zh: {
      skip: "跳到作品",
      "nav.now": "正在做", "nav.works": "作品", "nav.method": "工作方式", "nav.path": "路径",
      "hero.who": "Simon Shi // AI 应用 + 数据科学",
      "hero.h1": "我给 AI 代理写规格，再验收它们交回来的每一个数字。",
      "hero.cta1": "看作品", "hero.cta2": "GitHub 主页",
      "now.h": "正在做", "works.h": "作品", "method.h": "工作方式", "path.h": "学习路径",
      "method.sub": "代理写得快，我把时间花在规格和验收上。三条规矩：",
      "foot.note": "手写的 HTML、CSS 和 JavaScript，没有用框架。",
      all: "全部", wf: "多代理工作流", priv: "代码未公开",
      problem: "问题", method: "做法", result: "结果", limit: "边界",
      demo: "打开网站", repo: "看代码", close: "关闭", open: "看这个作品",
      run: "真实运行记录：", step: "第 {n} / 5 步",
      count: "{n} / {t} 个作品", none: "这个组合下没有作品，点“全部”恢复。",
      gen: "生成", evalr: "评测", tune: "调参", report: "报数",
      d1: "做完了", d2: "没做", d3: "没验证",
      title: "Simon Shi：AI 应用、数据科学、Agent 工作流"
    },
    en: {
      skip: "Skip to work",
      "nav.now": "Now", "nav.works": "Work", "nav.method": "Method", "nav.path": "Path",
      "hero.who": "Simon Shi // AI applications + data science",
      "hero.h1": "I write the spec for AI agents, then check every number they hand back.",
      "hero.cta1": "See the work", "hero.cta2": "GitHub profile",
      "now.h": "Now", "works.h": "Work", "method.h": "Method", "path.h": "Learning path",
      "method.sub": "Agents write fast, so my time goes into the spec and the review. Three rules:",
      "foot.note": "Hand-written HTML, CSS and JavaScript. No framework.",
      all: "All", wf: "Multi-agent workflow", priv: "Code not public",
      problem: "Problem", method: "Method", result: "Result", limit: "Limits",
      demo: "Open the site", repo: "View code", close: "Close", open: "See the project",
      run: "A real run: ", step: "Step {n} / 5",
      count: "{n} / {t} projects", none: "Nothing matches this combination. Choose “All” to reset.",
      gen: "Generate", evalr: "Evaluate", tune: "Tune", report: "Report",
      d1: "Done", d2: "Not done", d3: "Unverified",
      title: "Simon Shi: AI applications, data science, agent workflows"
    }
  };

  var lang = (function () {
    var q = new URLSearchParams(location.search).get("lang");
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    var pick = q || saved || (navigator.language || "zh").slice(0, 2);
    return pick === "en" ? "en" : "zh";
  })();
  var filter = { type: "all", wf: false };
  var step = 0, pathSel = window.PATH.length - 1;
  var timer = null, typeTimer = null;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var COLORS = { cyan: "0,240,255", pink: "255,42,109", yellow: "252,238,10" };

  function t(key) { return UI[lang][key]; }
  function tx(obj) { return obj ? obj[lang] : ""; }
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function svg(markup) {
    var d = document.createElement("div");
    d.innerHTML = markup; // 只用于本文件里写死的图形
    return d.firstElementChild;
  }

  /* ---------- 首屏流水线 ---------- */
  function typeLog(text) {
    var out = $("log");
    clearInterval(typeTimer);
    if (reduce) { out.textContent = text; return; }
    var i = 0;
    out.textContent = "";
    out.setAttribute("aria-label", text);
    typeTimer = setInterval(function () {
      i += 2;
      out.textContent = text.slice(0, i);
      if (i >= text.length) clearInterval(typeTimer);
    }, 22);
  }
  function renderPipe(typing) {
    var run = window.PIPELINE_RUN;
    var cap = $("pipe-title");
    cap.textContent = "";
    var left = el("span", "live", t("run"));
    left.appendChild(el("b", null, tx(run.project)));
    cap.appendChild(left);
    cap.appendChild(el("span", null, t("step").replace("{n}", step + 1)));

    var list = $("stations");
    list.textContent = "";
    window.STAGES.forEach(function (s, i) {
      var li = el("li", i < step ? "past" : i === step ? "on" : "");
      var b = el("button", null, tx(s));
      b.type = "button";
      if (i === step) b.setAttribute("aria-current", "step");
      b.addEventListener("click", function () { stop(); step = i; renderPipe(true); });
      li.appendChild(b);
      list.appendChild(li);
    });
    $("token").style.left = step * 25 + "%";
    $("fill").style.width = step * 25 + "%";
    if (typing) typeLog(tx(run.steps[step])); else $("log").textContent = tx(run.steps[step]);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function play() {
    if (reduce) return;
    timer = setInterval(function () { step = (step + 1) % 5; renderPipe(true); }, 5200);
  }
  function renderStats(animate) {
    var box = $("stats");
    box.textContent = "";
    window.RUN_STATS.forEach(function (s) {
      var d = el("div");
      d.appendChild(el("dt", null, tx(s)));
      var dd = el("dd", null, String(s.n));
      d.appendChild(dd);
      box.appendChild(d);
      if (!animate || reduce || !s.n) return;
      var t0 = null;
      requestAnimationFrame(function tick(now) {
        if (t0 === null) t0 = now;
        var k = Math.min(1, (now - t0) / 1400);
        dd.textContent = String(Math.round(s.n * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      });
    });
  }

  /* ---------- 首屏背景：透视网格 ---------- */
  function startBackground() {
    var c = $("bg"), ctx = c.getContext("2d"), w = 0, h = 0, dpr = Math.min(2, devicePixelRatio || 1);
    function size() {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw(time) {
      var tt = time / 1000, hz = h * 0.42, vx = w / 2;
      ctx.clearRect(0, 0, w, h);
      var sky = ctx.createLinearGradient(0, 0, 0, hz);
      sky.addColorStop(0, "rgba(5,5,13,0)");
      sky.addColorStop(1, "rgba(" + COLORS.pink + ",.16)");
      ctx.fillStyle = sky; ctx.fillRect(0, 0, w, hz);
      // 远处的光点
      for (var s = 0; s < 70; s++) {
        var sx = (Math.sin(s * 91.7) * 0.5 + 0.5) * w, sy = (Math.sin(s * 47.3) * 0.5 + 0.5) * hz;
        var a = 0.25 + 0.35 * Math.sin(tt * 1.3 + s);
        ctx.fillStyle = "rgba(" + (s % 5 ? COLORS.cyan : COLORS.pink) + "," + Math.max(0, a) + ")";
        ctx.fillRect(sx, sy, 1.5, 1.5);
      }
      // 地面网格
      ctx.lineWidth = 1;
      var N = 16, off = (tt * 0.35) % 1;
      for (var i = 0; i < N; i++) {
        var k = (i + off) / N, y = hz + (h - hz) * k * k;
        ctx.strokeStyle = "rgba(" + COLORS.cyan + "," + (0.05 + 0.3 * k) + ")";
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      for (var j = -14; j <= 14; j++) {
        ctx.strokeStyle = "rgba(" + COLORS.cyan + ",.16)";
        ctx.beginPath(); ctx.moveTo(vx + j * 26, hz); ctx.lineTo(vx + j * w * 0.16, h); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(" + COLORS.pink + ",.75)";
      ctx.beginPath(); ctx.moveTo(0, hz); ctx.lineTo(w, hz); ctx.stroke();
      if (!reduce) requestAnimationFrame(draw);
    }
    size();
    addEventListener("resize", function () { size(); if (reduce) draw(0); });
    draw(0);
  }

  /* ---------- 作品封面动图：按类型生成 ---------- */
  function hash(n, seed) { var x = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); }
  var VIZ = {
    ai: function (ctx, w, h, tt, seed) {       // 网络里流动的信号
      var layers = [3, 5, 4, 2], pts = [], edges = [];
      layers.forEach(function (n, li) {
        var col = [];
        for (var i = 0; i < n; i++) col.push([w * (0.14 + li * 0.24), h * (i + 1) / (n + 1)]);
        pts.push(col);
      });
      ctx.lineWidth = 1;
      for (var l = 0; l < 3; l++) pts[l].forEach(function (a) { pts[l + 1].forEach(function (b) {
        edges.push([a, b]);
        ctx.strokeStyle = "rgba(" + COLORS.cyan + ",.13)";
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }); });
      for (var k = 0; k < 9; k++) {
        var e = edges[Math.floor(hash(k + Math.floor(tt * 0.5 + k * 0.37), seed) * edges.length)];
        var p = (tt * 0.5 + k * 0.37) % 1;
        ctx.fillStyle = "rgba(" + COLORS.pink + ",.95)";
        ctx.beginPath(); ctx.arc(e[0][0] + (e[1][0] - e[0][0]) * p, e[0][1] + (e[1][1] - e[0][1]) * p, 2.6, 0, 7); ctx.fill();
      }
      pts.forEach(function (col) { col.forEach(function (a) {
        ctx.fillStyle = "#05050d"; ctx.strokeStyle = "rgba(" + COLORS.cyan + ",.9)";
        ctx.beginPath(); ctx.arc(a[0], a[1], 5, 0, 7); ctx.fill(); ctx.stroke();
      }); });
    },
    system: function (ctx, w, h, tt, seed) {   // 账本格子：提交是青色，回滚是品红
      var cols = 16, rows = 7, cw = w / (cols + 2), ch = h / (rows + 2);
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
        var id = r * cols + c, ph = hash(id, seed), beat = Math.floor(tt * 1.6 + ph * 9);
        var v = hash(id + beat * 0.618, seed), bad = v > 0.94;
        var a = bad ? 0.95 : v > 0.55 ? 0.15 + v * 0.6 : 0.06;
        ctx.fillStyle = "rgba(" + (bad ? COLORS.pink : COLORS.cyan) + "," + a + ")";
        ctx.fillRect(cw * (c + 1) + 2, ch * (r + 1) + 2, cw - 4, ch - 4);
      }
    },
    research: function (ctx, w, h, tt, seed) { // 时间切点：左边可见，右边不可见
      var cut = w * (0.35 + 0.3 * (0.5 + 0.5 * Math.sin(tt * 0.6)));
      for (var i = 0; i < 90; i++) {
        var x = w * (0.05 + 0.9 * hash(i, seed)), base = h * (0.72 - 0.42 * x / w);
        var y = base + (hash(i + 500, seed) - 0.5) * h * 0.32;
        ctx.fillStyle = x < cut ? "rgba(" + COLORS.cyan + ",.9)" : "rgba(" + COLORS.cyan + ",.14)";
        ctx.fillRect(x, y, 3.5, 3.5);
      }
      ctx.strokeStyle = "rgba(" + COLORS.yellow + ",.95)"; ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(cut, h * 0.08); ctx.lineTo(cut, h * 0.92); ctx.stroke(); ctx.setLineDash([]);
    },
    data: function (ctx, w, h, tt, seed) {     // 跳动的柱状图
      var n = 30, bw = w / (n + 4);
      for (var i = 0; i < n; i++) {
        var v = 0.18 + 0.62 * Math.abs(Math.sin(tt * 0.9 + i * 0.42 + seed) * Math.cos(i * 0.17 + seed));
        var bh = h * 0.78 * v, x = bw * (i + 2), y = h * 0.9 - bh;
        ctx.fillStyle = "rgba(" + COLORS.cyan + ",.5)"; ctx.fillRect(x + 1, y, bw - 3, bh);
        ctx.fillStyle = "rgba(" + COLORS.pink + ",.95)"; ctx.fillRect(x + 1, y - 4, bw - 3, 2);
      }
    }
  };
  VIZ.learn = VIZ.ai;
  var canvases = [];
  function addViz(canvas, project, index) {
    canvases.push({ c: canvas, draw: VIZ[project.type], seed: index + 1, on: true });
  }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      canvases.forEach(function (v) { if (v.c === en.target) v.on = en.isIntersecting; });
    });
  }) : null;
  function paint(time) {
    canvases = canvases.filter(function (v) { return v.c.isConnected; });
    canvases.forEach(function (v) {
      if (!v.on) return;
      var w = v.c.clientWidth, h = v.c.clientHeight;
      if (!w) return;
      if (v.c.width !== w || v.c.height !== h) { v.c.width = w; v.c.height = h; }
      var ctx = v.c.getContext("2d");
      ctx.clearRect(0, 0, w, h);
      v.draw(ctx, w, h, time / 1000 + v.seed * 3, v.seed);
    });
    if (!reduce) requestAnimationFrame(paint);
  }
  function media(p, index, cls) {
    var box = el("span", cls);
    if (window.SHOTS.indexOf(p.id) >= 0) {
      var img = el("img");
      img.src = "assets/shots/" + p.id + ".jpg";
      img.alt = ""; if (cls === "media") img.loading = "lazy";
      box.appendChild(img);
    } else {
      var c = el("canvas");
      c.setAttribute("aria-hidden", "true");
      box.appendChild(c);
      addViz(c, p, index);
      if (io) io.observe(c);
    }
    return box;
  }

  /* ---------- 正在做 ---------- */
  function ring(stage) {
    var C = 2 * Math.PI * 42, seg = C / 5 - 6, s = '<svg class="ring" viewBox="0 0 104 104" aria-hidden="true">';
    for (var i = 0; i < 5; i++) {
      s += '<circle class="' + (i < stage ? "done" : i === stage ? "cur" : "") + '" cx="52" cy="52" r="42" stroke-dasharray="' +
        seg.toFixed(1) + " " + C.toFixed(1) + '" transform="rotate(' + (i * 72 - 90 + 4) + ' 52 52)"/>';
    }
    return svg(s + '<text x="52" y="58">' + (stage + 1) + '</text><text class="of" x="52" y="74">/ 5</text></svg>');
  }
  function renderNow() {
    var box = $("now-list");
    box.textContent = "";
    window.NOW.forEach(function (n) {
      var card = el("article", "now-card cut");
      card.appendChild(ring(n.stage));
      var d = el("div");
      d.appendChild(el("h3", null, tx(n.name)));
      d.appendChild(el("span", "stage", tx(window.STAGES[n.stage])));
      d.appendChild(el("p", null, tx(n.what)));
      card.appendChild(d);
      box.appendChild(card);
    });
  }

  /* ---------- 作品 ---------- */
  function chip(label, pressed, onClick) {
    var b = el("button", null, label);
    b.type = "button";
    b.setAttribute("aria-pressed", pressed ? "true" : "false");
    b.addEventListener("click", onClick);
    return b;
  }
  function renderFilters() {
    var box = $("filters");
    box.textContent = "";
    box.appendChild(chip(t("all"), filter.type === "all" && !filter.wf, function () {
      filter = { type: "all", wf: false }; renderWorks();
    }));
    Object.keys(window.TYPES).forEach(function (k) {
      box.appendChild(chip(tx(window.TYPES[k]), filter.type === k, function () {
        filter.type = filter.type === k ? "all" : k; renderWorks();
      }));
    });
    box.appendChild(el("span", "gap"));
    box.appendChild(chip(t("wf"), filter.wf, function () { filter.wf = !filter.wf; renderWorks(); }));
  }
  function chips(p, withSkills) {
    var ul = el("ul", "chips");
    ul.appendChild(el("li", null, tx(window.TYPES[p.type])));
    if (p.workflow) ul.appendChild(el("li", "wf", t("wf")));
    if (p.private) ul.appendChild(el("li", "priv", t("priv")));
    if (withSkills) tx(p.skills).forEach(function (s) { ul.appendChild(el("li", null, s)); });
    return ul;
  }
  function renderWorks() {
    renderFilters();
    var box = $("work-list");
    box.textContent = "";
    var shown = 0;
    window.PROJECTS.forEach(function (p, index) {
      if ((filter.type !== "all" && p.type !== filter.type) || (filter.wf && !p.workflow)) return;
      shown++;
      var card = el("article", "card cut");
      card.appendChild(media(p, index, "media"));
      card.appendChild(el("span", "badge " + p.status, tx(window.STATUS[p.status])));
      var info = el("div", "info");
      var h = el("h3"), b = el("button", null, tx(p.name));
      b.type = "button";
      h.appendChild(b);
      info.appendChild(h);
      info.appendChild(el("p", "one", tx(p.one)));
      info.appendChild(chips(p, false));
      card.appendChild(info);
      card.style.cursor = "pointer";
      card.addEventListener("click", function () { openSheet(p, index); });
      box.appendChild(card);
    });
    $("count").textContent = shown
      ? t("count").replace("{n}", shown).replace("{t}", window.PROJECTS.length)
      : t("none");
  }
  function openSheet(p, index) {
    var dlg = $("sheet");
    dlg.textContent = "";
    var x = el("button", "close", "×");
    x.type = "button"; x.setAttribute("aria-label", t("close"));
    x.addEventListener("click", function () { dlg.close(); });
    dlg.appendChild(x);
    var m = media(p, index, "sheet-media");
    m.style.display = "block";
    dlg.appendChild(m);
    var body = el("div", "sheet-body");
    var h = el("h3", null, tx(p.name)); h.id = "sheet-name";
    body.appendChild(h);
    body.appendChild(el("p", "one", tx(p.one)));
    if (p.problem) {
      var dl = el("dl", "four");
      ["problem", "method", "result", "limit"].forEach(function (k) {
        var c = el("div");
        c.appendChild(el("dt", null, t(k)));
        c.appendChild(el("dd", null, tx(p[k])));
        dl.appendChild(c);
      });
      body.appendChild(dl);
    }
    var foot = el("div", "sheet-foot");
    foot.appendChild(chips(p, true));
    if (p.demo) { var a = el("a", "btn solid", t("demo")); a.href = p.demo; foot.appendChild(a); }
    if (p.repo) { var r = el("a", "btn", t("repo")); r.href = p.repo; foot.appendChild(r); }
    body.appendChild(foot);
    dlg.appendChild(body);
    if (!dlg.open) dlg.showModal();
    if (reduce) paint(0);
  }
  $("sheet").addEventListener("click", function (e) { if (e.target === this) this.close(); });

  /* ---------- 工作方式：三张小图 ---------- */
  function renderRules() {
    var pics = [
      '<svg viewBox="0 0 260 96" aria-hidden="true"><rect class="s-cyan" x="18" y="22" width="80" height="52"/><rect class="s-pink" x="162" y="22" width="80" height="52"/>' +
      '<line class="s-wall" x1="130" y1="8" x2="130" y2="88"/><circle class="f-yellow packet" cx="86" cy="48" r="5"/>' +
      '<text x="58" y="52">' + t("gen") + '</text><text x="202" y="52">' + t("evalr") + "</text></svg>",
      '<svg viewBox="0 0 260 96" aria-hidden="true"><rect class="f-cyan" x="18" y="40" width="134" height="16" opacity=".55"/><rect class="f-pink" x="158" y="40" width="84" height="16" opacity=".8"/>' +
      '<path class="f-yellow knob" d="M30 30 l8 0 l-4 8 z M30 66 l8 0 l-4 -8 z"/>' +
      '<text x="85" y="84">' + t("tune") + '</text><text x="200" y="84">' + t("report") + "</text></svg>",
      '<svg viewBox="0 0 260 96" aria-hidden="true">' +
      '<g class="row1"><rect class="f-cyan" x="24" y="14" width="14" height="14"/><rect class="f-dim" x="50" y="18" width="110" height="6"/><text x="212" y="26">' + t("d1") + "</text></g>" +
      '<g class="row2"><rect class="f-pink" x="24" y="41" width="14" height="14"/><rect class="f-dim" x="50" y="45" width="80" height="6"/><text x="212" y="53">' + t("d2") + "</text></g>" +
      '<g class="row3"><rect class="f-yellow" x="24" y="68" width="14" height="14"/><rect class="f-dim" x="50" y="72" width="96" height="6"/><text x="212" y="80">' + t("d3") + "</text></g></svg>"
    ];
    var box = $("rules");
    box.textContent = "";
    window.RULES.forEach(function (r, i) {
      var a = el("article", "rule cut");
      a.appendChild(svg(pics[i]));
      a.appendChild(el("h3", null, tx(r.h)));
      a.appendChild(el("p", null, tx(r.p)));
      box.appendChild(a);
    });
  }

  /* ---------- 路径 ---------- */
  function renderPath() {
    var box = $("path-list");
    box.textContent = "";
    window.PATH.forEach(function (n, i) {
      var li = el("li"), b = el("button");
      b.type = "button";
      b.setAttribute("aria-pressed", i === pathSel ? "true" : "false");
      b.appendChild(el("span", "tag", n.tag));
      b.appendChild(el("span", "dot"));
      b.appendChild(el("time", null, n.when));
      b.addEventListener("click", function () { pathSel = i; renderPath(); });
      li.appendChild(b);
      box.appendChild(li);
    });
    var n = window.PATH[pathSel], d = $("path-detail");
    d.textContent = "";
    d.appendChild(el("span", null, n[lang]));
    if (n.link) { var a = el("a", null, t("open")); a.href = n.link; d.appendChild(a); }
    if (n.ref) {
      var idx = window.PROJECTS.findIndex(function (p) { return p.id === n.ref; });
      var l = el("a", null, t("open")); l.href = "#works";
      l.addEventListener("click", function (e) { e.preventDefault(); openSheet(window.PROJECTS[idx], idx); });
      d.appendChild(l);
    }
  }

  function renderAll(first) {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      n.textContent = t(n.getAttribute("data-i18n"));
    });
    $("h1").setAttribute("data-text", t("hero.h1"));
    renderPipe(first); renderStats(first); renderNow(); renderWorks(); renderRules(); renderPath();
    if (reduce) paint(0);
  }

  $("lang").addEventListener("click", function () {
    lang = lang === "zh" ? "en" : "zh";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    if ($("sheet").open) $("sheet").close();
    renderAll(false);
  });

  renderAll(true);
  startBackground();
  requestAnimationFrame(paint);
  play();
})();
