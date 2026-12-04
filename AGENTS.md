# AGENTS.md — Antigravity Prism 定制分支开发约束

本仓库是基于 Obsidian Prism 的 Antigravity Prism 源码部署分支，内部插件 ID 沿用 `obsidian-prism`。开发、修复与审查遵循架构宪法和已接受的架构决策。本分支的界面语种和首包预算探针按 ADR-007 执行。[架构宪法](./.github/ARCHITECTURE.md) · [ADR 索引](./docs/adr/README.md) · [ADR-007](./docs/adr/ADR-007-three-locale-ui-scope.md)

---

## 一、四态真交付铁律（严禁虚报「已完成」）

交付时分别记录以下四个阶段的证据。工作区修改、已合入和已在实机生效须分别说明。

1. **已进仓**要求改动已合入本分支集成线，门禁、版本校验和全量测试通过。验证命令见第七节。
2. **已热同步实机**以受管文件 0-DIFF、退役文件已清理、受保护配置与壁纸的 SHA-256 未变为准。源码部署入口为 `npm run install:plugin`，热同步按安装清单或全量扫描核验。验收时清理插件编译缓存，仅重启经 `.daemon.pid` 校验的插件守护进程，并用 `node tools/install-plugin.cjs --status` 核对安装和守护状态。[安装清单](./src/platform/install-manifest.cjs)
3. **原生二进制已重编**适用于 `installer/` 下的 C# / Swift 改动。构建并替换受影响平台的 Watcher 或 Installer 后，记录实机使用的二进制。尚未替换时明确标注「实机仍使用旧二进制」。
4. **实机真验通过**要求在真实 Antigravity 窗口读取 DOM/CSSOM 并目视核对画面，视觉变更留存 2x 截图。`node scripts/profile-live-perf.mjs` 应为 `HEALTHY`，`node scripts/probe-host-compat.mjs --live` 应为 `brokenCritical=0`。

像 `AGENTS.md` 这样仅供仓库使用的治理文档，验收涵盖内容、相对链接、编码和仓库测试，后三项实机阶段标为不适用。

本分支集成线为 `origin/main`（`LYChen328/antigravity-prism`），`upstream` 对应原项目。大合入后核对本分支与维护者指定备份的提交差异，保护本地未提交草稿。包括 push、tag、Release、评论和关单在内的公开云端写操作均须维护者明示批准。

---

## 二、宿主原生界面与高刷新率体验

- 保留 **Antigravity 原生界面**的图标、侧栏排版、输入框、占位提示和上下文用量展示。正文卡片 `[data-main-content-body]` 的圆角和右下留白由宿主控制。主运行时固定关闭输入框与侧栏重绘，边框光效独立响应 `prismRim` 和 `prismRimStyle`。[前端运行时](./ui-runtime.js)
- **Prism** 提供四套配色、首页与会话极光、悬停或跟随光标的边框光效、首页 Studio 与字符波纹、正文字体和代码字体。工作台增强包括长代码折叠、会话大纲、Omni、行内 Diff 与右键 `/btw`。首页 Studio 默认启用，侧栏 Studio 默认关闭。[分支功能与默认值](./README.md)
- **设置面板**保留「外观 / 交互 / 实用模块 / 配置与关于 / 全部」五个子页签。场景预设、Beta 页、壁纸设置、思考转译分组、全局圆角和测速设置已撤下。处理历史配置时保留兼容读取，维持当前可见入口。[设置面板](./settings-panel.js) · [设置扩展](./src/runtime/settings-ext-beta4.js)

高刷新率优化应减少实际渲染和计算工作，保住现有画质与交互。优先使用编译期扁平化、按需加载、OffscreenCanvas Worker、DOM 读写分离和热路径剪枝。[视觉回归测试](./test/w6-css-turbo-perf.test.mjs) · [渲染性能门禁](./test/gates/performance-fitness.test.mjs)

1. `targetFps` 默认 `native`，`performanceMode` 默认 `balanced`。保持合成动画连续，`style.css` 禁用低帧 `steps()`。切窗时保留宿主运行指示器的动画，按各渲染器条件让空闲的插件 Canvas 休眠。
2. Prism 的会话大纲浮层与右键菜单在 `balanced` 和 `quality` 档保留毛玻璃。仅在 `performance` 或动效关闭时降级，避免滚动、流式输出或失焦时反复切换 `backdrop-filter`。
3. 对话消息和代码块保持原有布局及 `position: sticky` 吸顶。禁止用整段 `content-visibility: auto` 和估算高度引入裁剪或滚动跳动。

