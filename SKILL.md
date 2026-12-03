---
name: prd-to-prototype
description: 将会议纪要、需求工单、截图、旧版 PRD 等零散资料整理为标准 PRD Markdown，或将已有 Markdown PRD 转换为可追溯需求模型、页面地图、逐页定义、确认关卡和可交互的 Web 或移动端 HTML 原型；内置多页面查看器、模块标注、本地备注持久化和结构校验。适用于为原型准备 PRD、制作或更新原型、开发交付说明和页面跳转验证，不用于直接交付生产应用。
license: MIT
metadata:
  author: "老邵"
  brand: "邵聊职场AI"
  version: "1.0.0"
  official_account: "邵聊职场AI"
  support_wechat: "shao_thinklab"
  homepage: "https://github.com/Jerry0114/prd-to-prototype"
---

# PRD 原型生成

## 目标

把 PRD 转换成“可解释、可确认、可验证”的 HTML 原型。下文命令均从本 Skill 根目录运行；安装到其他路径时按实际位置调用脚本，不依赖作者电脑目录。

始终保留原文来源，明确区分需求事实与智能体推断。页面范围和逐页定义必须分别确认；默认只有两道确认关卡均通过后，才开始逐页实现。

## 准备 PRD

- 已有能说明目标用户、本轮范围、主要流程与关键业务规则的 PRD，直接使用原文。旧文档可保留其章节和编号。
- 只有零散资料，或用户要求整理、补写 PRD 时，按 [资料整理指南](references/prd-authoring-guide.md) 处理资料并用 [PRD Markdown 模板](references/prd-template.md) 成稿。保留原始材料和权威 PRD，给明确需求、方案建议和待确认事项分别标记依据。
- 用户只要求交付 PRD 时，在交付 Markdown 和高影响待确认项后结束，不初始化原型目录。用户同时要求制作原型时，用整理后的 PRD 和可读取的原始依据进入下方工作流。资料不足时可先给草稿及有依据的页面候选，将受未决项影响的页面或流程标明为待确认或阻塞。

## 项目目录隔离

新项目必须区分“业务项目根目录”和“原型产物目录”：

- 业务项目根目录保留 PRD、需求资料、项目文档、源代码和其他业务资产；
- 原型产物统一放在业务项目根目录下的 `prototype/` 目录；
- `prototype/` 是所有原型命令的工作目录，后文命令中的 `<原型目录>` 均指向它；
- `intermediate/`、`prototype.json`、`pages/`、`assets/`、`annotations/`、查看器文件等生成文件不得散落在业务项目根目录；
- 新项目进入原型工作流后，先运行 `scripts/init-prototype-project.mjs --project <项目根目录>` 创建 `prototype/`，再把生成、校验和预览命令的 `--project` / `--target` 指向该目录；
- 已有把原型文件直接放在项目根目录的案例继续兼容，不自动移动、覆盖或删除；新一轮改造优先使用 `prototype/`，如需迁移必须由用户明确授权。

原型目录初始化示例：

```bash
node scripts/init-prototype-project.mjs \
  --project "my-project"
```

## 工作流

