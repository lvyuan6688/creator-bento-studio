/* 七平台变现总控台 · Interactive Studio Engine (零依赖原生 ES) */
"use strict";

/* Static / GitHub Pages Demo Mode Adapter (zero backend required) */
const DEMO_STORAGE_KEY = "creator_bento_demo_data_v1";
function cloneObj(x) { return JSON.parse(JSON.stringify(x)); }
function loadDemoStore() {
  try {
    const saved = localStorage.getItem(DEMO_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return cloneObj(window.__DEMO_DATA__);
}
function saveDemoStore(store) {
  try { localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(store)); } catch {}
}
function recalcDemoTotals(store) {
  const m = store.manual.totals;
  const ttBase = Number(store.platforms.toutiao.total_art_income || 0);
  const tot = +(ttBase + Number(m.wechat_revenue_cny || 0) + Number(m.douyin_revenue_cny || 0) + Number(m.x_revenue_cny || 0)).toFixed(2);
  store.monetization_summary.total_all_time_cny = tot;
  store.platforms.x.leads = Number(m.x_leads || 0);
  store.platforms.x.revenue_cny = Number(m.x_revenue_cny || 0);
  store.platforms.x.leads_pct = Math.min(100, Math.round((store.platforms.x.leads / 100) * 100));
  store.monetization_summary.x.main_metric = `${store.platforms.x.leads} / 100 私域粉`;
  store.monetization_summary.x.progress_pct = store.platforms.x.leads_pct;
  store.monetization_summary.x.sub = `1,120 粉 · 成交 ¥${Number(m.x_revenue_cny || 0).toLocaleString("zh-CN")}`;
  store.platforms.douyin.manual.consult_leads = Number(m.douyin_leads || 0);
  store.platforms.douyin.manual.revenue_cny = Number(m.douyin_revenue_cny || 0);
  store.platforms.wechat.manual.revenue_cny = Number(m.wechat_revenue_cny || 0);
  return store;
}


const TAB_ORDER = ["overview", "toutiao", "wechat", "douyin", "x", "xianyu", "xhs", "bili"];
// 七平台并列顺序：总览矩阵 / 漏斗 / 发布入口都按它排
const PLATFORM_ORDER = ["toutiao", "wechat", "douyin", "x", "xianyu", "xhs", "bili"];
// 五条线已接入自动采集（头条 / 公众号 / 抖音 / X / B站公开接口）；闲鱼 / 小红书为最新登录快照
const SYNC_KEYS = ["toutiao", "wechat", "douyin", "x", "bili"];
const PLATFORM_NAMES = {
  toutiao: "今日头条",
  wechat: "微信公众号",
  douyin: "抖音",
  x: "X",
  xianyu: "闲鱼",
  xhs: "小红书",
  bili: "B站",
};
const BADGE_CLASS = {
  toutiao: "b-tt", wechat: "b-wx", douyin: "b-dy", x: "b-x",
  xianyu: "b-xy", xhs: "b-xhs", bili: "b-bili",
};
const PLATFORM_CSS_VAR = {
  toutiao: "var(--c-tt)", wechat: "var(--c-wx)", douyin: "var(--c-dy)", x: "var(--c-x)",
  xianyu: "var(--c-xy)", xhs: "var(--c-xhs)", bili: "var(--c-bili)",
};
const PLATFORM_HEX = {
  toutiao: "#F97316", wechat: "#10B981", douyin: "#38BDF8", x: "#818CF8",
  xianyu: "#FACC15", xhs: "#F43F5E", bili: "#E879F9",
};
const TAB_META = {
  overview: { title: "全域作战室", pill: "七线联动真账本", sub: "一屏掌控今日优先动作、变现北极星、排班节奏与七平台漏斗" },
  toutiao:  { title: "今日头条 · 极客观察", pill: "年底 ¥1.00 冲刺", sub: "5 维健康度仪表尺 · 14 天走势 · 30 天收益 · 热点扶持雷达" },
  wechat:   { title: "微信公众号 · 硅基笔记", pill: "全托管 · 原创隔离", sub: "100/500 粉双轨里程碑 · 4 项算法 ROI 红绿灯 · 本周选题池" },
  douyin:   { title: "抖音 · 光影实验室", pill: "1080P 60fps 流水线", sub: "小站发布资格核验 · 7 日环比指标 · 2s 跳出率双维诊断" },
  x:        { title: "X 创作者 · @creator_demo", pill: "90 天百粉冲刺", sub: "私域转化线索 · 倒推漏斗 · 蓝 V 热评战报 · 周复盘" },
  xianyu:   { title: "闲鱼 · 数字书房", pill: "2 件在售 · 示例", sub: "双合集演示包 ¥9.90 / ¥29.90 · 本地 48 套资源库" },
  xhs:      { title: "小红书 · 灵感小铺", pill: "1 小工具审核中", sub: "演示账号 · 486 粉 · 24 篇笔记 · 3 小工具已过审" },
  bili:     { title: "B站 · 动效工坊", pill: "4 条定时 · 公开接口直连", sub: "演示账号 · 612 粉 · 19 已发 · 4 条定时待发" },
};

/* Crisp 1.65px geometric SVG icons (zero emoji) */
const ICONS = {
  overview: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="2.5" y="3" width="11.5" height="8.5" rx="2.6" fill="currentColor"/><rect x="16" y="3" width="5.5" height="8.5" rx="2.4" fill="currentColor" opacity="0.82"/><rect x="2.5" y="13.5" width="5.5" height="7.5" rx="2.4" fill="currentColor" opacity="0.82"/><rect x="10" y="13.5" width="11.5" height="7.5" rx="2.6" fill="currentColor"/></svg>`,
  toutiao:  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="3" y="4.2" width="14.5" height="15.6" rx="3" stroke="currentColor" stroke-width="1.9"/><path d="M17.5 8.5H20a1.3 1.3 0 0 1 1.3 1.3v7.5a2.5 2.5 0 0 1-2.5 2.5H16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="6.5" y="8" width="4.4" height="4.4" rx="1" fill="currentColor"/><path d="M12.5 9h2M12.5 12h2M6.5 15.6h8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  wechat:   `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M9.6 4.5C5.9 4.5 3 6.9 3 9.9c0 1.6.9 3.1 2.3 4.1L4.6 16.5l2.7-1.3c.7.2 1.5.3 2.3.3.3 0 .6 0 .9-.1" fill="currentColor" opacity="0.38"/><path d="M9.6 4.5C5.9 4.5 3 6.9 3 9.9c0 1.6.9 3.1 2.3 4.1L4.6 16.5l2.7-1.3c.7.2 1.5.3 2.3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.3 9.8c3.2 0 5.7 2.1 5.7 4.7 0 1.4-.7 2.6-1.9 3.5l.6 2.1-2.3-1.1c-.7.2-1.4.3-2.1.3-3.2 0-5.7-2.1-5.7-4.8s2.5-4.7 5.7-4.7Z" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="13.5" cy="14.2" r="0.95" fill="currentColor"/><circle cx="17.1" cy="14.2" r="0.95" fill="currentColor"/></svg>`,
  douyin:   `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M14.2 3.8v10.9a3.8 3.8 0 1 1-3.1-3.7v2.7a1.5 1.5 0 1 0 1.1 1.4V3.8h2.2c.3 2 1.7 3.6 3.7 4v2.3a6.2 6.2 0 0 1-3.9-1.5" fill="currentColor"/></svg>`,
  x:        `<svg viewBox="0 0 24 24" width="17" height="17" fill="none"><path d="M17.9 3.5h2.9l-6.3 7.2 7.4 9.8h-5.8l-4.5-6-5.2 6H3.5l6.8-7.7L3.2 3.5h5.9l4.1 5.4 4.7-5.4Zm-1 15.3h1.6L8.3 5.1H6.6l10.3 13.7Z" fill="currentColor"/></svg>`,
  xianyu:   `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M4.8 12c2.5-4 6.2-6 10.2-6 2.5 0 4.6 1 6.2 3.1v5.8c-1.6 2.1-3.7 3.1-6.2 3.1-4 0-7.7-2-10.2-6Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M5 12 2.4 8.5v7L5 12Z" fill="currentColor"/><circle cx="16.4" cy="10.8" r="1.4" fill="currentColor"/><path d="M14.8 14.3c.9.6 2.1.6 3 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  xhs:      `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="4.5" y="3.5" width="15" height="17" rx="3.4" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.9"/><path d="M13 3.5v6.8l2.2-1.6 2.2 1.6V3.5" fill="currentColor"/><path d="M8.5 14h7M8.5 17h4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  bili:     `<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><rect x="3" y="7" width="18" height="13" rx="3.8" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.9"/><path d="M7.6 3.6 10.3 7M16.4 3.6 13.7 7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><rect x="7.8" y="11.4" width="2.2" height="3.8" rx="1.1" fill="currentColor"/><rect x="14" y="11.4" width="2.2" height="3.8" rx="1.1" fill="currentColor"/></svg>`,
  sync:     `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"/><path d="M3 12a9 9 0 0 1 15.4-6.4L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/></svg>`,
  plus:     `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  close:    `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  ext:      `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 14 20 4"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></svg>`,
  radar:    `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l5.5-5.5"/></svg>`,
  check:    `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>`,
  spark:    `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.3L19 10.2l-5.1 1.9L12 17.5l-1.9-5.4L5 10.2l5.1-1.9z"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>`,
  copy:     `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>`,
  folder:   `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2.5h7.4A2.5 2.5 0 0 1 21 10v6.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z"/></svg>`,
  doc:      `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v12.5a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 19.5v-15A1.5 1.5 0 0 1 7 3z"/><path d="M14 3v4h4M8.5 12h7M8.5 16h5"/></svg>`,
  tasks:    `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5h10M4 12h16M4 17.5h7"/><path d="m15.5 16 2 2 3.5-3.5"/></svg>`,
  tag:      `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.6 3.5H19a1.5 1.5 0 0 1 1.5 1.5v6.4a2 2 0 0 1-.6 1.4l-7 7a2 2 0 0 1-2.8 0l-5.4-5.4a2 2 0 0 1 0-2.8l7-7a2 2 0 0 1 1.4-.6z"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor" stroke="none"/></svg>`,
  box:      `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 21 7.5v9L12 21l-9-4.5v-9z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/></svg>`,
  refreshSm:`<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>`,
  delta:    `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>`,
  search:   `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  grip:     `<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="3.5" r="1.2"/><circle cx="10.5" cy="3.5" r="1.2"/><circle cx="5.5" cy="8" r="1.2"/><circle cx="10.5" cy="8" r="1.2"/><circle cx="5.5" cy="12.5" r="1.2"/><circle cx="10.5" cy="12.5" r="1.2"/></svg>`,
  chevL:    `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  chevR:    `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  warn:     `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>`,
  err:      `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/></svg>`,
  info:     `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>`,
  sun:      `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  moon:     `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  bell:     `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
};

let DATA = null;
let CURRENT_TAB = "overview";
let TT_CHART_METRIC = "imp";
let WX_HIDE_DELETED = true;
let X_HIDE_DELETED = true;
let REFRESH_STATUS = {};
let LAST_COMPLETED_SEQ = 0;
let POLL_TIMER = null;
let PREV_TOTAL_CNY = null;
let MANUAL_MODE = "record";
let DRAWER_COPY_TEXT = "";
// 闲鱼删并清单：筛选状态 + 勾选（只存本机浏览器，不触发任何删除）
let XY_CAT = "all";
let XY_QUERY = "";
let XY_ONLY_TRIAL = false;
let XY_CHECKED = new Set();
try { XY_CHECKED = new Set(JSON.parse(localStorage.getItem("xy_cleanup_checked_v1") || "[]")); } catch {}

/* Helpers */
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
function escJsAttr(s) {
  return esc(String(s ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\r|\n/g, " "));
}
function fmtNum(n) {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return "-";
  return Number(n).toLocaleString("zh-CN");
}
function fmtYuan(n) {
  return "¥" + Number(n || 0).toFixed(2);
}
function toneBadge(tone) {
  return { green:"b-ok", ok:"b-ok", amber:"b-warn", warn:"b-warn", red:"b-err", err:"b-err", gold:"b-gold", blue:"b-dy", slate:"b-slate" }[tone] || "b-slate";
}
function colorForKey(k) {
  return PLATFORM_CSS_VAR[k] || "var(--c-gold)";
}
function hexForKey(k) {
  return PLATFORM_HEX[k] || "#E5C07B";
}
function baseName(p) {
  const s = String(p || "").replace(/[\\/]+$/, "");
  return s.slice(Math.max(s.lastIndexOf("\\"), s.lastIndexOf("/")) + 1);
}
function animateNumber(el, from, to, prefix = "", decimals = 0, duration = 520) {
  if (!el || !Number.isFinite(to)) return;
  const start = performance.now();
  const f = Number.isFinite(from) ? from : 0;
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const cur = f + (to - f) * eased;
    el.textContent = prefix + (decimals > 0 ? cur.toFixed(decimals) : Math.round(cur).toLocaleString("zh-CN"));
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ===== Kinetic Engine: NumberFlow / Sonner / cmdk / Floating UI / DnD / Embla ===== */
const NF_CACHE = new Map();
let THEME_MODE = "apple";
try { THEME_MODE = localStorage.getItem("ops_theme_v1") || "apple"; } catch {}
let MATRIX_MODE = "carousel";
try { MATRIX_MODE = localStorage.getItem("ops_matrix_mode_v1") || "carousel"; } catch {}
let NORTH_VIEW = "all";
let EMBLA_INSTANCE = null;

function applyTheme(mode) {
  THEME_MODE = mode === "obsidian" ? "obsidian" : "apple";
  document.body.dataset.theme = THEME_MODE;
  const ico = document.getElementById("ico-theme-toggle");
  const lbl = document.getElementById("lbl-theme-toggle");
  if (ico) ico.innerHTML = THEME_MODE === "apple" ? ICONS.moon : ICONS.sun;
  if (lbl) lbl.textContent = THEME_MODE === "apple" ? "暗夜" : "亮白";
}

function toggleTheme() {
  const next = THEME_MODE === "apple" ? "obsidian" : "apple";
  try { localStorage.setItem("ops_theme_v1", next); } catch {}
  applyTheme(next);
  toast(
    next === "apple" ? "已切回苹果极简亮白风" : "已切到黑金暗夜风",
    "info",
    2400,
    "偏好已保存到本机，下次打开自动保持"
  );
}

let ONLY_CONNECTED = false;
let SHOW_ALL_ACTIONS = false;
let SELECTED_SEAT = "douyin";
let SELECTED_CAL_DAY = 26;
let STEP_PREVIEW_DELTA = 0;
let SLIDER_RESET_TIMER = null;

function getNorthSnapshot(view) {
  const sum = (DATA && DATA.monetization_summary) || {};
  const P = (DATA && DATA.platforms) || {};
  const total = Number(sum.total_all_time_cny || 0);
  const activeGain = Number(sum.total_active_gain_cny || 0);
  const dyFans = Number((P.douyin && P.douyin.account && P.douyin.account.fans) || 0);
  const wxFans = Number((P.wechat && P.wechat.fans) || 0);
  const xFans = Number((P.x && P.x.followers) || 0);
  const xhsFans = Number((P.xhs && P.xhs.metrics && P.xhs.metrics.fans) || 0);
  const biliFans = Number((P.bili && P.bili.metrics && P.bili.metrics.fans) || 0);
  const totalFans = dyFans + wxFans + xFans + xhsFans + biliFans;

  const ttImp = Number((P.toutiao && P.toutiao.total_imp) || 0);
  const dyPlay7 = Number((P.douyin && P.douyin.account && P.douyin.account.metrics_7d && P.douyin.account.metrics_7d.play && P.douyin.account.metrics_7d.play.val) || 0);
  const biliViews = Number((P.bili && P.bili.metrics && P.bili.metrics.views) || 0);
  const totalViews = ttImp + dyPlay7 + biliViews;

  if (view === "fans") {
    return {
      idx: 1,
      eyebrow: "全网总粉丝（含 5 平台实采）",
      value: totalFans,
      prefix: "",
      suffix: " 粉",
      decimals: 0,
      pill: "↗ 抖音主力",
      meta: "5 线合计",
    };
  }
  if (view === "views") {
    return {
      idx: 2,
      eyebrow: "全网聚合曝光播放（真实口径）",
      value: totalViews,
      prefix: "",
      suffix: " 次",
      decimals: 0,
      pill: "↗ 头条领跑",
      meta: "3 线实测",
    };
  }
  return {
    idx: 0,
    eyebrow: "累计已知变现总额",
    value: total,
    prefix: "¥",
    suffix: "",
    decimals: 2,
    pill: activeGain > 0 ? `↗ +${fmtYuan(activeGain)}` : "↗ 真账直连",
    meta: "7 线联动",
  };
}

function setNorthView(view) {
  if (!["all", "fans", "views"].includes(view)) return;
  NORTH_VIEW = view;
  const snap = getNorthSnapshot(view);
  const thumb = document.getElementById("ctrl-seg-thumb");
  if (thumb) thumb.style.transform = `translateX(${snap.idx * 100}%)`;
  document.querySelectorAll(".ctrl-seg-btn").forEach(b => b.classList.toggle("active", b.dataset.nv === view));
  const eye = document.getElementById("bento-big-label");
  const pill = document.getElementById("bento-big-pill");
  const meta = document.getElementById("bento-big-meta");
  const numEl = document.getElementById("hero-total-cny");
  if (eye) eye.textContent = snap.eyebrow;
  if (pill) pill.textContent = snap.pill;
  if (meta) meta.textContent = snap.meta;
  if (numEl) {
    setNumberFlowValue(numEl, snap.value, {
      cacheKey: "hero-total-cny",
      prefix: snap.prefix,
      suffix: snap.suffix,
      decimals: snap.decimals,
    });
  }
}

function toggleTelePopover(e) {
  e.stopPropagation();
  const pop = document.getElementById("tele-popover");
  if (pop) pop.classList.toggle("show");
}
document.addEventListener("click", (e) => {
  const pop = document.getElementById("tele-popover");
  if (!pop || !pop.classList.contains("show")) return;
  if (e.target.closest && (e.target.closest("#tele-popover") || e.target.closest("#btn-tele-popover"))) return;
  pop.classList.remove("show");
});

function triggerBellDemo() {
  document.querySelectorAll(".bell-badge").forEach(b => b.classList.add("is-zero"));
  playKineticDemo();
}

function toggleOnlyConnected() {
  ONLY_CONNECTED = !ONLY_CONNECTED;
  const sw = document.getElementById("ios-sw-connected");
  if (sw) sw.classList.toggle("on", ONLY_CONNECTED);
  document.querySelectorAll(".seat-tile.is-snapshot").forEach(tile => {
    tile.classList.toggle("is-dim", ONLY_CONNECTED);
  });
  toast(
    ONLY_CONNECTED ? "已筛选：仅高亮 5 条自动采集通道" : "已恢复显示全部 7 个平台",
    "info",
    2200,
    ONLY_CONNECTED ? "闲鱼 / 小红书（登录快照）已临时淡出" : "点击任意方格即可联动底部操作栏"
  );
}

function onTargetSliderInput(val) {
  const num = Number(val);
  const slider = document.getElementById("bento-goal-slider");
  const lbl = document.getElementById("bento-goal-val");
  if (slider) slider.style.setProperty("--pct", `${Math.min(100, Math.round(((num - 10) / 190) * 100))}%`);
  if (lbl) lbl.textContent = `¥${num.toLocaleString("zh-CN")}`;
  const numEl = document.getElementById("hero-total-cny");
  if (numEl) setNumberFlowValue(numEl, num, { cacheKey: "hero-total-cny", prefix: "¥", suffix: "", decimals: 2 });
  clearTimeout(SLIDER_RESET_TIMER);
  SLIDER_RESET_TIMER = setTimeout(() => {
    const snap = getNorthSnapshot(NORTH_VIEW);
    if (numEl) setNumberFlowValue(numEl, snap.value, { cacheKey: "hero-total-cny", prefix: snap.prefix, suffix: snap.suffix, decimals: snap.decimals });
  }, 1600);
}

function stepPreviewCount(delta) {
  const base = Number((DATA && DATA.platforms && DATA.platforms.x && DATA.platforms.x.leads) || 0);
  STEP_PREVIEW_DELTA = Math.max(-base, Math.min(99, STEP_PREVIEW_DELTA + delta));
  const valEl = document.getElementById("bento-step-val");
  if (valEl) {
    setNumberFlowValue(valEl, Math.max(0, base + STEP_PREVIEW_DELTA), { cacheKey: "bento-step-val", decimals: 0 });
  }
}

function selectCalDay(day) {
  SELECTED_CAL_DAY = day;
  document.querySelectorAll(".cal-day").forEach(el => {
    el.classList.toggle("is-selected", Number(el.dataset.day) === day);
  });
}

function selectSeatPlatform(k) {
  SELECTED_SEAT = k;
  document.querySelectorAll(".seat-tile").forEach(el => {
    el.classList.toggle("is-selected", el.dataset.seat === k);
  });
  const sum = (DATA && DATA.monetization_summary && DATA.monetization_summary[k]) || {};
  const P = (DATA && DATA.platforms && DATA.platforms[k]) || {};
  const nameEl = document.getElementById("seat-picked-name");
  const metEl = document.getElementById("seat-picked-metric");
  const goBtn = document.getElementById("seat-go-btn");
  const extBtn = document.getElementById("seat-ext-btn");
  if (nameEl) nameEl.textContent = PLATFORM_NAMES[k] || k;
  if (metEl) metEl.textContent = sum.main_metric || "-";
  if (goBtn) goBtn.onclick = () => switchTab(k, true);
  if (extBtn) {
    const url = P.portal_url || "";
    extBtn.onclick = () => url && openExternal(url);
    extBtn.style.display = url ? "" : "none";
  }
}

function toggleShowAllActions() {
  SHOW_ALL_ACTIONS = !SHOW_ALL_ACTIONS;
  renderOverview();
}

function isNumberFlowReady() {
  return Boolean(window.customElements && customElements.get("number-flow"));
}

function getOrCreateNF(container, opts = {}) {
  let nf = container.querySelector("number-flow");
  if (!nf) {
    nf = document.createElement("number-flow");
    nf.locales = "zh-CN";
    nf.transformTiming = { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
    nf.spinTiming = { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
    nf.opacityTiming = { duration: 220, easing: "ease-out" };
    container.textContent = "";
    container.appendChild(nf);
  }
  if (opts.format) nf.format = opts.format;
  if (opts.prefix !== undefined) nf.numberPrefix = opts.prefix;
  if (opts.suffix !== undefined) nf.numberSuffix = opts.suffix;
  return nf;
}

function setNumberFlowValue(el, value, opts = {}) {
  if (!el || !Number.isFinite(value)) return;
  const key = opts.cacheKey || el.id || "";
  const prev = key && NF_CACHE.has(key) ? NF_CACHE.get(key) : null;
  const decimals = opts.decimals ?? 0;
  const prefix = opts.prefix ?? "";
  const suffix = opts.suffix ?? "";

  if (isNumberFlowReady()) {
    const format = opts.format || (decimals > 0
      ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: true }
      : { maximumFractionDigits: 0, useGrouping: true });
    const nf = getOrCreateNF(el, { format, prefix, suffix });
    if (prev === null && opts.from !== undefined && opts.from !== value) {
      nf.update(opts.from);
      requestAnimationFrame(() => requestAnimationFrame(() => nf.update(value)));
    } else if (prev !== null && prev !== value) {
      nf.update(value);
    } else if (!el.dataset.nfMounted || opts.forceRoll) {
      if (opts.forceRoll && value !== 0) {
        const start = decimals > 0 ? Math.max(0, +(value * 0.65).toFixed(decimals)) : 0;
        nf.update(start);
        requestAnimationFrame(() => requestAnimationFrame(() => nf.update(value)));
      } else {
        nf.update(value);
      }
    } else {
      nf.update(value);
    }
    el.dataset.nfMounted = "1";
    if (key) NF_CACHE.set(key, value);
    return;
  }

  // Fallback smooth counter if module isn't ready yet
  const from = prev ?? opts.from ?? (value * 0.7);
  animateNumber(el, from, value, prefix, decimals, opts.duration ?? 520);
  if (key) NF_CACHE.set(key, value);
}

function hydrateKpiNumbers(panelEl, forceRoll = false) {
  if (!panelEl) return;
  const kpis = panelEl.querySelectorAll(".kpi-val");
  kpis.forEach((el, idx) => {
    if (el.classList.contains("is-pending") || el.dataset.nfSkip === "1") return;
    const rawUnit = el.querySelector(".kpi-unit");
    if (rawUnit) return; // keep composite values like "3件 / 6 ZIP" intact
    const txt = (el.textContent || "").trim();
    if (!txt || txt.includes("/") || txt.includes("—") || txt === "-") return;

    const mYuan = txt.match(/^¥\s*([0-9,]+(?:\.[0-9]+)?)$/);
    const mPct  = txt.match(/^([0-9,]+(?:\.[0-9]+)?)\s*%$/);
    const mNum  = txt.match(/^([0-9,]+(?:\.[0-9]+)?)\s*(篇|粉|未读|件|本)?$/);
    let val = null, prefix = "", suffix = "", decimals = 0;
    if (mYuan) {
      val = parseFloat(mYuan[1].replace(/,/g, ""));
      prefix = "¥";
      decimals = (mYuan[1].split(".")[1] || "").length;
    } else if (mPct) {
      val = parseFloat(mPct[1].replace(/,/g, ""));
      suffix = "%";
      decimals = (mPct[1].split(".")[1] || "").length;
    } else if (mNum) {
      val = parseFloat(mNum[1].replace(/,/g, ""));
      suffix = mNum[2] ? " " + mNum[2] : "";
      decimals = (mNum[1].split(".")[1] || "").length;
    }
    if (val === null || !Number.isFinite(val)) return;
    const cacheKey = `${panelEl.id}-kpi-${idx}`;
    const startVal = decimals > 0 ? Math.max(0, +(val * 0.72).toFixed(decimals)) : Math.max(0, Math.round(val * 0.72));
    setNumberFlowValue(el, val, {
      cacheKey,
      prefix,
      suffix,
      decimals,
      from: forceRoll ? startVal : undefined,
      forceRoll,
    });
  });
}

/* Sonner 3D Poker-Card Stacked Toasts */
let TOAST_ITEMS = [];
let TOAST_SEQ = 0;
let TOAST_EXPANDED = false;

function layoutToasts() {
  const stack = document.getElementById("toast-stack");
  if (!stack) return;
  const alive = TOAST_ITEMS.filter(t => !t.closing);
  stack.classList.toggle("has-toasts", alive.length > 0);
  stack.classList.toggle("is-expanded", TOAST_EXPANDED && alive.length > 1);

  let yAccum = 0;
  let maxHitH = 0;
  alive.forEach((item, idx) => {
    const el = item.el;
    const h = el.offsetHeight || 58;
    const z = 40 - idx;
    el.style.setProperty("--toast-z", String(z));
    if (TOAST_EXPANDED) {
      el.style.setProperty("--toast-y", `${-yAccum}px`);
      el.style.setProperty("--toast-scale", "1");
      el.style.setProperty("--toast-op", idx < 5 ? "1" : "0");
      yAccum += h + 10;
      maxHitH = yAccum + 24;
    } else {
      const shiftY = idx * -12;
      const scale = Math.max(0.82, 1 - idx * 0.055);
      const op = idx === 0 ? 1 : (idx === 1 ? 0.88 : (idx === 2 ? 0.68 : 0));
      el.style.setProperty("--toast-y", `${shiftY}px`);
      el.style.setProperty("--toast-scale", scale.toFixed(3));
      el.style.setProperty("--toast-op", String(op));
      maxHitH = Math.max(maxHitH, h + Math.min(idx, 2) * 14 + 28);
    }
  });
  stack.style.setProperty("--stack-hit-h", `${alive.length ? maxHitH : 0}px`);
}

function dismissToast(id, dirX = 48) {
  const idx = TOAST_ITEMS.findIndex(t => t.id === id);
  if (idx < 0) return;
  const item = TOAST_ITEMS[idx];
  if (item.closing) return;
  item.closing = true;
  clearTimeout(item.timer);
  item.el.style.setProperty("--hide-x", `${dirX}px`);
  item.el.classList.add("hide");
  item.el.classList.remove("show");
  layoutToasts();
  setTimeout(() => {
    item.el.remove();
    TOAST_ITEMS = TOAST_ITEMS.filter(t => t.id !== id);
    layoutToasts();
  }, 320);
}

function scheduleToastTimer(item, ms) {
  clearTimeout(item.timer);
  item.startTs = Date.now();
  item.remaining = ms;
  item.timer = setTimeout(() => dismissToast(item.id), ms);
}

function bindToastStackEvents() {
  const stack = document.getElementById("toast-stack");
  if (!stack || stack.dataset.bound === "1") return;
  stack.dataset.bound = "1";
  const expand = () => {
    TOAST_EXPANDED = true;
    TOAST_ITEMS.forEach(t => {
      if (!t.closing && t.timer) {
        clearTimeout(t.timer);
        t.remaining = Math.max(800, t.remaining - (Date.now() - (t.startTs || Date.now())));
      }
    });
    layoutToasts();
  };
  const collapse = () => {
    TOAST_EXPANDED = false;
    TOAST_ITEMS.forEach(t => {
      if (!t.closing) scheduleToastTimer(t, t.remaining || 2600);
    });
    layoutToasts();
  };
  stack.addEventListener("pointerenter", expand);
  stack.addEventListener("pointerleave", collapse);
}

function toast(msg, tone = "info", ttl = 3200, desc = "") {
  bindToastStackEvents();
  const stack = document.getElementById("toast-stack");
  if (!stack) return;

  // Smart split "标题：详情" into title + desc for richer card hierarchy
  let title = String(msg ?? "");
  let sub = String(desc ?? "");
  if (!sub) {
    const colonIdx = title.indexOf("：");
    if (colonIdx > 1 && colonIdx < title.length - 1 && title.length > 14) {
      sub = title.slice(colonIdx + 1).trim();
      title = title.slice(0, colonIdx).trim();
    }
  }

  const icoSvg = { ok: ICONS.check, warn: ICONS.warn, err: ICONS.err, info: ICONS.info }[tone] || ICONS.info;
  const id = ++TOAST_SEQ;
  const node = document.createElement("div");
  node.className = "toast";
  node.setAttribute("role", "status");
  node.style.setProperty("--toast-y", "26px");
  node.style.setProperty("--toast-scale", "0.94");
  node.innerHTML = `
    <div class="toast-ico ${esc(tone)}">${icoSvg}</div>
    <div class="toast-body">
      <div class="toast-title">${esc(title)}</div>
      ${sub ? `<div class="toast-desc" title="${esc(sub)}">${esc(sub)}</div>` : ""}
    </div>
    <button class="toast-close" type="button" aria-label="关闭通知">${ICONS.close}</button>`;

  const closeBtn = node.querySelector(".toast-close");
  if (closeBtn) closeBtn.addEventListener("click", (e) => { e.stopPropagation(); dismissToast(id); });

  // Horizontal swipe-to-dismiss
  let dragStartX = 0, dragX = 0, dragging = false;
  node.addEventListener("pointerdown", (e) => {
    if (e.target.closest && e.target.closest(".toast-close")) return;
    dragging = true;
    dragStartX = e.clientX;
    dragX = 0;
    node.classList.add("is-dragging");
    node.setPointerCapture?.(e.pointerId);
  });
  node.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    dragX = Math.max(-28, e.clientX - dragStartX);
    node.style.setProperty("--drag-x", `${dragX}px`);
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    node.classList.remove("is-dragging");
    if (dragX > 66) {
      dismissToast(id, 180);
    } else {
      node.style.setProperty("--drag-x", "0px");
    }
  };
  node.addEventListener("pointerup", endDrag);
  node.addEventListener("pointercancel", endDrag);

  stack.appendChild(node);
  const item = { id, el: node, timer: null, startTs: Date.now(), remaining: ttl, closing: false };
  TOAST_ITEMS.unshift(item);

  // Keep at most 5 visible items in the poker stack
  while (TOAST_ITEMS.filter(t => !t.closing).length > 5) {
    const oldest = [...TOAST_ITEMS].reverse().find(t => !t.closing);
    if (oldest) dismissToast(oldest.id, 30);
    else break;
  }

  requestAnimationFrame(() => {
    node.classList.add("show");
    layoutToasts();
  });
  if (!TOAST_EXPANDED) scheduleToastTimer(item, ttl);
}

/* One-click Kinetic Showcase Demo (called from cmdk or console) */
function playKineticDemo() {
  const total = DATA ? Number(DATA.monetization_summary?.total_all_time_cny || 0) : 0;
  const topEl = document.getElementById("lbl-total-cny");
  const heroEl = document.getElementById("hero-total-cny");
  if (total > 0) {
    const fakeStart = +(total * 0.35 + 12.88).toFixed(2);
    if (topEl) setNumberFlowValue(topEl, fakeStart, { cacheKey: "top-total-cny", prefix: "¥", decimals: 2 });
    if (heroEl) setNumberFlowValue(heroEl, fakeStart, { cacheKey: "hero-total-cny", prefix: "¥", decimals: 2 });
    setTimeout(() => {
      if (topEl) setNumberFlowValue(topEl, total, { cacheKey: "top-total-cny", prefix: "¥", decimals: 2 });
      if (heroEl) setNumberFlowValue(heroEl, total, { cacheKey: "hero-total-cny", prefix: "¥", decimals: 2 });
    }, 520);
  }
  toast("今日头条已同步", "ok", 6500, "接口返回正常 · 耗时 2.4s · 3 项指标变更");
  setTimeout(() => toast("微信公众号 · 11:40 排期就绪", "info", 6500, "4 卡配图与自动回复已校验通过"), 260);
  setTimeout(() => toast("Sonner 扑克堆叠就绪", "warn", 6500, "把鼠标移到这里试试丝滑散开，向右拖可划走"), 520);
}

/* cmdk Glass Command Palette */
let CMDK_OPEN = false;
let CMDK_ACTIVE_IDX = 0;
let CMDK_FILTERED = [];

function buildCmdkItems() {
  const sum = (DATA && DATA.monetization_summary) || {};
  const P = (DATA && DATA.platforms) || {};
  const items = [];

  for (const k of TAB_ORDER) {
    const m = TAB_META[k];
    const s = sum[k];
    items.push({
      group: "切换视图（1–8）",
      label: m.title,
      desc: m.sub,
      kw: `${k} ${m.title} ${PLATFORM_NAMES[k] || "总览 作战室"} 切页`,
      badge: s ? (s.main_metric || m.pill) : "总览",
      ico: ICONS[k] || ICONS.overview,
      platKey: k,
      color: k === "overview" ? "var(--c-gold)" : colorForKey(k),
      run: () => switchTab(k, true),
    });
  }

  items.push(
    {
      group: "一键动作",
      label: THEME_MODE === "apple" ? "切换暗夜黑金主题" : "切换苹果亮白主题",
      desc: "即时切换「苹果极简亮白 ↔ 黑金暗夜」双主题，零刷新保留状态",
      kw: "theme 主题 亮白 暗夜 浅色 深色 apple dark light",
      badge: THEME_MODE === "apple" ? "→ 暗夜" : "→ 亮白",
      ico: THEME_MODE === "apple" ? ICONS.moon : ICONS.sun,
      platKey: "overview",
      color: "var(--accent)",
      run: () => toggleTheme(),
    },
    {
      group: "一键动作",
      label: "✨ 播放全套动效演示",
      desc: "连发 3 张 Sonner 扑克堆叠卡片 + NumberFlow 滚数字试演",
      kw: "demo 演示 动效 效果 sonner numberflow 测试 试玩",
      badge: "验货必点",
      ico: ICONS.spark,
      color: "var(--c-gold)",
      run: () => playKineticDemo(),
    },
    {
      group: "一键动作",
      label: "一键同步五平台数据",
      desc: "并发刷新头条 / 公众号 / 抖音 / X / B站公开接口",
      kw: "sync 同步 刷新 all 全部 R",
      badge: "快捷键 R",
      ico: ICONS.sync,
      color: "var(--c-dy)",
      run: () => triggerRefresh("all"),
    },
    {
      group: "一键动作",
      label: "切换北极星「网格 / Embla 滑轨」",
      desc: "立刻体验物理惯性卡片横滑 + 药丸伸缩指示点",
      kw: "embla carousel 轮播 滑轨 卡片 切换",
      badge: MATRIX_MODE === "carousel" ? "切回网格" : "切到滑轨",
      ico: ICONS.chevR,
      color: "var(--c-x)",
      run: () => { switchTab("overview", true); setMatrixMode(MATRIX_MODE === "carousel" ? "grid" : "carousel"); },
    },
    {
      group: "一键动作",
      label: "记一笔成交 / 新增私域粉",
      desc: "打开本地账本弹窗，写入 manual_revenue.json",
      kw: "记账 记一笔 成交 新粉 revenue lead N",
      badge: "快捷键 N",
      ico: ICONS.plus,
      color: "var(--c-wx)",
      run: () => openManualModal("record"),
    },
    {
      group: "一键动作",
      label: "+1 X → 私域线索",
      desc: "快捷登记 1 位从 @creator_demo 引流的新线索（仅演示存储）",
      kw: "x 私域 线索 +1 lead",
      badge: "一键+1",
      ico: ICONS.x,
      color: "var(--c-x)",
      run: () => quickAddXLead(),
    },
    {
      group: "一键动作",
      label: "查看刷新增量对比",
      desc: "对比本次刷新与上次快照的全部指标增减",
      kw: "delta 增量 对比 快照 D",
      badge: "快捷键 D",
      ico: ICONS.delta,
      color: "var(--c-gold)",
      run: () => openDeltaModal(),
    }
  );

  for (const k of SYNC_KEYS) {
    items.push({
      group: "单平台同步",
      label: `仅同步 · ${PLATFORM_NAMES[k]}`,
      desc: `只刷新 ${PLATFORM_NAMES[k]} 最新数据`,
      kw: `sync 同步 刷新 ${k} ${PLATFORM_NAMES[k]}`,
      badge: "单路",
      ico: ICONS[k] || ICONS.sync,
      color: colorForKey(k),
      run: () => triggerRefresh(k),
    });
  }

  const portals = [
    ["toutiao", "今日头条创作者后台", P.toutiao?.portal_url],
    ["wechat", "微信公众号后台", P.wechat?.portal_url],
    ["douyin", "抖音创作者中心", P.douyin?.portal_url],
    ["douyin", "抖音小站工作台", P.douyin?.doubridge_url],
    ["x", "X @creator_demo 主页", P.x?.portal_url],
    ["xianyu", "闲鱼我的在售", P.xianyu?.manage_url || P.xianyu?.portal_url],
    ["xhs", "小红书创作服务平台", P.xhs?.portal_url],
    ["bili", "B站创作中心", P.bili?.portal_url],
  ];
  for (const [k, label, url] of portals) {
    if (!url) continue;
    items.push({
      group: "直达平台后台",
      label,
      desc: url,
      kw: `打开 后台 portal ${k} ${label} ${PLATFORM_NAMES[k]}`,
      badge: "外链",
      ico: ICONS.ext,
      color: colorForKey(k),
      run: () => openExternal(url),
    });
  }
  return items;
}

function renderCmdkList() {
  const input = document.getElementById("cmdk-input");
  const list = document.getElementById("cmdk-list");
  if (!list) return;
  const q = ((input && input.value) || "").trim().toLowerCase();
  const all = buildCmdkItems();
  CMDK_FILTERED = q
    ? all.filter(it => `${it.label} ${it.desc} ${it.kw} ${it.group}`.toLowerCase().includes(q))
    : all;
  CMDK_ACTIVE_IDX = Math.max(0, Math.min(CMDK_ACTIVE_IDX, Math.max(0, CMDK_FILTERED.length - 1)));

  if (!CMDK_FILTERED.length) {
    list.innerHTML = `<div class="cmdk-empty">没找到匹配「${esc(q)}」的操作，试试搜「同步」「演示」或平台名</div>`;
    return;
  }

  let html = "";
  let lastGroup = "";
  CMDK_FILTERED.forEach((it, idx) => {
    if (it.group !== lastGroup) {
      lastGroup = it.group;
      html += `<div class="cmdk-group-title">${esc(it.group)}</div>`;
    }
    html += `<button class="cmdk-item${idx === CMDK_ACTIVE_IDX ? " is-active" : ""}" type="button" role="option" data-cmdk-idx="${idx}">
      <span class="${it.platKey ? `app-icon-tile sm plat-${it.platKey}` : "cmdk-ico"}" style="${it.platKey ? "" : `color:${it.color}`}">${it.ico}</span>
      <span class="cmdk-meta">
        <span class="cmdk-label">${esc(it.label)}</span>
        <span class="cmdk-desc" style="display:block">${esc(it.desc)}</span>
      </span>
      ${it.badge ? `<span class="cmdk-badge">${esc(it.badge)}</span>` : ""}
    </button>`;
  });
  list.innerHTML = html;

  list.querySelectorAll(".cmdk-item").forEach(btn => {
    btn.addEventListener("pointerenter", () => {
      const i = Number(btn.dataset.cmdkIdx);
      if (i === CMDK_ACTIVE_IDX) return;
      CMDK_ACTIVE_IDX = i;
      list.querySelectorAll(".cmdk-item").forEach((n, j) => n.classList.toggle("is-active", j === i));
    });
    btn.addEventListener("click", () => executeCmdkItem(Number(btn.dataset.cmdkIdx)));
  });

  const activeEl = list.querySelector(".cmdk-item.is-active");
  activeEl?.scrollIntoView?.({ block: "nearest" });
}

function executeCmdkItem(idx) {
  const it = CMDK_FILTERED[idx];
  if (!it) return;
  closeCmdk();
  it.run();
}

function openCmdk() {
  const mask = document.getElementById("cmdk-mask");
  const input = document.getElementById("cmdk-input");
  if (!mask || !input) return;
  CMDK_OPEN = true;
  CMDK_ACTIVE_IDX = 0;
  input.value = "";
  renderCmdkList();
  mask.classList.add("show");
  requestAnimationFrame(() => input.focus());
}

function closeCmdk() {
  const mask = document.getElementById("cmdk-mask");
  if (!mask) return;
  CMDK_OPEN = false;
  mask.classList.remove("show");
}

function bindCmdkEvents() {
  const input = document.getElementById("cmdk-input");
  if (!input || input.dataset.bound === "1") return;
  input.dataset.bound = "1";
  input.addEventListener("input", () => {
    CMDK_ACTIVE_IDX = 0;
    renderCmdkList();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (CMDK_FILTERED.length) {
        CMDK_ACTIVE_IDX = (CMDK_ACTIVE_IDX + 1) % CMDK_FILTERED.length;
        renderCmdkList();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (CMDK_FILTERED.length) {
        CMDK_ACTIVE_IDX = (CMDK_ACTIVE_IDX - 1 + CMDK_FILTERED.length) % CMDK_FILTERED.length;
        renderCmdkList();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      executeCmdkItem(CMDK_ACTIVE_IDX);
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeCmdk();
    }
  });
}

/* dnd-kit style drag-and-drop sorting on Action Queue (with FLIP animation) */
const ACTION_ORDER_KEY = "ops_action_order_v1";
function getSortedActionQueue(queue) {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(ACTION_ORDER_KEY) || "[]"); } catch {}
  if (!Array.isArray(saved) || !saved.length) return queue;
  const orderMap = new Map(saved.map((id, idx) => [id, idx]));
  return [...queue].sort((a, b) => {
    const ia = orderMap.has(a.title) ? orderMap.get(a.title) : 9999;
    const ib = orderMap.has(b.title) ? orderMap.get(b.title) : 9999;
    return ia - ib;
  });
}

function bindActionQueueDnd() {
  const list = document.querySelector("#panel-overview .bento-action-list");
  if (!list || list.dataset.dndBound === "1") return;
  list.dataset.dndBound = "1";

  list.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    const item = e.target.closest && e.target.closest(".bento-action-row");
    if (!item) return;
    if (e.target.closest && e.target.closest("button, a, input")) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const rect = item.getBoundingClientRect();
    const offsetX = startX - rect.left;
    const offsetY = startY - rect.top;
    let dragging = false;
    let ghost = null;
    let lastSwapAt = 0;

    const startDrag = () => {
      dragging = true;
      ghost = item.cloneNode(true);
      ghost.className = item.className + " action-drag-ghost";
      ghost.style.width = `${rect.width}px`;
      ghost.style.height = `${rect.height}px`;
      ghost.style.left = `${rect.left}px`;
      ghost.style.top = `${rect.top}px`;
      ghost.style.transform = "rotate(1.8deg) scale(1.02)";
      document.body.appendChild(ghost);
      item.classList.add("is-dragging");
      document.body.style.userSelect = "none";
    };

    const onMove = (ev) => {
      const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
      if (!dragging) {
        if (dist < 5) return;
        startDrag();
      }
      const dx = ev.clientX - offsetX - rect.left;
      const dy = ev.clientY - offsetY - rect.top;
      ghost.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(1.8deg) scale(1.02)`;

      const now = performance.now();
      if (now - lastSwapAt < 80) return;

      const siblings = [...list.querySelectorAll(".bento-action-row")];
      let target = null;
      let bestDist = Infinity;
      for (const sib of siblings) {
        if (sib === item) continue;
        const r = sib.getBoundingClientRect();
        if (ev.clientY >= r.top - 4 && ev.clientY <= r.bottom + 4) {
          target = sib;
          break;
        }
        const d = Math.abs(ev.clientY - (r.top + r.height / 2));
        if (d < bestDist && d < r.height * 0.85) {
          bestDist = d;
          target = sib;
        }
      }
      if (!target) return;

      const oldRects = new Map(siblings.map(s => [s, s.getBoundingClientRect()]));
      const itemsNow = [...list.children];
      const idxItem = itemsNow.indexOf(item);
      const idxTarget = itemsNow.indexOf(target);
      if (idxItem < idxTarget) list.insertBefore(item, target.nextSibling);
      else list.insertBefore(item, target);
      lastSwapAt = now;

      siblings.forEach(s => {
        if (s === item) return;
        const prevR = oldRects.get(s);
        const nextR = s.getBoundingClientRect();
        const ty = prevR.top - nextR.top;
        if (Math.abs(ty) < 1) return;
        s.style.transition = "none";
        s.style.transform = `translate3d(0, ${ty}px, 0)`;
        requestAnimationFrame(() => {
          s.style.transition = "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)";
          s.style.transform = "";
        });
      });
    };

    const onUp = () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onUp);
      document.body.style.userSelect = "";

      if (!dragging) {
        const tab = item.dataset.actionTab;
        if (tab) switchTab(tab, true);
        return;
      }
      item.classList.remove("is-dragging");
      if (ghost) ghost.remove();

      const newOrder = [...list.querySelectorAll(".bento-action-row")].map(el => el.dataset.actionId || "").filter(Boolean);
      try { localStorage.setItem(ACTION_ORDER_KEY, JSON.stringify(newOrder)); } catch {}
      toast("已保存今日作战排序", "ok", 2200, "松手即存，刷新页面保持当前顺序");
    };

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointercancel", onUp);
  });
}

/* Embla Carousel (physics inertia rail for 7-platform matrix) */
function setMatrixMode(mode) {
  MATRIX_MODE = mode === "carousel" ? "carousel" : "grid";
  try { localStorage.setItem("ops_matrix_mode_v1", MATRIX_MODE); } catch {}
  renderOverview();
}

function initMatrixEmbla() {
  if (EMBLA_INSTANCE) {
    try { EMBLA_INSTANCE.destroy(); } catch {}
    EMBLA_INSTANCE = null;
  }
  const vp = document.getElementById("hero-embla-vp");
  if (!vp || typeof window.EmblaCarousel !== "function") return;

  const prevBtn = document.getElementById("hero-embla-prev");
  const nextBtn = document.getElementById("hero-embla-next");
  const dotsWrap = document.getElementById("hero-embla-dots");
  const embla = window.EmblaCarousel(vp, { align: "start", loop: true });
  EMBLA_INSTANCE = embla;

  const renderDots = () => {
    if (!dotsWrap) return;
    const snaps = embla.scrollSnapList();
    const sel = embla.selectedScrollSnap();
    dotsWrap.innerHTML = snaps.map((_, i) => `<button class="hero-embla-dot${i === sel ? " is-active" : ""}" type="button" aria-label="跳到第 ${i + 1} 平台" data-snap="${i}"></button>`).join("");
    dotsWrap.querySelectorAll(".hero-embla-dot").forEach(b => b.addEventListener("click", () => embla.scrollTo(Number(b.dataset.snap))));
  };
  const syncUI = () => {
    const sel = embla.selectedScrollSnap();
    if (dotsWrap) dotsWrap.querySelectorAll(".hero-embla-dot").forEach((d, i) => d.classList.toggle("is-active", i === sel));
  };
  if (prevBtn) prevBtn.onclick = () => embla.scrollPrev();
  if (nextBtn) nextBtn.onclick = () => embla.scrollNext();
  renderDots();
  syncUI();
  embla.on("select", syncUI);
  embla.on("reInit", () => { renderDots(); syncUI(); });
}

async function copyText(txt, label = "已复制") {
  try {
    await navigator.clipboard.writeText(txt);
    toast(`${label}：${txt.slice(0, 26)}${txt.length > 26 ? "…" : ""}`, "ok", 2200);
  } catch {
    toast("剪贴板写入受限，请手动复制", "warn");
  }
}

/* Mount static SVG icons once */
function mountStaticIcons() {
  for (const k of TAB_ORDER) {
    const el = document.getElementById("ico-nav-" + k);
    if (el) el.innerHTML = ICONS[k];
  }
  const map = {
    "ico-rail-plus": ICONS.plus,
    "ico-btn-plus": ICONS.plus,
    "ico-btn-delta": ICONS.delta,
    "ico-btn-sync": ICONS.sync,
    "ico-cmdk-search": ICONS.search,
    "ico-cmdk-modal": ICONS.search,
    "ico-dock-bell": ICONS.bell,
    "drawer-close-btn": ICONS.close,
    "modal-close-btn": ICONS.close,
    "delta-close-btn": ICONS.close,
  };
  for (const [id, svg] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = svg;
  }
  bindCmdkEvents();
  bindToastStackEvents();
  applyTheme(THEME_MODE);
}

/* Navigation & Sliding Indicator (horizontal top dock + vertical fallback) */
function moveNavIndicator(tab) {
  const idx = TAB_ORDER.indexOf(tab);
  const ind = document.getElementById("nav-indicator");
  const nav = document.getElementById("nav-list");
  if (!ind || idx < 0) return;
  const btns = document.querySelectorAll("#nav-list .nav-item");
  const target = btns[idx];
  if (!target) return;
  if (nav && nav.classList.contains("dock-nav")) {
    ind.style.transform = `translateX(${target.offsetLeft}px)`;
    ind.style.width = `${target.offsetWidth}px`;
  } else {
    ind.style.transform = `translateY(${target.offsetTop}px)`;
    ind.style.height = `${target.offsetHeight}px`;
  }
}

function switchTab(tab, instant = false) {
  if (!TAB_ORDER.includes(tab)) return;
  CURRENT_TAB = tab;
  document.body.dataset.accent = tab;
  document.body.dataset.view = tab;
  document.querySelectorAll("#nav-list .nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  requestAnimationFrame(() => moveNavIndicator(tab));

  const meta = TAB_META[tab];
  document.getElementById("page-title").textContent = meta.title;
  document.getElementById("page-pill").textContent = meta.pill;
  document.getElementById("page-sub").textContent = DATA ? `${meta.sub}  ·  数据聚合于 ${DATA.generated_at}` : meta.sub;

  document.querySelectorAll(".panel").forEach(p => {
    const isAct = p.id === "panel-" + tab;
    p.classList.toggle("active", isAct);
    p.classList.toggle("anim-fast", instant && isAct);
    if (isAct) {
      p.querySelectorAll(".anim-in").forEach((el, i) => {
        el.style.animation = "none";
        void el.offsetWidth;
        const delays = [0, 35, 65, 95, 120, 145];
        el.style.animationDelay = (instant ? 0 : (delays[Math.min(i, delays.length - 1)] || 120)) + "ms";
        el.style.animation = "";
      });
      hydrateKpiNumbers(p, true);
      if (tab === "overview" && MATRIX_MODE === "carousel") {
        requestAnimationFrame(() => initMatrixEmbla());
      }
    }
  });
  hideTooltip();
}

/* Cursor spotlight on cards */
document.addEventListener("pointermove", (e) => {
  const card = e.target.closest ? e.target.closest(".card") : null;
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
  card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
}, { passive: true });

/* Keyboard shortcuts */
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (CMDK_OPEN) closeCmdk();
    else openCmdk();
    return;
  }
  if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === "Escape") {
    document.getElementById("tele-popover")?.classList.remove("show");
    closeCmdk();
    closeDrawer();
    closeManualModal();
    closeDeltaModal();
    document.getElementById("shot-modal").classList.remove("show");
    return;
  }
  if (e.key === "/") {
    e.preventDefault();
    openCmdk();
  } else if (e.key >= "1" && e.key <= "8") {
    switchTab(TAB_ORDER[parseInt(e.key, 10) - 1], true);
  } else if (e.key === "r" || e.key === "R") {
    triggerRefresh("all");
  } else if (e.key === "d" || e.key === "D") {
    const dm = document.getElementById("delta-modal");
    if (dm && dm.classList.contains("show")) closeDeltaModal();
    else openDeltaModal();
  } else if (e.key === "n" || e.key === "N") {
    openManualModal("record");
  }
});

/* Floating UI Smart Tooltip (with dynamic flip/shift/arrow) */
function positionTooltip(reference, tt, arrowEl) {
  const fl = window.__KINETIC__ && window.__KINETIC__.FloatingUIDOM;
  if (fl && typeof fl.computePosition === "function") {
    const mw = [fl.offset(12), fl.flip({ padding: 10 }), fl.shift({ padding: 10 })];
    if (arrowEl && fl.arrow) mw.push(fl.arrow({ element: arrowEl, padding: 8 }));
    fl.computePosition(reference, tt, { placement: "top", middleware: mw }).then(({ x, y, placement, middlewareData }) => {
      tt.dataset.placement = placement;
      tt.style.left = `${Math.round(x)}px`;
      tt.style.top = `${Math.round(y)}px`;
      if (arrowEl && middlewareData && middlewareData.arrow) {
        const { x: ax, y: ay } = middlewareData.arrow;
        const side = { top: "bottom", right: "left", bottom: "top", left: "right" }[placement.split("-")[0]] || "bottom";
        Object.assign(arrowEl.style, {
          left: ax != null ? `${ax}px` : "",
          top: ay != null ? `${ay}px` : "",
          right: "",
          bottom: "",
          [side]: "-4px",
        });
      }
    });
    return;
  }
  // Fallback clamp positioning
  const r = reference.getBoundingClientRect();
  const tw = tt.offsetWidth || 140;
  const th = tt.offsetHeight || 48;
  tt.style.left = `${Math.max(10, Math.min(window.innerWidth - tw - 10, r.left + r.width / 2 - tw / 2))}px`;
  tt.style.top = `${Math.max(10, r.top - th - 10)}px`;
}

function showTooltip(evt, date, main, sub = "") {
  const tt = document.getElementById("chart-tooltip");
  const content = document.getElementById("chart-tooltip-content");
  const arrowEl = document.getElementById("chart-tooltip-arrow");
  if (!tt || !content) return;
  content.innerHTML = `${date ? `<div class="tt-date">${esc(date)}</div>` : ""}<div class="tt-main">${esc(main)}</div>${sub ? `<div class="tt-sub">${esc(sub)}</div>` : ""}`;
  tt.classList.add("show");
  const vx = evt.clientX, vy = evt.clientY;
  const virtualRef = {
    getBoundingClientRect() {
      return { width: 0, height: 0, x: vx, y: vy, top: vy, left: vx, right: vx, bottom: vy };
    },
  };
  positionTooltip(virtualRef, tt, arrowEl);
}

function showElementTooltip(el, text, sub = "") {
  const tt = document.getElementById("chart-tooltip");
  const content = document.getElementById("chart-tooltip-content");
  const arrowEl = document.getElementById("chart-tooltip-arrow");
  if (!tt || !content || !el) return;
  content.innerHTML = `<div class="tt-main">${esc(text)}</div>${sub ? `<div class="tt-sub">${esc(sub)}</div>` : ""}`;
  tt.classList.add("show");
  positionTooltip(el, tt, arrowEl);
}

function hideTooltip() {
  const tt = document.getElementById("chart-tooltip");
  if (tt) tt.classList.remove("show");
}

/* Global [data-tip] delegation using Floating UI */
document.addEventListener("pointerover", (e) => {
  const el = e.target.closest && e.target.closest("[data-tip]");
  if (!el) return;
  const txt = el.getAttribute("data-tip");
  if (txt) showElementTooltip(el, txt, el.getAttribute("data-tip-sub") || "");
});
document.addEventListener("pointerout", (e) => {
  const el = e.target.closest && e.target.closest("[data-tip]");
  if (!el) return;
  if (e.relatedTarget && el.contains(e.relatedTarget)) return;
  hideTooltip();
});

/* SVG Generators */
function renderRingSvg(pct, hexColor, size = 62) {
  const clamped = Math.max(0, Math.min(100, Number(pct || 0)));
  const r = 21;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - clamped / 100);
  return `<div class="ring-wrap" style="width:${size}px;height:${size}px">
    <svg class="ring-svg" viewBox="0 0 52 52" style="width:${size}px;height:${size}px">
      <circle class="ring-track" cx="26" cy="26" r="${r}"/>
      <circle class="ring-arc" cx="26" cy="26" r="${r}" stroke="${hexColor}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/>
    </svg>
    <div class="ring-pct">${Math.round(clamped)}%</div>
  </div>`;
}

function renderAreaChart(rows, valKey, labelKey, hexColor, opts = {}) {
  if (!rows || !rows.length) return `<div class="empty">暂无趋势数据</div>`;
  const W = 640, H = 200, PL = 46, PR = 16, PT = 16, PB = 28;
  const cw = W - PL - PR, ch = H - PT - PB;
  const maxV = Math.max(1, ...rows.map(r => Number(r[valKey] || 0)));
  const stepX = rows.length > 1 ? cw / (rows.length - 1) : cw;
  const pts = rows.map((r, i) => ({
    x: PL + i * stepX,
    y: PT + ch - (Number(r[valKey] || 0) / maxV) * ch,
    r,
  }));
  const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaD = `${lineD} L${pts[pts.length - 1].x.toFixed(1)},${(PT + ch).toFixed(1)} L${pts[0].x.toFixed(1)},${(PT + ch).toFixed(1)} Z`;
  const gid = "grad_" + valKey + "_" + Math.random().toString(36).slice(2, 7);

  const grid = [0, 0.5, 1].map(f => {
    const y = PT + ch * (1 - f);
    const lbl = Math.round(maxV * f).toLocaleString("zh-CN");
    return `<line x1="${PL}" y1="${y}" x2="${W - PR}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
            <text x="${PL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#6C7486">${lbl}</text>`;
  }).join("");

  const stride = Math.max(1, Math.ceil(rows.length / 7));
  const xLabels = pts.filter((_, i) => i % stride === 0 || i === rows.length - 1)
    .map(p => `<text x="${p.x.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="10.5" fill="#6C7486">${esc(p.r[labelKey])}</text>`).join("");

  const hitW = Math.max(14, stepX);
  const hits = pts.map(p => {
    const mainTxt = `${opts.unit || ""}${Number(p.r[valKey] || 0).toLocaleString("zh-CN")}${opts.suffix || ""}`;
    const subTxt = opts.subFn ? opts.subFn(p.r) : "";
    return `<g class="chart-hit" onpointermove="showTooltip(event, '${escJsAttr(p.r.full_date || p.r[labelKey])}', '${escJsAttr(mainTxt)}', '${escJsAttr(subTxt)}')" onpointerleave="hideTooltip()">
      <rect x="${(p.x - hitW / 2).toFixed(1)}" y="${PT}" width="${hitW.toFixed(1)}" height="${ch}" fill="transparent"/>
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.4" fill="${hexColor}" stroke="#12141A" stroke-width="1.8"/>
    </g>`;
  }).join("");

  return `<div class="chart-wrap">
    <svg viewBox="0 0 ${W} ${H}" class="chart-svg">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${hexColor}" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="${hexColor}" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${grid}
      <path d="${areaD}" fill="url(#${gid})" class="chart-area-anim"/>
      <path d="${lineD}" fill="none" stroke="${hexColor}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" class="chart-line-anim"/>
      ${xLabels}
      ${hits}
    </svg>
  </div>`;
}

function renderBarChart(rows, valKey, labelKey, hexColor) {
  if (!rows || !rows.length) return `<div class="empty">暂无收益明细</div>`;
  const W = 640, H = 200, PL = 46, PR = 12, PT = 16, PB = 28;
  const cw = W - PL - PR, ch = H - PT - PB;
  const maxV = Math.max(0.05, ...rows.map(r => Number(r[valKey] || 0)));
  const gap = cw / rows.length;
  const bw = Math.max(4, gap * 0.64);

  const grid = [0, 0.5, 1].map(f => {
    const y = PT + ch * (1 - f);
    return `<line x1="${PL}" y1="${y}" x2="${W - PR}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
            <text x="${PL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#6C7486">¥${(maxV * f).toFixed(2)}</text>`;
  }).join("");

  const bars = rows.map((r, i) => {
    const v = Number(r[valKey] || 0);
    const bh = r.pending ? 6 : Math.max(v > 0 ? 4 : 2, (v / maxV) * ch);
    const x = PL + i * gap + (gap - bw) / 2;
    const y = PT + ch - bh;
    const fill = r.pending ? "rgba(148,163,184,0.32)" : (v > 0 ? hexColor : "rgba(255,255,255,0.08)");
    const mainTxt = r.pending ? "待官方结算更新" : `¥${v.toFixed(2)}`;
    const delay = Math.min(280, i * 10);
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="2.5" fill="${fill}" class="chart-bar-anim chart-hit" style="animation-delay:${delay}ms"
      onpointermove="showTooltip(event, '${esc(r.full_day || r[labelKey])}', '${esc(mainTxt)}', '${r.pending ? "次日出账" : "创作收益"}')" onpointerleave="hideTooltip()"/>`;
  }).join("");

  const stride = Math.max(1, Math.ceil(rows.length / 7));
  const xLabels = rows.map((r, i) => {
    if (i % stride !== 0 && i !== rows.length - 1) return "";
    const x = PL + i * gap + gap / 2;
    return `<text x="${x.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="10.5" fill="#6C7486">${esc(r[labelKey])}</text>`;
  }).join("");

  return `<div class="chart-wrap"><svg viewBox="0 0 ${W} ${H}" class="chart-svg">${grid}${bars}${xLabels}</svg></div>`;
}

function renderDouyinDualChart(works) {
  const rows = (works || []).slice(0, 11).reverse();
  if (!rows.length) return `<div class="empty">刷新抖音后自动绘制播放量 vs 2s 跳出率双维图</div>`;
  const W = 680, H = 220, PL = 46, PR = 44, PT = 20, PB = 34;
  const cw = W - PL - PR, ch = H - PT - PB;
  const maxPlay = Math.max(100, ...rows.map(r => r.play_num || 0));
  const gap = cw / rows.length;
  const bw = Math.min(34, gap * 0.56);

  const grid = [0, 0.5, 1].map(f => {
    const y = PT + ch * (1 - f);
    return `<line x1="${PL}" y1="${y}" x2="${W - PR}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
            <text x="${PL - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#6C7486">${Math.round(maxPlay * f)}</text>
            <text x="${W - PR + 8}" y="${y + 4}" text-anchor="start" font-size="10" fill="#FB7185">${Math.round(100 * f)}%</text>`;
  }).join("");

  const bars = rows.map((r, i) => {
    const p = r.play_num || 0;
    const bh = Math.max(3, (p / maxPlay) * ch);
    const colX = PL + i * gap;
    const x = colX + (gap - bw) / 2;
    const y = PT + ch - bh;
    const shortDate = (r.created_at || "").slice(5, 10) || `#${i + 1}`;
    const shortTitle = (r.title || "").slice(0, 18);
    return `<g class="chart-hit" onpointermove="showTooltip(event, '${escJsAttr(r.created_at || shortDate)}', '播放 ${fmtNum(p)}', '2s跳出 ${escJsAttr(r.bounce_2s || "-")} · 完播 ${escJsAttr(r.complete_rate || "-")} · ${escJsAttr(shortTitle)}')" onpointerleave="hideTooltip()">
      <rect x="${colX.toFixed(1)}" y="${PT}" width="${gap.toFixed(1)}" height="${ch}" fill="transparent"/>
      <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="rgba(56,189,248,0.48)" class="chart-bar-anim" style="animation-delay:${i * 22}ms"/>
      <text x="${(x + bw / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="9.5" fill="#6C7486">${esc(shortDate)}</text>
    </g>`;
  }).join("");

  // Bounce rate line (0–100% mapped to right axis)
  const pts = rows.map((r, i) => {
    if (r.bounce_num === null || r.bounce_num === undefined) return null;
    const cx = PL + i * gap + gap / 2;
    const cy = PT + ch - (Math.min(100, Math.max(0, r.bounce_num)) / 100) * ch;
    return { cx, cy, r };
  }).filter(Boolean);

  const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.cx.toFixed(1)},${p.cy.toFixed(1)}`).join(" ");
  const ref40Y = PT + ch * 0.6;
  const dots = pts.map(p => `<circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="3.8" fill="#FB7185" stroke="#12141A" stroke-width="1.6" pointer-events="none"/>`).join("");

  return `<div class="chart-wrap">
    <svg viewBox="0 0 ${W} ${H}" class="chart-svg">
      ${grid}
      <line x1="${PL}" y1="${ref40Y}" x2="${W - PR}" y2="${ref40Y}" stroke="rgba(52,211,153,0.45)" stroke-dasharray="5 4"/>
      <rect x="${W - PR - 102}" y="${ref40Y + 5}" width="98" height="16" rx="4" fill="rgba(18,20,26,0.92)"/>
      <text x="${W - PR - 6}" y="${ref40Y + 16}" text-anchor="end" font-size="9.5" fill="#6EE7B7">40% 跳出健康线</text>
      ${bars}
      ${lineD ? `<path d="${lineD}" fill="none" stroke="#FB7185" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" class="chart-line-anim" pointer-events="none"/>` : ""}
      ${dots}
    </svg>
  </div>`;
}

/* Telemetry Pod & Rail Badges */
function updateRailAndTelemetry() {
  if (!DATA) return;
  const tt = DATA.platforms.toutiao;
  const wx = DATA.platforms.wechat;
  const dy = DATA.platforms.douyin;
  const xp = DATA.platforms.x;
  const aq = DATA.command_center.action_queue || [];
  const p0Count = aq.filter(x => x.priority === "P0").length;

  const nbOv = document.getElementById("nb-overview");
  nbOv.textContent = p0Count ? `${p0Count}急` : aq.length;
  nbOv.className = "nav-badge " + (p0Count ? "hot" : "");

  const nbTt = document.getElementById("nb-toutiao");
  nbTt.textContent = tt.login_required ? "需登" : `${Math.round(tt.sprint.progress_pct)}%`;
  nbTt.className = "nav-badge " + (tt.login_required ? "hot" : (tt.sprint.net_gain >= 1 ? "ok" : "warn"));

  const nbWx = document.getElementById("nb-wechat");
  nbWx.textContent = `${wx.fans}粉`;
  nbWx.className = "nav-badge " + (wx.pivot_alert ? "hot" : "ok");

  const nbDy = document.getElementById("nb-douyin");
  nbDy.textContent = dy.doubridge.status === "approved" ? "已通" : "待检";
  nbDy.className = "nav-badge " + (dy.doubridge.status === "approved" ? "ok" : "");

  const nbX = document.getElementById("nb-x");
  nbX.textContent = xp.dm.alert ? "私信!" : `${xp.leads}/100`;
  nbX.className = "nav-badge " + (xp.dm.alert ? "hot" : "");

  // 新三线徽标展示最新实况（闲鱼=在售数 / 小红书=小工具审核或粉丝 / B站=定时排期数）
  const xy = DATA.platforms.xianyu || {};
  const nbXy = document.getElementById("nb-xianyu");
  if (nbXy) {
    const onlineN = xy.online_count || 0;
    nbXy.textContent = onlineN ? `${onlineN}在售` : `${(xy.summary && xy.summary.total_books) || 0}本`;
    nbXy.className = "nav-badge " + (onlineN ? "ok" : "warn");
  }
  const xh = DATA.platforms.xhs || {};
  const xhM = xh.metrics || {};
  const nbXhs = document.getElementById("nb-xhs");
  if (nbXhs) {
    const subN = xhM.tools_submitted || 0;
    const appN = xhM.tools_approved || 0;
    nbXhs.textContent = (subN && !appN) ? `${subN}审中` : `${xhM.fans ?? 0}粉`;
    nbXhs.className = "nav-badge " + (appN ? "ok" : (subN ? "warn" : ""));
  }
  const bl = DATA.platforms.bili || {};
  const blM = bl.metrics || {};
  const nbBili = document.getElementById("nb-bili");
  if (nbBili) {
    const schedN = blM.videos_scheduled || 0;
    nbBili.textContent = schedN ? `${schedN}定时` : `${blM.fans ?? 0}粉`;
    nbBili.className = "nav-badge " + (schedN ? "ok" : "");
  }

  document.getElementById("tele-last-sync").textContent = (DATA.generated_at || "").slice(11, 19);
  const tele = document.getElementById("tele-list");
  const keys = SYNC_KEYS;
  tele.innerHTML = keys.map(k => {
    const st = REFRESH_STATUS[k] || { state: "idle" };
    let cls = "", txt = "就绪";
    if (st.state === "running") {
      cls = "run";
      txt = `${Number(st.elapsed_live_s || 0).toFixed(1)}s`;
    } else if (st.state === "ok") {
      cls = "ok";
      txt = `${Number(st.elapsed_s || 0).toFixed(1)}s`;
    } else if (st.state === "error") {
      cls = "err";
      txt = `错${st.exit_code ?? ""}`;
    } else {
      const colAt = (DATA.platforms[k] && DATA.platforms[k].collected_at) || "";
      txt = colAt.length >= 16 ? colAt.slice(11, 16) : (colAt.slice(0, 5) || "就绪");
    }
    return `<div class="tele-row">
      <span class="tele-dot ${cls}"></span>
      <span class="tele-name">${PLATFORM_NAMES[k]}</span>
      <span class="tele-state ${cls}">${esc(txt)}</span>
      <button class="tele-btn" data-tip="仅同步${PLATFORM_NAMES[k]}" onclick="triggerRefresh('${k}')">${st.state === "running" ? `<span class="spin" style="width:10px;height:10px"></span>` : ICONS.refreshSm}</button>
    </div>`;
  }).join("");
  const teleNote = document.getElementById("tele-note");
  if (teleNote) teleNote.textContent = "B站走公开接口直连；闲鱼 / 小红书展示最新登录快照";
}

/* View 1: Command Center (Overview) */
function launchTilesHtml() {
  const P = DATA.platforms;
  const entries = [
    { key: "toutiao",  label: "创作者后台",   url: P.toutiao.portal_url },
    { key: "wechat",   label: "公众号后台",   url: P.wechat.portal_url },
    { key: "douyin",   label: "创作者中心",   url: P.douyin.portal_url, extra: { label: "抖音小站", url: P.douyin.doubridge_url } },
    { key: "x",        label: "X 主页",       url: P.x.portal_url },
    { key: "xianyu",   label: "我的在售",     url: P.xianyu.manage_url || P.xianyu.portal_url, extra: { label: "闲鱼首页", url: P.xianyu.portal_url } },
    { key: "xhs",      label: "创作服务平台", url: P.xhs.portal_url, extra: { label: "Builder Hub", url: P.xhs.red_app_url || P.xhs.tool_url } },
    { key: "bili",     label: "创作中心",     url: P.bili.portal_url, extra: { label: "个人空间", url: P.bili.space_url || P.bili.tool_url } },
  ];
  return entries.map(e => `<div class="launch-tile platform-${e.key}">
      <div class="launch-head">
        <span class="dot-sq" style="background:${hexForKey(e.key)}"></span>
        <span class="launch-name">${esc(PLATFORM_NAMES[e.key])}</span>
        <span class="badge ${SYNC_KEYS.includes(e.key) ? "b-ok" : "b-dy"}">${SYNC_KEYS.includes(e.key) ? "已接通道" : "已登快照"}</span>
      </div>
      <div class="launch-btns">
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(e.url)}')">${ICONS.ext}<span>${esc(e.label)}</span></button>
        ${e.extra ? `<button class="btn btn-sm btn-ghost" onclick="openExternal('${esc(e.extra.url)}')">${ICONS.ext}<span>${esc(e.extra.label)}</span></button>` : ""}
      </div>
    </div>`).join("");
}

function renderOverview() {
  const cc = DATA.command_center;
  const sum = DATA.monetization_summary;
  const P = DATA.platforms || {};
  const snap = getNorthSnapshot(NORTH_VIEW);
  const baseXLeads = Number((P.x && P.x.leads) || 0);
  const stepShown = Math.max(0, baseXLeads + STEP_PREVIEW_DELTA);

  // Visual Mesh Gradient Poster Slides (1:1 video center carousel!)
  const posterSlides = PLATFORM_ORDER.map(k => {
    const s = sum[k] || {};
    const pct = Math.max(0, Math.min(100, Math.round(Number(s.progress_pct || 0))));
    const pillTxt = SYNC_KEYS.includes(k) ? "实时通道" : "登录快照";
    return `<div class="hero-poster poster-${k}" onclick="switchTab('${k}', true)">
      <div class="poster-top">
        <span class="poster-pill">${pillTxt} · ${esc(s.badge || "运行中")}</span>
        <span class="poster-ring-glass">${pct}%</span>
      </div>
      <div class="poster-bottom">
        <div style="min-width:0">
          <div class="poster-title-row">
            <span class="poster-title">${esc(PLATFORM_NAMES[k])}</span>
            <span class="poster-metric">${esc(s.main_metric || "")}</span>
          </div>
          <div class="poster-sub">${esc(s.sub || "")}</div>
        </div>
      </div>
    </div>`;
  }).join("");

  // Draggable 4-row Action List (1:1 video frame_0011)
  const sortedAll = getSortedActionQueue(cc.action_queue || []);
  const shownActions = SHOW_ALL_ACTIONS ? sortedAll : sortedAll.slice(0, 4);
  const actionRowsHtml = shownActions.map(a => `
    <div class="bento-action-row" data-action-id="${esc(a.title)}" data-action-tab="${esc(a.action_tab)}" data-tip="按住任意处拖拽排序 · 轻点直达平台">
      <span class="bento-prio ${esc(a.priority)}">${esc(a.priority)}</span>
      <span class="app-icon-tile plat-${esc(a.platform || "overview")}">${ICONS[a.platform] || ICONS.radar}</span>
      <div style="min-width:0">
        <div class="bento-row-title">${esc(a.title)}</div>
        <div class="bento-row-sub">${esc(a.platform_label)} · ${esc(a.detail)}</div>
      </div>
      <span class="bento-grip">${ICONS.grip}</span>
    </div>`).join("");

  // True December 2026 Calendar (Dec 1 = Tuesday, Dec 26 = Saturday)
  const weekSched = cc.weekly_schedule || [];
  const calCells = [];
  calCells.push(`<div class="cal-day is-empty"></div>`); // Mon Nov 30 padding
  for (let d = 1; d <= 31; d++) {
    const dow = (d + 1) % 7; // 0=Sun, 1=Mon ... 6=Sat (Dec 1 is Tue=2)
    const schedIdx = dow === 0 ? 6 : dow - 1;
    const sc = weekSched[schedIdx] || {};
    const tipTitle = `12月${d}日 · ${sc.day || ""}`;
    const tipSub = sc.toutiao ? `头条:${sc.toutiao} ｜ 公众号:${sc.wechat}` : "";
    const inWeek = d >= 21 && d <= 27;
    const cls = [
      "cal-day",
      inWeek ? "is-in-week" : "",
      d === 21 ? "is-week-start" : "",
      d === 27 ? "is-week-end" : "",
      d === 26 ? "is-today" : "",
      d === SELECTED_CAL_DAY ? "is-selected" : "",
    ].filter(Boolean).join(" ");
    calCells.push(`<button type="button" class="${cls}" data-day="${d}" data-tip="${esc(tipTitle)}" data-tip-sub="${esc(tipSub)}" onclick="selectCalDay(${d})">${d}</button>`);
  }

  // Seat-Picker Style 7-Platform Matrix (1:1 video frame_0010)
  const seatTilesHtml = PLATFORM_ORDER.map(k => {
    const s = sum[k] || {};
    const isSync = SYNC_KEYS.includes(k);
    const isSel = SELECTED_SEAT === k;
    const cls = [
      "seat-tile",
      isSync ? "" : "is-snapshot",
      isSel ? "is-selected" : "",
      !isSync && ONLY_CONNECTED ? "is-dim" : "",
    ].filter(Boolean).join(" ");
    return `<button type="button" class="${cls}" data-seat="${k}" data-tip="${esc(PLATFORM_NAMES[k])} · ${esc(s.main_metric || "")}" data-tip-sub="${esc(s.sub || "")}" onclick="selectSeatPlatform('${k}')">
      <span class="seat-check">${ICONS.check}</span>
      <span class="app-icon-tile sm plat-${k}">${ICONS[k] || ICONS.overview}</span>
      <span class="seat-tile-name">${esc(PLATFORM_NAMES[k])}</span>
      <span class="seat-tile-state">${isSync ? "已接通道" : "快照"}</span>
    </button>`;
  }).join("");

  const pickedSum = sum[SELECTED_SEAT] || {};
  const pickedPlat = P[SELECTED_SEAT] || {};
  const dx = (DATA.sync_delta && DATA.sync_delta.changed_count) || 0;
  const xLeads = Number((P.x && P.x.leads) || 0);

  document.getElementById("panel-overview").innerHTML = `
    <div class="bento-canvas">
      <!-- Column 1: Control Pod + Quick Snapshot + Quick Menu -->
      <div class="bento-col">
        <div class="apple-card anim-in">
          <div class="ctrl-seg" role="tablist" aria-label="核心指标切换">
            <div class="ctrl-seg-thumb" id="ctrl-seg-thumb" style="transform:translateX(${snap.idx * 100}%)"></div>
            <button type="button" class="ctrl-seg-btn${NORTH_VIEW === "all" ? " active" : ""}" data-nv="all" onclick="setNorthView('all')">收益</button>
            <button type="button" class="ctrl-seg-btn${NORTH_VIEW === "fans" ? " active" : ""}" data-nv="fans" onclick="setNorthView('fans')">粉丝</button>
            <button type="button" class="ctrl-seg-btn${NORTH_VIEW === "views" ? " active" : ""}" data-nv="views" onclick="setNorthView('views')">曝光</button>
          </div>
          <div class="ctrl-switch-row">
            <div class="ios-switch-pill" onclick="toggleOnlyConnected()" data-tip="过滤右下矩阵格，只突出 5 条实时采集线">
              <span>仅看已接通道</span>
              <span class="ios-switch${ONLY_CONNECTED ? " on" : ""}" id="ios-sw-connected"></span>
            </div>
            <button class="ctrl-bell-inline" type="button" onclick="triggerBellDemo()" data-tip="连发 3 张 Sonner 扑克堆叠通知">
              ${ICONS.bell}
              <span class="bell-badge">3</span>
            </button>
          </div>
          <div>
            <div class="slider-head">
              <span>目标试算预览</span>
              <span id="bento-goal-val">¥100</span>
            </div>
            <input type="range" class="budget-slider" id="bento-goal-slider" min="10" max="200" step="1" value="100" style="--pct:47%" oninput="onTargetSliderInput(this.value)" />
          </div>
        </div>

        <div class="apple-card anim-in">
          <div class="mini-kpi-pair">
            <div class="mini-kpi-tile" onclick="switchTab('toutiao', true)" style="cursor:pointer">
              <div class="mini-kpi-lbl">头条累计</div>
              <div class="mini-kpi-num">${fmtYuan((P.toutiao && P.toutiao.total_art_income) || 0)}</div>
            </div>
            <div class="mini-kpi-tile" onclick="switchTab('douyin', true)" style="cursor:pointer">
              <div class="mini-kpi-lbl">抖音粉丝</div>
              <div class="mini-kpi-num">${fmtNum((P.douyin && P.douyin.account && P.douyin.account.fans) || 0)}</div>
            </div>
            <div class="mini-kpi-tile" onclick="switchTab('wechat', true)" style="cursor:pointer">
              <div class="mini-kpi-lbl">公众号</div>
              <div class="mini-kpi-num">${fmtNum((P.wechat && P.wechat.fans) || 0)} 粉</div>
            </div>
            <div class="mini-kpi-tile" onclick="switchTab('bili', true)" style="cursor:pointer">
              <div class="mini-kpi-lbl">B站播放</div>
              <div class="mini-kpi-num">${fmtNum((P.bili && P.bili.metrics && P.bili.metrics.views) || 0)}</div>
            </div>
          </div>
        </div>

        <div class="apple-card anim-in" style="padding:10px">
          <div class="quick-menu-list">
            <button type="button" class="quick-menu-item accent" onclick="openManualModal('record')">${ICONS.plus}<span>记一笔成交</span><span class="quick-menu-right">N</span></button>
            <button type="button" class="quick-menu-item" onclick="openDeltaModal()">${ICONS.delta}<span>增量对比</span><span class="quick-menu-right">${dx} 变化</span></button>
            <button type="button" class="quick-menu-item" onclick="triggerRefresh('all')">${ICONS.sync}<span>一键五线同步</span><span class="quick-menu-right">R</span></button>
            <button type="button" class="quick-menu-item danger" onclick="openManualModal('totals')">${ICONS.tasks}<span>校准累计基数</span><span class="quick-menu-right">账本</span></button>
          </div>
        </div>
      </div>

      <!-- Column 2: C-Position White Search + Visual Mesh Embla Gallery + 4-Row DnD Card -->
      <div class="bento-col">
        <button type="button" class="hero-search-bar anim-in" onclick="openCmdk()">
          ${ICONS.search}
          <span class="hero-search-txt">搜索平台、数据、同步或演示动效…</span>
          <kbd class="hero-search-kbd">⌘K</kbd>
        </button>

        <div class="hero-embla-wrap anim-in">
          <button type="button" class="hero-embla-btn prev" id="hero-embla-prev" aria-label="上一个平台">${ICONS.chevL}</button>
          <div class="hero-embla-vp" id="hero-embla-vp">
            <div class="hero-embla-track">${posterSlides}</div>
          </div>
          <button type="button" class="hero-embla-btn next" id="hero-embla-next" aria-label="下一个平台">${ICONS.chevR}</button>
          <div class="hero-embla-dots" id="hero-embla-dots"></div>
        </div>

        <div class="apple-card anim-in">
          <div class="bento-card-head">
            <h3 class="bento-card-title">今日作战</h3>
            <button type="button" class="bento-link-btn" onclick="toggleShowAllActions()">${SHOW_ALL_ACTIONS ? "收起至 4 项" : `全部 (${sortedAll.length})`}</button>
          </div>
          <div class="bento-action-list">${actionRowsHtml}</div>
        </div>
      </div>

      <!-- Column 3: Dec 2026 DayPicker + NumberFlow Stack + Seat-Picker 7-Platform Matrix -->
      <div class="bento-col bento-col-right">
        <div class="bento-right-top anim-in">
          <div class="apple-card" style="padding:16px">
            <div class="cal-head">
              <span class="cal-month">2026 年 12 月</span>
              <span class="cal-tag">排班</span>
            </div>
            <div class="cal-weekdays"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>
            <div class="cal-grid">${calCells.join("")}</div>
          </div>

          <div class="apple-metric-col">
            <div class="apple-card big-num-card">
              <div class="big-num-label" id="bento-big-label">${esc(snap.eyebrow)}</div>
              <div class="big-num-val tabular" id="hero-total-cny">${snap.prefix}${snap.decimals > 0 ? snap.value.toFixed(snap.decimals) : fmtNum(snap.value)}${snap.suffix}</div>
              <div class="big-num-foot">
                <span class="trend-pill" id="bento-big-pill">${esc(snap.pill)}</span>
                <span class="big-num-meta" id="bento-big-meta">${esc(snap.meta)}</span>
              </div>
            </div>

            <div class="apple-card stepper-card" data-tip="数字翻牌试玩器（不修改真实账本）">
              <span class="stepper-label">试玩计数</span>
              <div class="stepper-group">
                <button type="button" class="stepper-circle" onclick="stepPreviewCount(-1)" aria-label="减 1">−</button>
                <span class="stepper-count tabular" id="bento-step-val">${stepShown}</span>
                <button type="button" class="stepper-circle" onclick="stepPreviewCount(1)" aria-label="加 1">+</button>
              </div>
            </div>

            <button type="button" class="hero-cta-btn" onclick="openManualModal('record')">记一笔成交</button>
          </div>
        </div>

        <div class="apple-card anim-in">
          <div class="bento-card-head" style="margin-bottom:10px">
            <h3 class="bento-card-title">七平台实时选座</h3>
            <span class="card-meta">私域线索 ${xLeads} · 悬停看实况</span>
          </div>
          <div class="seat-grid-area">
            <div class="seat-grid">${seatTilesHtml}</div>
          </div>
          <div class="seat-footer">
            <div class="seat-picked-info">
              <div>
                <div class="seat-lbl">已选平台</div>
                <div class="seat-val" id="seat-picked-name">${esc(PLATFORM_NAMES[SELECTED_SEAT] || SELECTED_SEAT)}</div>
              </div>
              <div>
                <div class="seat-lbl">核心进度</div>
                <div class="seat-val tabular" id="seat-picked-metric">${esc(pickedSum.main_metric || "-")}</div>
              </div>
            </div>
            <div class="seat-actions">
              <button type="button" class="btn btn-sm btn-surface" id="seat-ext-btn" onclick="openExternal('${esc(pickedPlat.portal_url || "")}')">${ICONS.ext}<span>后台</span></button>
              <button type="button" class="btn btn-sm btn-primary" id="seat-go-btn" onclick="switchTab('${SELECTED_SEAT}', true)">进入详情</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  const heroNumEl = document.getElementById("hero-total-cny");
  if (heroNumEl) {
    setNumberFlowValue(heroNumEl, snap.value, {
      cacheKey: "hero-total-cny",
      prefix: snap.prefix,
      suffix: snap.suffix,
      decimals: snap.decimals,
    });
  }
  bindActionQueueDnd();
  requestAnimationFrame(() => initMatrixEmbla());
}