---

## 三、变更黄金路径（Golden Paths）

### ① 新增功能、按需通道与配置契约

- 首屏使用 **Channel 1**，其余 16 条独立通道由注册表统一管理。新增通道须声明 `configKeys`、`files`、`budgetBytes`、`shouldEnable()`、`build()` 和清理函数。首屏外的重模块按需加载。通道判定禁用时要求零编译、零注入、零常驻，从启用切换到禁用时清理该通道的监听、定时器及资源。[通道注册表](./src/channels/registry.cjs) · [通道清理](./src/channels/channel-teardowns.cjs)
- **默认配置**下，插件遥测、推理滑块、3D 模型选择器、桌宠、思考翻译和侧栏 Studio 的通道均为 `0 B`。主运行时将 `telemetryModule`、`effortSliderModule` 固定为 `off`。注册表对 `inlineDiff`、`wallpaper`、`settings`、`suggester` 始终启用，判断构建开销须查通道预算报告。[首包运行时](./ui-runtime.js) · [预算门禁](./test/gates/bundle-budget.test.mjs)
- `hostLocalization: "off"` 表示**还原宿主英文**。主窗口 Ch4（`hostI18n`）仍构建并挂载反向还原逻辑，Swarm 子页 Ch4.5（`swarmI18n`）在该模式下为 `0 B`。插件面板语言独立设置。[语言通道](./src/channels/builders-i18n.cjs)
- 在**配置 schema** 声明键、默认值、校验和旧配置别名，使示例配置与所有非可选键一致。变更时同步核对前端兜底和两端原生配置。[配置 schema](./src/config/schema.cjs) · [示例配置](./config.example.json) · [Windows](./installer/common/CdpClient.cs) · [macOS](./installer/macos/Common/CdpClient.swift)
- **插件界面支持三语**。新增用户可见文案须覆盖 `zh-CN`、`zh-TW`、`en`，英文文案零汉字，沿用项目禁用术语检查。默认 `zh-CN`，`auto` 从三语中自动选择。旧配置中的 `ja`、`ko`、`es`、`fr`、`de`、`tr` 回退至 `en`，`yue` 迁移至 `zh-CN`。这些旧值仅用于兼容读取，禁止恢复独立词典或选项。[ADR-007](./docs/adr/ADR-007-three-locale-ui-scope.md) · [语种门禁](./test/gates/i18n-and-version-sync.test.mjs)

### ② 宿主兼容性修复

- 改动宿主选择器前运行 `node scripts/probe-host-compat.mjs --live`，或用 `--snapshot <htmlPath>` 读取已有宿主 HTML，依据真实 DOM 锚点编写选择器。
- 跨模块选择器优先集中维护，在调用点标注 `@host-compat`。[宿主选择器](./src/compat/host-selectors.cjs)

### ③ 原子落盘与热同步

- 安装、升级与热同步复用清单驱动的原子事务和退役路径表，禁止另建手写同步白名单。保留用户的 `config.json`、`obsidian-prism-*.json`、`custom.css`、`wallpapers/`、`vendor/wallpaper/` 中的用户媒体和 `backups/`。[安装清单](./src/platform/install-manifest.cjs) · [仓库同步实现](./src/platform/repo-sync.cjs)
- 本分支默认 `autoUpdate: "off"`。更新通过本地源码重新部署，`npm run inject` 只用于单次注入调试。[源码部署说明](./README.md)

### ④ 模块纪律与四防安全红线

- `src/{utils,config,cdp,compat,compiler,channels,platform}/` 使用 `.cjs`，`src/{daemon,security}/` 使用 `.mjs`，`src/runtime/` 为浏览器脚本与 Worker。保持 Node 22.0 起可用，禁止 CJS 同步 `require('*.mjs')`。依赖图单向无环，守护进程使用显式组合和状态机，禁止原型混入。[会话状态机](./src/daemon/session-fsm.mjs)
- 运行期零外部 npm 依赖，禁止写入 `innerHTML`、`outerHTML` 或调用 `insertAdjacentHTML`。主样式表保持纯 ASCII 并禁用 `:has(`。禁止引入隐藏 PowerShell、WMI、`Add-Type`、`WScript.Shell` 和大段 `node -e`。[架构门禁](./test/gates/architecture-fitness.test.mjs)
- 运行时 CDP 限于 `Page.*`、`Runtime.*`、`Target.*` 和 `Browser.close`。既有性能读取例外仅限宿主兼容性探针的 `Performance.enable`、`Performance.getMetrics`。禁止触碰 `app.asar` 与宿主数据库，本地 HTTP 服务严格绑定 `127.0.0.1`。[安全门禁](./test/gates/security-redteam.test.mjs)

