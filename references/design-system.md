# 项目设计系统

开源版不内置任何企业私有组件、商标、商业字体、专用图标或内部规范；同时内置 **4 套基于主流 MIT 开源设计体系抽象的离线 HTML 规范资产**，开箱即可浏览与调用，也支持用户接入自有设计系统或按清单继续扩展。

## 选型优先级

1. **优先使用用户提供的项目设计系统**：若目标业务项目已有且有使用权的设计规范、Token 或组件库，优先遵循项目既有规则。
2. **未提供自有规范时，选用内置 4 套开源风格预设**：读取 `assets/design-systems/registry.json`（可视化总览见 `assets/design-systems/index.html`），按用户指定或产品形态匹配最合适的一套：

| 预设 ID | 场景定位 | 参考开源体系（MIT） | 推荐视口 | 规范预览与 Token 资产 |
| :--- | :--- | :--- | :--- | :--- |
| `antd-admin` | 管理后台（CRUD、权限、数据表格、表单抽屉） | Ant Design 5 / Pro | Web · 1440 / 1280px | `assets/design-systems/antd-admin/spec.html` / `tokens.css` |
| `tdesign-mobile` | App / H5 / 微信小程序移动端 | TDesign Mobile | Mobile · 390 / 375px | `assets/design-systems/tdesign-mobile/spec.html` / `tokens.css` |
| `semi-workspace` | 现代协同工作台（看板、效率工具、明暗主题） | Semi Design | Web · 1440 / 1280px | `assets/design-systems/semi-workspace/spec.html` / `tokens.css` |
| `antdx-ai` | AI 对话 / Agent 工作台（LUI + Artifact 分屏） | Ant Design X | Web · 1440 / 1280px | `assets/design-systems/antdx-ai/spec.html` / `tokens.css` |

3. **免费 MCP 高还原模式（进阶可选）**：若用户追求准设计稿级组件还原，可在 AI 客户端接入各大开源规范的免费官方 MCP（如蚂蚁 `@ant-design/cli mcp`、腾讯 `tdesign-mcp-server`、官方 `shadcn` MCP 或免费文档桥接 `context7`），在生成页面前实时拉取官方 Token、DOM 结构与组件范例，详见 [免费设计规范 MCP 接入指南](design-system-mcp.md)。
4. **兜底与扩展**：若以上 4 套都不匹配，使用纯本地 CSS、系统字体与轻量 SVG 实现；需要新增其他开源规范（如 TDesign Web、Ant Design Mobile、Vant 4、shadcn/ui、Arco Design 等）时，参考 [开源设计规范调研清单与扩展指南](design-system-catalog.md)。

## 业务原型接入方式

1. 确定目标端（Web 或 mobile）、视口与预设 ID（如 `antd-admin`）。
2. 先读取对应预设目录的 `AI_RULES.md`（视觉基线、布局尺寸与禁止事项）和 `tokens.json`（机器可读设计令牌），再浏览 `spec.html` 中的组件结构与代码片段。
3. 将对应预设目录的 `tokens.css` 复制到目标原型的 `prototype/assets/design-tokens.css`，在业务 HTML 页面中通过相对路径引入，保持全离线、零远程 CDN 依赖：

```html
<link rel="stylesheet" href="../assets/design-tokens.css">
<link rel="stylesheet" href="../assets/project.css">
<link rel="stylesheet" href="../select-controls.css">
```

3. 在 `page-specs/*.json` 的 `designSystemRefs` 中明确登记实际引用的文件与预设 ID，例如 `assets/design-tokens.css (preset: antd-admin)`；不要声称不存在的设计系统检查已通过。
4. Web 至少检查 1440px 与 1280px；移动端至少检查 390px 与 375px。检查中文换行、溢出、状态和关键交互。
5. 查看器品牌与业务品牌分开。需要更换查看器图标时，修改当前 Skill 副本的 `assets/prototype-viewer/prototype-mark.svg`，再运行 `sync_viewer.js`。商业项目素材不应复制回公共仓库。

`examples/task-board/` 是从零编写的虚构任务管理案例。其确认记录仅为校验夹具，不是任何真实用户的授权；处理新 PRD 时必须重新获取页面范围与逐页定义确认。

## 原生下拉组件

没有项目专用下拉组件时，查看器和业务原型共用 `assets/prototype-viewer/select-controls.css`；同步器会将其复制到原型根目录。业务 HTML 在自身 CSS 后引入，例如位于 `pages/` 的页面：

```html
<link rel="stylesheet" href="../assets/design-tokens.css">
<link rel="stylesheet" href="../assets/project.css">
<link rel="stylesheet" href="../select-controls.css">
```

- 单选保留真实 `<select>` 与 `<option>`、可访问名称和键盘操作，仅自定义收起状态的箭头。
- 箭头 12 × 12px，距尾端 12px，垂直居中；起始文字留白 12px，尾端预留 36px，长选项不能覆盖箭头。
- 高度、字体、背景色、边框与焦点跟随所属页面；不要用后加载的 `background` 或 `padding` 简写清除共享箭头与留白。
- 多选或 `size > 1` 的列表不加单选箭头；RTL 将箭头移至左侧，系统强制颜色模式恢复原生箭头。
- 验证业务原型和运行预览中的选项切换，以及 375px、855px 与桌面布局。已有设计系统的独立组件不强行覆盖，但仍检查箭头与文字间距。
