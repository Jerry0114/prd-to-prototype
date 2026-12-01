# 免费设计规范 MCP 接入指南（高还原输出模式）

`prd-to-prototype` 默认使用内置的 4 套纯离线 HTML/CSS 设计规范资产（零网络、零依赖、开箱即用）。  
如果对组件细节、Token 数值、真实 DOM 结构或复杂交互有**高还原 / 准设计稿级**要求，可以按本指南接入各大开源设计体系的**免费 MCP Server**，让 AI 在生成原型页面前实时拉取官方组件文档、Design Tokens、DOM 结构与官方示例。

---

## 一、主流开源设计规范免费 MCP 核查清单

| 设计规范 | MCP 类型 | 启动命令（`npx`） | 是否免费 / 是否需 Key | 核心能力与适用场景 |
| :--- | :--- | :--- | :--- | :--- |
| **Ant Design 5 / Ant Design X** | 蚂蚁官方内置 MCP | `npx -y @ant-design/cli mcp` | **完全免费** · MIT · 免 Key | 提供 `antd_list`、`antd_info`、`antd_doc`、`antd_demo`、`antd_token`、`antd_semantic`、`antd_changelog`，支持 `--version` 锁定版本；另提供官方 `https://ant.design/llms.txt` |
| **TDesign / TDesign Mobile** | 腾讯官方 MCP | `npx -y tdesign-mcp-server@latest` | **完全免费** · MIT · 免 Key | 提供 `get-component-list`、`get-component-docs`、`get-component-dom`（可查精确 DOM 结构便于样式高还原）、`get-component-changelog`，覆盖 Web / Mobile / 小程序 |
| **shadcn/ui** | 官方内置 MCP | `npx shadcn@latest mcp` | **完全免费** · MIT · 免 Key | 直接浏览、检索并获取官方与社区 Registry 组件源码与结构 |
| **Semi Design / Arco / Vant / AntD Mobile** | 通用文档 MCP（Context7） | `npx -y @upstash/context7-mcp@latest` | **免费可用**（匿名有基础频控；可申请免费 Key 提额） | 实时拉取最新版 Semi Design、Arco Design、Vant 4、Ant Design Mobile 的组件 API、Token 与官方示例，弥补暂无官方独立 MCP 的场景 |
| **Element Plus** | 社区开源 MCP / Context7 | 社区如 `@kucai/element-plus-mcp` 或 Context7 | **开源免费** · 免 Key | 查询 Vue 3 / Element Plus 组件属性与文档示例 |

> **说明**：以上官方 `npx` MCP 均在用户本机以 stdio 方式运行，按需拉取公开开源文档，不向任何收费接口传输业务 PRD。若团队已有真实 Figma 设计稿并追求像素级还原，也可另行接入 Figma MCP 读取设计变量与图层结构。

---

## 二、直接可复制的 `mcp.json` 配置片段

将以下需要的服务器片段加入你的 AI 客户端 MCP 配置文件（如 Cursor、Claude Desktop、VS Code、Codex 等；部分客户端根节点为 `"servers"` 而非 `"mcpServers"`，按客户端格式调整即可）。

### 1. 蚂蚁 Ant Design 5 / Ant Design X（官方免费）

```json
{
  "mcpServers": {
    "antd": {
      "command": "npx",
      "args": ["-y", "@ant-design/cli", "mcp"]
    }
  }
}
```

如需锁定具体版本（例如固定为 Ant Design 5 某一小版本）：

```json
{
  "mcpServers": {
    "antd": {
      "command": "npx",
      "args": ["-y", "@ant-design/cli", "mcp", "--version", "5.20.0"]
    }
  }
}
```

### 2. 腾讯 TDesign / TDesign Mobile（官方免费）

```json
{
  "mcpServers": {
    "tdesign-mcp-server": {
      "command": "npx",
      "args": ["-y", "tdesign-mcp-server@latest"]
    }
  }
}
```

### 3. shadcn/ui（官方免费）

```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```

### 4. Semi Design / Arco / Vant 等通用文档桥接（Context7 免费）

```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"]
    }
  }
}
```

*(如高频使用触发匿名限流，可在 Context7 官网免费注册 API Key 并通过环境变量 `CONTEXT7_API_KEY` 传入。)*

---

## 三、在 `prd-to-prototype` 中的高还原输出工作流

推荐按项目还原度要求选择以下两种模式，两者可以随时切换：

### 模式 A：纯离线内置规范模式（默认 · 快速稳定）
- **适用**：常规 PRD 评审、离线分享给业务方/客户、无外网环境。
- **方式**：直接选用 `assets/design-systems/` 下的 4 套内置完整规范包（`antd-admin`、`tdesign-mobile`、`semi-workspace`、`antdx-ai`），复制其 `tokens.css` 即可离线运行。

### 模式 B：免费 MCP 高还原模式（进阶 · 准设计稿级）
- **适用**：需要严格对齐大厂最新组件细节、复杂表单/表格/弹层交互、或直接准备向正式前端工程过渡的高还原原型。
- **执行步骤**：
  1. 在你的 AI 客户端启用上方对应的免费 MCP（如 `antd`、`tdesign-mcp-server`、`shadcn` 或 `context7`）。
  2. 在 `prd-to-prototype` 通过页面地图与逐页定义确认后（第 8 步），先以内置预设的 `tokens.css` 与 `AI_RULES.md` 作为基础底盘。
  3. 要求 AI 对本页用到的关键复杂组件调用 MCP 工具核查官方最新规范：
     - Ant Design 场景：调用 `antd_token` 查精确变量、`antd_semantic` 查 DOM 结构、`antd_demo` 参考官方交互结构；
     - TDesign 场景：调用 `get-component-docs` 与 `get-component-dom` 获取官方真实 DOM 层次与间距。
  4. **保持最终产物仍兼容标准查看器**：无论通过纯离线 HTML/CSS 像素级复刻，还是通过前端构建产出独立 HTML 页面，每页仍须输出到 `prototype/pages/*.html`、遵守查看器消息协议，并在 `page-specs/*.json` 的 `designSystemRefs` 中标注来源（例如 `"assets/design-tokens.css (preset: antd-admin) + MCP: @ant-design/cli"`）。

### 示例调用提示词

> 使用 `$prd-to-prototype`，读取我的 PRD.md，先给出页面地图和逐页定义供我确认。确认后采用 `tdesign-mobile` 规范制作 390px 移动端原型，并优先通过已连接的 `tdesign-mcp-server` 查询官方组件文档与 DOM 结构，做到高还原交互输出，同时保持最终原型可在本机查看器中离线预览。
