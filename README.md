<p align="center">
  <img src="assets/readme/hero.png" width="100%" alt="邵聊职场AI · PRD to Prototype：从 PRD 提取需求依据，先确认页面范围与逐页定义，再生成可交互 HTML 原型、模块标注和开发说明。右侧为真实查看器与双端原型。">
</p>

# PRD → Prototype

**从零散需求资料或已有 Markdown PRD 出发，生成可交互的多页面 HTML 原型，连同页面标注和开发说明一起交付。**

面向产品经理与协作团队的 AI Skill。AI 负责整理资料、拆解需求、定义页面和生成代码；你确认页面范围、功能结构与业务逻辑。

[安装 Skill](#安装-skill) · [运行完整案例](#快速体验) · [查看工作流](#从需求到交付) · [更新日志](CHANGELOG.md)

<a id="从需求到交付"></a>
<p align="center">
  <img src="assets/readme/section-workflow.svg" width="100%" alt="01 从需求到交付：原文有据、两次人工确认、模块标注随附">
</p>

把需求工单、会议纪要、截图、旧文档或口述直接交给 Skill，附上已定的范围和仍有争议的问题。AI 会根据[资料整理指南](references/prd-authoring-guide.md)和[PRD Markdown 模板](references/prd-template.md)输出可评审的 PRD；已有完整 PRD 可直接进入页面拆解。

- **需求有据可查**：保留原文位置和文件指纹，区分需求事实、推断与待确认项。
- **两次人工确认**：先确认“做哪些页面”，再确认“每个页面怎么做”；上游变更会使相关确认失效。
- **多页面可交互**：通过页面树和流程总览查看 Web／移动端原型，体验跨页跳转与业务操作。
- **开发说明随附**：默认查看模块标注，页面级异常规则、验收清单与文档集中在“页面说明”；未决问题计数提醒，人工备注可编辑并保存到项目文件。
- **标注按模块生成**：v2.2 根据对象选择必要说明，校验模块归属与正文；重跑保留未更新维度并同步系统镜像，人工备注独立保存。详见[标注规则](references/annotation-authoring-rules.md)。

<p align="center">
  <img src="assets/readme/workflow.svg" width="100%" alt="五步工作流：需求拆解、人工确认页面范围、人工确认逐页定义、生成多页面 HTML 原型与模块标注、自动校验与离线查看器交付，以及上游变更追溯机制。">
</p>

<details>
<summary>查看 AI原型生成器完整截图（虚构任务板案例）</summary>

![真实任务板原型：页面树、可交互画布、模块标注及开发交付说明](docs/preview.png)

</details>

随包脚本使用 Node.js 内置模块，查看器可离线运行，无 npm 运行依赖。生成页面需要支持 Skill 的 AI 助手；本包不额外要求 API Key，AI 助手本身可能需要相应账号。

<a id="双端演示案例"></a>
<p align="center">
  <img src="assets/readme/section-demos.svg" width="100%" alt="02 双端演示案例：栖木 Studio PC 协同台与拾野 App 移动端">
</p>

两套从零编写的虚构产品，包含已确认的 PRD、逐页定义、可交互页面、模块标注与验收清单，适合体验与录屏。

![栖木 Studio PC 创意协作台与拾野 App 周末体验预约原型](docs/demos/showcase.png)

| 案例 | 完整操作链路 | 启动 |
| --- | --- | --- |
| [栖木 Studio · PC](examples/studio-web/README.md) | 总览 → 项目看板 → 任务状态、子任务与评论 → 素材预览和收藏 | `npm run demo:pc`，端口 8767 |
| [拾野 · App](examples/weekend-app/README.md) | 发现 → 活动详情 → 场次、人数和费用联动 → 预约成功 → 行程与取消 | `npm run demo:app`，端口 8768 |

分别在两个终端运行，打开 [PC 查看器](http://127.0.0.1:8767) 与 [App 查看器](http://127.0.0.1:8768)。案例说明中提供纯业务画面入口、录屏顺序和数据重置方法。图片随包分发，交互只使用本地虚构数据，没有真实交易或消息发送。

<a id="快速体验"></a>
<p align="center">
  <img src="assets/readme/section-quickstart.svg" width="100%" alt="03 快速体验：Node.js 22+ 零运行依赖，本地启动内置任务板">
</p>

需要 Node.js 22+。克隆仓库并运行：

```bash
git clone https://github.com/Jerry0114/prd-to-prototype.git
cd prd-to-prototype
npm run check
npm run demo
```

打开 [http://127.0.0.1:8766](http://127.0.0.1:8766)。如果端口占用：

```bash
node scripts/serve_prototype_project.js --project examples/task-board/prototype --port 8877
```

内置[团队任务板](examples/task-board/README.md)包含任务列表和详情页。可以搜索、筛选、进入详情、标记完成并返回；也可以查看状态规则、编辑标注和打开关联 PRD。任务、成员和确认记录均为虚构测试数据。

默认演示主要业务流程，状态规则集中在右侧说明。确需评审空数据、失败等状态的具体画面时，按需制作独立状态页面，纳入页面地图与逐页确认。

工作台使用独立的页面树、居中画布和说明面板。默认适应画布，支持 25%–200% 七档缩放；说明文字保持原尺寸。按 `/` 搜索页面、`0` 适应画布、`M` 显隐标注、`?` 查看快捷键。窄屏侧栏可收起，标注未保存时切换页面会提醒。

<a id="安装-skill"></a>
<p align="center">
  <img src="assets/readme/section-install.svg" width="100%" alt="04 安装 Skill 与设计规范：即装即用，内置 4 套离线规范与免费 MCP 指南">
</p>

将本仓库整个文件夹放入你的 AI 助手支持的 skills 目录，并保持文件夹名为 `prd-to-prototype`。至少保留 `SKILL.md`、`agents/`、`assets/`、`references/`、`schemas/`、`scripts/`；不要只复制入口文件。

例如 Codex 的用户技能目录为 `~/.codex/skills/prd-to-prototype/`。**若已有同名版本，先备份或使用独立环境，避免覆盖原版本。**安装后重新打开助手会话，使其发现技能。其他支持文件式 Skill 的助手按各自的安装方式使用，未在本仓库声明逐一适配。

示例请求：

> 使用 $prd-to-prototype，把这份会议纪要、需求工单和现状截图整理成 PRD.md。保留每条关键需求的出处，列出影响本期范围的待确认项。本轮只交付 PRD。

> 使用 $prd-to-prototype，读取我的 PRD.md，先给出页面地图和逐页定义供我确认；确认后制作桌面 Web 原型，使用项目现有设计系统，并交付页面标注与验证报告。

本 Skill 不附带企业私有 UI Kit，但内置了 **4 套离线可用的主流开源风格 HTML 设计规范与 CSS Token 资产**（均参考 MIT 许可设计体系，零外部依赖），方便开箱即用：

<p align="center">
  <img src="assets/readme/design-systems.svg" width="100%" alt="内置 4 套离线开源风格设计规范：antd-admin 管理后台、tdesign-mobile 移动端、semi-workspace 明暗双主题协同工作台与 antdx-ai AI 对话分屏工作台。">
</p>

| 预设 ID | 适用场景 | 参考开源体系 | 离线规范入口 |
| --- | --- | --- | --- |
| `antd-admin` | 管理后台（CRUD、权限、表格、抽屉） | Ant Design 5 / Pro（MIT） | [spec.html](assets/design-systems/antd-admin/spec.html) |
| `tdesign-mobile` | App / H5 / 微信小程序移动端 | TDesign Mobile（MIT） | [spec.html](assets/design-systems/tdesign-mobile/spec.html) |
| `semi-workspace` | 现代协同工作台（看板、效率、明暗双主题） | Semi Design（MIT） | [spec.html](assets/design-systems/semi-workspace/spec.html) |
| `antdx-ai` | AI 对话 / Agent 工作台（思维链、Artifact 分屏） | Ant Design X（MIT） | [spec.html](assets/design-systems/antdx-ai/spec.html) |

可直接打开 [规范总览页](assets/design-systems/index.html) 预览全部 4 套效果；如需更高还原度（实时查询官方 Token、组件 API 与 DOM 结构），也可接入免费的官方设计规范 MCP（`@ant-design/cli mcp`、`tdesign-mcp-server`、`shadcn`、`context7`），详见[免费 MCP 接入指南](references/design-system-mcp.md)；如需接入自有设计系统或扩展更多开源规范，见[设计系统接入](references/design-system.md)与[开源设计规范调研清单](references/design-system-catalog.md)。

## 常用命令

以下命令均从 Skill 根目录执行；`my-project` 替换为已存在的业务项目路径。

```bash
# 创建独立产物目录，不生成业务页面、不覆盖已有目录
node scripts/init-prototype-project.mjs --project my-project

# AI 生成模型并取得用户确认之后，检查逐页定义关卡
node scripts/check_page_brief_gate.js --project my-project/prototype

# 复制标准查看器，再由 AI 完成页面及 prototype.json
node scripts/sync_viewer.js --project my-project/prototype

# 校验已生成产物
node scripts/validate_artifacts.js --project my-project/prototype

# 本机查看、编辑并持久化人工标注
node scripts/serve_prototype_project.js --project my-project/prototype
```

`npm test` 运行回归测试；`npm run validate:demo` 检查全部三个示例；`npm run audit:public` 检查公共包中的常见敏感信息和文件边界。可选安装 Playwright 后运行 `npm run test:demos` 实测双端业务链路与两档视口；复用本机 Chrome 时可设置 `PLAYWRIGHT_BROWSER_CHANNEL=chrome`。

## 目录

```text
SKILL.md                 AI 工作流入口
agents/                  助手展示信息
assets/prototype-viewer/  查看器与通用图标
assets/design-systems/    内置 4 套离线开源风格 HTML 设计规范与 CSS Tokens
references/              PRD 整理模板、需求解读、模型、标注、设计规范与开源扩展清单
schemas/                 中间产物 JSON Schema
scripts/                 初始化、同步、预览、校验与标注迁移
tests/                   回归与独立包验证
examples/task-board/     从零编写的完整虚构案例
examples/studio-web/     PC 创意项目协作与素材库
examples/weekend-app/    App 周末体验预约与行程
examples/IMAGE-PROMPTS.json 原创图片提示词与生成方式
docs/                    发布说明及来源文件哈希
```

## 使用边界

原型是沟通与开发参考，不是生产应用。自动校验验证结构与追溯关系，不替代业务确认或浏览器验收。Schema 校验器实现的是本包 Schema 所用的子集，不是通用 JSON Schema 引擎。

本机标注服务没有身份认证，只面向本机使用；写入接口限制为本机同源 JSON 请求。不要将其直接暴露到公网。纯静态托管时，标注只能保存在浏览器中，不能写回项目文件；跨浏览器不共享。

查看器会运行原型项目中的 HTML／JS，只预览你信任的项目。公开分享业务原型前，应另行检查其 PRD、页面数据和人工标注。生成报告、会话标注、压缩包、环境文件和本地日志默认不入库。

## 作者与交流

本项目由 **老邵** 维护。15 年设计经验 × 10 年一线业务实战，目前在金融科技公司负责产品、设计与测试团队，一线带队落地 AI 工作流。

- **公众号 / 视频号 / 小红书 / 抖音**：搜索 **「邵聊职场AI」**，持续更新本
  Skill 的迭代日志、实战演示案例，以及更多职场人真正用得上的 AI 工作流与开源 Skill（包括品牌 PPT 母版生成工具 `brand-ppt-builder`）。
- **使用交流与问题反馈**：欢迎在 GitHub 提交 Issue / PR，或添加独立工作微信
  `shao_thinklab`（可备注“PRD原型”）交流落地卡点与后续需求。
- 完整维护者信息见 [references/ABOUT.md](references/ABOUT.md)。

## 开发与许可

修改查看器主资产后运行同步命令更新示例，再运行 `npm run check`。GitHub Actions 在 Node.js 22 和 24 上运行同一检查。提交 PR 前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

<p align="center">
  <a href="https://github.com/oil-oil/beautify-github-readme"><img src="assets/readme/made-with-beautify.svg" width="300" alt="README made with beautify-github-readme"></a>
</p>

本项目采用 [MIT](LICENSE) 许可；随包 Markdown 解析器的版权与许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。版本迭代记录见 [更新日志](CHANGELOG.md)，首次发布步骤与脱敏范围见 [发布说明](docs/RELEASING.md)。