/* View 2: Toutiao */
function setTtChartMetric(m) {
  TT_CHART_METRIC = m;
  renderToutiao();
}
function renderToutiao() {
  const t = DATA.platforms.toutiao;
  const sp = t.sprint;
  const h = t.health_5d;
  const ab = t.ab_test || {};
  const gA = (ab.groups || {}).A_q_cute || {};
  const gB = (ab.groups || {}).B_scene_bold || {};
  const radar = t.hot_radar || {};

  const banner = t.login_required
    ? `<div class="banner banner-err anim-in"><div class="banner-left"><span>头条登录态已失效，当前展示本地快照 (${esc(t.source)})。</span></div><button class="btn btn-sm btn-surface" onclick="openExternal('${esc(t.portal_url)}')">去后台重登</button></div>`
    : `<div class="banner banner-warn anim-in"><div class="banner-left"><span>年底 <b>¥1.00</b> 冲刺战报：基线 ${fmtYuan(sp.baseline_total)} → 目标 ${fmtYuan(sp.target_total)}（距 12-31 剩 <b>${sp.days_left}</b> 天）｜ 净增 <b>${fmtYuan(sp.net_gain)}</b>${sp.pending_days.length ? ` ｜ 待结算：${sp.pending_days.join(", ")}` : ""}</span></div><span class="badge b-tt">规则 v${esc(t.rule_version)}</span></div>`;

  const healthTiles = [
    { label: "权重温度 · 篇均展", val: fmtNum(h.avg_imp), meta: "目标 ≥ 2,000", st: h.avg_imp_status },
    { label: "标题转化 · 加权CTR", val: `${h.weighted_ctr}%`, meta: "目标 ≥ 3.0%", st: h.ctr_status },
    { label: "内容留存 · 中位读", val: `${h.median_dur}s`, meta: "高单价线 ≥ 120s", st: h.dur_status },
    { label: "互动活跃 · 赞/评/粉", val: `${h.likes}/${h.comments}/${h.fans}`, meta: "目标 评≥1 或 粉≥1", st: h.interact_status },
    { label: "变现效率 · 万读单价", val: `¥${h.rpm_10k}`, meta: `近5篇 ${fmtYuan(h.recent5_income)}`, st: h.rpm_status },
  ].map(x => `<div class="h-tile"><div class="h-tile-top"><span>${x.label}</span><span class="h-dot ${x.st}"></span></div><div class="h-tile-val">${x.val}</div><div class="h-tile-meta">${x.meta}</div></div>`).join("");

  const thumbShift = TT_CHART_METRIC === "imp" ? "translateX(0)" : "translateX(100%)";
  const areaSvg = TT_CHART_METRIC === "imp"
    ? renderAreaChart(t.trends_14d, "imp", "date", "#F97316", { suffix: " 展", subFn: r => `阅读 ${r.read} · 涨粉 ${r.fans}` })
    : renderAreaChart(t.trends_14d, "read", "date", "#E5C07B", { suffix: " 读", subFn: r => `展现 ${fmtNum(r.imp)} · 涨粉 ${r.fans}` });

  const artRows = (t.recent_articles || []).map((a, idx) => `
    <tr class="row-click" onclick="openItemDrawer('tt_art', ${idx})">
      <td class="td-title" title="${esc(a.title)}">${esc(a.title)}</td>
      <td style="color:var(--text-muted);white-space:nowrap">${esc(a.time)}</td>
      <td class="td-num">${fmtNum(a.imp)}</td>
      <td class="td-num">${fmtNum(a.read)}</td>
      <td class="td-num">${a.ctr.toFixed(2)}%</td>
      <td class="td-num">${a.duration_s === null ? "-" : a.duration_s + "s"}</td>
      <td class="td-num" style="color:${a.income > 0 ? "var(--c-gold)" : "var(--text-faint)"}">${a.income > 0 ? fmtYuan(a.income) : "待结"}</td>
      <td><span class="badge ${toneBadge(a.diag_tone)}">${esc(a.diag)}</span></td>
    </tr>`).join("");

  const wtRows = (t.recent_wt || []).map((w, idx) => `
    <tr class="row-click" onclick="openItemDrawer('tt_wt', ${idx})">
      <td class="td-title" title="${esc(w.title)}">${esc(w.title)}</td>
      <td style="color:var(--text-muted);white-space:nowrap">${esc(w.time)}</td>
      <td class="td-num">${fmtNum(w.imp)}</td>
      <td class="td-num">${w.ctr.toFixed(2)}%</td>
      <td><span class="badge ${toneBadge(w.diag_tone)}">${esc(w.diag)}</span></td>
    </tr>`).join("");

  const themeBars = (t.themes || []).map(th => `
    <div class="bar-row">
      <div class="bar-head"><span class="bar-name">${th.boost ? "主力追爆 · " : ""}${esc(th.tier)}线 · ${esc(th.name)}</span><span class="bar-num">${th.weight}%</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${th.weight}%;background:${th.boost ? "linear-gradient(90deg,#F97316,#E5C07B)" : "#475569"}"></div></div>
      <div class="bar-sub">${esc(th.benchmark)}</div>
    </div>`).join("");

  const p0Chips = (radar.p0_topics || []).map(tp => `<button class="topic-chip p0" onclick="copyText('${esc(tp)}', '已复制扶持话题')">${esc(tp)}</button>`).join("");
  const avoidChips = (radar.avoid_topics || []).map(tp => `<span class="topic-chip avoid">${esc(tp)}</span>`).join("");
  const geneChips = (t.blacklisted_genes || []).slice(0, 12).map(g => `<span class="topic-chip gene">${esc(g)}</span>`).join("");
  const radarFeed = (radar.radar_items || []).map(it => `<div class="radar-item"><span class="radar-src">${esc(it.source)}</span><span style="color:var(--text-secondary)">${esc(it.title)}</span></div>`).join("");

  document.getElementById("panel-toutiao").innerHTML = `
    <div class="panel-bar anim-in">
      <div class="panel-bar-meta"><span>采集于 ${esc(t.collected_at)}</span><span>·</span><span>${esc(t.schedule)}</span></div>
      <div class="panel-bar-btns">
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(t.portal_url)}')">${ICONS.ext}<span>创作者后台</span></button>
        <button class="btn btn-sm btn-primary" onclick="triggerRefresh('toutiao')">${ICONS.sync}<span>刷新头条</span></button>
      </div>
    </div>
    ${banner}
    <div class="kpi-row anim-in">
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">长文全量累计收益 (${t.articles_count} 篇)</span></div><div class="kpi-val" style="color:var(--c-gold)">${fmtYuan(t.total_art_income)}</div><div class="kpi-hint">近30天已结算 ${fmtYuan(t.sum_30d_income)}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">全量累计展现</span></div><div class="kpi-val">${fmtNum(t.total_imp)}</div><div class="kpi-hint">累计阅读 ${fmtNum(t.total_read)}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">昨日大盘展现</span></div><div class="kpi-val" style="color:var(--c-tt)">${fmtNum(t.yesterday.imp)}</div><div class="kpi-hint">阅读 ${fmtNum(t.yesterday.read)} · 净粉 ${t.yesterday.fans}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">冲刺 ¥1.00 达成率</span></div><div class="kpi-val" style="color:${sp.net_gain >= 1 ? "var(--c-ok)" : "var(--c-gold)"}">${sp.progress_pct.toFixed(0)}%</div><div class="kpi-hint">距达标还差 ${fmtYuan(Math.max(0, 1 - sp.net_gain))}</div></div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title"><span>5 维运营健康度红绿灯（近 ${h.window_size} 篇窗口）</span></h3><span class="card-meta">严格对齐 check_stats.py 门禁</span></div>
      <div class="health-grid-5">${healthTiles}</div>
    </div>
    <div class="bento-2">
      <div class="card anim-in">
        <div class="card-head">
          <h3 class="card-title"><span>近 14 天趋势曲线</span></h3>
          <div class="seg-tabs">
            <div class="seg-thumb" style="transform:${thumbShift}"></div>
            <button class="seg-btn ${TT_CHART_METRIC === "imp" ? "active" : ""}" onclick="setTtChartMetric('imp')">展现</button>
            <button class="seg-btn ${TT_CHART_METRIC === "read" ? "active" : ""}" onclick="setTtChartMetric('read')">阅读</button>
          </div>
        </div>
        ${areaSvg}
      </div>
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>近 30 天每日收益</span></h3><span class="card-meta">灰柱 = 待更新</span></div>
        ${renderBarChart(t.income_30d, "total", "day", "#E5C07B")}
      </div>
    </div>
    <div class="bento-eq">
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>热点扶持雷达（点击话题一键复制）</span></h3><span class="card-meta">${esc((radar.updated_at || "").slice(5, 16))}</span></div>
        <div style="font-size:11px;color:var(--c-ok);margin-bottom:6px;font-weight:600">垂类官方扶持（P0 优先直写）</div>
        <div class="chip-cloud">${p0Chips || `<span class="empty" style="padding:4px">暂无</span>`}</div>
        <div style="font-size:11px;color:var(--c-err);margin:10px 0 6px;font-weight:600">跨界禁蹭（防掉纯度）</div>
        <div class="chip-cloud">${avoidChips || `<span class="empty" style="padding:4px">暂无</span>`}</div>
        <div class="radar-feed">${radarFeed}</div>
      </div>
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>母题进化权重 &amp; 封面 AB 赛马</span></h3><span class="badge b-tt">下篇推荐 ${esc(ab.next_recommended || "-")}</span></div>
        ${themeBars}
        <div style="margin:14px 0;padding-top:12px;border-top:1px solid var(--line-subtle);display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="h-tile"><div class="h-tile-top"><span>A 组 · Q版软萌 (${gA.count || 0}篇)</span></div><div class="h-tile-val" style="color:var(--c-dy)">${gA.avg_ctr ?? 0}%</div><div class="h-tile-meta">${fmtNum(gA.sum_imp || 0)} 展 / ${fmtNum(gA.sum_rd || 0)} 读</div></div>
          <div class="h-tile"><div class="h-tile-top"><span>B 组 · 场景大字 (${gB.count || 0}篇)</span></div><div class="h-tile-val" style="color:var(--c-ok)">${gB.avg_ctr ?? 0}%</div><div class="h-tile-meta">${fmtNum(gB.sum_imp || 0)} 展 / ${fmtNum(gB.sum_rd || 0)} 读</div></div>
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:5px">v2.3 黑名单禁词</div>
        <div class="chip-cloud">${geneChips}</div>
      </div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title"><span>近期长文表现明细（点行看详情）</span></h3><span class="card-meta">Top 12 · 全宽无裁切</span></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>标题</th><th>时间</th><th class="td-num">展现</th><th class="td-num">阅读</th><th class="td-num">CTR</th><th class="td-num">均读</th><th class="td-num">收益</th><th>诊断</th></tr></thead>
        <tbody>${artRows || `<tr><td colspan="8" class="empty">暂无记录</td></tr>`}</tbody>
      </table></div>
    </div>
    <div class="card anim-in">
      <div class="card-head"><h3 class="card-title"><span>微头条三态测温</span></h3><span class="card-meta">v2.3 门禁</span></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>内容</th><th>时间</th><th class="td-num">展现</th><th class="td-num">CTR</th><th>测温</th></tr></thead>
        <tbody>${wtRows || `<tr><td colspan="5" class="empty">暂无记录</td></tr>`}</tbody>
      </table></div>
    </div>`;
}