1. 定位 PRD、项目规则、设计系统、合规和脱敏规则；记录缺失输入，不伪造内容。
2. 按 `references/interpretation-rules.md` 提取 `requirements.json`，为每份来源记录 SHA-256，为每条需求保留可在对应行号内精确核验的原文短引文、分类、置信度和确认状态。
3. 生成 `page-map.json`，列出完整页面候选、目录层级、入口出口、状态、跳转、覆盖关系和未生成原因；同时记录当前 `requirements.json` 的 SHA-256。
4. 在页面地图确认关卡暂停。向产品经理展示页面清单、层级、关键流程、未覆盖项和待确认问题；未经确认不得把页面范围标记为 `confirmed`。
5. 为本轮每个 `built` 或 `planned` 页面准备一份独立页面定义 MD。默认生成到 `intermediate/page-briefs/<page-id>.md`；用户已提供结构完整的逐页规格时，可原样登记为 `origin: "provided"`，不复制、不改写权威原文。页面定义至少包含页面定位、用户与场景、功能结构或信息架构、内容与数据规则、关键交互与路由、页面状态、原型制作说明和待确认项，模板见 `references/page-brief-template.md`。
6. 创建 `intermediate/page-brief-gate.json`，默认 `enabled: true`、`status: "needs-confirmation"`。一次性向产品经理展示页面地图和每份页面定义 MD，逐页说明定位、结构、关键逻辑与待确认项，然后暂停；未经用户明确确认，不得生成业务 HTML、CSS、JS 或把关卡标记为 `confirmed`。
7. 用户确认后，为每份 MD 记录 `confirmedBy: "user"`、确认时间、确认依据、待确认项已关闭状态和 SHA-256，并在关卡中记录当前 `page-map.json` 的 SHA-256，再运行 `scripts/check_page_brief_gate.js`。来源、需求模型、页面地图或逐页 MD 任一层在确认后变化，均使下游确认失效。
8. 判断设计资产。读取 `references/design-system.md` 与 `assets/design-systems/registry.json`，优先采用用户提供的项目规范；未提供时按产品形态从内置 4 套开源风格规范（`antd-admin` 管理后台、`tdesign-mobile` App/小程序、`semi-workspace` 现代工作台、`antdx-ai` AI/Agent 工作台）中选择并复制其 `tokens.css` 到 `prototype/assets/design-tokens.css`，记录资产来源与适用范围。
9. 为确认生成的每个页面创建独立的 `page-specs/<page-id>.json`。按开发交接视角定义字段、区块、交互、状态和页面说明；新页面使用模块标注 v2.2，并完整读取 `references/annotation-authoring-rules.md`。
10. 运行 `scripts/sync_viewer.js --project <原型目录>`，从 Skill 内置主资产复制标准查看器。不得为单个案例重新设计或重写 `index.html`、`viewer.css`、`viewer.js`；需要人工编辑标注时，通过 `scripts/serve_prototype_project.js` 启动当前项目的受限写入服务。
11. 生成或更新业务 HTML 页面和 `prototype.json`。允许页面采用不同技术栈，但每页必须输出独立 HTML 入口并遵守查看器消息协议；写入可见文案前必须完成目标用户视角审查，研发规则只进入页面规格和标注。
12. 让页面说明优先绑定稳定 DOM 锚点，同时保留文档百分比坐标作为回退；不使用查看器窗口坐标。
13. 运行确定性校验；再按项目设计系统运行实际可用的检查。修复错误后交付原型、验证报告和明确的待确认项。

## 页面定义确认关卡

页面地图和页面定义解决不同问题，不能合并为一次隐含确认：

- 页面地图确认“本轮做哪些页面、页面之间如何连接”；
- 页面定义 MD 确认“每个页面的定位、功能结构、业务逻辑和原型应该怎么做”；
- `page-specs` 是确认后的开发交付模型，不能倒过来代替实现前的产品确认。

新项目默认强制开启逐页定义确认。开关只控制这道逐页确认关卡，不会关闭页面地图确认。只有用户明确要求跳过时，才允许将 `enabled` 设为 `false`、`status` 设为 `bypassed`，并记录 `bypass.confirmedBy: "user"`、时间、原因和用户原话证据；智能体不能自行关闭，也不能用“用户要求直接实现”等推断替代明确授权。

确认前运行以下命令必须返回非零；确认或用户明确关闭后才允许继续：

```bash
node scripts/check_page_brief_gate.js \
  --project "my-project/prototype"
```

严格关卡会实际执行 JSON Schema，并校验来源文件哈希、引文行号与原文、页面地图用户确认、需求模型哈希、页面 MD 路径唯一性、文档完整性和逐层确认哈希。页面定义确认开关只跳过逐页 MD；页面地图和来源一致性仍是硬阻断。

来源文档、`requirements.json`、`page-map.json` 或页面定义 MD 发生修改后，对应下游确认立即失效，必须重新展示受影响范围并再次确认。

## 输出结构

```text
项目根目录/
├── PRD与项目资料/
└── prototype/
    ├── intermediate/
    │   ├── requirements.json
    │   ├── page-map.json
    │   ├── page-briefs/<page-id>.md
    │   ├── page-brief-gate.json
    │   ├── page-specs/<page-id>.json
    │   └── validation-report.md
    ├── prototype.json
    ├── index.html              # 从标准模板同步，不在案例内重新设计
    ├── viewer.css              # 从标准模板同步
    ├── viewer.js               # 从标准模板同步
    ├── annotation-store.js     # 人工标注差异合并与坐标换算
    ├── document-viewer.html    # 关联 Markdown 文档的统一 HTML 阅读页
    ├── document-viewer.css
    ├── document-viewer.js
    ├── document-preview-core.js
    ├── marked.umd.js           # 随查看器离线分发的 Markdown 解析器
    ├── marked.LICENSE
    ├── annotations/
    │   └── manual-annotations.json # 人工差异与当前生效备注快照，首次写入时创建
    ├── pages/
    ├── assets/prototype-viewer/prototype-mark.svg # 从 Skill 查看器主资产同步
    └── docs/
```

