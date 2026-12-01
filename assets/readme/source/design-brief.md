# README 视觉系统说明

## 项目故事
- 受众：需要将 Markdown PRD 转成可交互多页面 HTML 原型，并向研发交付模块标注与开发说明的产品经理与协作团队。
- 一句话价值：从 Markdown PRD 出发，经过页面地图与逐页定义两次人工确认，生成可交互的多页面 HTML 原型、模块标注与开发说明。
- 主证据：仓库内「AI原型生成器」真实查看器截图（`viewer-proof.png`，来自 `docs/preview.png`）与真实移动端成品「拾野 App」（`mobile-proof.png`，来自 `docs/demos/weekend-discover.png`）。
- 第一步行动：克隆仓库运行 `npm run check && npm run demo`，或将仓库放入 skills 目录调用 `$prd-to-prototype`。

## 视觉规范
- 配色：纸白画布 `#FAFBFD`、卡片白 `#FFFFFF`、细边线 `#DDE3F0`、轻选中 `#EEF1FD`、主文字 `#181C27`、次级文字 `#5B6478`、知觉蓝主色 `#2537B8`、深蓝 `#162473`、校验绿 `#16724D`。
- 字体：系统无衬线字体栈（`-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'PingFang SC', 'Segoe UI', 'Noto Sans SC', sans-serif`）与系统等宽字体栈（`ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace`）。
- 标志性母题：折带 P 品牌标志、编号标注圆点（`①` `②`）、人工确认蓝框关卡与建筑标尺角标。

## 资产清单
- `assets/readme/hero.png`：混合式 SVG 合成首图（`2400 × 1360` PNG，源文件为 `source/hero-layout.svg`、`source/hero-subject.png`、`source/viewer-proof.png`、`source/mobile-proof.png`，可由 `node assets/readme/source/render-hero.cjs` 重新渲染）。
- `assets/readme/workflow.svg`：五步流程与上游变更追溯纯 SVG 图（`1200 × 440`）。
- `assets/readme/design-systems.svg`：4 套内置离线开源风格设计规范纯 SVG 示意图（`1200 × 320`，配色取自各预设真实 `tokens.css`）。
- `assets/readme/section-workflow.svg`、`section-demos.svg`、`section-quickstart.svg`、`section-install.svg`：配套章节标题纯 SVG（`1200 × 124`）。