/* View 3: WeChat */
function toggleWxDeleted(checked) {
  WX_HIDE_DELETED = checked;
  renderWechat();
}
function renderWechat() {
  const w = DATA.platforms.wechat;
  const gates = (w.algo_gates || []).map(g => `
    <div class="h-tile">
      <div class="h-tile-top"><span>${esc(g.label)} (${esc(g.weight)})</span><span class="h-dot ${g.status}"></span></div>
      <div class="h-tile-val" style="font-size:17px">${esc(g.value)}</div>
      <div class="h-tile-meta">目标 ${esc(g.target)} · 红线 ${esc(g.redline)}</div>
    </div>`).join("");

  const themes = (w.themes || []).map(th => `
    <div class="bar-row">
      <div class="bar-head"><span class="bar-name">${esc(th.label)}</span><span class="bar-num">${th.weight}%</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${th.weight}%;background:linear-gradient(90deg,#10B981,#38BDF8)"></div></div>
      <div class="bar-sub">${esc(th.path)}</div>
    </div>`).join("");

  const topics = (w.topic_pool || []).map(tp => {
    const cleanSt = String(tp.status || "").replace(/[（(].*$/, "").trim() || tp.status;
    return `<div class="radar-item" style="justify-content:space-between;align-items:center">
      <div style="min-width:0">
        <div style="color:var(--text-primary);font-weight:500">${esc(tp.title)}</div>
        <div style="font-size:11px;color:var(--text-muted)">${esc(tp.format)} · ${esc(tp.source)}</div>
      </div>
      <span class="badge ${cleanSt.includes("已") ? "b-ok" : (cleanSt.includes("排队") ? "b-dy" : "b-warn")}">${esc(cleanSt)}</span>
    </div>`;
  }).join("");

  const visiblePosts = (w.posts || []).filter(p => !WX_HIDE_DELETED || !p.is_deleted);
  const rows = visiblePosts.map(p => {
    const origIdx = (w.posts || []).indexOf(p);
    return `<tr class="row-click ${p.is_deleted ? "is-deleted" : ""}" onclick="openItemDrawer('wx_post', ${origIdx})">
      <td><span class="badge ${p.post_type === "长文" ? "b-dy" : "b-gold"}">${esc(p.post_type)}</span></td>
      <td class="td-title" title="${esc(p.title)}">${esc(p.title)}${p.copyright ? ` <span class="badge b-ok">原创</span>` : ""}</td>
      <td style="color:var(--text-muted);white-space:nowrap">${esc(p.published_at)}</td>
      <td class="td-num">${p.read_num !== null && p.read_num !== undefined ? p.read_num : "-"}</td>
      <td class="td-num">${p.share_num !== null && p.share_num !== undefined ? p.share_num : "-"}</td>
      <td><span class="badge ${p.is_deleted ? "b-err" : (p.data_status === "实时初见" ? "b-ok" : "b-slate")}">${esc(p.data_status)}</span></td>
      <td>${p.link ? `<button class="link-btn" onclick="event.stopPropagation();openExternal('${esc(p.link)}')">原文</button>` : "-"}</td>
    </tr>`;
  }).join("");

  document.getElementById("panel-wechat").innerHTML = `
    <div class="panel-bar anim-in">
      <div class="panel-bar-meta"><span>采集于 ${esc(w.collected_at)}</span><span>·</span><span>${esc(w.schedule)}</span></div>
      <div class="panel-bar-btns">
        <button class="btn btn-sm btn-surface" onclick="openManualModal('record', 'wechat:revenue')">${ICONS.plus}<span>记返佣/商单</span></button>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(w.portal_url)}')">${ICONS.ext}<span>公众号后台</span></button>
        <button class="btn btn-sm btn-primary" onclick="triggerRefresh('wechat')">${ICONS.sync}<span>刷新公众号</span></button>
      </div>
    </div>
    <div class="banner ${w.pivot_alert ? "banner-err" : "banner-ok"} anim-in">
      <div class="banner-left"><span>${esc(w.note)} ｜ 下一发：<b>${esc(w.next_post || "待排期")}</b></span></div>
      <span class="badge ${w.pivot_alert ? "b-err" : "b-ok"}">${w.pivot_alert ? "触发熔断" : "正常运转"}</span>
    </div>
    <div class="kpi-row anim-in">
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">当前关注粉丝</span></div><div class="kpi-val" style="color:var(--c-wx)">${w.fans}</div><div class="kpi-hint">近 7 天净增 +${w.net_user_7d}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">距 100 粉返佣门槛</span></div><div class="kpi-val" style="color:var(--c-gold)">${Math.max(0, w.target_100 - w.fans)}</div><div class="kpi-hint">完成度 ${w.pct_100}%</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">距 500 粉流量主</span></div><div class="kpi-val">${Math.max(0, w.target_500 - w.fans)}</div><div class="kpi-hint">完成度 ${w.pct_500}%</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">有效发文（过滤已删）</span></div><div class="kpi-val" style="color:var(--c-ok)">${w.valid_posts_count} 篇</div><div class="kpi-hint">${w.valid_long_count ?? 1} 长文 + ${w.valid_sticker_count ?? 2} 贴图 · 初见 ${w.live_read_total ?? 0} 读 / ${w.live_share_total ?? 0} 转 · 额外 ${fmtYuan(w.other_revenue_cny)}</div></div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title"><span>4 项官方算法与变现红绿灯</span></h3><span class="card-meta">按变现 ROI 权重排序</span></div>
      <div class="health-grid-4">${gates}</div>
    </div>
    <div class="bento-eq">
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>变现双轨环形里程碑</span></h3><span class="card-meta">${esc(w.monetization_status)}</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:6px 0 12px">
          <div class="h-tile" style="display:flex;align-items:center;gap:14px">
            ${renderRingSvg(w.pct_100, "#E5C07B", 64)}
            <div><div style="font-weight:700">第一关 · 100 粉</div><div style="font-size:11.5px;color:var(--text-muted)">互选 / 带货返佣</div><div class="tabular" style="font-size:13px;color:var(--c-gold);margin-top:3px">${w.fans} / 100</div></div>
          </div>
          <div class="h-tile" style="display:flex;align-items:center;gap:14px">
            ${renderRingSvg(w.pct_500, "#10B981", 64)}
            <div><div style="font-weight:700">第二关 · 500 粉</div><div style="font-size:11.5px;color:var(--text-muted)">完整流量主广告</div><div class="tabular" style="font-size:13px;color:var(--c-wx);margin-top:3px">${w.fans} / 500</div></div>
          </div>
        </div>
        <div style="padding-top:10px;border-top:1px solid var(--line-subtle)">
          <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:6px">本周独立选题池（与头条 100% 隔离）</div>
          <div class="radar-feed" style="max-height:170px">${topics || `<div class="empty">暂无候选</div>`}</div>
        </div>
      </div>
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>4 大变现母题基因权重</span></h3><span class="card-meta">反知识搬运工</span></div>
        ${themes}
        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line-subtle)">
          <ul class="bullet-list">${(w.highlights || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
      </div>
    </div>
    <div class="card anim-in">
      <div class="card-head">
        <h3 class="card-title"><span>已发表内容与实时数据（点行看详情）</span></h3>
        <label class="toggle-lbl"><input type="checkbox" ${WX_HIDE_DELETED ? "checked" : ""} onchange="toggleWxDeleted(this.checked)"/>隐藏已删旧残缺帖</label>
      </div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>体裁</th><th>标题</th><th>发布时间</th><th class="td-num">阅读</th><th class="td-num">转发</th><th>状态</th><th>链接</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="7" class="empty">暂无发文</td></tr>`}</tbody>
      </table></div>
    </div>`;
}

/* View 4: Douyin */
function fmtDiffPill(diffStr) {
  const s = String(diffStr || "").trim();
  if (!s) return "";
  const isNeg = s.startsWith("-");
  return `<span class="badge ${isNeg ? "b-err" : "b-ok"}">较前7日 ${esc(s)}</span>`;
}
function renderDouyin() {
  const d = DATA.platforms.douyin;
  const db = d.doubridge || {};
  const acc = d.account || {};
  const m7 = acc.metrics_7d || {};
  const tone = db.status === "approved" ? "ok" : (db.status === "reviewing" ? "warn" : (db.status === "login_required" ? "err" : "blue"));

  const workRows = (d.recent_works || []).map((w, idx) => `
    <tr class="row-click" onclick="openItemDrawer('dy_work', ${idx})">
      <td class="td-title" title="${esc(w.title)}">${esc(w.title)}</td>
      <td style="color:var(--text-muted);white-space:nowrap">${esc(w.created_at || "-")}</td>
      <td><span class="badge ${w.status === "定时发布" ? "b-warn" : (w.status === "异常" ? "b-err" : "b-ok")}">${esc(w.status || "-")}</span></td>
      <td class="td-num">${fmtNum(w.play_num)}</td>
      <td class="td-num">${fmtNum(w.digg_num)}</td>
      <td class="td-num">${esc(w.complete_rate || "-")}</td>
      <td class="td-num"><span class="badge ${toneBadge(w.bounce_tone)}">${esc(w.bounce_2s || "-")}</span></td>
    </tr>`).join("");

  const epRows = (d.local_episodes || []).map(ep => `
    <tr>
      <td class="mono" style="color:var(--c-dy);font-weight:700">${esc(ep.ep)}</td>
      <td class="td-title" style="max-width:200px" title="${esc(ep.title)}">${esc(ep.title)}</td>
      <td class="td-num">${ep.critic_score ? ep.critic_score + "分" : (ep.duration_sec ? ep.duration_sec + "s" : "-")}</td>
      <td><span class="badge ${ep.status === "rejected" ? "b-err" : (ep.status === "published" ? "b-ok" : "b-slate")}">${esc(ep.status || "-")}</span></td>
    </tr>`).join("");

  document.getElementById("panel-douyin").innerHTML = `
    <div class="panel-bar anim-in">
      <div class="panel-bar-meta"><span>采集于 ${esc(d.collected_at)}</span><span>·</span><span>${esc(d.pipeline.schedule)}</span></div>
      <div class="panel-bar-btns">
        <button class="btn btn-sm btn-surface" onclick="openManualModal('record', 'douyin:lead')">${ICONS.plus}<span>记咨询单</span></button>
        <button class="btn btn-sm btn-surface" onclick="openManualModal('record', 'douyin:revenue')">${ICONS.plus}<span>记分成</span></button>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(d.doubridge_url)}')">${ICONS.ext}<span>抖音小站</span></button>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(d.portal_url)}')">${ICONS.ext}<span>创作者中心</span></button>
        <button class="btn btn-sm btn-primary" onclick="triggerRefresh('douyin')">${ICONS.sync}<span>刷新抖音</span></button>
      </div>
    </div>
    <div class="banner banner-${tone} anim-in">
      <div class="banner-left"><span>抖音小站资格实查：<b>${esc(db.label || "未检测")}</b> ${db.publish_gate_url ? `｜ ${esc(db.publish_gate_url)}` : ""}</span></div>
      <span class="badge b-${tone}">${esc(db.status || "unchecked")}</span>
    </div>
    <div class="kpi-row anim-in">
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">抖音粉丝</span></div><div class="kpi-val" style="color:var(--c-dy)">${acc.fans !== null && acc.fans !== undefined ? fmtNum(acc.fans) : "-"}</div><div class="kpi-hint">净增 ${m7.net_fans ? m7.net_fans.val : "-"} ${fmtDiffPill(m7.net_fans && m7.net_fans.diff)}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">近 7 日播放量</span></div><div class="kpi-val" style="color:var(--c-gold)">${m7.play ? fmtNum(m7.play.val) : "-"}</div><div class="kpi-hint">${fmtDiffPill(m7.play && m7.play.diff)} <span>获赞 ${acc.likes !== null ? fmtNum(acc.likes) : "-"}</span></div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">近期均值 2s 跳出率</span></div><div class="kpi-val" style="color:${(d.avg_bounce_2s || 0) <= 40 ? "var(--c-ok)" : ((d.avg_bounce_2s || 0) <= 50 ? "var(--c-warn)" : "var(--c-err)")}">${d.avg_bounce_2s !== null ? d.avg_bounce_2s + "%" : "-"}</div><div class="kpi-hint">均完播 ${d.avg_complete_rate !== null ? d.avg_complete_rate + "%" : "-"} · 目标跳出 &lt;40%</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">后端变现登记</span></div><div class="kpi-val" style="color:var(--c-ok)">${fmtYuan(d.manual.revenue_cny)}</div><div class="kpi-hint">咨询单 ${d.manual.consult_leads} · 作品总数 ${acc.works_count ?? "-"}</div></div>
    </div>
    <div class="bento-2">
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>近 11 期播放量 vs 2s 跳出率双维诊断</span></h3><span class="card-meta">蓝柱=播放 · 粉线=跳出率</span></div>
        ${renderDouyinDualChart(d.recent_works)}
      </div>
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>小站发布权限快照</span></h3><span class="card-meta">点击截图放大</span></div>
        <div class="shot-frame" onclick="showShot('./assets/app_icon_preview.png?t=' + Date.now())">
          <img src="./assets/app_icon_preview.png?t=${Date.now()}" alt="抖音小站发布页快照" onerror="this.style.display='none';this.parentElement.innerHTML='<div class=empty>暂无截图，刷新后自动生成</div>'"/>
          <span class="shot-hint">点击放大</span>
        </div>
        <div style="margin-top:10px" class="excerpt-box">${esc((db.publish_gate_text || db.text_excerpt || "刷新后展示最新页面文本").slice(0, 720))}</div>
      </div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title"><span>近期作品与定时排期（点行看详情）</span></h3><span class="card-meta">跳出率自动红黄绿 · 全宽无裁切</span></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>作品</th><th>发布时间</th><th>状态</th><th class="td-num">播放</th><th class="td-num">赞</th><th class="td-num">完播</th><th class="td-num">2s跳出</th></tr></thead>
        <tbody>${workRows || `<tr><td colspan="7" class="empty">点击「刷新抖音」同步创作者中心</td></tr>`}</tbody>
      </table></div>
    </div>
    <div class="card anim-in">
      <div class="card-head"><h3 class="card-title"><span>本地流水线档案</span></h3><span class="card-meta">${esc(d.pipeline.version)} · 已登记 ${d.pipeline.manifest_count} 期</span></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>编号</th><th>标题</th><th class="td-num">评分/时长</th><th>状态</th></tr></thead>
        <tbody>${epRows || `<tr><td colspan="4" class="empty">无本地记录</td></tr>`}</tbody>
      </table></div>
    </div>`;
}

/* View 5: X @creator_demo */
function toggleXDeleted(checked) {
  X_HIDE_DELETED = checked;
  renderX();
}
function renderX() {
  const x = DATA.platforms.x;
  const dm = x.dm || {};
  const fn = x.funnel || {};

  const stagesHtml = (x.stages || []).map(st => `
    <div class="t-stage ${st.status === "active" ? "active" : ""}">
      <div class="t-stage-idx">STAGE 0${st.idx}</div>
      <div class="t-stage-name">${esc(st.name)}</div>
      <div class="t-stage-win">${esc(st.window)}</div>
      <div class="t-stage-goal">${esc(st.goal)}</div>
    </div>`).join("");

  const engRows = (x.engage_replies || []).map((e, idx) => `
    <tr class="row-click" onclick="openItemDrawer('x_reply', ${idx})">
      <td style="color:var(--c-x);font-weight:600;white-space:nowrap">@${esc(e.target_handle)}</td>
      <td class="td-title" title="${esc(e.topic)}">${esc(e.topic)}</td>
      <td class="td-num">${fmtNum(e.target_views)}</td>
      <td class="td-num">${e.reply_views !== null && e.reply_views !== undefined ? fmtNum(e.reply_views) : "待结"}</td>
      <td style="color:var(--text-muted);white-space:nowrap">${esc((e.date || "").slice(5))}</td>
      <td><button class="link-btn" onclick="event.stopPropagation();openExternal('${esc(e.reply_url)}')">评论</button></td>
    </tr>`).join("");

  const visiblePosts = (x.latest_posts || []).filter(p => !X_HIDE_DELETED || !p.deleted_after_patrol);
  const postRows = visiblePosts.map(p => {
    const origIdx = (x.latest_posts || []).indexOf(p);
    return `<tr class="row-click ${p.deleted_after_patrol ? "is-deleted" : ""}" onclick="openItemDrawer('x_post', ${origIdx})">
      <td class="td-title" title="${esc(p.text_head)}">${esc(p.text_head)}</td>
      <td style="color:var(--text-muted);white-space:nowrap">${esc(p.time_cst || "-")}</td>
      <td class="td-num">${fmtNum(p.views)}</td>
      <td class="td-num">${fmtNum(p.likes)}</td>
      <td>${p.deleted_after_patrol ? `<span class="badge b-err">已删旧标</span>` : `<span class="badge b-ok">在线</span>`}</td>
      <td><button class="link-btn" onclick="event.stopPropagation();openExternal('${esc(p.url)}')">看帖</button></td>
    </tr>`;
  }).join("");

  const sbRows = (x.scoreboard || []).filter(r => !r.is_pending).map(r => `
    <tr>
      <td style="font-weight:600;white-space:nowrap">${esc(r.label)}</td>
      <td class="td-num">${esc(r.following)} / ${esc(r.followers)}</td>
      <td class="td-num">${esc(r.dm)}</td>
      <td class="td-num" style="color:var(--c-gold)">${esc(r.total_leads)}</td>
      <td style="color:var(--text-muted);font-size:11.8px">${esc(r.note)}</td>
    </tr>`).join("");

  const totalWash = Math.max(1, x.washed_unfollowed + x.safe_followed);
  const washPct = Math.round(x.washed_unfollowed / totalWash * 100);

  document.getElementById("panel-x").innerHTML = `
    <div class="panel-bar anim-in">
      <div class="panel-bar-meta"><span>巡检于 ${esc(x.collected_at)}</span><span>·</span><span>联系入口：<b class="mono" style="color:var(--c-gold)">${esc(x.wechat_id)}</b></span></div>
      <div class="panel-bar-btns">
        <button class="btn btn-sm btn-primary" onclick="quickAddXLead()">+1 私域线索</button>
        <button class="btn btn-sm btn-surface" onclick="openManualModal('record', 'x:revenue')">${ICONS.plus}<span>记成交</span></button>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(x.portal_url)}')">${ICONS.ext}<span>X 主页</span></button>
        <button class="btn btn-sm btn-primary" onclick="triggerRefresh('x')">${ICONS.sync}<span>巡检 X</span></button>
      </div>
    </div>
    <div class="banner ${dm.alert ? "banner-err" : "banner-x"} anim-in">
      <div class="banner-left"><span>90 天北极星：引流 <b>≥ 100</b> 位精准线索到联系入口 <b>${esc(x.wechat_id)}</b>（实拍双语主帖 × 蓝 V 热评互动）</span></div>
      <span class="badge ${dm.alert ? "b-err" : "b-x"}">${dm.alert ? `新私信警报 (${dm.unread})` : "DM 0 未读"}</span>
    </div>
    <div class="kpi-row anim-in">
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">私域引流进度</span></div><div class="kpi-val" style="color:var(--c-gold)">${x.leads} / ${x.leads_target}</div><div class="kpi-hint">完成 ${x.leads_pct}% · 成交 ${fmtYuan(x.revenue_cny)}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">粉丝 / 关注数</span></div><div class="kpi-val">${x.followers ?? "-"} / ${x.following ?? "-"}</div><div class="kpi-hint">已清毒粉 -${x.washed_unfollowed} · 安全 +${x.safe_followed}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">蓝 V 热评覆盖原帖播</span></div><div class="kpi-val" style="color:var(--c-ok)">${fmtNum(x.engage_target_views_sum)}</div><div class="kpi-hint">上线 ${x.engage_count} 条神评 · 目标池 150k</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">DM 私信状态</span></div><div class="kpi-val" style="color:${dm.alert ? "var(--c-err)" : "var(--c-x)"}">${dm.unread || 0} 未读</div><div class="kpi-hint">对话 ${dm.convs || 0} · 近帖均播 ${x.avg_views}</div></div>
    </div>
    <div class="bento-eq">
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>100 私域线索倒推转化漏斗</span></h3><span class="card-meta">示例进度追踪</span></div>
        <div class="bar-row">
          <div class="bar-head"><span class="bar-name">L1 · 精准曝光池（热评原帖 + 主帖）</span><span class="bar-num">${fmtNum(fn.exposure_current)} / 150,000 (${fn.exposure_pct}%)</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.max(2, fn.exposure_pct)}%;background:linear-gradient(90deg,#818CF8,#38BDF8)"></div></div>
        </div>
        <div class="bar-row">
          <div class="bar-head"><span class="bar-name">L2 · 目标主页访问（按 2% 点击估）</span><span class="bar-num">目标 ~3,300 次</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.max(2, fn.exposure_pct * 0.8)}%;background:rgba(129,140,248,0.5)"></div></div>
        </div>
        <div class="bar-row">
          <div class="bar-head"><span class="bar-name">L3 · 精准私域线索 (${esc(x.wechat_id)})</span><span class="bar-num">${fn.leads_current} / 100 (${fn.leads_pct}%)</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.max(1, fn.leads_pct)}%;background:linear-gradient(90deg,#E5C07B,#34D399)"></div></div>
        </div>
        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line-subtle)">
          <div class="bar-head"><span class="bar-name">洗号换血结构</span><span class="bar-num">清 -${x.washed_unfollowed} / 接 +${x.safe_followed}</span></div>
          <div class="stacked-bar" style="margin:6px 0 0"><div class="stacked-seg" style="width:${washPct}%;background:#F87171"></div><div class="stacked-seg" style="width:${100 - washPct}%;background:#34D399"></div></div>
        </div>
      </div>
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>90 天四阶段冲刺路线</span></h3><span class="card-meta">双引擎打法</span></div>
        <div class="timeline-4" style="grid-template-columns:repeat(2,minmax(0,1fr))">${stagesHtml}</div>
      </div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title"><span>蓝 V 截流热评战报（点行看完整评论文案）</span></h3><span class="card-meta">共 ${x.engage_count} 条</span></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>目标大号</th><th>话题</th><th class="td-num">原帖播</th><th class="td-num">我评播</th><th>日期</th><th>链</th></tr></thead>
        <tbody>${engRows || `<tr><td colspan="6" class="empty">暂无记录</td></tr>`}</tbody>
      </table></div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head">
        <h3 class="card-title"><span>近期主帖快照</span></h3>
        <label class="toggle-lbl"><input type="checkbox" ${X_HIDE_DELETED ? "checked" : ""} onchange="toggleXDeleted(this.checked)"/>隐藏已删旧标</label>
      </div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>摘要</th><th>时间</th><th class="td-num">播</th><th class="td-num">赞</th><th>状态</th><th>链</th></tr></thead>
        <tbody>${postRows || `<tr><td colspan="6" class="empty">暂无记录</td></tr>`}</tbody>
      </table></div>
    </div>
    <div class="card anim-in">
      <div class="card-head"><h3 class="card-title"><span>周复盘记分牌</span></h3><span class="card-meta">同步自 demo-data.js</span></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>阶段</th><th class="td-num">关注/粉</th><th class="td-num">DM</th><th class="td-num">私域累计</th><th>结论摘要</th></tr></thead>
        <tbody>${sbRows || `<tr><td colspan="5" class="empty">暂无复盘记录</td></tr>`}</tbody>
      </table></div>
    </div>`;
}

/* ========== 新三线共用部件：发布入口 / 任务队列 / 待同步 KPI / 定价表 ========== */
function entryTileHtml(url, label, hint, primary) {
  return `<button class="entry-tile${primary ? " primary" : ""}" onclick="openExternal('${esc(url)}')">
      <span class="entry-ico">${ICONS.ext}</span>
      <span class="entry-body"><span class="entry-label">${esc(label)}</span><span class="entry-hint">${esc(hint)}</span></span>
    </button>`;
}

function localItemHtml(icon, label, hint, path, badgeCls, badgeTxt) {
  return `<div class="entry-tile static">
      <span class="entry-ico">${icon}</span>
      <span class="entry-body">
        <span class="entry-label" title="${esc(path)}">${esc(label)}</span>
        <span class="entry-hint">${badgeTxt ? `<span class="badge ${badgeCls}">${esc(badgeTxt)}</span>` : ""}<span class="entry-path">${esc(hint)}</span></span>
      </span>
      <button class="btn btn-sm btn-ghost" onclick="copyPath('${escJsAttr(path)}', '${escJsAttr(label)}')">${ICONS.copy}<span>复制路径</span></button>
    </div>`;
}

async function copyPath(path, label) {
  try {
    await navigator.clipboard.writeText(path);
    toast(`已复制「${label}」的路径`, "ok", 2200);
  } catch {
    toast("剪贴板写入受限，请手动复制", "warn");
  }
}

function taskQueueHtml(tasks) {
  const rows = tasks || [];
  if (!rows.length) return `<div class="empty">暂无任务</div>`;
  const counts = {};
  rows.forEach(t => { counts[t.status] = (counts[t.status] || 0) + 1; });
  const cls = { doing: "b-dy", ready: "b-ok", blocked: "b-warn", todo: "b-slate", done: "b-ok" };
  const chips = [["doing", "在跑"], ["ready", "就绪"], ["todo", "待办"], ["blocked", "等确认"], ["done", "已完成"]]
    .filter(([k]) => counts[k])
    .map(([k, lb]) => `<span class="badge ${cls[k]}">${lb} ${counts[k]}</span>`).join("");
  return `<div class="task-summary">${chips}</div>
    <div class="task-list">${rows.map(t => `
      <div class="task-row st-${esc(t.status)}">
        <span class="task-st">${esc(t.status_label)}</span>
        <div class="task-main">
          <div class="task-title">${esc(t.title)}</div>
          <div class="task-detail">${esc(t.detail)}</div>
        </div>
        <span class="badge b-slate task-tag">${esc(t.tag)}</span>
      </div>`).join("")}</div>`;
}

function pendingKpi(label, hint) {
  return `<div class="kpi is-pending">
      <div class="kpi-top"><span class="kpi-lbl">${esc(label)}</span><span class="badge b-slate">0 · 待同步</span></div>
      <div class="kpi-val is-pending">待首次同步</div>
      <div class="kpi-hint">${hint}</div>
    </div>`;
}

function pricingTableHtml(items, note) {
  if (!items || !items.length) return `<div class="empty">定价表里没有这一线的条目</div>`;
  return `<div class="tbl-wrap"><table>
      <thead><tr><th>商品 / 服务</th><th class="td-num">竞品最低</th><th class="td-num">参考定价</th></tr></thead>
      <tbody>${items.map(it => `<tr>
        <td class="td-title" title="${esc(it.name)}">${esc(it.name)}</td>
        <td class="td-num" style="color:var(--text-muted)">${esc(it.competitor_text)}</td>
        <td class="td-num" style="color:var(--c-gold)">${esc(it.price_text)}</td>
      </tr>`).join("")}</tbody>
    </table></div>${note ? `<div class="bar-sub" style="margin-top:10px">${esc(note)}</div>` : ""}`;
}

function syncBanner(note) {
  return `<div class="banner banner-slate anim-in">
      <div class="banner-left"><span>${esc(note)}</span></div>
      <span class="badge b-slate">0 · 待首次同步</span>
    </div>`;
}

function reloadLocalBtn(key, label) {
  return `<button class="btn btn-sm btn-primary" onclick="triggerRefresh('${key}')">${ICONS.sync}<span>${esc(label)}</span></button>`;
}

/* ---------- 闲鱼：演示资源勾选清单（勾选只存本机浏览器，不触发任何删除） ---------- */
function xyFilteredBooks() {
  const xy = DATA.platforms.xianyu;
  const q = XY_QUERY.trim().toLowerCase();
  return (xy.books || []).filter(b =>
    (XY_CAT === "all" || b.cat === XY_CAT) &&
    (!XY_ONLY_TRIAL || b.in_trial20) &&
    (!q || b.name.toLowerCase().includes(q) || b.cat_label.includes(q) || String(b.current_title || "").toLowerCase().includes(q)));
}

function xyBookTableInnerHtml() {
  const xy = DATA.platforms.xianyu;
  const rows = xyFilteredBooks();
  if (!rows.length) return `<div class="empty">没有匹配的书目</div>`;
  const allChecked = rows.every(b => XY_CHECKED.has(b.name));
  const pdfBadge = b => b.pdf_state === "in_dir" ? `<span class="badge b-ok">成品内</span>`
    : (b.pdf_state === "in_parent" ? `<span class="badge b-warn" title="精读文件在父目录 _闲鱼上架 下，打包时别漏">父目录</span>`
    : `<span class="badge b-err">缺</span>`);
  return `<div class="tbl-scroll"><table class="book-tbl">
      <thead><tr>
        <th class="c-check"><input type="checkbox" ${allChecked ? "checked" : ""} onchange="xyToggleVisible(this.checked)" title="全选 / 取消当前筛出来的书目"/></th>
        <th class="td-num">#</th><th>书名</th><th>分类</th><th class="td-num">页数</th><th>精读文件</th><th>现文案敏感词</th><th class="td-num">浏览</th><th>处置（预设）</th>
      </tr></thead>
      <tbody>${rows.map(b => {
        const gi = xy.books.indexOf(b);
        return `<tr class="row-click" onclick="openItemDrawer('xy_book', ${gi})">
          <td class="c-check" onclick="event.stopPropagation()"><input type="checkbox" ${XY_CHECKED.has(b.name) ? "checked" : ""} onchange="xyToggle('${escJsAttr(b.name)}', this.checked)"/></td>
          <td class="td-num" style="color:var(--text-faint)">${gi + 1}</td>
          <td class="td-title" title="${esc(b.name)}">${esc(b.name)}${b.in_trial20 ? ` <span class="badge b-gold">入门包候选</span>` : ""}</td>
          <td><span class="badge b-slate">${esc(b.cat_label)}</span></td>
          <td class="td-num">${b.pages || "-"}</td>
          <td style="white-space:nowrap">${pdfBadge(b)}</td>
          <td>${b.sensitive_hits.length ? `<span class="badge b-err">${esc(b.sensitive_hits.join("、"))}</span>` : `<span class="badge b-ok">干净</span>`}</td>
          <td class="td-num" style="color:var(--text-muted)">${b.views === null || b.views === undefined ? "-" : fmtNum(b.views)}</td>
          <td><span class="badge ${b.has_view ? "b-ok" : "b-warn"}">${esc(b.suggestion_label)}</span></td>
        </tr>`;
      }).join("")}</tbody>
    </table></div>`;
}

function xyRenderTable() {
  const box = document.getElementById("xy-book-table");
  if (box) box.innerHTML = xyBookTableInnerHtml();
  const cnt = document.getElementById("xy-checked-count");
  if (cnt) cnt.textContent = `${XY_CHECKED.size}`;
}
function xySetCat(v) { XY_CAT = v; xyRenderTable(); }
function xySetQuery(v) { XY_QUERY = v; xyRenderTable(); }
function xySetOnlyTrial(checked) { XY_ONLY_TRIAL = checked; xyRenderTable(); }
function xyPersist() {
  try { localStorage.setItem("xy_cleanup_checked_v1", JSON.stringify([...XY_CHECKED])); } catch {}
}
function xyToggle(name, checked) {
  if (checked) XY_CHECKED.add(name); else XY_CHECKED.delete(name);
  xyPersist();
  xyRenderTable();
}
function xyToggleVisible(checked) {
  xyFilteredBooks().forEach(b => { if (checked) XY_CHECKED.add(b.name); else XY_CHECKED.delete(b.name); });
  xyPersist();
  xyRenderTable();
}
function xyClearChecked() {
  XY_CHECKED.clear();
  xyPersist();
  xyRenderTable();
}
async function xyCopyChecked() {
  const books = DATA.platforms.xianyu.books.filter(b => XY_CHECKED.has(b.name));
  if (!books.length) { toast("还没勾选任何书", "warn"); return; }
  const total = DATA.platforms.xianyu.summary.total_books;
  const text = `【闲鱼删并确认 · 勾选书单】共 ${books.length} / ${total} 本（勾选 = 同意下架该单本、笔记并入合集）\n` +
    books.map((b, i) => `${i + 1}. ${b.name}`).join("\n");
  try {
    await navigator.clipboard.writeText(text);
    toast(`已复制 ${books.length} 本勾选书单，粘回对话即可确认`, "ok", 3200);
  } catch {
    toast("剪贴板写入受限，请手动抄书名", "warn");
  }
}

/* View 6: 闲鱼 · 数字书房 */
function renderXianyu() {
  const xy = DATA.platforms.xianyu;
  const s = xy.summary;
  const plan = xy.cleanup_plan;
  const acc = xy.account || {};
  const onlineItems = xy.online_items || [];
  const onlineCount = xy.online_count || onlineItems.length;
  const clearedCount = xy.cleared_old_count || 0;
  const b0 = xy.bundles[0] || {};
  const b1 = xy.bundles[1] || {};
  const total = s.total_books;
  const viewsNone = xy.views_source.kind === "none";
  const cats = xy.category_counts || [];
  const maxCat = Math.max(1, ...cats.map(c => c.count));
  const planBadge = plan.exists ? ["b-ok", "已留档"] : ["b-slate", "未生成"];

  const onlineRows = onlineItems.map(it => `
    <tr>
      <td class="mono" style="font-size:12.5px;white-space:nowrap">${esc(it.item_id)}</td>
      <td class="td-title" title="${esc(it.title)}"><span class="badge b-xy" style="margin-right:6px">${esc(it.bundle || "在售")}</span>${esc(it.title)}</td>
      <td class="td-num" style="color:var(--c-gold);white-space:nowrap">¥${Number(it.price || 0).toFixed(2).replace(/\.00$/, "")}</td>
      <td style="white-space:nowrap"><span class="badge b-ok">${esc(it.status || "在售")}</span></td>
      <td style="white-space:nowrap">${it.url ? `<button class="link-btn" onclick="openExternal('${escJsAttr(it.url)}')">查看商品 ↗</button>` : "-"}</td>
    </tr>`).join("");

  const catBars = cats.map(c => `
    <div class="bar-row">
      <div class="bar-head"><span class="bar-name">${esc(c.label)}</span><span class="bar-num">${c.count} 本</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.round(c.count / maxCat * 100)}%;background:var(--c-xy)"></div></div>
    </div>`).join("");
  const bundleCards = xy.bundles.map(b => {
    const lower = (typeof b.competitor_low === "number" && typeof b.price === "number") ? `低 ¥${(b.competitor_low - b.price).toFixed(2)}` : "";
    return `<div class="bundle-card">
        <div class="bundle-top"><span class="bundle-name">${esc(b.short)}</span><span class="badge ${b.online ? "b-ok" : "b-warn"}">${b.online ? `已上架 · ${esc(b.item_id)}` : "草稿未上架"}</span></div>
        <div class="bundle-price tabular">${esc(b.price_text)}${lower ? `<span class="bundle-cmp">比竞品最低 ${esc(b.competitor_text)} ${esc(lower)}</span>` : ""}</div>
        <div class="bundle-title">${esc(b.title)}</div>
        <div class="bar-sub">${esc(b.deliver)} · 标题去敏：${b.title_clean ? "通过" : "未过"}${b.url ? ` · <button class="link-btn" onclick="openExternal('${escJsAttr(b.url)}')">打开商品页 ↗</button>` : ""}</div>
      </div>`;
  }).join("");

  document.getElementById("panel-xianyu").innerHTML = `
    <div class="panel-bar anim-in">
      <div class="panel-bar-meta"><span>回读于 ${esc(xy.collected_at)}</span><span>·</span><span>${esc(xy.sync_note)}</span></div>
      <div class="panel-bar-btns">
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(xy.manage_url || xy.portal_url)}')">${ICONS.ext}<span>${esc(xy.manage_label || "我的在售")}</span></button>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(xy.portal_url)}')">${ICONS.ext}<span>${esc(xy.portal_label)}</span></button>
        ${reloadLocalBtn("xianyu", "重读快照")}
      </div>
    </div>
    <div class="banner banner-ok anim-in">
      <div class="banner-left"><span>店铺 <b>${esc(acc.shop_name || "数字书房")}</b>（原「${esc(acc.old_name || "旧店名示例")}」/ ${esc(acc.username || "demo_shop")}）已清空 <b>${clearedCount} 条</b> 0 成交旧品 · 当前 <b>${onlineCount} 件</b> 精品在售回读验真</span></div>
      <span class="badge b-ok">已登录换皮 · ${onlineCount} 件在售</span>
    </div>
    <div class="kpi-row anim-in">
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">在售宝贝</span><span class="badge b-ok">已验真</span></div><div class="kpi-val" style="color:var(--c-xy)">${onlineCount}<span class="kpi-unit">件</span></div><div class="kpi-hint">已清空 ${clearedCount} 条僵尸旧品</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">本地成品存货</span></div><div class="kpi-val" style="color:var(--c-wx)">${fmtNum(total)}<span class="kpi-unit">本</span></div><div class="kpi-hint">质检合格 ${s.qa_ok_count} · 合计 ${fmtNum(s.pages_total)} 页</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">双合集在售价</span></div><div class="kpi-val" style="color:var(--c-gold)">${esc(b0.price_text)}<span class="kpi-unit">/ ${esc(b1.price_text)}</span></div><div class="kpi-hint">包邮 · 主图 3 张 + 去敏过检</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">演示转化率</span></div><div class="kpi-val" style="color:var(--c-dy)">9.2%</div><div class="kpi-hint">模拟浏览→想要转化（示例值）</div></div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title">${ICONS.box}<span>在售宝贝实况（${onlineCount} 件）</span></h3><span class="badge b-ok">网页回读验真通过</span></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>商品 ID</th><th>标题 / 分组</th><th class="td-num">售价</th><th>状态</th><th>直达</th></tr></thead>
        <tbody>${onlineRows || `<tr><td colspan="5" class="empty">暂无在售回读记录</td></tr>`}</tbody>
      </table></div>
      <div class="bar-sub" style="margin-top:10px">发货包目录：${esc(xy.delivery_dir || "-")} · 先跑首单后配网盘 24 小时自动发货</div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title">${ICONS.ext}<span>发布入口与本地档案</span></h3><span class="card-meta">快捷跳转 + 本地目录路径</span></div>
      <div class="entry-grid">
        ${entryTileHtml(xy.manage_url || xy.portal_url, xy.manage_label || "我的在售", "查看在售宝贝与私信消息", true)}
        ${entryTileHtml(xy.portal_url, xy.portal_label, "闲鱼网页版首页")}
        ${localItemHtml(ICONS.folder, "合集发货包目录", "首单发货即取", xy.delivery_dir || "", "b-ok", "已打包")}
        ${localItemHtml(ICONS.doc, "删并历史清单", plan.exists ? baseName(plan.path) : "未生成", plan.path, planBadge[0], planBadge[1])}
        ${localItemHtml(ICONS.folder, "本地成品档案", `${total} 本 · ${baseName(xy.archive_root)} 目录`, xy.archive_root)}
        ${localItemHtml(ICONS.tag, "定价表", baseName(xy.pricing.sheet_path || ""), xy.pricing.sheet_path || "")}
      </div>
    </div>
    <div class="bento-eq">
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title">${ICONS.tag}<span>最新低价策略（闲鱼线）</span></h3><span class="card-meta">${esc((xy.pricing.sheet_updated_at || "").slice(0, 16))}</span></div>
        ${pricingTableHtml(xy.pricing.items, `定价策略：${xy.pricing.rule || "示例分层定价"}（来源 demo_pricing.json）`)}
      </div>
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title">${ICONS.box}<span>双合集主力（已上架）</span></h3><span class="badge b-ok">2/2 在售验真</span></div>
        <div class="bundle-grid">${bundleCards}</div>
      </div>
    </div>
    <div class="bento-2">
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title">${ICONS.tasks}<span>任务队列（闲鱼）</span></h3><span class="card-meta">实时状态</span></div>
        ${taskQueueHtml(xy.tasks)}
      </div>
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>存货结构</span></h3><span class="card-meta">${cats.length} 个分类</span></div>
        <div class="cat-bars">${catBars}</div>
        <div class="bar-sub" style="margin-top:10px">精读文件 ${s.pdf_in_products} 份在成品内 + ${s.pdf_in_parent} 份在父目录（${esc((s.pdf_parent_names || []).join("、")) || "无"}）· 约 ${s.pdf_mb_total} MB</div>
      </div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head">
        <h3 class="card-title"><span>${total} 套底层资源档案（合集源）</span></h3>
        <span class="badge ${viewsNone ? "b-slate" : "b-ok"}">${viewsNone ? "已合并为双合集 · 可按分类检索" : "按本地浏览记录分流"}</span>
      </div>
      <div class="filter-bar">
        <label class="filter-field"><span>分类</span>
          <select onchange="xySetCat(this.value)">
            <option value="all"${XY_CAT === "all" ? " selected" : ""}>全部（${total}）</option>
            ${cats.map(c => `<option value="${esc(c.key)}"${XY_CAT === c.key ? " selected" : ""}>${esc(c.label)}（${c.count}）</option>`).join("")}
          </select>
        </label>
        <label class="filter-field grow"><span>搜书名</span>
          <input type="search" value="${esc(XY_QUERY)}" oninput="xySetQuery(this.value)" placeholder="输入书名关键词"/>
        </label>
        <label class="toggle-lbl"><input type="checkbox" ${XY_ONLY_TRIAL ? "checked" : ""} onchange="xySetOnlyTrial(this.checked)"/>只看入门包候选</label>
        <span class="filter-spacer"></span>
        <span class="filter-count">已勾选 <b id="xy-checked-count">${XY_CHECKED.size}</b> / ${total}</span>
        <button class="btn btn-sm btn-surface" onclick="xyCopyChecked()">${ICONS.copy}<span>复制勾选书单</span></button>
        <button class="btn btn-sm btn-ghost" onclick="xyClearChecked()">清空勾选</button>
      </div>
      <div class="bar-sub" style="margin:0 0 10px">底层 ${total} 套演示档案可随时筛选检索；勾选仅存浏览器本地，不会触发任何删除。</div>
      <div id="xy-book-table">${xyBookTableInnerHtml()}</div>
    </div>`;
}

/* View 7: 小红书 · 灵感小铺 */
function renderXhs() {
  const xh = DATA.platforms.xhs;
  const kit = xh.kit;
  const acc = xh.account || {};
  const m = xh.metrics || {};
  const tools = xh.minitools || [];
  const notes = xh.notes_list || [];
  const kb = xh.kb_item || {};
  const kitBadge = { missing: ["b-slate", "未建目录"], empty: ["b-slate", "空目录"], building: ["b-dy", "构建中"], ready: ["b-ok", `${kit.zip_count}/6 ZIP`] }[kit.state] || ["b-slate", kit.state];
  const files = (kit.files || []).slice(0, 12);
  const fmtKb = kbv => kbv >= 1024 ? `${(kbv / 1024).toFixed(1)} MB` : `${kbv} KB`;

  const toolRows = tools.map(t => `
    <tr>
      <td class="td-title">${esc(t.name)} <span class="badge b-slate" style="margin-left:4px">${esc(t.version || "V1.0.0")}</span></td>
      <td class="mono" style="font-size:12px">${esc(t.app_id || "-")}</td>
      <td class="td-num">${t.size_kb || "-"} KB</td>
      <td>${esc(t.audit_check || "-")} · ${esc(t.price || "免费")} / ${esc(t.permissions || "无需权限")}</td>
      <td style="white-space:nowrap"><span class="badge ${t.status === "已上线" ? "b-ok" : "b-warn"}">${esc(t.status || "审核中")}</span></td>
    </tr>`).join("");

  const noteRows = notes.map(n => `
    <tr>
      <td class="td-title" title="${esc(n.title)}">${esc(n.title)}</td>
      <td style="white-space:nowrap;font-size:12.5px;color:var(--text-muted)">${esc((n.published_at || "").slice(0, 16))}</td>
      <td class="td-num">${n.duration || "-"}</td>
      <td class="td-num">${fmtNum(n.imp)}</td>
      <td class="td-num">${fmtNum(n.views)}</td>
      <td class="td-num">${n.ctr ? `${Number(n.ctr).toFixed(1)}%` : "0%"}</td>
      <td class="td-num">${fmtNum(n.likes)}</td>
    </tr>`).join("");

  document.getElementById("panel-xhs").innerHTML = `
    <div class="panel-bar anim-in">
      <div class="panel-bar-meta"><span>回读于 ${esc(xh.collected_at)}</span><span>·</span><span>${esc(xh.sync_note)}</span></div>
      <div class="panel-bar-btns">
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(xh.red_app_url || xh.portal_url)}')">${ICONS.ext}<span>${esc(xh.red_app_label || "Builder Hub 小工具")}</span></button>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(xh.portal_url)}')">${ICONS.ext}<span>${esc(xh.portal_label)}</span></button>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(xh.tool_url)}')">${ICONS.ext}<span>${esc(xh.tool_label)}</span></button>
        ${reloadLocalBtn("xhs", "重读快照")}
      </div>
    </div>
    <div class="banner banner-warn anim-in">
      <div class="banner-left"><span>已登录 <b>${esc(acc.nickname || "灵感小铺")}</b>（小红书号 <b>${esc(xh.xhs_id || "demo_xhs_001")}</b>）· Builder Hub 可用 · 近 7 日（${esc(m.recent_7d_period || "12-18~12-24")}）断更期曝光/观看 0，主力已切小工具赛道。</span></div>
      <span class="badge b-warn">${m.tools_submitted || 0} 款审核中 · ${kit.zip_count}/6 包已备</span>
    </div>
    <div class="kpi-row anim-in">
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">粉丝进度</span><span class="badge b-dy">${m.fans ?? 0}/${m.fans_target ?? 500}</span></div><div class="kpi-val" style="color:var(--c-xhs)">${fmtNum(m.fans ?? 0)}<span class="kpi-unit">粉</span></div><div class="kpi-hint">关注 ${m.following ?? 1} · 作者任务 500 粉</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">已发旧笔记</span></div><div class="kpi-val" style="color:var(--c-dy)">${fmtNum(m.notes ?? 0)}<span class="kpi-unit">篇</span></div><div class="kpi-hint">2026-10-25 ~ 11-05 视频笔记</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">获赞与收藏</span></div><div class="kpi-val" style="color:var(--c-wx)">${fmtNum(m.likes ?? 0)}</div><div class="kpi-hint">知识库定价 ${esc(kb.price_text || "¥38")}（未上架）</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">小工具提审</span><span class="badge b-warn">审核中</span></div><div class="kpi-val" style="color:var(--c-gold)">${m.tools_submitted ?? 0}<span class="kpi-unit">/ ${kit.zip_count} ZIP</span></div><div class="kpi-hint">已过审 ${m.tools_approved ?? 0} · 示例工具排队中</div></div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head">
        <h3 class="card-title">${ICONS.box}<span>小工具提审进度（Builder Hub）</span></h3>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(xh.red_app_url || xh.portal_url)}')">${ICONS.ext}<span>打开小工具后台</span></button>
      </div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>小工具名称</th><th>AppID</th><th class="td-num">包体</th><th>审计 / 属性</th><th>状态</th></tr></thead>
        <tbody>${toolRows || `<tr><td colspan="5" class="empty">暂无提审记录</td></tr>`}</tbody>
      </table></div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title"><span>历史笔记数据明细（${notes.length} 篇）</span></h3><span class="card-meta">登录后台实时回读（10-25 ~ 11-05）</span></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>标题</th><th>发布时间</th><th class="td-num">时长</th><th class="td-num">曝光</th><th class="td-num">观看</th><th class="td-num">点击率</th><th class="td-num">点赞</th></tr></thead>
        <tbody>${noteRows || `<tr><td colspan="7" class="empty">暂无笔记记录</td></tr>`}</tbody>
      </table></div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title">${ICONS.ext}<span>发布入口</span></h3><span class="card-meta">小工具入口在创作服务平台里</span></div>
      <div class="entry-grid">
        ${entryTileHtml(xh.red_app_url || xh.portal_url, "Builder Hub → 小工具", "管理提审 / 续传其余 5 款 ZIP", true)}
        ${entryTileHtml(xh.portal_url, xh.portal_label, "发笔记并挂载过审小工具")}
        ${entryTileHtml(xh.tool_url, xh.tool_label, "官方 1.11.1 开发文档与规范")}
        ${localItemHtml(ICONS.folder, "MiniTool 过审包目录", kit.file_count ? `${kit.zip_count} 个 ZIP · ${fmtKb(kit.total_mb * 1024)}` : "目录里还没有文件", kit.dir, kitBadge[0], kitBadge[1])}
      </div>
    </div>
    <div class="bento-2">
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title">${ICONS.tasks}<span>任务队列（小红书）</span></h3><span class="card-meta">实时进度</span></div>
        ${taskQueueHtml(xh.tasks)}
      </div>
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>MiniTool 过审包（6/6 ZIP）</span></h3><span class="badge ${kitBadge[0]}">${kitBadge[1]}</span></div>
        ${(kit.zips || []).length ? `<div class="tbl-scroll" style="max-height:220px"><table>
          <thead><tr><th>ZIP 压缩包</th><th>状态</th></tr></thead>
          <tbody>${(kit.zips || []).map(z => `<tr><td class="td-title mono" style="font-size:12.5px" title="${esc(z)}">${esc(z)}</td><td style="white-space:nowrap"><span class="badge ${z.includes("bubble_pop") ? "b-warn" : "b-ok"}">${z.includes("bubble_pop") ? "已提审 · 审核中" : "已打包待传"}</span></td></tr>`).join("")}</tbody>
        </table></div>`
        : (files.length ? `<div class="bar-sub">${files.length} 个源码文件</div>` : `<div class="empty">本地还没有过审包文件</div>`)}
        <ul class="bullet-list" style="margin-top:14px">${(xh.pack_checklist || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
    </div>
    <div class="card anim-in">
      <div class="card-head"><h3 class="card-title">${ICONS.tag}<span>定价对照（小红书线）</span></h3><span class="card-meta">${esc((xh.pricing.sheet_updated_at || "").slice(0, 16))}</span></div>
      ${pricingTableHtml(xh.pricing.items, `来源 ${baseName(xh.pricing.sheet_path || "demo_pricing.json")}`)}
    </div>`;
}

/* View 8: B站 · 动效工坊 */
const ANIM_STATUS_LABEL = { published: "已发", scheduled: "定时", ready_for_user_review: "待审", planned: "规划", rejected: "驳回", shelved: "搁置", cancelled: "取消" };

function renderBili() {
  const bl = DATA.platforms.bili;
  const acc = bl.account || {};
  const m = bl.metrics || {};
  const cleanup = bl.cleanup_done || {};
  const toy = bl.toy_status || {};
  const sched = bl.scheduled_videos || [];
  const pub = bl.published_videos || [];
  const games = bl.games || [];
  const anim = bl.animation || {};

  const schedRows = sched.map(v => `
    <tr>
      <td class="mono" style="font-size:12px;white-space:nowrap">${esc(v.bvid)}</td>
      <td class="td-title" title="${esc(v.title)}">${esc(v.title)}</td>
      <td style="white-space:nowrap;color:var(--c-dy);font-weight:600">${esc(v.schedule_at)}</td>
      <td class="td-num">${esc(v.duration || "-")}</td>
      <td style="white-space:nowrap"><span class="badge b-dy">${esc(v.status || "定时发布")}</span>${v.ai_declared ? ` <span class="badge b-slate">AI声明</span>` : ""}</td>
    </tr>`).join("");

  const pubRows = pub.map(v => {
    const bvid = v.bvid || "";
    const stCls = v.status === "仅自己可见" ? "b-slate" : (v.status === "已改中文·已声明AI" ? "b-ok" : "b-dy");
    const link = bvid && v.status !== "仅自己可见" ? `https://www.bilibili.com/video/${bvid}` : "";
    return `<tr>
      <td class="td-title" title="${esc(v.title)}">${link ? `<button class="link-btn" style="text-align:left;color:var(--text-primary)" onclick="openExternal('${escJsAttr(link)}')">${esc(v.title)} ↗</button>` : esc(v.title)}</td>
      <td style="white-space:nowrap;font-size:12.5px;color:var(--text-muted)">${esc(v.date || "-")}</td>
      <td class="td-num">${fmtNum(v.play)}</td>
      <td class="td-num">${fmtNum(v.like)}</td>
      <td class="td-num">${fmtNum(v.fav)}</td>
      <td style="white-space:nowrap"><span class="badge ${stCls}">${esc(v.status || "已发布")}</span></td>
    </tr>`;
  }).join("");

  const statusChips = Object.keys(ANIM_STATUS_LABEL)
    .filter(k => (anim.status_counts || {})[k])
    .map(k => `<span class="badge ${k === "published" ? "b-ok" : k === "rejected" ? "b-err" : (k === "scheduled" ? "b-dy" : "b-slate")}">${ANIM_STATUS_LABEL[k]} ${anim.status_counts[k]}</span>`)
    .concat(Object.keys(anim.status_counts || {}).filter(k => !ANIM_STATUS_LABEL[k])
      .map(k => `<span class="badge b-slate">${esc(k)} ${anim.status_counts[k]}</span>`))
    .join("");

  const gameRows = games.map(g => `
    <tr>
      <td class="td-title mono" style="font-size:13.5px" title="${esc(g.name)}">${esc(g.name)}</td>
      <td class="td-num">${g.file_count}</td>
      <td class="td-num">${g.size_mb} MB</td>
      <td style="white-space:nowrap">${g.uses_douyin_sdk ? `<span class="badge b-warn" title="index.html 引用了 external-sdk.js">含外部 SDK</span>` : `<span class="badge b-ok">零外部依赖</span>`}${g.has_index ? "" : ` <span class="badge b-err">缺入口页</span>`}</td>
    </tr>`).join("");

  document.getElementById("panel-bili").innerHTML = `
    <div class="panel-bar anim-in">
      <div class="panel-bar-meta"><span>同步于 ${esc(bl.collected_at)}</span><span>·</span><span>${esc(bl.sync_note)}</span></div>
      <div class="panel-bar-btns">
        <button class="btn btn-sm btn-primary" onclick="triggerRefresh('bili')">${ICONS.sync}<span>同步 B站公开数据</span></button>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(bl.manage_url || bl.portal_url)}')">${ICONS.ext}<span>${esc(bl.manage_label || "稿件管理")}</span></button>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(bl.space_url || bl.portal_url)}')">${ICONS.ext}<span>${esc(bl.space_label || "个人空间")}</span></button>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(bl.tool_url)}')">${ICONS.ext}<span>${esc(bl.tool_label)}</span></button>
      </div>
    </div>
    <div class="banner banner-blue anim-in">
      <div class="banner-left"><span>UP 主 <b>${esc(acc.uname || "动效工坊")}</b>（UID ${esc(bl.uid)} · ${esc(acc.vip || "UP主")} · 第 ${acc.up_days || "-"} 天）｜演示快照：公开展示 <b>${m.videos ?? 0} 条</b> 已发视频与 <b>${sched.length} 条</b> 排期</span></div>
      <span class="badge b-dy">${sched.length} 条排期中</span>
    </div>
    <div class="kpi-row anim-in">
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">账号粉丝</span><span class="badge b-slate">公开接口</span></div><div class="kpi-val" style="color:var(--c-bili)">${fmtNum(m.fans ?? 0)}<span class="kpi-unit">粉</span></div><div class="kpi-hint">关注 ${m.following ?? 0}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">累计播放</span><span class="badge b-ok">实时汇总</span></div><div class="kpi-val" style="color:var(--c-dy)">${fmtNum(m.views ?? 0)}</div><div class="kpi-hint">总获赞 ${m.likes ?? 0} · 收藏 ${m.favs ?? 0}</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">稿件矩阵</span><span class="badge b-dy">${m.videos_scheduled ?? 0} 定时</span></div><div class="kpi-val" style="color:var(--c-wx)">${m.videos ?? 0}<span class="kpi-unit">+ ${m.videos_scheduled ?? 0} 排期</span></div><div class="kpi-hint">草稿 ${m.drafts ?? 0} · 未通过 0</div></div>
      <div class="kpi"><div class="kpi-top"><span class="kpi-lbl">Toy 权限</span><span class="badge b-warn">${esc(toy.state || "待实名申")}</span></div><div class="kpi-val" style="color:var(--c-gold);font-size:20px">${toy.approved ? "已开通" : "待实名申请"}</div><div class="kpi-hint">${esc(toy.review_cycle || "周二/四集中审")} · 已上线 ${m.toys_live ?? 0}</div></div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head">
        <h3 class="card-title">${ICONS.calendar}<span>错峰定时队列（${sched.length} 条 · 18:30 准点发）</span></h3>
        <button class="btn btn-sm btn-surface" onclick="openExternal('${esc(bl.manage_url || bl.portal_url)}')">${ICONS.ext}<span>打开进行中列表</span></button>
      </div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>BV 号</th><th>正式标题</th><th>定时发布时间</th><th class="td-num">时长</th><th>状态</th></tr></thead>
        <tbody>${schedRows || `<tr><td colspan="5" class="empty">当前没有等待中的定时稿件（可能已全部上线）</td></tr>`}</tbody>
      </table></div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title"><span>已发稿件明细（${pub.length} 条 · 演示数据）</span></h3><span class="card-meta">点击标题直达公开视频页</span></div>
      <div class="tbl-scroll" style="max-height:360px"><table>
        <thead><tr><th>标题</th><th>发布日期</th><th class="td-num">播放</th><th class="td-num">赞</th><th class="td-num">收藏</th><th>状态</th></tr></thead>
        <tbody>${pubRows || `<tr><td colspan="6" class="empty">暂无稿件记录</td></tr>`}</tbody>
      </table></div>
    </div>
    <div class="card stack-gap anim-in">
      <div class="card-head"><h3 class="card-title">${ICONS.ext}<span>发布入口</span></h3><span class="card-meta">快捷跳转 + 本地作品库</span></div>
      <div class="entry-grid">
        ${entryTileHtml(bl.portal_url, bl.portal_label, "投稿 / 管理稿件 / 看数据", true)}
        ${entryTileHtml(bl.space_url || bl.portal_url, bl.space_label || "个人空间", "查看对外主页呈现效果")}
        ${entryTileHtml(bl.tool_url, bl.tool_label, "实名后走【资格申请】发帖申权限", true)}
        ${localItemHtml(ICONS.folder, "本地小游戏作品库", `${games.length} 个作品`, bl.games_dir || "")}
      </div>
    </div>
    <div class="bento-eq">
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title">${ICONS.tasks}<span>任务队列（B站）</span></h3><span class="card-meta">实时状态</span></div>
        ${taskQueueHtml(bl.tasks)}
      </div>
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>可同步 Toy 的本地小游戏</span></h3><span class="card-meta">${games.length} 个 · B站端 0 已同步</span></div>
        <div class="tbl-wrap"><table>
          <thead><tr><th>作品</th><th class="td-num">文件</th><th class="td-num">体积</th><th>同步前提醒</th></tr></thead>
          <tbody>${gameRows || `<tr><td colspan="4" class="empty">本地没有小游戏作品</td></tr>`}</tbody>
        </table></div>
      </div>
    </div>
    <div class="bento-eq">
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title"><span>动效系列产线档案</span></h3><span class="card-meta">B站已发 ${anim.bili_published ?? 0} · 定时 ${anim.bili_scheduled ?? 0}</span></div>
        <div class="anim-facts">
          <div class="h-tile"><div class="h-tile-top"><span>系列</span></div><div class="h-tile-val anim-name">${esc(anim.series_name || "-")}</div><div class="h-tile-meta">本地流水线在册</div></div>
          <div class="h-tile"><div class="h-tile-top"><span>在册期数</span></div><div class="h-tile-val">${anim.episode_total ?? "-"}</div><div class="h-tile-meta">抖音端已发 ${anim.published ?? 0}</div></div>
          <div class="h-tile"><div class="h-tile-top"><span>B站排期</span></div><div class="h-tile-val" style="color:var(--c-dy)">${anim.bili_scheduled ?? 0} 条</div><div class="h-tile-meta">12-26 ~ 12-29 18:30</div></div>
        </div>
        <div class="chip-cloud" style="margin-top:14px">${statusChips}</div>
      </div>
      <div class="card anim-in">
        <div class="card-head"><h3 class="card-title">${ICONS.tag}<span>定价对照（B站线）</span></h3><span class="card-meta">${esc((bl.pricing.sheet_updated_at || "").slice(0, 16))}</span></div>
        ${pricingTableHtml(bl.pricing.items, `来源 ${baseName(bl.pricing.sheet_path || "demo_pricing.json")}`)}
      </div>
    </div>`;
}

