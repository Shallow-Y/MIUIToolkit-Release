/* 米柚工具箱 · MIUI Toolkit — 站点逻辑（原生 JS，无构建步骤） */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CAT = { hardware: "硬件检测", system: "系统维护", install: "下载安装", fun: "娱乐实用" };

  /* ---------- theme ---------- */
  const root = document.documentElement;
  root.classList.add("js");
  const setTheme = (t) => {
    root.dataset.theme = t;
    try { localStorage.setItem("mt-theme", t); } catch (e) {}
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0c0e13" : "#fff7f0");
  };
  const themeBtn = $("#themeToggle");
  if (themeBtn) themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  /* ---------- nav ---------- */
  const navToggle = $("#navToggle"), navLinks = $("#navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    $$("#navLinks a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));
  }

  /* ---------- reveal ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }) : null;
  const observeReveal = () => $$(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
  observeReveal();
  const yearEl = $("#year"); if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- tools ---------- */
  const TOOLS = [
    { n: "硬件信息", c: "hardware", i: "📱", d: "机型、系统、屏幕与触控 IC、内存存储一览" },
    { n: "电池健康", c: "hardware", i: "🔋", d: "电池容量、循环次数与历史记录" },
    { n: "充电数据", c: "hardware", i: "⚡", d: "实时电量、充电功率与快充档位" },
    { n: "电池信息", c: "hardware", i: "🔌", d: "电池规格与健康度详情" },
    { n: "屏幕供应商", c: "hardware", i: "🖥️", d: "面板供应商与显示信息检测" },
    { n: "内存与存储", c: "hardware", i: "💾", d: "运行内存与存储空间占用" },
    { n: "LPDDR 检测", c: "hardware", i: "🧠", d: "内存颗粒规格与检测" },
    { n: "关机原因", c: "hardware", i: "⏻", d: "读取上次关机 / 异常原因" },
    { n: "设备信息", c: "hardware", i: "📋", d: "设备软硬件信息汇总核对" },
    { n: "系统属性", c: "system", i: "⚙️", d: "系统属性快照与对比" },
    { n: "系统更新包查询", c: "system", i: "🔎", d: "查询机型可用的系统更新包" },
    { n: "OTA 镜像提取", c: "system", i: "📦", d: "按分区从卡刷包提取镜像，无需整包下载" },
    { n: "禁用系统更新", c: "system", i: "🚫", d: "屏蔽系统更新，保持当前版本" },
    { n: "备份管理", c: "system", i: "🗄️", d: "MIUI 备份与恢复管理" },
    { n: "小米安全中心", c: "system", i: "🛡️", d: "查看设备维护、EOL 与 AER 支持" },
    { n: "快捷功能", c: "system", i: "🧭", d: "常用系统快捷入口集合" },
    { n: "APK 安装器", c: "install", i: "📲", d: "系统 / Shizuku 静默安装，支持 .apks" },
    { n: "已安装应用管理", c: "install", i: "🗂️", d: "导出、分享安装包与应用管理" },
    { n: "抖音无水印下载", c: "install", i: "🎬", d: "视频、图集、实况与音乐解析下载" },
    { n: "快手无水印下载", c: "install", i: "📹", d: "无水印视频与图集下载" },
    { n: "Shizuku 专区", c: "install", i: "🐚", d: "免 Root 系统级调用工具集" },
    { n: "音效盒", c: "fun", i: "🔊", d: "鸡音盒、雷音盒等云端热更新音效" },
    { n: "今日人品", c: "fun", i: "🎲", d: "每日一测的趣味娱乐" },
    { n: "手上跳蛋", c: "fun", i: "🎮", d: "趣味互动小玩意" },
    { n: "悬浮时间", c: "fun", i: "⏱️", d: "悬浮窗显秒与实时通知" },
    { n: "气密性测试", c: "fun", i: "🫧", d: "气压传感器实时曲线看密封性" },
  ];
  const toolState = { cat: "all", q: "" };
  function countBy(cat) { return cat === "all" ? TOOLS.length : TOOLS.filter((t) => t.c === cat).length; }
  function fillCounts() {
    $$("[data-count]").forEach((el) => { const c = el.getAttribute("data-count"); el.textContent = countBy(c); });
    const tc = $("#toolCount"); if (tc) tc.textContent = TOOLS.length;
  }
  function renderTicker() {
    const tr = $("#tickerTrack"); if (!tr) return;
    const names = TOOLS.map((t) => t.n);
    const one = names.map((n) => '<span>' + esc(n) + "</span>").join("");
    tr.innerHTML = one + one; // 复制一份用于无缝滚动
  }
  function renderTools() {
    const grid = $("#toolGrid"); if (!grid) return;
    const q = toolState.q.trim().toLowerCase();
    const list = TOOLS.filter((t) => {
      if (toolState.cat !== "all" && t.c !== toolState.cat) return false;
      if (!q) return true;
      return (t.n + " " + t.d).toLowerCase().includes(q);
    });
    grid.innerHTML = list.map((t) =>
      '<article class="tool-card" data-cat="' + t.c + '">' +
      '<div class="tool-ico">' + t.i + "</div>" +
      "<h4>" + esc(t.n) + "</h4><p>" + esc(t.d) + "</p>" +
      '<span class="tool-cat">' + CAT[t.c] + "</span></article>"
    ).join("");
    const empty = $("#toolEmpty"); if (empty) empty.hidden = list.length > 0;
  }
  function bindTools() {
    const tabs = $("#toolTabs");
    if (tabs) tabs.addEventListener("click", (e) => {
      const b = e.target.closest(".tab"); if (!b) return;
      $$(".tab", tabs).forEach((t) => t.classList.toggle("active", t === b));
      toolState.cat = b.dataset.cat; renderTools();
    });
    const search = $("#toolSearch");
    if (search) search.addEventListener("input", () => { toolState.q = search.value; renderTools(); });
  }

  /* ---------- changelog ---------- */
  const releases = {};
  function parseEntry(line) {
    const m = line.match(/^(新增|优化|修复)\s*(.+)$/);
    if (!m) return { cls: "", text: line };
    return { cls: ({ 新增: "add", 优化: "opt", 修复: "fix" })[m[1]], key: m[1], text: m[2] };
  }
  const LITE_LINKS = {
    github: "https://github.com/Shallow-Y/HyperIntervalsLite-Release/releases",
    gitee: "https://gitee.com/shallow-y/hyper-intervals-lite-release/releases",
  };
  function renderRelease(channel) {
    const r = releases[channel];
    const title = $("#rcTitle"), meta = $("#rcMeta"), badge = $("#rcBadge"), list = $("#rcList"), actions = $("#rcActions");
    if (!r) {
      const isLite = channel === "lite";
      title.textContent = isLite ? "米柚工具箱 Lite" : "加载失败";
      meta.textContent = isLite ? "Lite 版更新日志暂未收录，可前往发布页查看。" : "";
      badge.textContent = isLite ? "Lite" : "—"; badge.classList.toggle("beta", channel !== "stable");
      list.innerHTML = "";
      actions.innerHTML = isLite
        ? '<a class="btn btn-primary" href="' + LITE_LINKS.github + '" target="_blank" rel="noopener">GitHub 发布页</a><a class="btn btn-ghost" href="' + LITE_LINKS.gitee + '" target="_blank" rel="noopener">Gitee 发布页</a>'
        : "";
      return;
    }
    title.textContent = r.title || ("米柚工具箱 " + (r.versionName || ""));
    meta.textContent = "版本 " + (r.versionName || "—") + (r.versionCode ? "（" + r.versionCode + "）" : "") + (r.publishedAt ? " · 发布于 " + r.publishedAt : "");
    badge.textContent = ({ beta: "Beta", lite: "Lite" })[channel] || "正式版";
    badge.classList.toggle("beta", channel !== "stable");
    const items = (r.changelog || []).filter((l) => String(l).trim());
    list.innerHTML = items.map((line, i) => {
      const p = parseEntry(line);
      if (!p.cls) return '<li class="' + (i === 0 ? "intro" : "") + '">' + esc(line) + "</li>";
      return '<li><span class="rk ' + p.cls + '">' + p.key + "</span><span>" + esc(p.text) + "</span></li>";
    }).join("");
    const gh = (r.downloads && r.downloads.github) || {}, gt = (r.downloads && r.downloads.gitee) || {};
    actions.innerHTML = [
      gh.apkUrl ? '<a class="btn btn-primary" href="' + esc(gh.apkUrl) + '" target="_blank" rel="noopener">下载 APK（GitHub）</a>' : "",
      gt.apkUrl ? '<a class="btn btn-ghost" href="' + esc(gt.apkUrl) + '" target="_blank" rel="noopener">下载 APK（Gitee）</a>' : "",
      gh.releaseUrl ? '<a class="btn btn-ghost" href="' + esc(gh.releaseUrl) + '" target="_blank" rel="noopener">查看发布页</a>' : "",
    ].join("");
  }
  function bindChangelog() {
    const tabs = $("#chTabs");
    if (tabs) tabs.addEventListener("click", (e) => {
      const b = e.target.closest(".tab"); if (!b) return;
      $$(".tab", tabs).forEach((t) => t.classList.toggle("active", t === b));
      renderRelease(b.dataset.ch);
    });
  }
  async function initReleases() {
    try {
      const [stable, beta, lite] = await Promise.all([
        fetch("data/stable.json", { cache: "no-store" }).then((r) => r.json()),
        fetch("data/beta.json", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
        fetch("data/lite.json", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
      ]);
      releases.stable = stable; releases.beta = beta; releases.lite = lite;
      renderRelease("stable");
    } catch (e) {
      const t = $("#rcTitle"); if (t) t.textContent = "更新日志加载失败";
      const m = $("#rcMeta"); if (m) m.textContent = e.message;
    }
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    fillCounts(); renderTicker(); renderTools(); bindTools(); bindChangelog(); initReleases();
  });
})();