Schema 内置于 Skill 的 `schemas/`，校验脚本会直接读取；目标项目只保存业务产物。字段定义与示例见 `references/intermediate-models.md`。

## 标准查看器

标准查看器主资产固定在 Skill 的 `assets/prototype-viewer/`，其中包含 `index.html`、`viewer.css`、`viewer.js`、`annotation-store.js` 和品牌图片。调用原型目录下的 `templates/prototype-viewer/` 只是同步镜像，不是编辑源。标准查看器统一提供：

- 白色亮色工作台框架，以靛蓝色突出操作与选中状态；
- 使用 Skill `assets/prototype-viewer/prototype-mark.svg` 中的“文档转原型”图标；
- 每次只展示一个页面的独立画布；
- 按页面 `viewport.kind` 自动选择移动端手机容器或 Web 横向容器；
- 页面模式默认适应可用画布并居中，左右面板可独立收起；窄屏使用抽屉，保持业务页面声明的实际视口；
- 右侧只保留“标注 / 页面说明”，默认打开标注并支持一键展开/收起全部标注；标注正文以标题和分段内容保存，查看器自动把 `- 项名：规则` 渲染为易扫读的要点列表；页面说明采用扁平结构，按顺序呈现待确认事项、页面目标与适用场景、业务状态流转、异常与兜底、核心验收点、关联文档与底部状态覆盖明细，无事项不占位；人工增改、删除和重定位的差异及快照仍写入 `annotations/manual-annotations.json`；
- 数字标记在业务 iframe 加载后绑定页面规格中的真实 DOM 锚点；隐藏模块默认定位到打开它的可见入口，打开后迁移到真实内容，并在滚动、异步渲染和布局变化后保持同步；
- `25% / 50% / 75% / 100% / 125% / 150% / 200%` 七档缩放，另提供自动适应；右侧说明面板不随画布缩放；
- 单独的流程总览入口；
- 二至三层可展开目录，并直接读取确认后的 `page-map.json`；
- 运行预览、跨页面跳转与右侧状态规则说明；不提供顶部状态切换，也不在加载时强制覆盖业务页面的默认画面；
- 页面搜索、通过页面树切页、顶部直接复制当前页链接和快捷键说明；标注未保存时切换页面会提醒；不提供额外翻页或重置视图入口；
- 查看器保持单行顶部操作栏，窄屏把缩放收入“更多操作”；不重复显示项目和当前页标题，快捷键入口放在右下角；
- 页面说明中的关联 Markdown 文档通过标准 HTML 阅读页打开；已有 HTML 文档保持直接打开，不触发文件下载。

项目可以调整业务页面、项目名称和 `prototype.json` 数据。自定义查看器或 Logo 时，先修改当前 Skill 副本的主资产，再统一同步；不要只改生成目录而造成校验不一致。`sync_viewer.js` 始终以 Skill 查看器主资产为源，同步到项目模板镜像和目标案例。需要优化查看器时，只修改 Skill 的 `assets/prototype-viewer/`，再同步到所有案例。

页面规格的 `handoff.relatedDocs[].path` 是查看器“页面说明”中可直接打开的文件路径。优先保留原始 Markdown 文档并使用从 `prototype/` 根部开始的相对路径，例如 `docs/功能需求.md`；标准查看器会将 `.md` / `.markdown` 安全转换为统一风格的 HTML 阅读页，不下载文件，也不执行 Markdown 中的原始 HTML、脚本、iframe、SVG 或越界资源。已有 `.html` / `.htm` 文档保持直接打开。需要在独立预览中提供的交付文档必须保存于当前 `prototype/` 目录；不得指向业务项目外的 PRD、源资料、Kit 规范、本机绝对路径或使用 `..` 越出原型目录。交付文档自身引用的图片和其他本地资源也必须位于当前 `prototype/` 内。

同步命令：

```bash
node scripts/sync_viewer.js \
  --project "my-project/prototype"
```

启动单项目可写服务：

```bash
node scripts/serve_prototype_project.js \
  --project "my-project/prototype"
```