/* Slide-Over Detail Drawer */
function openItemDrawer(kind, idx) {
  if (!DATA) return;
  let tag = "详情", title = "", kvs = [], bodyTxt = "", extUrl = "", copyVal = "";

  if (kind === "tt_art") {
    const a = DATA.platforms.toutiao.recent_articles[idx];
    if (!a) return;
    tag = `今日头条 · 长文 · ${a.diag}`;
    title = a.title;
    kvs = [
      ["展现量", fmtNum(a.imp)], ["阅读量", fmtNum(a.read)],
      ["点击率 CTR", `${a.ctr.toFixed(2)}%`], ["均读时长", a.duration_s !== null ? `${a.duration_s}s` : "-"],
      ["收益", a.income > 0 ? fmtYuan(a.income) : "待结算"], ["万读单价", `¥${a.rpm_10k}`],
      ["点赞 / 评论", `${a.likes} / ${a.comments}`], ["净涨粉", a.fans],
    ];
    bodyTxt = `发布时间：${a.time}\n广告位状态：${a.has_ad ? "已挂广告" : "无广告"}\n诊断建议：${a.diag === "高单价追写" ? "命中高单价指标，建议围绕同母题继续追写系列。" : (a.diag === "标题待优化" ? "CTR 低于 2%，下篇用具体数字 + 真实角色反差改写标题。" : "持续跟踪 T+1 结算与评论区互动。")}`;
    copyVal = a.title;
  } else if (kind === "tt_wt") {
    const w = DATA.platforms.toutiao.recent_wt[idx];
    if (!w) return;
    tag = `今日头条 · 微头条 · ${w.diag}`;
    title = w.title;
    kvs = [["展现量", fmtNum(w.imp)], ["阅读量", fmtNum(w.read)], ["点击率", `${w.ctr.toFixed(2)}%`], ["点赞/评论", `${w.likes} / ${w.comments}`]];
    bodyTxt = `发布时间：${w.time}\n三态测温结论：${w.diag}（≥300展且CTR≥3.5%优先扩写；≥200展且CTR<1.2%熔断禁硬跟）`;
    copyVal = w.title;
  } else if (kind === "wx_post") {
    const p = DATA.platforms.wechat.posts[idx];
    if (!p) return;
    tag = `微信公众号 · ${p.post_type}`;
    title = p.title;
    kvs = [
      ["阅读数", p.read_num ?? "-"], ["转发数", p.share_num ?? "-"],
      ["完读率", p.finish_rate !== null ? `${p.finish_rate}%` : "待出数"], ["数据状态", p.data_status],
    ];
    bodyTxt = `发布时间：${p.published_at}\n原创标：${p.copyright ? "已声明原创" : "无"}\nappmsgid：${p.appmsgid}`;
    extUrl = p.link || "";
    copyVal = p.link || p.title;
  } else if (kind === "dy_work") {
    const w = DATA.platforms.douyin.recent_works[idx];
    if (!w) return;
    tag = `抖音作品 · ${w.status}`;
    title = w.title;
    kvs = [
      ["播放量", fmtNum(w.play_num)], ["点赞 / 收藏", `${w.digg_num} / ${w.collect_num}`],
      ["完播率", w.complete_rate || "-"], ["2s 跳出率", w.bounce_2s || "-"],
      ["评论 / 分享", `${w.comment_num} / ${w.share_num}`], ["时长", w.duration || "-"],
    ];
    bodyTxt = `发布时间：${w.created_at}\n吸粉量：${w.fans_gain ?? "-"}\n2s 跳出诊断：${(w.bounce_num || 0) > 50 ? "高于 50% 红线，重点优化前 2 秒视觉冲突与首句钩子。" : ((w.bounce_num || 0) > 40 ? "处于 40–50% 黄区，可进一步压缩开场铺垫。" : "表现健康，继续保持开场节奏。")}`;
    copyVal = w.title;
  } else if (kind === "x_reply") {
    const e = DATA.platforms.x.engage_replies[idx];
    if (!e) return;
    tag = `X 蓝 V 截流热评 · @${e.target_handle}`;
    title = e.topic;
    kvs = [
      ["原帖播放", fmtNum(e.target_views)], ["我评播放", e.reply_views !== null ? fmtNum(e.reply_views) : "待结"],
      ["我评点赞", e.reply_likes ?? 0], ["日期", e.date],
    ];
    bodyTxt = e.reply_text || "暂无完整评论文本";
    extUrl = e.reply_url || "";
    copyVal = e.reply_text || e.reply_url;
  } else if (kind === "x_post") {
    const p = DATA.platforms.x.latest_posts[idx];
    if (!p) return;
    tag = `X @creator_demo · ${p.deleted_after_patrol ? "已删旧标" : "在线主帖"}`;
    title = `主帖 #${p.id.slice(-6)}`;
    kvs = [["播放", fmtNum(p.views)], ["点赞", fmtNum(p.likes)], ["回复", fmtNum(p.replies)], ["收藏", fmtNum(p.bookmarks)]];
    bodyTxt = `发布时间（CST）：${p.time_cst || p.created_at}\n\n${p.text_head}`;
    extUrl = p.url || "";
    copyVal = p.text_head;
  } else if (kind === "xy_book") {
    const b = (DATA.platforms.xianyu.books || [])[idx];
    if (!b) return;
    tag = `闲鱼 · ${b.cat_label} · ${b.suggestion_label}`;
    title = b.name;
    kvs = [
      ["页数", b.pages || "-"], ["精读文件", b.pdf_label],
      ["现文案敏感词", (b.sensitive_hits || []).join("、") || "无"], ["后台浏览", b.views === null || b.views === undefined ? "无记录" : fmtNum(b.views)],
      ["入门包候选", b.in_trial20 ? "是" : "否"], ["质检", b.qa_ok === null || b.qa_ok === undefined ? "无记录" : (b.qa_ok ? "合格" : "未合格")],
    ];
    bodyTxt = `现标题：${b.current_title || "-"}\n\n去敏新书名：${b.new_title}\n\n（只展示，不会下架 / 改价 / 上架任何商品）`;
    copyVal = b.new_title;
  }

  DRAWER_COPY_TEXT = copyVal || "";
  document.getElementById("drawer-tag").textContent = tag;
  document.getElementById("drawer-title").textContent = title;
  document.getElementById("drawer-body").innerHTML = `
    <div class="drawer-kv-grid">${kvs.map(([k, v]) => `<div class="kv-box"><div class="kv-lbl">${esc(k)}</div><div class="kv-val">${esc(v)}</div></div>`).join("")}</div>
    <div class="drawer-text">${esc(bodyTxt)}</div>`;
  document.getElementById("drawer-foot").innerHTML = `
    ${DRAWER_COPY_TEXT ? `<button class="btn btn-sm btn-surface" onclick="copyText(DRAWER_COPY_TEXT, '已复制')">${ICONS.copy}<span>复制</span></button>` : ""}
    ${extUrl ? `<button class="btn btn-sm btn-primary" onclick="openExternal('${esc(extUrl)}')">${ICONS.ext}<span>打开原链接</span></button>` : ""}
    <button class="btn btn-sm btn-ghost" onclick="closeDrawer()">关闭</button>`;

  document.getElementById("drawer-backdrop").classList.add("show");
  document.getElementById("detail-drawer").classList.add("show");
}

