# 开源设计规范调研清单与扩展指南

本清单汇总了适合开源分发与商业原型项目参考的主流开源设计体系（全部基于 MIT 等宽松开源协议）。`prd-to-prototype` 已内置其中 4 套高频核心规范的离线 HTML 规范文件与 CSS Token 资产；你可以直接调用内置规范，也可以按本清单继续扩展更多行业或品牌风格。

---

## 一、已内置的 4 套 HTML 规范资产

总览入口：[assets/design-systems/index.html](../assets/design-systems/index.html)  
机器索引：[assets/design-systems/registry.json](../assets/design-systems/registry.json)  
高还原免费 MCP 接入：[references/design-system-mcp.md](design-system-mcp.md)

| 预设 ID | 场景定位 | 参考开源体系 | 协议 | 适用端与视口 | 规范预览与 Token 资产 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `antd-admin` | 管理后台（CRUD、权限、表单、数据表格） | Ant Design 5 / Pro（蚂蚁） | MIT | Web · 1440 / 1280px | [spec.html](../assets/design-systems/antd-admin/spec.html) · [tokens.css](../assets/design-systems/antd-admin/tokens.css) |
| `tdesign-mobile` | App / H5 / 微信小程序移动端 | TDesign Mobile（腾讯） | MIT | Mobile · 390 / 375px | [spec.html](../assets/design-systems/tdesign-mobile/spec.html) · [tokens.css](../assets/design-systems/tdesign-mobile/tokens.css) |
| `semi-workspace` | 现代协同工作台（看板、效率工具、明暗主题） | Semi Design（字节） | MIT | Web · 1440 / 1280px | [spec.html](../assets/design-systems/semi-workspace/spec.html) · [tokens.css](../assets/design-systems/semi-workspace/tokens.css) |
| `antdx-ai` | AI 对话 / Agent 工作台（LUI + GUI 分屏） | Ant Design X（蚂蚁） | MIT | Web · 1440 / 1280px | [spec.html](../assets/design-systems/antdx-ai/spec.html) · [tokens.css](../assets/design-systems/antdx-ai/tokens.css) |

---

## 二、主流开源设计规范完整调研清单（可扩展候选）

以下按典型业务场景整理，供团队选型或自行扩展新预设时直接查阅官网、整页 Demo 与仓库源码。

### 1. 管理后台（Admin）

