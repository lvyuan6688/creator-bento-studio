<p align="center">
  <img src="./assets/app_icon_preview.png" width="96" height="96" alt="Creator Bento Studio Logo" />
</p>

<h1 align="center">Creator Bento Studio</h1>

<p align="center">
  <strong>Zero-dependency Apple / Swiss Bento multi-platform creator ops dashboard with 6 offline kinetic micro-interactions.</strong><br/>
  零依赖、纯离线、双主题的苹果风 Bento 多平台创作者运营总控台模板（内置 6 大丝滑微交互）。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Dependencies-Zero%20(No%20React%20%2F%20No%20Build)-10B981?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/Offline-100%25%20Ready-2563EB?style=flat-square" alt="Offline Ready" />
  <img src="https://img.shields.io/badge/Theme-Apple%20Light%20%26%20Obsidian%20Dark-0F172A?style=flat-square" alt="Dual Theme" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square" alt="MIT License" />
</p>

<p align="center">
  <a href="https://lvyuan6688.github.io/creator-bento-studio/"><strong>Live Demo (GitHub Pages) →</strong></a>
</p>

---

## Preview / 界面预览

### Apple Light Bento (Default / 默认浅色)
![Creator Bento Studio Light Preview](./screenshots/preview-light.png)

### Obsidian Dark Bento (深色模式)
![Creator Bento Studio Dark Preview](./screenshots/preview-dark.png)

### Frosted-Glass Command Palette (`Ctrl+K` / `⌘K`)
![Creator Bento Studio Command Palette Preview](./screenshots/preview-cmdk.png)

---

## 6 Offline Kinetic Micro-Interactions / 6 大离线微交互组件

All vendor libraries are self-hosted inside `./static/vendor/` — zero CDN calls, zero npm install, works on static hosting or offline laptops.  
所有第三方交互引擎均已本地内置于 `./static/vendor/`，无需 `npm install`、零外网 CDN 请求，断网秒开。

| Micro-Interaction / 交互 | Engine / 实现方案 | Where to Try / 体验位置 |
| :--- | :--- | :--- |
| **Rolling Digits / 翻牌滚数字** | `NumberFlow` (v0.6.2, `./static/vendor/number-flow.bundle.mjs`) | Top-right revenue counter & stepper (`+` / `−`) |
| **Inertia Carousel / 惯性滑轨轮播** | `Embla Carousel` (`./static/vendor/embla-carousel.umd.js`) | Center Mesh-gradient hero banner |
| **Smart Tooltips / 防遮挡气泡提示** | `Floating UI DOM` (v1.8.1, `./static/vendor/floating-ui-dom.bundle.mjs`) | Hover any platform tile or action pill |
| **Command Palette / 全局指令面板** | Vanilla `cmdk`-style frosted modal | Click search bar or press `Ctrl+K` / `⌘K` |
| **3D Stacked Toasts / 扑克堆叠通知** | Vanilla `Sonner`-style 3D card stack | Click bell icon, sync button, or record an entry |
| **FLIP Drag Reorder / 拖拽重排** | Vanilla `dnd-kit`-style FLIP pointer drag | Drag rows inside the Today's Actions card |

---

## Quick Start / 本地一键启动

> **Static Demo Mode**: All metrics in `./static/demo-data.js` are 100% fictional placeholder data, and edits are persisted locally in browser `localStorage`.  
> **纯静态演示模式**：`./static/demo-data.js` 中全部数据均为虚构示例；所有新增记录仅保存在当前浏览器 `localStorage`。

```bash
git clone https://github.com/lvyuan6688/creator-bento-studio.git
cd creator-bento-studio
python server.py
```

Open `http://127.0.0.1:18960/` in your browser (or deploy the repository root directly via GitHub Pages).

---

## Project Structure / 目录结构

```text
creator-bento-studio/
├── index.html                 # 3-column Apple/Swiss Bento shell & floating top dock
├── server.py                  # Minimal Python static server (.mjs MIME ready)
├── assets/
│   ├── app_icon.ico           # Multi-size Windows desktop icon
│   ├── app_icon_preview.png   # Brand logo preview
│   └── make_icon.py           # Supersampled icon generator script
├── screenshots/               # Light / Dark / cmdk previews
└── static/
    ├── app.js                 # 8-tab views, localStorage demo adapter & 6 kinetic controllers
    ├── demo-data.js           # 100% fictional 7-platform dataset
    ├── styles.css             # Core layout & Obsidian dark theme
    ├── theme-apple.css        # Apple light ceramic Bento skin
    └── vendor/                # Self-hosted offline bundles (Embla, NumberFlow, Floating UI)
```

---

## License / 开源协议

[MIT License](./LICENSE) © 2026 lvyuan6688