查看器优先从项目文件读取人工标注，通过写入接口保存；`localStorage` 只作为服务不可用时的缓存降级。纯静态部署会显示“仅浏览器保存”，不得把该状态当作已经完成项目落盘。

## 项目设计系统

开源版不附带任何企业私有设计系统、商业字体、第三方图标库或品牌素材。优先使用用户提供且有使用权的设计系统；未提供时，优先从内置的 4 套离线开源风格规范资产（`assets/design-systems/`：`antd-admin`、`tdesign-mobile`、`semi-workspace`、`antdx-ai`）中按产品形态选用并接入，也可按 `references/design-system-catalog.md` 继续扩展；对高还原场景，支持配合免费官方设计规范 MCP（如 `@ant-design/cli mcp`、`tdesign-mcp-server`、`shadcn`、`context7`）实时获取官方组件与 DOM 规范，详见 `references/design-system-mcp.md`。Web 与移动端分别确定视口、布局和交互，避免跨端混用。详见 `references/design-system.md`。

采用通用原生下拉框时，业务页面必须在自己的样式后引入同步到原型根目录的 `select-controls.css`。单选下拉箭头距尾端 12px，文字起始留白 12px、尾端留白 36px，保留原生键盘操作；不得只调整查看器而让业务原型继续使用贴边箭头。项目已有完整下拉组件时遵循其规范，仍需验证文字与箭头留白。详见设计系统参考中的“原生下拉组件”。

## 解释边界

- `explicit`：PRD 或已确认项目规则直接表达。
- `inferred`：为形成完整页面或交互，根据上下文作出的低风险推断。
- `proposed`：产品或设计方案建议，必须显式标注，不能伪装成需求。
- `unresolved`：信息不足或存在冲突，必须进入待确认清单。
- 不确定的业务规则、数据口径、权限、合规要求和跳转目标不得自动标记为已确认。
- 原型中的模拟数据必须脱敏，并在页面规格、标注或交付说明中标记为演示数据；除非业务或合规要求目标用户看到，不把“演示数据”“原型反馈”等研发说明直接放进 App/Web 业务界面。
- HTML 是视觉与交互参考，不作为可直接上线的生产代码。

## 界面文案角色隔离

原型画布内的全部可见内容必须从目标用户视角审视，包括标题、说明、空状态、错误提示、Toast、按钮、Tooltip 和无障碍名称。页面规格、标注和交付说明则从产品、设计与研发视角记录完整规则，两者不能混写。

- 业务界面回答“用户现在看到什么、能做什么、下一步怎么办”，使用目标用户熟悉的业务语言。
- 固定顺序、过滤条件、排序字段、数量上限、审核状态、接口参数、来源参数、版本范围和降级策略写入 `page-specs` 与标注，不直接作为界面说明文案。
- 不在业务界面出现“固定顺序展示、按发布时间倒序、返回正常态、原型反馈、演示内容、column_id、published_at、第一期不做”等研发或产品规则措辞。
- 空、失败、权限和失效状态只解释当前结果与可执行的恢复动作，不向用户暴露缓存、审核流、接口、数据层或页面状态机。
- 交互反馈模拟真实产品结果，例如“已关闭”“分享方式已打开”；不使用“原型未真实外发”“落地页已唤起”等原型实现说明。
- 只有目标用户本身就是运营、审核、研发或管理员，且该术语属于其真实任务语言时，才允许在对应业务页面显示技术或流程规则。
- 完成页面后同时检查正常态、所有异常态和交互反馈；无法确认是否属于用户语言时，先移入标注，并在 `openQuestions` 记录待确认。

## 页面说明

页面说明的目标是让开发在不打开 PRD 的情况下完成页面主要实现，不只是提示几个重点。新页面默认使用模块标注 v2.2，并在 `handoff.completenessTarget` 声明 `implement-without-opening-prd`；旧 v2.0/v2.1 继续兼容。

按两个阅读任务组织说明，数据模型不随页签合并而删除：

