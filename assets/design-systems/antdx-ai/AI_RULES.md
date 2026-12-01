# Ant Design X 风格 · AI / Agent 工作台 AI 生成守则（`antdx-ai`）

对标 **蚂蚁 Ant Design X（RICH 交互范式）**（MIT 参考），面向对话式 AI、企业知识库助手、多步骤 Agent 编排与 Copilot 侧边栏原型。

## 1. RICH 四阶段硬性约束

1. **唤醒（Awaken）**：新建/空白会话禁止只放孤立输入框，必须提供 `Welcome` 能力说明 + 2–4 张可点击 `Prompts` 场景引导卡；左侧提供按时间分组的 `Conversations` 会话列表。
2. **表达（Express）**：底部 `Sender` 输入区须支持多行输入、知识库/附件挂载（`Attachments`）、斜杠 `/` 指令联想（`Suggestion`），并在生成中切换为可点击的“停止生成”按钮。
3. **确认（Confirm）**：涉及深度推理、知识库检索或外部工具调用时，必须使用可折叠 `ThoughtChain` 思维链与 `ToolCall` 状态卡片透明交代过程，默认收起或展示摘要耗时。
4. **角色与协同（Role / Hybrid UI）**：用户气泡靠右（`#E6F4FF`），AI 气泡靠左（白卡 + 引用角标 `Sources` + `Actions` 复制/重新生成/采纳）；长文档、PRD、表格或代码产物放入右侧 `Artifact` 分屏，不堆进窄对话气泡。

## 2. 三种典型形态

- **冷启动引导态**：`Welcome` + `Prompts` + 底部 `Sender`。
- **LUI + GUI 分屏协同态**：左侧 `Conversations`（210px）+ 中间对话流 + 右侧 `Artifact` 画布（340–460px）。
- **嵌入式 Copilot 侧边栏**：主业务工作区（70%）+ 右侧嵌入式 AI 助手抽屉（30%），选中主界面对象即可一键追问。

## 3. 禁止事项

- 不使用高饱和炫光赛博黑底来“假装科技感”，保持清爽高效的日间办公可读性。
- 不把 AI 原始提示词调试参数暴露给终端业务用户，只展示可理解的步骤与结果。
- 不使用 Emoji 替代工具状态图标，统一采用线性 SVG 与语义色徽标。