| 规范名称 | 出品方 | 协议 | 风格与适用场景 | 官网与组件预览 | 整页 Demo / GitHub |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Ant Design 5 / Pro**（已内置 `antd-admin`） | 蚂蚁集团 | MIT | 主色 `#1677FF`，8px 栅格、6px 圆角；查询表格、多步表单、抽屉详情最成熟，国内中后台通用度最高 | [ant.design](https://ant.design/index-cn) / [pro.ant.design](https://pro.ant.design/zh-CN) | [在线预览](https://preview.pro.ant.design/) · [GitHub](https://github.com/ant-design/ant-design) |
| **TDesign Web / Starter** | 腾讯 | MIT | 主色 `#0052D9`，冷静克制的商务蓝，多层级导航与表格筛选规范规整，适合政务/企业中台 | [tdesign.tencent.com](https://tdesign.tencent.com/) | [在线预览](https://tdesign.tencent.com/starter/vue/#/user/index) · [GitHub](https://github.com/Tencent/tdesign) |
| **Element Plus** | 社区 | MIT | 主色 `#409EFF`，传统 Vue 中后台存量项目认知度高，适合老后台增量改造 | [element-plus.org](https://element-plus.org/zh-CN/) | [GitHub](https://github.com/element-plus/element-plus) |

### 2. App / 小程序移动端（Mobile）

| 规范名称 | 出品方 | 协议 | 风格与适用场景 | 官网与组件预览 | GitHub 仓库 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TDesign Mobile**（已内置 `tdesign-mobile`） | 腾讯 | MIT | 主色 `#0052D9`，原生兼顾 App、H5 与微信小程序；44px 触控热区、胶囊导航、底部 TabBar 与半屏弹层规范完整 | [tdesign.tencent.com/mobile-vue](https://tdesign.tencent.com/mobile-vue/overview) | [Tencent/tdesign-mobile-vue](https://github.com/Tencent/tdesign-mobile-vue) |
| **Ant Design Mobile 5** | 蚂蚁集团 | MIT | 主色 `#1677FF`，偏向金融、支付与生活服务类 App；分步表单、安全输入与结果页规范细腻 | [mobile.ant.design](https://mobile.ant.design/zh) | [ant-design/ant-design-mobile](https://github.com/ant-design/ant-design-mobile) |
| **Vant 4** | 有赞 | MIT | 主色 `#1989FA`，电商与零售场景最强（商品卡、SKU 规格弹层、地址与订单流） | [vant-ui.github.io/vant](https://vant-ui.github.io/vant/#/zh-CN) | [youzan/vant](https://github.com/youzan/vant) |

### 3. 现代工作台（Workspace / SaaS 效率）

| 规范名称 | 出品方 | 协议 | 风格与适用场景 | 官网与组件预览 | 整页 Demo / GitHub |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Semi Design**（已内置 `semi-workspace`） | 字节跳动 | MIT | 主色 `#0064FA`，高质感中性灰阶与卡片层级，原生支持明暗双主题，适合协同办公、看板与高密 SaaS 工作台 | [semi.design](https://semi.design/zh-CN) | [GitHub](https://github.com/DouyinFE/semi-design) |
| **shadcn/ui** | 社区 | MIT | 极简黑白灰（`#18181B` 主色 + 1px 细描边）、侧边工作区切换、命令面板与看板视图；适合海外 SaaS、研发工具与极简产品 | [ui.shadcn.com](https://ui.shadcn.com/) | [示例集](https://ui.shadcn.com/examples) · [GitHub](https://github.com/shadcn-ui/ui) |
| **Arco Design / Pro** | 字节跳动 | MIT | 主色 `#165DFF`，风格克制清爽、仪表盘与工作台布局清晰（社区上游更新节奏放缓，静态规范仍适合作为参考） | [arco.design](https://arco.design/) | [在线预览](https://arco.design/pro/preview/dashboard/workplace) · [GitHub](https://github.com/arco-design/arco-design) |

### 4. AI 应用 / Agent 工作台（LUI + GUI）

| 规范名称 | 出品方 | 协议 | 风格与适用场景 | 官网与组件预览 | GitHub 仓库 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Ant Design X**（已内置 `antdx-ai`） | 蚂蚁集团 | MIT | 基于 RICH 范式，提供会话侧栏、Prompts 引导卡、气泡流、思维链折叠、工具调用卡片、Sender 输入框与 Artifact 分屏 | [x.ant.design](https://x.ant.design/index-cn) | [ant-design/x](https://github.com/ant-design/x) |

---

## 三、如何基于本清单自行新增规范资产

如果你希望为自己的团队或垂直行业（如电商移动端 `vant-mobile`、极简工具 `shadcn-workspace`、或内部私有规范）新增一套预设，按以下 5 步即可无缝接入 `prd-to-prototype`：

1. **新建规范目录**：在 `assets/design-systems/<preset-id>/` 下创建两个文件：
   - `tokens.css`：定义 CSS Variables（颜色、字号、间距、圆角、阴影）与带独立前缀的常用组件类，保证纯离线、零 CDN 依赖。
   - `spec.html`：单文件可视化规范文档，引入同目录 `./tokens.css`，展示 Design Tokens、高频可交互组件示例、典型整页样板与 AI 调用约定。
2. **注册元数据**：在 [assets/design-systems/registry.json](../assets/design-systems/registry.json) 的 `presets` 数组中追加一条配置（含 `id`、`category`、`targetPlatform`、`viewports`、`files`、`cssPrefix` 与开源协议来源）。
3. **更新总览入口**：在 [assets/design-systems/index.html](../assets/design-systems/index.html) 中补充对应卡片（总览页也会同步展示 `registry.json` 中的规范清单）。
4. **合规与归属检查**：
   - 不得打包第三方商标 Logo、官网截图、商业字体或远程外部脚本；
   - 如参考了开源设计体系，在 `THIRD_PARTY_NOTICES.md` 中补充对应项目的开源许可声明；
   - 原型示例数据必须全部使用虚构中性文案。
5. **运行自动化校验**：在 Skill 根目录执行 `npm run check`，确保规范注册表完整性检查与公开包安全审计（`audit-public.mjs`）全部通过。