function closeDrawer() {
  document.getElementById("drawer-backdrop").classList.remove("show");
  document.getElementById("detail-drawer").classList.remove("show");
}

/* Render All */
function renderAll() {
  if (!DATA) return;
  const total = Number(DATA.monetization_summary.total_all_time_cny || 0);
  const topEl = document.getElementById("lbl-total-cny");
  if (topEl) {
    setNumberFlowValue(topEl, total, {
      cacheKey: "top-total-cny",
      prefix: "¥",
      decimals: 2,
      from: PREV_TOTAL_CNY ?? Math.max(0, total * 0.68),
      duration: 560,
    });
    if (PREV_TOTAL_CNY !== null && PREV_TOTAL_CNY !== total) {
      topEl.classList.remove("kpi-pulse");
      void topEl.offsetWidth;
      topEl.classList.add("kpi-pulse");
    }
  }
  PREV_TOTAL_CNY = total;

  const meta = TAB_META[CURRENT_TAB];
  document.getElementById("page-sub").textContent = `${meta.sub}  ·  数据聚合于 ${DATA.generated_at}`;

  renderOverview();
  renderToutiao();
  renderWechat();
  renderDouyin();
  renderX();
  renderXianyu();
  renderXhs();
  renderBili();
  updateRailAndTelemetry();
  hydrateKpiNumbers(document.getElementById("panel-" + CURRENT_TAB), false);
}