### ⑤ 版本真相源

- 唯一版本源为 `package.json` 的 `version` 字段。升版使用 `node scripts/bump-version.mjs <ver>`，随后运行 `npm run version:check`。[包元数据](./package.json)

---

## 四、门禁不可篡改锁（Immutable Gates Lock）

严禁擅改 `test/gates/*` 的字节或行数阈值、棘轮上限、安全或架构断言，也禁止向 `LEGACY_*` / `ALLOWED_*` 白名单添加条目。确需平台例外时，先呈报原因与替代方案，取得维护者明示批准并补充 ADR 后方可调整。ADR-007 的批准范围仅为界面语种及对应的预算探针列表。[ADR 索引](./docs/adr/README.md)

---

## 五、写/审分离 6 项交卷核验表

编写与审查代理交卷前必须逐项核对，任一项失败即退回。

- [ ] 运行期零外部依赖，`src/` 单向无环，各目录遵守扩展名约定。新建模块同时满足 `<= 800` 行和 `<= 40,960 B`。
- [ ] Ch1 在 `auto`、`zh-CN`、`zh-TW`、`en` 下逐个构建，均须 `< 390,000 B`。`pulse-vial-bridge.js < 31,000 B`，增量 `configRefresh < 4,096 B`。每条通道满足自己的 `budgetBytes`，按启用条件禁用时载荷为 `0 B`。
- [ ] 核对原生图标、侧栏、输入框、上下文用量与正文卡片边距、圆角。保留连续动画、Prism 浮层毛玻璃、后台运行指示和代码块吸顶。
- [ ] 示例配置覆盖 schema 的非可选键，默认值一致。三语文案齐全，英文零汉字，旧语种迁移与 `auto` 选择通过验证，`yue` 无独立词典或选项。
- [ ] 核对 DOM 写入、CSS、CDP 与本地服务安全门禁，确保原子同步保护用户配置与壁纸资产。
- [ ] 按模块域命名测试，严禁新增 `v10x-*` / `w5-*` / `w6-*` / `issueXX-*` 名称。核心文本使用 UTF-8 无 BOM 和 LF，Markdown 相对链接全部有效。

---

## 六、中大版本发版前必做「五防大审 + 带图总验收」（小改不做）

1. **独立并发只读五防大审**（严禁主脑下场读大源码，全权交由独立只读 Swarm 子代理分片审查）：
   - **防屎山 / 防腐化 / 保项目健康**：查 DAG、膨胀棘轮、死代码、配置多端漂移、半拉子过渡壳；
   - **防风控 / 杀软 / 宿主合规**：查 CDP 白名单、0 `app.asar`/宿主 `.db` 触碰、0 AV 敏感脚本链、PE 元数据；
   - **防隐私泄露 / 安全漏洞**：查 0 `innerHTML`、127.0.0.1 回环 + Host/Origin 防护、SSRF、日志 `0o600` 与用户名路径脱敏；
   - **防性能劣化 / 保真优化**：查实机 `profile-live-perf.mjs`、零 C 类负优化回归、0 泄漏与后台休眠。
2. **清单真完独立清算**：同步派 1 名独立只读清算子代理对照待办总账逐条复核“清单真的 100% 完成了吗？”（核代码、核实机 0-DIFF、核原生二进制时间戳、核实机 DOM/画面实证），绝不靠主脑自查打勾。
3. **发现即修 + 复审闭环**：凡检出 P0/P1 或任一清单缺口，立即派独立施工子代理修复并复审过关。
4. **带实机验收截图的总验收 MD**：在实机热同步并替换最新原生二进制后，抓取实机验收截图（存入 Artifact 目录并嵌入），生成完整总验收 `.md` 报告随发版审批包一并呈报。

---

## 七、必跑验证命令与索引

```bash
npm run test:gates
npm run version:check
node scripts/run-tests.mjs --all
```

- 最高架构宪法：[`.github/ARCHITECTURE.md`](./.github/ARCHITECTURE.md)
- 架构决策记录（ADR）：[`docs/adr/README.md`](./docs/adr/README.md)
- 代码签名与发布合规：[`docs/CODE_SIGNING_POLICY.md`](./docs/CODE_SIGNING_POLICY.md)
- 贡献指南与测试规范：[`.github/CONTRIBUTING.md`](./.github/CONTRIBUTING.md)