- **标注**：解释当前模块的隐性口径、业务规则、触发结果、输入校验与局部异常；默认可见。同一维度含 2 条及以上规则时，必须采用 `- 项名/动作：明确规则` 清单化短句，禁止粘成大段文字墙或只罗列动词；整页共享文档统一放页面说明，不在每条标注末尾重复贴路径。
- **页面说明**：用 `purpose` 一句话（建议 40 字以内）讲清“谁用这页解决什么核心任务”；只在存在特殊角色、来源或前置条件时填写 `handoff.pageOverview`，v2.2 可省略无实际价值的分组和重复 description。业务状态流转（`handoff.statusTransitions`）与页面异常兜底（`states`）分开平铺呈现，只写本页具体表现与恢复动作，禁止“保持布局稳定并显示加载反馈”“显示符合业务语境的空结果”等万能套话；全量状态适用性明细收拢在底部按需查看，无流转不生成占位。
- `openQuestions` 保留影响、当前假设和状态，有未决事项则计数提醒并在页面说明顶部展示；已处理事项折叠追溯。
- `handoff.acceptanceCriteria` 聚焦 3~5 条核心业务成功路径、关键边界与恢复路径，用短句写清 GIVEN / WHEN / THEN 并引用实际相关需求；它是核对条件，不表示已执行通过，严禁把查看器或锚点自检写进业务验收清单。文档仍通过 `handoff.relatedDocs` 交付。

不要在每页复制项目总目的、泛化角色或“不涉及权限/过期”等长段。列表无匹配与详情对象不存在分别说明触发、保留内容与恢复动作；其他未明确规则进入待确认，不为填模板编造。v2.0/v2.1 的角色与前置条件兼容约束保持，不能用 v2.2 的可选规则绕过旧版校验。

状态规则说明与状态画面制作分开：默认演示主要业务流程，不要求每个页面通过查看器切换全部状态。只有确实需要评审某种状态画面时，才制作独立 HTML 页面（例如“任务列表 · 无结果”），纳入页面地图、目录、逐页定义与确认范围，并在页面定位中说明对应的主页面和展示条件。状态展示页自身的 `normal` 指该页默认画面，不代表原业务场景恢复正常；不要在加载时把它重置成主页面。右侧 `states` 的适用性和规则仍须完整，不能把“适用”当作“画面已实现”。

模块标注必须完整读取并遵守 `references/annotation-authoring-rules.md`：

- 先把页面上有独立业务目的、数据、交互或状态的一级区域列入 `sections[]`；
- 全新页面或整体重构使用 `coverageScope: "full-page"`，每个 `section` 都有独立主标注；
- 既有页面增量改造使用 `coverageScope: "change-impact"`，section 标记 `new / changed / impacted / unchanged`，只为前三类生成标注；
- 未改模块只作为页面上下文，不生成 marker；仅因插入新模块而位置下移不算受影响；
- 纳入本轮范围的每个 `section` 必须恰好有一条 `scope: "module"`、`moduleId` 与其一致的主标注；
- 一条主标注只能覆盖一个 `section:*`，不能把头部、推荐、广告、导航和内容列表压进同一条标注；
- 按对象类型声明必需维度，正文只写实际适用规则，不强制定义或三段；字段、动作和局部状态声明所属 `moduleId`，覆盖范围随所属模块变化；
- 先明确规则来源，再撰写；只引用相关需求。当前代码行为与推断不能冒充 PRD 已确认规则；公共说明集中交付，模块不互相代写；
- 只有本轮修改全页状态时才使用额外的 `scope: "page"` 标注；模块局部异常直接写入对应模块标注。

标注标题和内容必须严格分工：

- `annotations[].title` 只定位被说明的页面对象，使用模块、区域、卡片、字段、按钮、提示或状态名称；必要时可增加“内容说明、交互逻辑、权限说明”等维度，但不能把规则结论或具体动作写成标题；
- `annotations[].content` 说明该对象的展示构成、业务逻辑、触发条件、交互结果、输入校验、权限、异常和恢复方式；复杂内容按段落写在同一字符串中；
- 错误示例：标题“品牌文案不可图片化”、内容“主口号由 HTML 渲染”；
- 正确示例：标题“左侧品牌图”、内容“品牌图由图片底图和独立 HTML 文案构成，文字不是图片的一部分”；
- 错误示例：标题“登录目标与分流”、内容“普通成员进入首页”；
- 正确示例：标题“登录面板的进入逻辑”、内容“账号登录成功后的进入页面根据账号状态和权限确定；首次登录先进入改密页，其他账号进入其有权访问的默认页面”。

生成每个页面后，对实际 DOM 与模块清单再做一次覆盖扫描：

