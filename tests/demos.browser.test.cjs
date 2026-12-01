#!/usr/bin/env node
// Optional: install playwright, then PLAYWRIGHT_BROWSER_CHANNEL=chrome npm run test:demos.
const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {chromium,expect}=require('playwright/test');
const {createPrototypeProjectServer}=require('../scripts/serve_prototype_project');
const root=path.resolve(__dirname,'..'),temp=fs.mkdtempSync(path.join(os.tmpdir(),'prd-demos-'));
const output=path.join(root,'test-results/demos');fs.mkdirSync(output,{recursive:true});
const servers=[];let browser,count=0;
const errors=[],badResponses=[];
async function test(name,fn){await fn();count++;console.log(`PASS ${name}`);}
async function start(folder){const target=path.join(temp,folder);fs.cpSync(path.join(root,'examples',folder,'prototype'),target,{recursive:true});fs.rmSync(path.join(target,'annotations'),{recursive:true,force:true});const server=createPrototypeProjectServer(target);servers.push(server);await new Promise(r=>server.listen(0,'127.0.0.1',r));return `http://127.0.0.1:${server.address().port}`;}
async function newPage(width=1440,height=960){const context=await browser.newContext({viewport:{width,height}}),page=await context.newPage();page.on('pageerror',err=>errors.push(err.message));page.on('response',r=>{if(r.status()>=400)badResponses.push(`${r.status()} ${r.url()}`);});return page;}
const state=(page,key)=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
async function main(){
 const pc=await start('studio-web'),app=await start('weekend-app');
 browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_BROWSER_CHANNEL?{channel:process.env.PLAYWRIGHT_BROWSER_CHANNEL}:{})});
 await test('7 页双尺寸：无页面横向溢出，全部图片加载，无重复 DOM ID',async()=>{
  for(const [base,width,height,pages,prefix] of [[pc,1440,960,['overview','project-board','asset-library'],'pc'],[pc,1280,900,['overview','project-board','asset-library'],'pc-small'],[app,390,844,['discover','experience-detail','booking','trips'],'app'],[app,375,812,['discover','experience-detail','booking','trips'],'app-small']]){
   const page=await newPage(width,height);
   for(const id of pages){await page.goto(`${base}/pages/${id}.html`);await page.waitForFunction(()=>[...document.images].every(img=>img.complete));
    const layout=await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(x=>x.id);return {scroll:document.documentElement.scrollWidth,width:innerWidth,images:[...document.images].every(x=>x.naturalWidth>0),duplicates:ids.filter((x,n)=>ids.indexOf(x)!==n)};});
    assert(layout.scroll<=layout.width,`${prefix}/${id} overflows`);assert(layout.images);assert.deepEqual(layout.duplicates,[]);
    await page.screenshot({path:path.join(output,`${prefix}-${id}.png`)});
   }await page.context().close();
  }
 });
 const p=await newPage();
 await test('PC 总览到任务：搜索、负责人交集、无结果与恢复',async()=>{
  await p.goto(pc+'/pages/overview.html');await p.locator('.feature-project').click();await expect(p.locator('#result-count')).toHaveText('12 项任务');
  await p.locator('#board-search').fill('不存在的任务');await expect(p.locator('#result-count')).toHaveText('0 项任务');
  await p.locator('[data-clear-board]').click();await p.locator('#owner-filter').selectOption('小林');await expect(p.locator('#result-count')).toHaveText('3 项任务');
  await p.locator('#board-search').fill('品牌');await expect(p.locator('#result-count')).toHaveText('3 项任务');
  await p.locator('[data-clear-board]').click();
 });
 await test('PC 任务状态、子任务与评论保存后跨页与刷新一致',async()=>{
  await p.locator('[data-task="QM-004"]').click();await expect(p.locator('#task-dialog')).toBeVisible();
  await p.locator('#comment-form button').click();await expect(p.locator('#comment-error')).toContainText('1–500');
  await p.locator('#task-status').selectOption('done');await expect(p.locator('#column-done .task-card')).toHaveCount(3);
  await p.locator('[data-subtask="1"]').check();
  await p.locator('#comment-input').fill('两个规格已补充，准备进入下一轮细化。');await p.locator('#comment-form button').click();
  await expect(p.locator('#task-comments .comment')).toHaveCount(3);
  await p.screenshot({path:path.join(output,'pc-task-drawer.png')});
  await p.locator('#task-dialog [data-close]').click();await p.reload();await p.locator('[data-task="QM-004"]').click();await expect(p.locator('#task-status')).toHaveValue('done');await expect(p.locator('[data-subtask="1"]')).toBeChecked();await expect(p.locator('#task-comments .comment')).toHaveCount(3);
  await p.locator('#task-dialog [data-close]').click();await p.locator('.side-nav [data-go="overview"]').click();await expect(p.locator('#featured-project')).toContainText('3/12');
 });
 await test('PC 新建校验、取消保护与成功计数',async()=>{
  await p.goto(pc+'/pages/project-board.html');await p.locator('#project-heading [data-new]').click();await p.locator('#create-form [type="submit"]').click();await expect(p.locator('#create-error')).toContainText('1–60');
  await p.locator('#new-task-title').fill('这个任务将被放弃');p.once('dialog',d=>d.accept());await p.locator('#new-dialog .form-footer [data-close]').click();await expect(p.locator('#result-count')).toHaveText('12 项任务');
  await p.locator('#project-heading [data-new]').click();await p.locator('#new-task-title').fill('整理最终交付清单');await p.locator('#create-form [type="submit"]').click();await expect(p.locator('#new-dialog')).not.toBeVisible();await expect(p.locator('#result-count')).toHaveText('13 项任务');await expect(p.locator('#column-todo')).toContainText('整理最终交付清单');
  await p.locator('.side-nav [data-go="overview"]').click();await expect(p.locator('#featured-project')).toContainText('3/13');
 });
 await test('PC 素材分类、预览、收藏、返回与项目隔离',async()=>{
  await p.goto(pc+'/pages/asset-library.html');await p.locator('[data-category="包装"]').click();await expect(p.locator('.asset-card')).toHaveCount(3);
  await p.locator('#asset-search').fill('不存在');await expect(p.locator('.asset-card')).toHaveCount(0);await p.locator('[data-clear-assets]').click();
  await p.locator('[data-favorite="a3"]').click();await p.locator('[data-asset="a3"]').click();await expect(p.locator('#asset-dialog')).toBeVisible();await expect(p.locator('#asset-metadata')).toContainText('咖啡袋包装');await expect(p.locator('#asset-metadata [data-favorite]')).toHaveAttribute('aria-pressed','true');await p.screenshot({path:path.join(output,'pc-asset-preview.png')});await p.keyboard.press('Escape');
  await p.reload();await expect(p.locator('[data-favorite="a3"]')).toHaveAttribute('aria-pressed','true');
  await p.goto(pc+'/pages/project-board.html?project=home');await expect(p.locator('#result-count')).toHaveText('6 项任务');await expect(p.locator('#project-heading')).toContainText('木间家居');await expect(p.locator('.board')).not.toContainText('整理最终交付清单');
 });
 const a=await newPage(390,844);
 await test('App 所有体验有独立详情、价格与预约场次',async()=>{
  await a.goto(app+'/pages/discover.html');await a.locator('[data-category="徒步"]').click();await expect(a.locator('.experience-card')).toHaveCount(2);await a.locator('#discover-keyword').fill('不匹配');await expect(a.locator('.experience-card')).toHaveCount(0);await a.locator('[data-clear-discover]').click();await expect(a.locator('.experience-card')).toHaveCount(6);
  await a.locator('[data-heart="creek"]').click();
  for(const [id,title,price] of [['creek','沿着溪谷，走进山野',168],['lake','等一场湖畔日落',128],['craft','在林间，捏一只小碗',198],['forest','山谷步道的晨光漫游',148],['camp','把半天时间交给湖风',158],['ceramic','一杯咖啡，一件陶器',188]]){
   await a.goto(`${app}/pages/experience-detail.html?id=${id}`);await expect(a.locator('#experience-summary h1')).toHaveText(title);await expect(a.locator('.detail-price')).toContainText(String(price));await a.locator('[data-start-booking]').click();await expect(a.locator('#booking-summary')).toContainText(title);await expect(a.locator('[data-slot]:not(:disabled)')).toHaveCount(2);
  }
  await a.goto(app+'/pages/experience-detail.html?id=creek');await expect(a.locator('[data-heart="creek"]')).toHaveAttribute('aria-pressed','true');await a.locator('[data-photo="1"]').click();await expect(a.locator('.gallery-counter')).toHaveText('02 / 03');
 });
 await test('App 名额约束、人数金额、须知校验与重复提交',async()=>{
  await a.locator('[data-start-booking]').click();for(let n=0;n<3;n++)await a.locator('[data-people="1"]').click();await expect(a.locator('#people-value')).toHaveText('4');
  await a.locator('[data-slot="s2"]').click();await expect(a.locator('#people-value')).toHaveText('2');await expect(a.locator('#price-total')).toHaveText('¥336');await expect(a.locator('[data-slot="s3"]')).toBeDisabled();await expect(a.locator('[data-people="1"]')).toBeDisabled();
  await a.locator('#submit-booking').click();await expect(a.locator('#booking-error')).toContainText('同意');
  await a.locator('[data-open-notice]').click();await expect(a.locator('#notice-dialog')).toBeVisible();await a.locator('#notice-dialog .primary').click();await expect(a.locator('#agreement')).not.toBeChecked();
  await a.locator('#agreement').check();await a.locator('#submit-booking').dispatchEvent('click');await a.locator('#submit-booking').dispatchEvent('click');await a.waitForURL('**/trips.html?success=*');await expect(a.locator('#booking-success')).toBeVisible();await expect(a.locator('.trip-card')).toHaveCount(2);await expect(a.locator('.trip-card').first()).toContainText('2 人同行');await expect(a.locator('.trip-card').first()).toContainText('¥336');
  const data=await state(a,'shiye-weekend-demo-v1');assert.equal(data.bookings.length,2);assert.equal(data.slots.creek[1].remaining,0);
  await a.screenshot({path:path.join(output,'app-booking-success.png')});await a.reload();await expect(a.locator('#booking-success')).not.toBeVisible();await expect(a.locator('.trip-card')).toHaveCount(2);
 });
 await test('App 行程查看、取消二次确认与名额只归还一次',async()=>{
  await a.locator('.trip-view').first().click();await expect(a.locator('#trip-dialog')).toBeVisible();await expect(a.locator('#trip-information')).toContainText('2026.05.17');await expect(a.locator('#trip-information')).toContainText('336');await a.screenshot({path:path.join(output,'app-trip-detail.png')});
  await a.locator('[data-request-cancel]').click();await a.locator('#cancel-dialog [data-close]').click();assert.equal((await state(a,'shiye-weekend-demo-v1')).slots.creek[1].remaining,0);
  await a.locator('[data-request-cancel]').click();await a.locator('#confirm-cancel').click();await expect(a.locator('#trip-information')).toContainText('已取消');await expect(a.locator('[data-request-cancel]')).toHaveCount(0);assert.equal((await state(a,'shiye-weekend-demo-v1')).slots.creek[1].remaining,2);
  await a.locator('#trip-dialog .sheet-header [data-close]').click();await a.locator('[data-trip-filter="cancelled"]').click();await expect(a.locator('.trip-card')).toHaveCount(1);await a.reload();await expect(a.locator('.trip-card')).toHaveCount(1);
 });
 await test('PC 保存失败保留原状态和评论输入；App 失败不生成预约或扣名额',async()=>{
  const p=await newPage();await p.goto(pc+'/pages/project-board.html');await p.locator('[data-task="QM-004"]').click();await p.evaluate(()=>Storage.prototype.setItem=function(){throw new DOMException('blocked','QuotaExceededError');});
  await p.locator('#task-status').selectOption('done');await expect(p.locator('#task-status')).toHaveValue('doing');await expect(p.locator('#toast')).toContainText('未能保存');await p.locator('#comment-input').fill('这段输入应保留');await p.locator('#comment-form button').click();await expect(p.locator('#comment-input')).toHaveValue('这段输入应保留');await expect(p.locator('#task-comments .comment')).toHaveCount(2);await p.context().close();
  const a=await newPage(375,812);await a.goto(app+'/pages/booking.html');await a.locator('#agreement').check();await a.evaluate(()=>Storage.prototype.setItem=function(){throw new DOMException('blocked','QuotaExceededError');});await a.locator('#submit-booking').click();await expect(a.locator('#booking-error')).toContainText('未能保存');await expect(a).toHaveURL(/booking/);assert.equal(await state(a,'shiye-weekend-demo-v1'),null);await expect(a.locator('#agreement')).toBeChecked();await a.context().close();
 });
 await test('无效项目、活动、预约均提供恢复入口',async()=>{
  await p.goto(pc+'/pages/project-board.html?project=missing');await expect(p.locator('main')).toContainText('找不到这个项目');await expect(p.locator('main [data-go="overview"]')).toBeVisible();
  await a.goto(app+'/pages/booking.html?id=missing');await expect(a.locator('main')).toContainText('找不到');await expect(a.locator('#booking-actions')).toHaveCount(0);
  await a.goto(app+'/pages/trips.html?trip=missing');await expect(a.locator('#trip-dialog')).toBeVisible();await expect(a.locator('#trip-information')).toContainText('找不到这段行程');
 });
 await test('录屏重置只清除当前案例数据，保留其他数据与标注',async()=>{
  await p.evaluate(()=>localStorage.setItem('unrelated-data','keep'));await p.goto(pc+'/reset.html');await p.locator('#reset').click();await expect(p.locator('#result')).toContainText('已恢复');assert.equal(await state(p,'qimu-studio-demo-v1'),null);assert.equal(await p.evaluate(()=>localStorage.getItem('unrelated-data')),'keep');await p.goto(pc+'/pages/project-board.html');await expect(p.locator('#result-count')).toHaveText('12 项任务');
  await a.evaluate(()=>{localStorage.setItem('prototype-viewer-manual-check','keep');sessionStorage.setItem('shiye-success-test','1');sessionStorage.setItem('other-session','keep');});await a.goto(app+'/reset.html');await a.locator('#reset').click();assert.equal(await state(a,'shiye-weekend-demo-v1'),null);assert.equal(await a.evaluate(()=>localStorage.getItem('prototype-viewer-manual-check')),'keep');assert.equal(await a.evaluate(()=>sessionStorage.getItem('shiye-success-test')),null);assert.equal(await a.evaluate(()=>sessionStorage.getItem('other-session')),'keep');
 });
 await test('标准查看器跨页、抽屉锚点、滚动锚点与关联 PRD',async()=>{
  const v=await newPage();await v.goto(pc);await expect(v.locator('#activePageTitle')).toHaveText('工作总览');await v.waitForFunction(()=>document.querySelector('.annotation-marker')?.dataset.anchorResolved==='true');
  const f=()=>v.frameLocator('.page-node iframe');await f().locator('.feature-project').click();await expect(v.locator('#activePageTitle')).toHaveText('项目看板');await f().locator('[data-task="QM-004"]').click();await expect(f().locator('#task-dialog')).toBeVisible();await v.waitForFunction(()=>document.querySelector('[data-anchor-id="task-description"]')?.dataset.anchorResolved==='true');
  await v.screenshot({path:path.join(output,'pc-viewer-task.png')});await f().locator('#task-dialog').evaluate(el=>el.scrollTop=el.scrollHeight);await v.waitForFunction(()=>{const p=document.querySelector('[data-anchor-id="task-comments"]'),f=document.querySelector('.page-node iframe'),a=f.contentDocument.getElementById('task-comments');return Math.abs(parseFloat(p.style.top)-(a.getBoundingClientRect().top+f.contentWindow.scrollY+8))<3;});await f().locator('#task-dialog').evaluate(el=>el.scrollTop=0);await f().locator('#task-dialog [data-close]').click();await v.locator('#inspector [data-handoff-tab="page-info"]').click();await expect(v.locator('#inspector a[href*="document-viewer"]')).not.toHaveCount(0);
  const m=await newPage();await m.goto(app);await m.waitForFunction(()=>document.querySelector('[data-anchor-id="experience-list"]')?.dataset.anchorResolved==='true');const frame=()=>m.frameLocator('.page-node iframe');await frame().locator('#experience-list').evaluate(el=>el.scrollIntoView());await m.waitForTimeout(150);
  const anchor=await m.evaluate(()=>{const point=document.querySelector('[data-anchor-id="experience-list"]'),frame=document.querySelector('.page-node iframe'),rect=frame.contentDocument.getElementById('experience-list').getBoundingClientRect(),layer=document.querySelector('.marker-layer'),transform=new DOMMatrix(getComputedStyle(layer).transform);return {top:parseFloat(point.style.top),expected:rect.top+frame.contentWindow.scrollY+8,resolved:point.dataset.anchorResolved,layerY:transform.m42,scrollY:frame.contentWindow.scrollY};});assert.equal(anchor.resolved,'true');assert(Math.abs(anchor.top-anchor.expected)<3,JSON.stringify(anchor));assert(Math.abs(anchor.layerY+anchor.scrollY)<3,JSON.stringify(anchor));
  await frame().locator('.experience-card a').first().click();await expect(m.locator('#activePageTitle')).toHaveText('活动详情');await frame().locator('[data-return-discover]').click();await expect(m.locator('#activePageTitle')).toHaveText('发现');await m.waitForFunction(()=>document.querySelector('.page-node iframe')?.contentWindow.scrollY>300);
  await m.goto(app+'/pages/discover.html');await m.evaluate(()=>{localStorage.removeItem('shiye-weekend-demo-v1');});await m.goto(app);await m.waitForFunction(()=>document.querySelector('.annotation-marker')?.dataset.anchorResolved==='true');await m.screenshot({path:path.join(output,'app-viewer.png')});await v.context().close();await m.context().close();
 });
 assert.deepEqual(errors,[],'Unexpected browser errors');assert.deepEqual(badResponses,[],'Unexpected HTTP errors');console.log(`\n${count} browser scenarios passed; screenshots: test-results/demos`);
}
main().catch(err=>{console.error(err);process.exitCode=1;}).finally(async()=>{await browser?.close();for(const server of servers)await new Promise(r=>server.close(r));fs.rmSync(temp,{recursive:true,force:true});});