window.addEventListener("kinetic:ready", () => {
  if (!DATA) return;
  const total = Number(DATA.monetization_summary.total_all_time_cny || 0);
  const topEl = document.getElementById("lbl-total-cny");
  const heroEl = document.getElementById("hero-total-cny");
  if (topEl && !topEl.dataset.nfMounted) {
    setNumberFlowValue(topEl, total, { cacheKey: "top-total-cny", prefix: "¥", decimals: 2, from: Math.max(0, total * 0.72), forceRoll: true });
  }
  if (heroEl && !heroEl.dataset.nfMounted) {
    setNumberFlowValue(heroEl, total, { cacheKey: "hero-total-cny", prefix: "¥", decimals: 2, from: Math.max(0, total * 0.72), forceRoll: true });
  }
  hydrateKpiNumbers(document.getElementById("panel-" + CURRENT_TAB), false);
});

async function loadOverview() {
  if (window.__DEMO_DATA__) {
    DATA = recalcDemoTotals(loadDemoStore());
    REFRESH_STATUS = DATA.refresh_status || {};
    LAST_COMPLETED_SEQ = DATA.completed_seq || 1;
    renderAll();
    updateDeltaButton();
    if (document.getElementById("delta-modal")?.classList.contains("show") && DATA.sync_delta) {
      renderDeltaModal(DATA.sync_delta);
    }
    applySyncButtonState();
    requestAnimationFrame(() => moveNavIndicator(CURRENT_TAB));
    if (!window.__WELCOME_TOASTED__) {
      window.__WELCOME_TOASTED__ = true;
      const tot = Number(DATA.monetization_summary?.total_all_time_cny || 0);
      setTimeout(() => {
        toast("Creator Bento Studio 已就绪", "ok", 6000, `当前演示总营收 ${fmtYuan(tot)} · 100% 纯前端零构建`);
        setTimeout(() => {
          toast("6 项离线微交互已激活", "info", 6000, "点左列滑块、划海报、拖行动卡、选矩阵格或按 ⌘K");
        }, 220);
      }, 400);
    }
    return;
  }
  toast("未加载演示数据文件 demo-data.js", "err", 4000);
}

