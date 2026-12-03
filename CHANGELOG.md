# 更新日志（Changelog）

本文件记录 `prd-to-prototype` 开源版本的演进历史，按时间倒序排列。核心原则为保持需求可追溯、人工确认把关、离线零依赖运行与可验证交付。

## 2026-12-03

### 画布默认展示优化与更新日志
- **优化单页审阅画布占比**：收紧页面审阅模式外圈内边距（`.canvas.is-page-canvas` 调整为 `12px 20px`），并移除 `fitCanvas()` 在页面模式下的重复 `24px` 边距扣减（保留 `4px` 防滚动条缓冲）；流程总览模式维持 `48px` 呼吸边距与 `24px` 适配边距。
- **显著减少移动端上下留白**：常规桌面视口下（工作区高约 `736px`），`375×812` 移动端原型默认自适应缩放由 `77%` 提升至 `86%`，上下留白由约 `49px` 压缩至约 `12px`；Web 页面高度受限时同步增大且保留完整底部投影。
- **同步内置样例与回归测试**：更新查看器静态资源版本号（`20261203-1`），同步全部内置演示案例（`task-board`、`studio-web`、`weekend-app`），并在 `tests/viewer-browser.test.cjs` 中补充移动端默认画布紧凑留白的浏览器回归断言。
- **新增 `CHANGELOG.md`**：梳理并归档自首次发布以来的完整迭代记录。

### 新增 PRD 资料整理工作流与模板（`f7a5bec`）
- 支持直接从会议纪要、需求工单、现状截图、旧文档或口述等零散资料起草可评审的标准 PRD Markdown，显式区分需求事实、方案建议与待确认事项，并保留原文出处。
- 新增 [资料整理指南](references/prd-authoring-guide.md) 与 [PRD Markdown 模板](references/prd-template.md)，同步更新 `SKILL.md`、`README.md` 与 `agents/openai.yaml`。

## 2026-12-02

### 维护者与支持信息完善（`93e82b6` / `6c20b46` / `0c5b5ca`）
- 新增 [references/ABOUT.md](references/ABOUT.md)，完善项目维护者说明、使用交流渠道与 MIT 许可署名。
- 将平台专属打包脚本保留在本地工具链，保持开源仓库零冗余与跨助手中立。

## 2026-12-01

### 内置离线设计规范、双端完整 Demo 与 README 升级（`0cb1f4c`）
- **内置 4 套离线开源风格设计规范**：在 `assets/design-systems/` 新增 `antd-admin`（管理后台）、`tdesign-mobile`（移动端）、`semi-workspace`（明暗双主题协同工作台）与 `antdx-ai`（AI 对话分屏工作台）的纯离线 HTML 规范、CSS Tokens、JSON Token 与 AI 约束规则，附带 [规范总览页](assets/design-systems/index.html)、[开源设计规范调研清单](references/design-system-catalog.md) 及 [免费官方 MCP 接入指南](references/design-system-mcp.md)。
- **新增双端完整演示案例**：从零构建 PC 端 [栖木 Studio](examples/studio-web/README.md) 与移动端 [拾野 App](examples/weekend-app/README.md) 完整闭环原型（含已确认 PRD、逐页定义、模块标注、验收清单及原创图片提示词清单）。
- **增强查看器与回归验证**：查看器支持标注列表“全部展开 / 收起”与阅读细节优化；新增统一多样例校验脚本 `scripts/validate-examples.mjs`、双端浏览器端到端回归测试 `tests/demos.browser.test.cjs` 及独立包规范离线断言。
- **README 视觉升级**：重制品牌主视觉、五步工作流架构图、设计规范展示图与双端案例预览图。

## 2026-10-17

### 模块标注 v2.2 与右侧说明重构（`4d9a269` / `694bbe1` / `04e5a08` / `6a5b4ea`）
- **模块标注 v2.2 体系**：推出向后兼容的模块标注规范，按对象类型声明必需说明维度，强化模块归属与有效正文校验；支持预检干跑与分维度安全重跑（保留未更新维度、同步系统镜像、不触碰人工备注），确立 `page-specs` 为权威数据源。
- **精简右侧审阅面板**：收拢右侧面板为「标注 / 页面说明」两个核心页签（默认展示标注），页面说明采用扁平主次层级、待确认问题计数提醒与无事项不占位设计；标注多条规则自动渲染为易扫读的短清单。
- **视觉与交互打磨**：稳定列表展开/收起时的分割线布局，移除底栏常驻“已保存”提示噪音；新增 16 组标注规则单元测试（`tests/annotations.test.js`）与多项浏览器回归验证。

## 2026-10-16

### AI 原型生成器 UI 刷新与审阅交互升级（`1c39a7f`）
- 重塑单行顶栏工作台与“文档转原型”品牌图标，整合缩放控制、适应画布、页面链接复制与快捷键面板。
- 优化二至三层嵌套页面树导航与标注展开交互，确立独立状态展示页机制（不再强行覆盖页面默认画面），并统一原生下拉框样式（`select-controls.css`）。
- 新增 Playwright 浏览器集成测试套件（`tests/viewer-browser.test.cjs`）与 GitHub Actions CI 自动验证流程。

## 2026-10-15

### 首次公开发布（`9373714` / `24a1227`）
- 发布 `PRD → 需求模型 → 页面地图（确认关卡 1）→ 逐页定义（确认关卡 2）→ 页面规格与可交互 HTML 原型 → 确定性校验` 核心工作流与完整 JSON Schema。
- 内置纯离线、零 npm 运行依赖的标准原型查看器：支持 Web / 移动端独立画布、流程总览、DOM 锚点编号标注、关联 Markdown 安全阅读页与本地人工标注持久化写入服务。
- 附带虚构任务板完整样例（`examples/task-board`）、公共包敏感信息扫描脚本（`scripts/audit-public.mjs`）及独立包安全边界测试（`tests/public-package.test.js`）。
