# 栖木 Studio · PC 创意项目协作台

包含工作总览、项目看板、素材库 3 页，以及任务详情抽屉、新建任务和素材预览。页面范围、逐页定义与视觉方案已在制作前取得用户确认。

从零编写的虚构案例，用于展示总览、项目看板、任务抽屉与素材库组成的完整业务链路。品牌、项目、成员、日期和文件内容均为原创演示设定，不代表实际业务。

- [PRD](prototype/docs/PRD.md)
- [双端制作方案与录屏路径](../DEMO-REVIEW.md)
- [工作总览定义](prototype/intermediate/page-briefs/overview.md)
- [项目看板定义](prototype/intermediate/page-briefs/project-board.md)
- [项目素材库定义](prototype/intermediate/page-briefs/asset-library.md)

使用开源包标准查看器与通用样式，不使用企业 Kit。原型文件统一放在 `prototype/`，数据与 App 案例隔离。

## 运行与录屏

从仓库根目录运行：

```bash
npm run demo:pc
```

- 查看器与模块标注：[http://127.0.0.1:8767](http://127.0.0.1:8767)
- 纯业务画面：[工作总览](http://127.0.0.1:8767/pages/overview.html)、[项目看板](http://127.0.0.1:8767/pages/project-board.html)、[素材库](http://127.0.0.1:8767/pages/asset-library.html)
- 重新录制前打开[录屏准备](http://127.0.0.1:8767/reset.html)，点击「恢复初始演示数据」。只清除本案例业务数据，保留人工标注。

浏览器业务视口建议 1440 × 960，兼容 1280px。先展示总览，进入山屿咖啡，打开「包装视觉方向确认」，修改状态、勾子任务并发表评论，再新建任务、预览素材。结尾回到查看器展示标注与关联 PRD。详细顺序见[双端演示说明](../DEMO-REVIEW.md)。

初始主项目共 12 个任务，四列为 3/4/3/2。初始日期固定为 2026-05-12；完成一项后进度为 3/12，新增任务后为 3/13，适合在视频里解释跨页数据联动。浏览器存储按来源隔离，切换端口或主机名会进入不同演示会话。

## 素材与验证

静物照片由内置 ImageGen 为本案例原创生成，矢量品牌物料在项目内编写，提示词见 [IMAGE-PROMPTS.json](../IMAGE-PROMPTS.json)。所有内容离线分发。主项目有 8 份素材；两个配套项目使用独立任务，素材区暂为空，不跨用山屿咖啡的品牌资料。

`npm run validate:demo` 检查三个案例的来源、定义与模块覆盖。可选的 `npm run test:demos` 使用 Playwright 验证双尺寸布局、任务与素材操作、保存失败恢复以及查看器锚点。测试在临时副本运行，不修改录屏数据。