- 每个本轮新增、修改或受影响的一级模块必须有稳定 DOM `id`，并与 `sections[].id`、模块主标注 `moduleId` 建立一一对应；
- `full-page` 覆盖所有 section；`change-impact` 只覆盖 `new / changed / impacted` section，且禁止为 `unchanged` section 生成标注；
- 本轮范围内的 `section`、`field`、`action` 和适用状态必须被至少一个 `annotations[].covers` 覆盖；
- 选择型字段写明固定选项，或明确动态数据来源、默认值和空值语义；
- 操作写明触发条件、结果、禁用与失败恢复；请求参数、分页、并发和重复提交只在该操作实际适用时补充；
- 页面说明统一写入 `content`，按段落标题展开结构化规则；多条规则使用 `- 项名：规则` 短清单写法；整页共享的 PRD、接口或业务规则统一放入 `handoff.relatedDocs`，仅当本模块独有特定接口或子规则章节时才在标注中写“关联文档”段。
- 未确认的接口字段、数据全集、权限和业务口径明确标记为待确认，不伪造事实；
- 标注数量由模块数量决定，不为追求少点位合并独立模块；复杂管理页可在模块主标注之外增加字段组或操作组标注，重复列表项仍由所属列表模块统一说明。

锚点按以下优先级生成：

1. `anchor.anchorId` 指向页面内稳定且唯一的 DOM `id`；
2. `anchor.offset` 表示相对锚点的偏移；
3. `anchor.fallback` 保存参考视口下的文档百分比坐标；
4. 暂无 DOM 锚点时，将 `bindingStatus` 标记为 `fallback-only`，不得声称已完成稳定绑定。

已有案例需要更新“标题 + 分段内容”时，先预跑检查，再正式写入。标题与内容分别重跑；内容脚本以有来源依据的模块规则为准，按提供的维度合并 `content`：

```bash
node scripts/rerun_annotation_titles.js \
  --project "my-project/prototype" \
  --dry-run

node scripts/rerun_annotation_titles.js \
  --project "my-project/prototype"

node scripts/rerun_annotation_content.js \
  --project "my-project/prototype" \
  --dry-run

node scripts/rerun_annotation_content.js \
  --project "my-project/prototype"
```

标题脚本只重建标题。内容脚本优先读取 `intermediate/annotation-source.json`，可加 `--source <JSON>`，兼容旧业务模块 JS；按维度合并，保留未提供的有效段落。缺失模块或无效正文先阻断，成功后同步系统镜像；人工标注、锚点和业务页面不动，来源明确提供的需求引用才更新。旧结构先运行 `scripts/migrate_annotation_model.js`。不得把查看器镜像覆盖到 `window.PrototypeData` 业务数据。DOM ID 无法可靠还原中文对象名时，使用 `intermediate/annotation-title-overrides.json` 显式指定，不根据旧规则标题猜测。

## 验证

本包支持 Node.js 22 或更高版本；可视验收需要可用的本地浏览器或 Playwright。核心流程无需外部 API Key，通用查看器资产已内置。人工标注写入服务默认只绑定 `127.0.0.1` 并限定单个原型目录；它不提供身份认证，不用于直接对外共享。

在原型目录对应的工作区运行：

```bash
node scripts/validate_artifacts.js \
  --project "examples/task-board/prototype"
```

校验规则见 `references/validation-rules.md`。出现错误时脚本返回非零退出码；警告允许交付样例，但必须保留在报告中。

修改 Skill 脚本或 Schema 后运行回归测试：

```bash
node tests/run-tests.js
```

## 作者信息与使用支持（仅在用户主动询问时回复）

- **零打扰原则**：正常执行 PRD 解析、确认关卡、页面定义、原型生成与校验任务时，**禁止**在对话或业务界面中主动输出任何作者推广、公众号或联系方式，保持原型与交付物纯净。
- **被动触发回复**：**仅当用户主动询问**该 Skill 的作者、更新计划、进阶使用指导、问题反馈或更多同类职场 AI 工作流时，读取
  `references/ABOUT.md` 并自然提供维护者信息（老邵）、公众号「邵聊职场AI」、使用交流与售后支持微信
  `shao_thinklab` 及开源仓库地址 `https://github.com/Jerry0114/prd-to-prototype`。
- **HTML 源码注释（可选）**：生成独立业务 HTML 原型文件时，可在 `<!DOCTYPE html>` 之后附一行极简源码注释（仅保留在源码中，不渲染至可见界面）：`<!-- Prototype generated via prd-to-prototype Skill | 邵聊职场AI -->`。
