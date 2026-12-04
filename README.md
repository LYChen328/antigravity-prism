<div align="center">

<img src="assets/logo.svg" width="96" height="96" alt="Antigravity Prism Logo" />

# Antigravity Prism

**基于 [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)（`v1.0.8-beta.4`）定制的 Google Antigravity 光学界面套件（源码克隆本地部署版）**

四套深浅配色 · 极光氛围与棱镜流光边框 · 首页 Studio 看板 · 自定义正文/代码字体 · Omni 检视台与 `/btw` 工作台增强（保留宿主原生图标/侧栏/圆角/输入框）

[**简体中文**](./README.md) · [**English**](./README.en.md) · [**源码仓库 (GitHub)**](https://github.com/LYChen328/antigravity-prism) · [**上游原版 (Obsidian Prism)**](https://github.com/RMvdesi/obsidian-prism) · [**更新日志 (CHANGELOG)**](./CHANGELOG.md) · [**问题反馈 (Issues)**](https://github.com/LYChen328/antigravity-prism/issues)

<p>
  <a href="https://github.com/RMvdesi/obsidian-prism"><img src="https://img.shields.io/badge/Upstream-Obsidian%20Prism%20v1.0.8--beta.4-3186ff?style=flat-square" alt="Upstream Base: Obsidian Prism v1.0.8-beta.4" /></a>
  <img src="https://img.shields.io/badge/Deploy-git%20clone%20%2B%20Node.js%2022%2B-0f172a?style=flat-square" alt="Deploy: git clone + Node.js 22+" />
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-1e293b?style=flat-square" alt="Platform: Windows | macOS | Linux" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-2563eb?style=flat-square" alt="License: GPL-3.0" /></a>
  <a href="./NOTICE"><img src="https://img.shields.io/badge/Attribution-Required%20(NOTICE)-8b5cf6?style=flat-square" alt="Attribution Required" /></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/hero-dark.webp" />
  <source media="(prefers-color-scheme: light)" srcset="assets/screenshots/hero-light.webp" />
  <img src="assets/screenshots/hero-dark.webp" width="100%" alt="Obsidian Prism v1.0.8-beta.4 界面演示" />
</picture>

<sub>以上演示图来自上游 Obsidian Prism v1.0.8-beta.4（离线渲染舞台逐帧录制，示例工作区与对话内容均为虚构）。本分支开箱默认预设略有精简调整，详见下方「本分支定制内容与默认配置」。</sub>

</div>

> **分支来源与署名声明 (Fork Notice & Attribution)**
>
> 本仓库（`LYChen328/antigravity-prism`）是从 **[@RMvdesi](https://github.com/RMvdesi)** 的开源项目 **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)**（`v1.0.8-beta.4`）Fork 并自用定制的衍生版本，**并非原项目官方发行版**。原项目与本分支均采用 **[GNU General Public License v3.0 (`GPL-3.0-only`)](./LICENSE)** 开源，并完整保留 **[`NOTICE`](./NOTICE)** 与 **[`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)**。
>
> Built upon [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) by [@RMvdesi](https://github.com/RMvdesi), licensed under [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html). Upstream component notices are preserved in `NOTICE` and `THIRD_PARTY_NOTICES.md`.

> **非官方社区项目与商标免责声明 (Non-Affiliation Disclaimer)**
>
> **Obsidian Prism is an independent open-source project and is not affiliated with or endorsed by Google LLC.**
> 本项目为独立的开源社区工程，与 Google LLC 无任何隶属、赞助或官方背书关系；文中提及的 “Antigravity” 与 “Google” 仅作兼容性说明用途。

---

## 快速安装：克隆源码到本地部署 (Quick Start)

本仓库面向**直接克隆源码到本地部署**分发（不再引导下载上游 Release 的独立安装包，以免安装成未定制的原版）。

### 1. 环境准备

- **Git**
- **Node.js `>= 22.0.0`**（纯 Node.js 标准库实现，无第三方 npm 依赖，**无需运行 `npm install`**）
- **Google Antigravity** 桌面端（原生兼容 `Antigravity v2.33.0+`）

### 2. 克隆仓库并部署

建议将仓库克隆到一个固定保留的本地目录（部署会在插件状态中关联本地仓库路径）：

```bash
# 1. 克隆本仓库到本地
git clone https://github.com/LYChen328/antigravity-prism.git
cd antigravity-prism

# 2. 部署为 Antigravity 本地原生插件（自动同步文件、拉起后台守护并注入当前窗口）
npm run install:plugin

# 3. 检查安装与后台守护状态
node tools/install-plugin.cjs --status
```

**安装脚本会自动完成以下操作**：
- 将插件文件同步部署至 `~/.gemini/config/plugins/obsidian-prism`（为兼容 Antigravity 原生插件注册表，内部插件 ID 仍沿用 `obsidian-prism`，并将默认配置 `config.example.json` 写入目标目录，保留已有配置不被覆盖）；
- 自动在 `~/.gemini/config/config.json` 中注册并启用插件；
- 自动为 Antigravity 启动入口维护 `--remote-debugging-port=0` 参数（Windows 桌面/开始菜单/任务栏快捷方式、macOS 无损启动器、Linux XDG `.desktop` 影子覆写）；
- 在后台拉起常驻守护进程并立即向当前已打开的 Antigravity 窗口注入界面套件。

安装完成后，在 Antigravity 中打开 **设置 (Settings) → 外观 (Appearance)**，展开 **「Antigravity Prism」** 区域即可按需切换主题配色、氛围光效、首页 Studio、边框流光、正文/代码字体与实用模块开关。

> **状态核验提示**：运行 `node tools/install-plugin.cjs --status` 后，确认输出中包含 `installed: true` 与 `daemonAlive: true`。若显示 `bareAntigravityRunning: true`（说明当前 Antigravity 实例未携带调试端口启动），只需完全关闭 Antigravity，再通过已修补的桌面/开始菜单/应用菜单快捷方式重新打开一次即可激活。

### 3. 日常更新、状态检查与卸载还原

- **拉取最新源码并重新部署**（因为本仓库是本地源码部署的定制分支，**请勿使用设置面板内的 GitHub Release 在线更新**，更新时请在克隆目录执行）：
  ```bash
  git pull
  npm run install:plugin
  ```
- **随时检查运行状态**：
  ```bash
  node tools/install-plugin.cjs --status
  ```
- **卸载并完整还原 Antigravity 原生界面**（默认保留 `~/.gemini/config/` 下的个人设置与思考翻译配置）：
  ```bash
  node tools/install-plugin.cjs --uninstall
  ```
  如需连同所有插件配置与本地缓存一并彻底清除，可执行：
  ```bash
  node tools/install-plugin.cjs --uninstall --purge-data
  ```

### 4. AI 助手代装标准流程 & 思考翻译排查清单

如果你使用 AI 助手（Claude Code、Cursor、Antigravity Agent 等）协助从源码部署，请**严格执行以下标准命令**完成安装与验收：

```bash
git clone https://github.com/LYChen328/antigravity-prism.git
cd antigravity-prism

# 1. 必须执行完整本地插件部署（同步全部模块并启动后台常驻守护进程）
npm run install:plugin

# 2. 必须执行安装状态自检，确认后台守护与按需模块均已就绪
node tools/install-plugin.cjs --status
```

- **严禁仅执行 `npm run inject` 替代安装**：`npm run inject` 仅做单次临时前端注入，**不会**将插件部署至 `~/.gemini/config/plugins/obsidian-prism`，也**不会**启动常驻后台守护进程——这会导致本地设置持久化、Omni 网关与守护服务离线，且在窗口刷新、重启或更新后立即失效。
- **核对 `--status` 自检项**：确认返回 JSON 中 `installed: true`、`daemonAlive: true`；若 `bareAntigravityRunning: true`（常见于客户端在线更新后裸启），请关闭 Antigravity 并通过已自动补齐 `--remote-debugging-port=0` 的快捷方式重开一次即可激活。
- **更新或裸启后样式暂时回退**：若客户端刚完成在线自动更新且当次裸启无调试端口，接受守护进程弹出的温和重开恢复提示，或直接通过桌面/开始菜单快捷方式重启一次 Antigravity 即可恢复。

### 5. 常见问题与 `Antigravity v2.33.0+` 兼容说明 (FAQ)

- **为什么客户端在线自动更新到 `v2.33.0+` 当次重启后界面暂时回到原生状态？**
  自 `Antigravity v2.33.0` 起，宿主将本地调试桥接改为显式按需启用（`--remote-debugging-port=0`，仅在本地 `127.0.0.1` 随机分配端口并写入受限鉴权文件），且客户端内置在线更新器（`quitAndInstall`）当次拉起进程时不携带命令行参数。插件内置双层自动恢复机制：
  1. **日常启动零感生效**：插件安装脚本与后台守护会自动为桌面、开始菜单、任务栏或应用菜单中的 `Antigravity` 启动入口维护 `--remote-debugging-port=0` 参数（客户端升级重置快捷方式后会自动补回；卸载时精准剥离还原）。
  2. **在线更新裸启一键恢复**：当守护进程检测到运行中的客户端未开启本地桥接端口时，会弹出**单次确认提示框**（同一客户端进程生命周期最多提示 1 次，选择稍后不会重复弹窗），确认后将等待当前实例安全退出并自动带 `--remote-debugging-port=0` 重新打开恢复全套界面；macOS 用户亦可执行 `open -a "/Applications/Antigravity.app" --args --remote-debugging-port=0` 手动带参启动。

---

## 本分支定制内容与默认配置

相比上游 `RMvdesi/obsidian-prism`（`v1.0.8-beta.4`），本分支围绕 **「克制无侵扰、保留 Antigravity 原生界面体验」** 做了深度精简，**不篡改任何宿主原生 UI 图标、侧边栏排版、界面圆角、输入框样式、原生上下文圆环与原生英文文案**，仅保留外观光效与实用工作台增强：

### 1. 精简边界与默认预设调整

- **保留的增强特性**：四套主题配色与 5 档强调色（支持跟随模型）、首页与会话底部极光（`darkAura` / `darkAuraStyle` / `ambientIntensity`）、悬停/光标边框流光（`prismRim` / `prismRimStyle`）、首页 Studio 看板（保留彩色 `.home-greeting-mark` Antigravity 图标）与字符波纹、对话正文/代码自定义字体与连字（`chatFont` / `codeFont` / `codeLigatures`）、长代码块折叠与会话导轨大纲、Omni 检视台、行内 Diff 预览及会话区右键 `/btw` 快捷菜单。
- **收敛与移除的侵入式改造**：
  - **100% 保留原生外观与交互**：默认禁用并隐藏宿主汉化（`hostLocalization: "off"`）、侧栏重构/紧凑/折叠（`sidebarRestyle: false` / `sidebarNavFold: "off"`）、输入框重绘（`composerRestyle: false` / `placeholderStyle: "host"` / `smoothCaret: false`）、像素桌宠（`mascot: "off"`）、全局圆角覆写（`cornerStyle` 已从设置面板移除，完整保留宿主 `[data-main-content-body]` 原生 `0.75rem` 大圆角卡片与右/下 `0.5rem` 边距）以及推理滑块 / 3D 元素周期表（`effortSliderModule: "off"` / `periodicModelPicker: "off"`）；
  - **适配新版本宿主原生上下文显示**：Antigravity 新版本已原生支持输入框上下文用量显示，本分支默认关闭插件测速/上下文圆环/缓存率及悬浮遥测面板（`telemetryModule: "off"`，零渲染占用）；
  - **极简化设置面板**：展开标题简化为纯净 **`Antigravity Prism`**（移除版本号徽章与右侧摘要）；移除「场景预设」、「Beta 内容」页签、「自定义静态/动态壁纸（Beta）」、「思考转译」分组、「界面圆角风格」与「测速与缓存」设置项，设置页精简为 **外观 / 交互 / 实用模块 / 配置与关于 / 全部** 5 个子页签（核心可配按钮 `22` 项）。

| 设置项 | 上游原版默认 | 本分支默认 | 说明 |
| :--- | :--- | :--- | :--- |
| 面板语言 / 宿主汉化 | `auto` / `auto` | **`zh-CN`** / **`off`** | 插件设置面板使用简体中文（支持简中/繁中/英三语及 `auto`），**强制保留 Antigravity 原生英文界面** |
| 忽略系统减弱动效 (`ignoreReducedMotion`) | `false` | **`true`** | 系统开启 Reduced Motion 时仍保持插件光学动效流畅运行 |
| 帧率上限 (`targetFps`) | `180` | **`native`** | 跟随显示器原生刷新率 |
| 遥测 / 上下文圆环 (`telemetryModule`) | `auto` | **`off`** | 彻底关闭插槽圆环、速度、缓存率及悬浮遥测面板，使用宿主原生上下文展示 |
| 深色环境光浓度 (`darkAura`) | `balanced` | **`subtle`** | 柔和细腻的深色底部地平线氛围光（搭配默认 `prism` 极夜流纱，首页与会话统一响应） |
| 代码连字 (`codeLigatures`) | `false` | **`true`** | 默认开启编程字体连字 |
| 光标边框流光 (`prismRim` / `prismRimStyle`) | `prism`（无开关细分） | **`true`** / **`simple`** | 开启边框高光并默认采用轻量**悬停高光 (`simple`)**，可随时切回跟随光标彩色棱镜流光 (`prism`) |
| 品牌图标 (`logoInk`) | `accent` | **`antigravity`** | 保留首页与导航区 Antigravity 原生彩色图标 |
| 输入框与提示语 (`composerRestyle` / `placeholderStyle`) | `true` / `studio` | **`false`** / **`host`** | 完全保留宿主原生输入框样式与占位提示语 |
| 像素桌宠 (`mascot`) | `crab` | **`off`** | 关闭并隐藏桌面像素伙伴，保持输入区纯净 |
| 侧栏排版 (`sidebarRestyle`) | `true` | **`false`** | 保留宿主原生侧边栏排版与图标 |
| 推理滑块 / 思考转译 (`effortSliderModule` / `thoughtTranslate`) | `auto` / `off` | **`off`** / **`off`** | 默认零编译零注入，不干扰原生模型选择器和思维链展示 |

> 注：其余核心视觉与字体默认项——如首页字符波纹（`homeRipple: true`）、深色氛围光风格（`darkAuraStyle: "prism"` 极夜流纱）以及自定义正文/代码字体（`chatFont: "default"` / `codeFont: "default"`）——均保持开箱即用。

### 2. 交互、视觉、动画与性能优化

- **正文原生大圆角插槽卡片与底部光效修复**：移除覆写 `.agy-sheet[data-sheet-inset]` 卡片外边距与圆角的强改规则，恢复 Antigravity 2.38+ 原生 `[data-main-content-body]` 的 `0.75rem`（`12px`）圆角卡片与 `0.5rem`（`8px`）右/下留白，并消除对话底部蒙版对底部氛围光效的异常截断；同时确保首页 `.home-greeting-mark` 保留原生彩色渲染。
- **首页与会话环境光统一**：首页底部品牌辉光（`BrandHorizonGlow`）在深色主题下统一接入 `darkAura`（`subtle` / `balanced` / `vivid`）与 `darkAuraStyle`（`prism` 极夜流纱 / `neon` 幽邃光晕）调控（浅色主题保持原貌），同时注入 `halftone: 0.24` 网点纹理并支持聚焦唤醒。
- **底部激发光效平滑淡出与衔接**：为开启会话（`start`，`1150ms`）与首页升空承接（`liftoffEbb`，`780ms`）时的底部激发光效补充后半程余弦平滑淡出曲线，使其自然过渡并收敛至运行中呼吸流光（`running`）或静止清屏休眠（`idle` `0fps`）；同时抑制升空过渡窗期内的延迟重复启动闪光。
- **边框流光与细节精修**：保留 `prismRim`、`prismRimStyle` 调节，同步窗口标题栏叠加层色值（`syncTitleBarOverlay`），将对话回底按钮 `.agy-scroll-bottom` 提升至 `z-index: 24` 避免遮挡底部浮层。
- **界面三语种精简收敛（[ADR-007](./docs/adr/ADR-007-three-locale-ui-scope.md)）**：将设置界面本地化收口至 **简体中文 (`zh-CN`) / 繁體中文 (`zh-TW`) / English (`en`)**（配置仍兼容 `auto` 及历史 `ja`/`ko`/`es`/`fr`/`de`/`tr` → `en`、`yue` → `zh-CN` 平滑迁移），显著瘦身 Channel 1 首包体积（`~357 KB`）。
- **Canvas 与 DOM 热路径性能优化**：
  - `prism-rim-canvas.js`：缓存卡片外围径向渐变与指针反射精灵图，并在非相关元素滚动时提前短路测量，降低高频鼠标/滚动重绘开销；
  - `host-workbench-enhancer.js`：增量同步时跳过已封存的历史回答 `<pre>` 扫描，并缓存无滚动条节点以避免重复查找；
  - `ui-runtime.js`：将隐藏态唤醒区分为结构性与非结构性变更，并将非启用态的样式/图标/输入框观测全部剪枝，保持极低常驻 CPU 占用。

---

## 核心能力（精简保留自 Obsidian Prism `v1.0.8-beta.4`）

- **四套配色与 5 档强调色**：深空黑曜、暖炭玄岩两套深色，白昼冷晶、暖白画册两套浅色，可跟随系统或宿主主题切换（支持 `host` 原生主题直通），并支持跟随模型/钴蓝/鸢尾紫/琥珀金/极简单色强调色。
- **氛围极光与悬停/棱镜流光边框**：首页（`BrandHorizonGlow`）与对话底部统一由 300Hz 分频 WebGL2 着色器渲染，支持极夜琉纱 / 幽邃光晕与 3 档光效浓度、0%–100% 精细调光，以及卡片与输入区的轻量悬停高光 / 棱镜流光边框。
- **首页 Studio 看板与字符波纹**：新建会话首页提供 Studio / Classic / 原生 布局切换与字符波纹背景矩阵，完整保留 Antigravity 原生彩色问候图标。
- **正文与代码字体自由定制**：独立选择常用正文无衬线/衬线字体与编程等宽字体预设（或自由输入本机任意已安装字体名并实时预览），默认开启代码连字。
- **更顺手的工作台与右键增强**：保留 Omni 侧栏内置浏览器与大文件流式检视台、长代码块折叠与吸顶、会话导轨大纲快速跳转、扩展面板主题同步，以及会话区右键 `/btw` 快捷侧边提问。
- **轻、快、守规矩**：动画空闲时自动降到 `0fps`；本地服务仅监听 `127.0.0.1`；设置改动 `< 10ms` 热同步生效；不破坏宿主原生图标、侧栏排版、圆角与输入框上下文展示，随时可一键卸载还原。

---

## 界面预览

### 1. 四套配色

<p align="center">
  <img src="assets/screenshots/palettes.webp" width="100%" alt="四套深浅配色方案" />
</p>

| 主题预设 | 配置键值 | 侧栏底色 | 主画布 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| **深空黑曜** | `palette: "obsidian"` | `#09090B` | `#0E0E11` | 冷调深灰底色，高对比度代码阅读配色 |
| **暖炭玄岩** | `palette: "warm"` | `#10100F` | `#141413` | 暖炭褐底色，低蓝光夜间配色 |
| **白昼冷晶** | `lightPreset: "crystal"` | `#E8EEF6` | `#F4F7FB` | 冷调浅灰蓝侧栏与高明度工作区 |
| **暖白画册** | `lightPreset: "alabaster"` | `#EBE6DC` | `#F6F4EE` | 暖白纸色背景，柔和对比度浅色配色 |

### 2. 上游视觉基线参考：光学细节与可选模块（本分支已精简关闭）

> 以下三组截图源自上游原版 `Obsidian Prism v1.0.8-beta.4` 视觉参考；为保持 Antigravity 原生界面纯净与避免和宿主新版原生上下文圆环/侧栏冲突，本分支已**默认关闭并隐藏**插件内置上下文试管与推理滑块、像素伙伴及 Chat 模式入口。

<p align="center">
  <img src="assets/screenshots/optics.webp" width="100%" alt="上游原版上下文试管、推理等级滑块与切工水晶参考" />
</p>

<p align="center">
  <img src="assets/screenshots/companions.webp" width="100%" alt="上游原版像素伙伴参考（本分支已隐藏入口）" />
</p>

<p align="center">
  <img src="assets/screenshots/chat-mode.webp" width="100%" alt="上游原版 Chat 对话模式参考（本分支已隐藏 Beta 页签）" />
</p>

### 3. 更多能力

- **精简设置中心**：集成在 **设置 → 外观**，顶部简洁展示 **「Antigravity Prism」** 标题，内置 **外观 / 交互 / 实用模块 / 配置与关于 / 全部** 5 个子页签、**3 种界面语言**（简体中文 / 繁體中文 / English，支持 `auto` 与旧配置平滑回退）、**22 项**核心设置控件（底层配置契约 `src/config/schema.cjs` 保持 **56 项**完整向后兼容）与脱敏 JSON 配置备份恢复；已移除「场景预设」、「Beta 内容」、「界面圆角风格」、「自定义壁纸」与「测速/缓存」冗余条目。
- **Omni 检视台与工作台增强**：裸链接、本地路径一键在侧栏打开，支持大视频/音频/PDF/表格/字体流式预览，右键菜单复制路径、定位文件、插入 `@引用`；保留代码块顶栏吸顶、长代码块手动折叠、左侧会话导轨大纲与 `Alt+↑` / `Alt+↓` 上下轮跳转，以及会话区右键 `/btw` 侧边提问与 `/compact`、`/plan`、`/learn`、`/grill-me` 原生斜杠快捷指令。

<details>
<summary><strong>技术细节：性能、安全边界与配置架构（点击展开）</strong></summary>

本分支基于 **Obsidian Prism (`v1.0.8-beta.4`)** 架构，在不改动宿主业务逻辑、不改变宿主原生 UI 图标/侧栏/圆角/输入框样式的前提下，通过模块化按需加载插件架构提供主题配色、WebGL2 极光氛围、边框流光、工作台增强与 Omni 流式检视台（`telemetryModule`、`effortSliderModule`、`thoughtTranslate`、`sidebarRestyle`、`composerRestyle`、`mascot`、`hostLocalization` 与壁纸通道均处于关闭态或从设置 UI 中隐藏，关闭态零编译、零注入）：

- **四套深浅配色与原生圆角兼容**：内置深色（`obsidian` 深空黑曜、`warm` 暖炭玄岩）与浅色（`crystal` 白昼冷晶、`alabaster` 暖白画册）共四套主题，支持 `host` 原生主题直通，plus 5 档工业强调色、正文/代码自定义字体与连字开关、统一首页与会话的环境光调节与悬停/棱镜双模边框流光；移除对 `.agy-sheet[data-sheet-inset]` 圆角与外边距的强制覆写，完整保留 Antigravity 原生圆角正文区轮廓。
- **300Hz 高刷分频与 OffscreenCanvas 渲染**：移除常驻大面积 `backdrop-filter` 模糊开销，休眠时 Canvas VRAM 主动回收至 `0x0`；对话与首页极光通过 `OffscreenCanvas` Worker（`src/runtime/ripple-worker.js`，支持无缝降级主线程）按 `native`/`180`/`120`/`60` Hz 与三档性能模式调度，激发态经平滑余弦淡出尾迹收敛至呼吸流光或 `0fps` 休眠，静态定格后维持零重绘。
- **工作台与扩展面板集成**：通过宿主原生 `preload` 协议向 `plugin://*` 扩展面板（Swarm、Pulse 等）按需同步主题色彩变量；Markdown 与 Artifacts 代码块顶栏支持 Sticky 吸顶与长块手动折叠（收起时自动补偿滚动位置）；左侧原生会话导轨支持悬停大纲与 `Alt+↑` / `Alt+↓` 上下轮跳转。
- **Omni 宿主原生内置浏览器联动与流式检视台**：支持开关控制（`omniModule: "on" | "off"`）与链接打开位置配置（`linkTarget: "builtin" | "external"`）。全面贯彻**官方优先礼让**：对宿主原生 `<a href="http...">` 链接、页内搜索、外链确认弹窗及原生 `<= 200MB` 音视频/CSV/PDF/HTML 预览 100% 礼让官方能力；仅通过 `CSS.highlights` 零 DOM 篡改激活纯文本裸 URL、`localhost` 端口与本地路径，并在超限（`> 20MB` / `> 200MB`）或无预览时原位接管为基于 `127.0.0.1` HTTP `206 Range` 网关的流式检视台。
- **纵深安全边界与本地隔离**：CDP 特权绑定（`__agPrism*`）强制校验顶层主 Frame 上下文；本地流式网关与后台守护服务实施 Fail-Closed `Host` 与跨站请求校验、UNC / NT 设备路径拦截、`realpath` 敏感凭据与 Google/Antigravity 核心凭据目录保护，所有本地 HTTP 服务严格绑定 `127.0.0.1`。
- **按需模块化微内核、零-`eval` LZSS 与毫秒级热刷新**：前端拆解为 `ui-runtime.js` 微内核与高内聚控制器模块，结合零-`eval` 同步 UTF-16 LZSS 压缩与三语种收口策略严格控制 Channel 1 主包体积（`~357 KB < 390 KB`），配合统一磁盘缓存（`.bundle-cache.json`）显著加速冷启动；设置变更通过单飞增量广播在 `< 10 ms` 内热刷新生效，支持自动剥离私钥凭据的脱敏 JSON 导入/导出备份。

</details>

<details>
<summary><strong>命令行维护工具与仓库目录结构（点击展开）</strong></summary>

#### 常用开发与维护命令
```bash
npm run install:plugin                     # 部署为 Antigravity 本地插件并启动后台守护进程
node tools/install-plugin.cjs --status     # 检查安装、后台守护与各按需模块状态
node tools/install-plugin.cjs --uninstall  # 卸载插件并还原快捷方式（加 --purge-data 清理配置）
npm run inject                             # 仅单次临时前端注入（开发调试用，不能替代安装）
npm run remove                             # 移除当前窗口临时注入并停止看门进程
npm run clean:legacy                       # 清理历史旧版 app.asar 遗留块（保留汉化与外部插件）
npm run archive:conversations              # 检查本地对话库体积并离线安全归档历史子代理会话（支持无损还原）
npm run test:gates                         # 运行架构/预算/安全/文档完整性红线检查
npm test                                   # 运行跨模块安全、性能与回归测试套件
npm run build:installer                    # 可选：在本地编译 Windows 独立安装器 (.exe)
npm run build:macos                        # 可选：在本地编译 macOS Universal 安装包 (.dmg)
node scripts/build-linux.mjs               # 可选：在本地打包 Linux 便携版 (.tar.gz)
```

#### 仓库核心目录结构
```text
antigravity-prism/
├── plugin.json                         # Antigravity 原生插件清单 (内部插件名保持 obsidian-prism@1.0.8-beta.4)
├── config.example.json                 # 本分支默认配置模板（首次部署时写入目标 config.json）
├── LICENSE / NOTICE / CITATION.cff     # GPL-3.0 许可证、附加署名声明与原项目引用元数据
├── THIRD_PARTY_NOTICES.md              # 吸收整合的上游 MIT 项目完整版权与许可声明
├── assets/                             # 插件矢量图标与说明文档截图资源
├── cdp.js / inject.js / remove.js      # 零-eval LZSS 打包器、按需分块磁盘缓存与注入卸载协议
├── style.css                           # 四套深浅主题、Smoked Obsidian 切面与宿主表面样式表
├── i18n-locales.js / i18n-core.js      # 3 语种多语言词条模块（简体中文 / 繁體中文 / English，含历史语种平滑回退）
├── motion-engine.js / animated-icons.js# 4 档二阶阻尼弹簧动画与微动态图标模块
├── ripple-core.js / conv-aura.js       # 300Hz 分频 WebGL2 地平线/对话激发平滑淡出着色器与三态 0fps 语义余晖
├── smooth-caret.js / dual-mascot-rig.js# 读写分离编辑器光标跟随与桌面像素多宠模块
├── usage-core.js / vial-core.js        # 用量统计/双窗口配额预测纯函数与 512K 浅水波胶囊
├── pulse-vial-bridge.js                # 上下文切片拆分与 5h/周配额浮窗桥接器
├── settings-panel.js                   # 精简设置中心（Antigravity Prism 标题、5 个子页签、22 项核心控件、脱敏 JSON 备份）
├── src/runtime/                        # beta.4 外观设置扩展、3 语种词条扩展与 OffscreenCanvas Worker
├── home-studio-panel.js                # 控制器 1：Studio 新建会话看板（概览/趋势/配额三视图）
├── home-ripple-host.js                 # 控制器 2：首页字符波纹矩阵与统一深色环境光宿主控制器
├── model-glyph-crystal.js              # 控制器 3：模型星标与 WebGL2 棱镜状态栏控制器
├── stream-choreography.js              # 控制器 4：CSS.highlights 五级水墨流式淡入与表格行级防抖控制器
├── prism-rim-canvas.js                 # 控制器 5：近场指针边框高光控制器
├── host-workbench-enhancer.js          # 控制器 6：扩展面板主题同步桥、代码折叠与导轨大纲控制器
├── ui-runtime.js                       # 前端微内核：配置热同步、DOM 观察器与生命周期编排
├── sidecars/daemon/                    # 本地常驻守护服务 (设置/遥测/用量/Git/归档/思考/Omni/行内Diff/壁纸Beta)
├── vendor/                             # 遥测 (v0.9.1)、滑块、思考转译、行内Diff、壁纸Beta、omni-viewer、sidebar-studio 与 host-i18n
└── installer/ & tools/                 # 原生插件安装脚本及 Windows / macOS 安装器构建工具
```
</details>

---

## 开源协议、原作者署名与致谢

### 1. 开源协议与衍生署名说明 (`GPL-3.0-only` + `NOTICE`)
本项目是基于 **[Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)**（`Copyright (C) 2026 RMvdesi`）的自用定制分支，整体继续遵循 **[GNU General Public License v3.0 (`GPL-3.0-only`)](./LICENSE)** 与 **[`NOTICE`](./NOTICE)** 开源：

1. **同源开源义务（Copyleft）**：任何包含或修改自本项目的衍生版本须同样以 **`GPL-3.0`** 免费开放完整对应源代码。
2. **保留署名与致谢链（Attribution Required）**：完整保留 [`LICENSE`](./LICENSE)、[`NOTICE`](./NOTICE) 与 [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)，以及对原作者 `@RMvdesi` 和原仓库 [`RMvdesi/obsidian-prism`](https://github.com/RMvdesi/obsidian-prism) 的来源署名。
3. **非官方背书说明**：本分支为个人定制维护版本，不得以 `Obsidian Prism` 官方原版名义发布。

#### 原项目引用格式 (`CITATION.cff` / BibTeX)
```bibtex
@software{rmvdesi_obsidian_prism_2026,
  author       = {RMvdesi},
  title        = {{Obsidian Prism: Modular Optical UI, Workbench Enhancements, Omni File Viewer, Quota Telemetry & Thought Translator for Antigravity}},
  year         = {2026},
  version      = {1.0.8-beta.4},
  license      = {GPL-3.0-only},
  url          = {https://github.com/RMvdesi/obsidian-prism}
}
```

---

### 2. 上游开源项目与致谢 (Upstream Credits)

上游项目及本项目吸收适配的第三方组件原采用 **MIT License**（与 `GPL-3.0-only` 兼容），完整原始版权声明与许可全文保留于 [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)：

1. **[0DNANCY/agy-claude-style](https://github.com/0DNANCY/agy-claude-style)** — `MIT License`, `Copyright (c) 2026 0DNANCY`（基础配色框架、弹簧动画底座、WebGL2 地平线/字符波纹矩阵、像素宠物底座与打包器雏形）。
2. **[ATtacK030130/antigrative-dashboard](https://github.com/ATtacK030130/antigrative-dashboard)** (`v0.9.1`) — `MIT License`, `Copyright (c) 2026 AG Pulse contributors`（吸收适配于 `vendor/pulse-dashboard/`，用于实时吞吐速率、Cache 命中率、5h/周双窗口模型配额预测、主/子代理消耗拆分与多实例进程血缘归属）。
3. **[LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider](https://github.com/LLYSH-HANNARI/antigravity-Codex-Claude-effort-slider)** — `MIT License`, `Copyright (c) 2026 月上寒 (LLYSH-HANNARI)`（吸收适配于 `vendor/effort-slider/`，用于模型菜单推理等级滑块与智能共存让位）。
4. **[yiheng8023/antigravity-chinese](https://github.com/yiheng8023/antigravity-chinese)** (`v3.3.63`) — `MIT License`, `Copyright (c) 2026 Antigravity Chinese Localization Contributors`（参考其 `zh-CN` 词库与前端界面翻译匹配思路；在 `vendor/host-i18n/` 重构为不修改宿主安装包的按需加载本地化模块，并新增四层未知插件通用自动礼让、防死循环熔断与 `WeakMap` 100% 无损还原）。
5. **[Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)** — Studio 极简排版、输入框边框结构与暖白浅色配色参考致谢。
6. **[Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)** — 轨道刻度分档、迟滞吸附与阻尼运动曲线参考致谢。
7. **[mobius/dsh-performance-slider](https://github.com/mobius/dsh-performance-slider)** — 性能档位滑块交互与实时反馈设计参考致谢。
8. **[claudenoshujin/claude-web](https://github.com/claudenoshujin/claude-web)** (by `lulu`) — 桌面宠物堆叠交互设计参考致谢（物理逻辑为净室独立实现）。
9. **[wp3171216237/dsh-TUI](https://github.com/wp3171216237/dsh-TUI)** — `MIT License`, `Copyright (c) 2026 chimney (@wp3171216237)`（**Deepy** DeepSeek 蓝鲸桌宠轮廓配色与喷水动画设计参考致谢，以 `16×10` 零描边像素语法独立适配于 `dual-mascot-rig.js`）。

---

### 3. 社区贡献者 (Community Contributors)

感谢原作者 **[@RMvdesi](https://github.com/RMvdesi)** 以及所有推动上游 Obsidian Prism 持续演进的社区伙伴！

- **上游完整社区贡献者荣誉名录与贡献详情**：请见 [**`docs/CONTRIBUTORS.md`**](./docs/CONTRIBUTORS.md)（永久收录全部 PR 贡献者与核心 Issue 定位反馈者，并同步留档于 [`CHANGELOG.md`](./CHANGELOG.md)）。
- 欢迎通过本仓库 [Issues](https://github.com/LYChen328/antigravity-prism/issues) 或上游原项目 [obsidian-prism](https://github.com/RMvdesi/obsidian-prism) 反馈问题与交流。