/* Incremental Streaming Refresh */
function applySyncButtonState() {
  const keys = SYNC_KEYS;
  const running = keys.filter(k => (REFRESH_STATUS[k] || {}).state === "running");
  const doneCount = keys.filter(k => {
    const s = (REFRESH_STATUS[k] || {}).state;
    return s === "ok" || s === "error";
  }).length;

  const btn = document.getElementById("btn-refresh-all");
  const ico = document.getElementById("ico-btn-sync");
  const lbl = document.getElementById("btn-refresh-label");
  const hb = document.getElementById("rail-heartbeat");
  const hbTxt = document.getElementById("rail-status-txt");

  if (running.length > 0) {
    const maxLive = Math.max(...running.map(k => Number((REFRESH_STATUS[k] || {}).elapsed_live_s || 0)));
    btn.disabled = true;
    btn.classList.add("is-syncing");
    btn.classList.remove("is-done");
    ico.innerHTML = `<span class="spin"></span>`;
    lbl.textContent = `同步中 ${doneCount}/${keys.length} · ${maxLive.toFixed(1)}s`;
    hb.classList.add("busy");
    hbTxt.textContent = `正在静默采集 (${running.length} 路)`;
  } else {
    btn.disabled = false;
    btn.classList.remove("is-syncing");
    ico.innerHTML = ICONS.sync;
    lbl.textContent = "一键同步";
    hb.classList.remove("busy");
    hbTxt.textContent = "演示模式就绪";
  }
  updateRailAndTelemetry();
}

async function pollRefresh() {
  return;
  try {
    const r = await fetch("/api/refresh/status?t=" + Date.now());
    const j = await r.json();
    if (!j.ok) return;
    const prev = REFRESH_STATUS;
    REFRESH_STATUS = j.status || {};
    const seq = Number(j.completed_seq || 0);

    // Notify individual platform completions immediately
    for (const k of SYNC_KEYS) {
      const oldSt = (prev[k] || {}).state;
      const newSt = (REFRESH_STATUS[k] || {}).state;
      if (oldSt === "running" && (newSt === "ok" || newSt === "error")) {
        const el = Number(REFRESH_STATUS[k].elapsed_s || 0).toFixed(1);
        toast(
          newSt === "ok" ? `${PLATFORM_NAMES[k]}同步完成（${el}s）` : `${PLATFORM_NAMES[k]}同步异常（退出码 ${REFRESH_STATUS[k].exit_code}）`,
          newSt === "ok" ? "ok" : "err",
          3400
        );
      }
    }

    // Stream-reload overview as soon as ANY platform finishes!
    if (seq !== LAST_COMPLETED_SEQ) {
      LAST_COMPLETED_SEQ = seq;
      await loadOverview();
    } else {
      applySyncButtonState();
    }

    const anyRun = SYNC_KEYS.some(k => (REFRESH_STATUS[k] || {}).state === "running");
    if (!anyRun && POLL_TIMER) {
      clearInterval(POLL_TIMER);
      POLL_TIMER = null;
      await loadOverview();
      const chg = Number((DATA && DATA.sync_delta && DATA.sync_delta.changed_count) || 0);
      toast(
        chg > 0
          ? `五线同步完成！较上次共 ${chg} 项指标变化（点顶部「增量对比」看明细）`
          : `五线已实采最新接口，本次较上次暂无新增变化（可点「增量对比」核验时间）`,
        chg > 0 ? "ok" : "info",
        4200
      );
      const btn = document.getElementById("btn-refresh-all");
      const ico = document.getElementById("ico-btn-sync");
      const lbl = document.getElementById("btn-refresh-label");
      btn.classList.add("is-done");
      ico.innerHTML = ICONS.check;
      lbl.textContent = "已同步";
      setTimeout(() => {
        btn.classList.remove("is-done");
        applySyncButtonState();
      }, 2200);
    }
  } catch {}
}

async function triggerRefresh(target) {
  const keys = target === "all" ? SYNC_KEYS : [target];
  keys.forEach(k => { REFRESH_STATUS[k] = { state: "running", elapsed_live_s: 0.4 }; });
  applySyncButtonState();
  setTimeout(() => {
    keys.forEach(k => { REFRESH_STATUS[k] = { state: "ok", elapsed_s: +(0.6 + Math.random() * 1.1).toFixed(1), exit_code: 0 }; });
    if (DATA && DATA.platforms && DATA.platforms.toutiao) {
      DATA.generated_at = new Date().toLocaleString("sv-SE").replace("T", " ");
      DATA.platforms.toutiao.total_imp = Number(DATA.platforms.toutiao.total_imp || 0) + Math.floor(120 + Math.random() * 280);
      DATA.sync_delta.changed_count = Number(DATA.sync_delta.changed_count || 0) + 1;
      saveDemoStore(DATA);
    }
    renderAll();
    updateDeltaButton();
    applySyncButtonState();
    toast(target === "all" ? "五线演示同步完成" : `${PLATFORM_NAMES[target] || target} 演示同步完成`, "ok", 3000, "曝光指标已实时微增，NumberFlow 已滚动");
  }, 850);
}

/* Manual Ledger & Set Totals Modal */
function switchManualMode(mode) {
  MANUAL_MODE = mode;
  document.querySelectorAll("#manual-seg-tabs .seg-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
  document.getElementById("manual-seg-thumb").style.transform = mode === "record" ? "translateX(0)" : "translateX(100%)";
  document.getElementById("manual-mode-record").style.display = mode === "record" ? "block" : "none";
  document.getElementById("manual-mode-totals").style.display = mode === "totals" ? "block" : "none";
  if (mode === "totals" && DATA && DATA.manual) {
    document.getElementById("t-x-leads").value = DATA.manual.x_wechat_leads || 0;
    document.getElementById("t-x-rev").value = DATA.manual.x_revenue_cny || 0;
    document.getElementById("t-dy-leads").value = DATA.manual.douyin_consult_leads || 0;
    document.getElementById("t-dy-rev").value = DATA.manual.douyin_revenue_cny || 0;
    document.getElementById("t-wx-rev").value = DATA.manual.wechat_other_revenue_cny || 0;
  }
}

function renderManualHistory() {
  const box = document.getElementById("manual-history");
  if (!box) return;
  const recs = (DATA && DATA.manual && DATA.manual.records) || [];
  if (!recs.length) {
    box.innerHTML = `<div class="empty" style="padding:10px 0">暂无手工入账记录</div>`;
    return;
  }
  const names = { "x:lead":"X→私域线索", "x:revenue":"X成交", "douyin:lead":"抖音咨询", "douyin:revenue":"抖音分成", "wechat:revenue":"公众号收入" };
  box.innerHTML = `<div style="font-size:11.5px;color:var(--text-muted);margin-bottom:5px">最近流水（可撤销）</div>` +
    recs.slice(0, 12).map(r => {
      const k = `${r.platform}:${r.type}`;
      const valTxt = r.type === "revenue" ? fmtYuan(r.value) : `+${r.value}`;
      return `<div class="hist-row">
        <span>${esc(r.time)} · <b>${esc(names[k] || k)}</b> <span style="color:var(--c-gold)">${esc(valTxt)}</span>${r.note ? ` (${esc(r.note)})` : ""}</span>
        <button class="link-btn" style="color:var(--c-err)" onclick="deleteManual('${esc(r.id)}')">撤销</button>
      </div>`;
    }).join("");
}

function openManualModal(mode = "record", presetKind = "") {
  switchManualMode(mode);
  if (presetKind) document.getElementById("m-kind").value = presetKind;
  document.getElementById("m-val").value = presetKind.endsWith(":revenue") ? "" : "1";
  document.getElementById("m-note").value = "";
  renderManualHistory();
  document.getElementById("manual-modal").classList.add("show");
}
function closeManualModal() {
  document.getElementById("manual-modal").classList.remove("show");
}

async function submitManual() {
  const kind = document.getElementById("m-kind").value;
  const val = Number(document.getElementById("m-val").value || 0);
  const note = (document.getElementById("m-note").value || "").trim();
  if (!Number.isFinite(val) || val <= 0) { toast("请输入大于 0 的数值", "warn"); return; }
  const [plat, typ] = kind.split(":");
  const st = loadDemoStore();
  if (plat === "x" && typ === "lead") st.manual.totals.x_leads += Math.round(val);
  if (plat === "x" && typ === "revenue") st.manual.totals.x_revenue_cny += val;
  if (plat === "douyin" && typ === "lead") st.manual.totals.douyin_leads += Math.round(val);
  if (plat === "douyin" && typ === "revenue") st.manual.totals.douyin_revenue_cny += val;
  if (plat === "wechat" && typ === "revenue") st.manual.totals.wechat_revenue_cny += val;
  st.manual.records.unshift({ id: "rec-" + Date.now(), platform: plat, type: typ, value: val, note, ts: new Date().toLocaleString("sv-SE").slice(0, 16) });
  recalcDemoTotals(st);
  saveDemoStore(st);
  DATA = st;
  closeManualModal();
  renderAll();
  toast("演示记账已入账", "ok", 2800, "已保存至浏览器 localStorage，金额已滚动");
}

async function submitTotals() {
  const st = loadDemoStore();
  st.manual.totals.x_leads = Math.max(0, Number(document.getElementById("t-x-leads").value || 0));
  st.manual.totals.x_revenue_cny = Math.max(0, Number(document.getElementById("t-x-rev").value || 0));
  st.manual.totals.douyin_leads = Math.max(0, Number(document.getElementById("t-dy-leads").value || 0));
  st.manual.totals.douyin_revenue_cny = Math.max(0, Number(document.getElementById("t-dy-rev").value || 0));
  st.manual.totals.wechat_revenue_cny = Math.max(0, Number(document.getElementById("t-wx-rev").value || 0));
  recalcDemoTotals(st);
  saveDemoStore(st);
  DATA = st;
  closeManualModal();
  renderAll();
  toast("演示基数已校准", "ok", 2600);
}

async function deleteManual(id) {
  const st = loadDemoStore();
  st.manual.records = (st.manual.records || []).filter(r => r.id !== id);
  saveDemoStore(st);
  DATA = st;
  renderAll();
  toast("已移除演示流水记录", "info", 2200);
}

async function quickAddXLead() {
  const st = loadDemoStore();
  st.manual.totals.x_leads = Number(st.manual.totals.x_leads || 0) + 1;
  st.manual.records.unshift({ id: "rec-" + Date.now(), platform: "x", type: "lead", value: 1, note: "快捷 +1", ts: new Date().toLocaleString("sv-SE").slice(0, 16) });
  recalcDemoTotals(st);
  saveDemoStore(st);
  DATA = st;
  renderAll();
  toast("已 +1 演示私域线索", "ok", 2400);
}

async function openExternal(url) {
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
}

function showShot(url) {
  document.getElementById("shot-modal-img").src = url;
  document.getElementById("shot-modal").classList.add("show");
}

/* ==================== Sync Delta Comparison Modal ==================== */
let DELTA_BASE_ID = "";

function updateDeltaButton() {
  const btn = document.getElementById("btn-delta");
  const badge = document.getElementById("delta-btn-badge");
  if (!btn || !badge) return;
  const d = DATA && DATA.sync_delta;
  if (!d) {
    badge.textContent = "-";
    btn.classList.remove("has-change");
    return;
  }
  const cnt = Number(d.changed_count || 0);
  badge.textContent = cnt > 0 ? `+${cnt} 项变` : "0 变化";
  btn.classList.toggle("has-change", cnt > 0);
}

function deltaCls(val) {
  const n = Number(val || 0);
  if (n > 0) return "delta-up";
  if (n < 0) return "delta-down";
  return "delta-flat";
}

function renderDeltaModal(d) {
  if (!d) return;
  const sub = document.getElementById("delta-modal-sub");
  if (sub) {
    sub.textContent = `对比区间：${d.base_ts || "-"}（${d.base_reason_label || "上次"}） →  ${d.curr_ts || "-"}  ·  共 ${d.changed_count || 0}/${d.total_metrics || 0} 项指标变化`;
  }
  const sel = document.getElementById("delta-base-select");
  if (sel && Array.isArray(d.history)) {
    sel.innerHTML = d.history.map(h => {
      const tag = h.is_latest ? " [最新]" : "";
      const selected = h.id === d.base_id ? " selected" : "";
      return `<option value="${esc(h.id)}"${selected}>${esc(h.ts)} · ${esc(h.reason_label)}${tag}</option>`;
    }).join("");
  }
  const hl = d.headline || {};
  const sumGrid = document.getElementById("delta-summary-grid");
  if (sumGrid) {
    const cards = [
      { label: "展现 / 播放增量", val: hl.imp_play_fmt || "0", raw: hl.imp_play_delta || 0 },
      { label: "阅读总增量", val: hl.read_fmt || "0", raw: hl.read_delta || 0 },
      { label: "粉丝净增量", val: hl.fans_fmt || "0", raw: hl.fans_delta || 0 },
      { label: "变现金额增量", val: hl.revenue_fmt || "¥0.00", raw: hl.revenue_delta || 0 },
    ];
    sumGrid.innerHTML = cards.map(c => `
      <div class="delta-kpi">
        <div class="delta-kpi-label">${esc(c.label)}</div>
        <div class="delta-kpi-val ${deltaCls(c.raw)}">${esc(c.val)}</div>
      </div>
    `).join("");
  }
  const platWrap = document.getElementById("delta-platforms");
  if (platWrap && Array.isArray(d.platforms)) {
    platWrap.innerHTML = d.platforms.map(p => {
      const freshBadge = p.time_changed
        ? `<span class="delta-fresh-tag">接口已更新</span>`
        : `<span class="delta-same-tag">同批次时间戳</span>`;
      const rowsHtml = (p.rows || []).map(r => `
        <tr class="${r.changed ? "is-changed" : ""}">
          <td>${esc(r.label)}</td>
          <td class="num">${esc(r.fmt_prev)}</td>
          <td class="num">${esc(r.fmt_curr)}</td>
          <td class="num ${deltaCls(r.delta)}">${esc(r.fmt_delta)}</td>
        </tr>
      `).join("");
      return `
        <div class="delta-plat-card">
          <div class="delta-plat-head">
            <span class="delta-plat-name">${esc(p.name)}</span>
            <span class="badge ${BADGE_CLASS[p.key] || ""}">${p.changed_count > 0 ? `${p.changed_count} 项变化` : "暂无新增"}</span>
          </div>
          <div class="delta-time-row">
            <span>采数时间：${esc(p.prev_collected_at)} → ${esc(p.curr_collected_at)}</span>
            ${freshBadge}
          </div>
          <table class="delta-tbl">
            <thead>
              <tr><th>核心指标</th><th class="num">上次</th><th class="num">本次</th><th class="num">增量</th></tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
    }).join("");
  }
}

async function openDeltaModal(baseId = "") {
  DELTA_BASE_ID = baseId || "";
  document.getElementById("delta-modal").classList.add("show");
  if (DATA && DATA.sync_delta) {
    updateDeltaButton();
    renderDeltaModal(DATA.sync_delta);
  }
}

function closeDeltaModal() {
  const m = document.getElementById("delta-modal");
  if (m) m.classList.remove("show");
}

function onDeltaBaseChange(baseId) {
  openDeltaModal(baseId);
}

async function markDeltaBaseline() {
  if (DATA && DATA.sync_delta) {
    DATA.sync_delta.changed_count = 0;
    saveDemoStore(DATA);
    updateDeltaButton();
    renderDeltaModal(DATA.sync_delta);
  }
  toast("已重置演示增量基准", "ok", 2400);
}

function refreshFromDeltaModal() {
  triggerRefresh("all");
  toast("已启动五线实时同步（含 B站公开接口），完成后自动刷新增量表", "info", 2800);
}

/* Boot */
mountStaticIcons();
requestAnimationFrame(() => moveNavIndicator(CURRENT_TAB));
window.addEventListener("resize", () => moveNavIndicator(CURRENT_TAB));
loadOverview();
