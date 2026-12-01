(() => {
  'use strict';
  const {esc:e,icon:i,link,go,toast,store,openDialog}=Demo;
  const page=document.body.dataset.page, params=new URLSearchParams(location.search);
  const owners=['小林','阿禾','木子','可可'], initials=['L','H','M','K'];
  const labels={todo:'待开始',doing:'进行中',review:'待确认',done:'已完成'};
  const projects=[
    {id:'coffee',name:'山屿咖啡',subtitle:'春季视觉更新',description:'把山野的松弛感，装进每一天的咖啡里。',mark:'山',color:'orange',date:'05.20',scope:'品牌策略 · 包装设计 · 视觉延展'},
    {id:'home',name:'木间家居',subtitle:'产品手册设计',description:'为日常居所，留一点呼吸的空间。',mark:'木',color:'green',date:'05.25',scope:'艺术指导 · 编辑设计 · 生活方式摄影'},
    {id:'market',name:'向晚市集',subtitle:'初夏活动视觉',description:'让城市的傍晚，有更多相遇的可能。',mark:'晚',color:'lavender',date:'05.30',scope:'主视觉 · 海报 · 活动物料'}
  ];
  const titles=['整理品牌故事与用户洞察','咖啡袋包装结构研究','补充线下门店参考','包装视觉方向确认','品牌辅助图形设计','主视觉海报第一轮','整理摄影拍摄清单','咖啡杯图案细节调整','品牌色彩方案评审','核对包装印刷规格','项目启动与目标对齐','完成竞品视觉调研'];
  const descriptions=[
    '从品牌访谈中整理「山野、日常、松弛」三个关键词，补充通勤、居家和周末出游场景，形成一页可供团队讨论的品牌表达方向。',
    '对比 200g 与 500g 咖啡袋的立袋结构，预留排气阀、封口和背面信息区。把两种规格的展开尺寸与印刷限制放在同一份说明里。',
    '补充门店货架、外带区和咖啡杯的使用参考，重点观察远距离辨识度与多件物料并排时的色彩节奏。',
    '以「山野的松弛感」为主题，确认两组包装视觉方向。请重点关注货架辨识度、品牌色延展和不同规格的适配，整理意见后进入下一轮细化。',
    '从山形与等高线提取一组可扩展图形，分别验证在咖啡袋、杯身和社交媒体竖图中的适用性，保留单色版本。',
    '以「山野日常」为主题完成第一轮主视觉，输出竖版海报与横向门店画面，检查中文标题和英文短句的层级。',
    '列出咖啡袋、陶杯、豆粒与纸张的拍摄组合，分别标明景别、光线、道具和交付比例，让一次拍摄覆盖主要物料。',
    '调整杯身图形的弧面衔接，检查杯套遮挡范围；封口标签需要在浅色杯盖上保持识别，补充实际尺寸对照。',
    '对比松绿、陶土橙与燕麦白在纸张和屏幕上的表现，确认主辅色关系，并记录小面积文字的清晰度。',
    '逐项核对出血、刀模线、最小字号和专色标记，确认背面信息区不会被折边覆盖，整理输出前检查表。',
    '已明确本轮交付范围、时间节点和团队分工，整理了启动会记录；接下来按任务看板推进每一项具体交付。',
    '已完成同类咖啡包装的视觉比较，从色彩、图形与信息层级归纳机会点，作为品牌方向讨论的基础材料。'
  ];
  const taskData=titles.map((title,n)=>({id:`QM-${String(n+1).padStart(3,'0')}`,project:'coffee',title,status:n<3?'todo':n<7?'doing':n<10?'review':'done',owner:owners[n%4],due:`2026-05-${String(13+n%7).padStart(2,'0')}`,priority:n===3||n===8?'高':'普通',tag:n%3===0?'品牌设计':n%3===1?'包装设计':'视觉研究',description:n===3?'以「山野的松弛感」为主题，确认两组包装视觉方向。请重点关注货架辨识度、品牌色延展和不同规格的适配，整理意见后进入下一轮细化。':'围绕山屿咖啡的品牌表达，梳理具体交付内容，补充必要参考，并在任务里同步最新进展。',checklist:[{title:'整理方向参考与初步想法',done:true},{title:'完成方案并补充应用场景',done:false},{title:'同步团队意见并整理结论',done:false}],comments:n===3?[{author:'阿禾',text:'更喜欢方向 A 的留白，包装上的山形可以再克制一点。',time:'10:24'},{author:'小林',text:'收到，我会把两种规格的对比补充进来。',time:'10:38'}]:[],cover:[3,5].includes(n)?'coffee.webp':null,assetId:n===3?'a3':null}));
  for(const [p,names] of [['home',['确定手册内容目录','整理产品摄影素材','完成封面版式','首轮排版校对','确认纸张工艺','输出印刷文件']],['market',['收集市集摊位信息','绘制主视觉草图','活动海报方向确认','导视系统设计','社交媒体物料延展']]])names.forEach((title,n)=>taskData.push({id:`${p.toUpperCase()}-${n+1}`,project:p,title,status:n===0?'done':n%2?'doing':'todo',owner:owners[n%4],due:'2026-05-20',priority:'普通',tag:'视觉设计',description:'围绕当前项目目标完成这一项设计交付，并同步团队协作意见。',checklist:[{title:'准备资料',done:true},{title:'完成交付',done:false}],comments:[],cover:null}));
  const sourceAssets=[
    ['a1','品牌色彩与材质情绪板','品牌','moodboard.svg','PDF','v1.2','阿禾','05.12'],
    ['a2','山形标志 · 方向探索','品牌','identity.svg','SVG','v2.0','小林','05.12'],
    ['a3','咖啡袋包装 · 方向 A','包装','coffee.webp','PNG','v1.3','小林','05.11'],
    ['a4','春日主视觉海报','品牌','poster.svg','SVG','v1.1','木子','05.11'],
    ['a5','杯身与封口标签','包装','labels.svg','SVG','v1.0','阿禾','05.10'],
    ['a6','咖啡静物 · 光影参考','摄影','coffee.webp','JPG','v1.0','可可','05.10'],
    ['a7','品牌字体与网格','品牌','typography.svg','SVG','v1.0','木子','05.09'],
    ['a8','礼盒配色与结构','包装','packaging.svg','SVG','v1.0','阿禾','05.08']
  ];
  taskData.filter(t=>t.project==='coffee').forEach((t,n)=>{t.description=descriptions[n];if(t.status==='done')t.checklist.forEach(c=>c.done=true);});
  const allAssets=sourceAssets.map(a=>({id:a[0],project:'coffee',name:a[1],category:a[2],image:a[3],format:a[4],version:a[5],owner:a[6],updated:a[7]}));
  const db=store('qimu-studio-demo-v1',{version:1,tasks:taskData,favorites:[],activity:[{author:'阿禾',text:'上传了「品牌色彩与材质情绪板」',time:'10:42'},{author:'小林',text:'更新了「包装视觉方向确认」',time:'10:38'},{author:'木子',text:'完成了主视觉的第一轮探索',time:'昨天 17:26'}],filters:{},assetFilters:{}});
  let projectId=params.get('project')||'coffee';const project=projects.find(p=>p.id===projectId);
  const $=id=>document.getElementById(id), tasks=()=>db.data.tasks.filter(t=>t.project===projectId);
  const avatar=(owner,small=false)=>{const n=Math.max(0,owners.indexOf(owner));return `<span class="avatar ${['','b','c','d'][n]}${small?' small':''}" title="${owner}">${initials[n]}</span>`;};
  const groupAvatars=()=>`<span class="avatars">${owners.map(o=>avatar(o)).join('')}</span>`;
  const projectParams=()=>({project:projectId});
  const progress=pid=>{const ts=db.data.tasks.filter(t=>t.project===pid),done=ts.filter(t=>t.status==='done').length;return {total:ts.length,done,pct:Math.round(done/ts.length*100)};};
  let boardFilter={keyword:'',owner:'all',...(db.data.filters[projectId]||{})};
  let assetFilter={keyword:'',category:'全部',...(db.data.assetFilters[projectId]||{})};
  let activeTaskId,activeAssetId;
  function renderShell(){
    $('navigation').innerHTML=`<div class="brand"><span class="brand-mark">q</span><span>栖木<small>QIMU STUDIO</small></span></div><div class="workspace"><span class="avatar small">栖</span> 设计工作室 <span style="margin-left:auto">${i('down')}</span></div><div class="nav-label">WORKSPACE / 工作空间</div><nav class="side-nav">${link('overview',i('grid')+'工作总览',{},page==='overview'?'active':'')}${link('project-board',i('board')+'项目看板',{project:project?.id||'coffee'},page==='project-board'?'active':'')}${link('asset-library',i('folder')+'素材库',{project:project?.id||'coffee'},page==='asset-library'?'active':'')}</nav><div class="side-projects"><div class="nav-label">PROJECTS / 进行中</div>${projects.map(p=>link('project-board',`<span class="dot ${p.color}"></span>${p.name}`,{project:p.id})).join('')}</div><div class="side-footer"><div class="sidebar-note">给好想法一点空间。<br>把每一步，做得更好。</div><div class="profile">${avatar('小林')}<span>小林<small>设计师 · 栖木工作室</small></span></div></div>`;
    $('workspace-topbar').innerHTML=`<div class="breadcrumb">工作空间 ${i('chevron')} <b>${{overview:'工作总览','project-board':'项目看板','asset-library':'素材库'}[page]}</b></div><div class="topbar-right"><span>星期二 / 2026.05.12</span><span style="width:1px;height:16px;background:var(--line)"></span>${avatar('小林')}</div>`;
  }
  function renderOverview(){
    $('welcome').innerHTML=`<div><div class="eyebrow" style="margin-bottom:9px">TUESDAY, MAY 12</div><h1>上午好，小林 <span style="color:#c5b56e;font-size:25px">☀</span></h1><p class="sub">今天也是让想法向前一步的好日子。</p></div>${link('project-board',i('board')+' 进入项目',{project:'coffee'},'button secondary')}`;
    const p=progress('coffee');
    $('featured-project').innerHTML=`<div class="section-title"><h2>正在发生</h2><span>3 个进行中的项目</span></div>${link('project-board',`<img src="../assets/images/coffee.webp" alt="山屿咖啡的橙色包装与陶瓷咖啡杯"><div class="feature-copy"><span class="pill">FEATURED PROJECT / 本周重点</span><span class="feature-arrow">${i('arrow')}</span><div><div class="eyebrow" style="color:#fff9;margin-bottom:10px">SHANYU COFFEE · BRAND REFRESH</div><h2>山屿咖啡 · 春季视觉更新</h2><p>把山野的松弛感，装进每一天的咖啡里。</p><div class="feature-bottom"><div class="feature-progress"><span>${p.done}/${p.total} 项完成</span><div class="progress"><i style="width:${p.pct}%"></i></div><span>${p.pct}%</span></div>${groupAvatars()}</div></div></div>`,{project:'coffee'},'feature-project')}`;
    $('other-projects').innerHTML=projects.slice(1).map(p=>{const pr=progress(p.id);return link('project-board',`<span class="dot ${p.color}"></span><span class="mono muted" style="margin-left:7px">${p.id==='home'?'MUJIAN HOME':'EVENING MARKET'}</span><h3>${p.name} · ${p.subtitle}</h3><p>下一次交付 / ${p.date}</p><div class="small-progress"><div class="progress"><i style="width:${pr.pct}%"></i></div><span>${pr.done}/${pr.total}</span></div>`,{project:p.id},'project-small');}).join('');
    const today=db.data.tasks.filter(t=>t.owner==='小林'&&t.status!=='done').slice(0,4);
    $('today-tasks').innerHTML=`<div class="section-title"><h2>我的待办 <span class="mono" style="margin-left:7px">${today.length.toString().padStart(2,'0')}</span></h2><span>接下来</span></div>${today.length?today.map(t=>link('project-board',`<span class="task-circle"></span><span class="task-summary"><strong>${e(t.title)}</strong><small>${e(projects.find(p=>p.id===t.project).name)} · ${labels[t.status]}</small></span><span class="due">${t.due.slice(5).replace('-','.')}</span>`,{project:t.project,task:t.id},'task-list-item')).join(''):'<div class="empty">今天的任务都处理好了。</div>'}<div class="quote-note">${i('leaf')}<span>留一点专注的时间，<br>给手上的好作品。</span></div>`;
    $('activity').innerHTML=`<div class="section-title"><h2>最近动态</h2><span>团队的每一步</span></div><div class="activity-list">${db.data.activity.slice(0,3).map(a=>`<div class="activity-item">${avatar(a.author)}<div><b>${e(a.author)}</b> ${e(a.text)}<small>${e(a.time)}</small></div></div>`).join('')}</div>`;
  }
  function renderProjectHead(){
    $('project-heading').innerHTML=`<div><div class="project-name"><span class="project-logo">${project.mark}</span><h1>${e(project.name)} <span style="font-weight:400;color:#979c8e;font-size:19px">/ ${e(project.subtitle)}</span></h1></div><p>${project.scope}</p></div><div style="display:flex;align-items:center;gap:20px">${groupAvatars()}${page==='project-board'?'<button class="button" data-new data-prototype-trigger-for="new-task-form">'+i('plus')+'新建任务</button>':''}</div>`;
    $('project-navigation').innerHTML=link('project-board',i('board')+' 看板',projectParams(),page==='project-board'?'active':'')+link('asset-library',i('folder')+' 素材库',projectParams(),page==='asset-library'?'active':'');
  }
  function taskCard(t){return `<article class="task-card" tabindex="0" role="button" aria-label="打开任务：${e(t.title)}" data-task="${e(t.id)}" data-prototype-trigger-for="task-summary">${t.cover?`<img class="task-cover" src="../assets/images/${t.cover}" alt="咖啡包装视觉参考">`:''}<span class="card-tag ${t.tag==='包装设计'?'green':t.tag==='视觉研究'?'blue':''}">${e(t.tag)}</span><h3>${e(t.title)}</h3>${!t.cover?`<p class="card-description">${e(t.description.slice(0,29))}…</p>`:''}<div class="card-date"><span class="priority-dot" style="${t.priority==='高'?'':'background:#a5b397'}"></span>${e(t.priority)}优先级 <span style="margin-left:auto">${t.due.slice(5).replace('-','.')}</span></div><div class="card-meta"><span class="card-meta-left"><span>${i('message')}${t.comments.length}</span><span>${i('clip')}${t.assetId?1:0}</span><span>${t.checklist.filter(c=>c.done).length}/${t.checklist.length}</span></span>${avatar(t.owner,true)}</div></article>`;}
  function renderBoard(){
    const result=tasks().filter(t=>(t.title+t.description).includes(boardFilter.keyword.trim())&&(boardFilter.owner==='all'||t.owner===boardFilter.owner));
    Object.entries(labels).forEach(([status,label])=>{const ts=result.filter(t=>t.status===status);$(`column-${status}`).innerHTML=`<div class="column-header"><span class="column-label"><span class="column-dot ${status}"></span>${label}<span class="column-count">${ts.length}</span></span><button class="column-add" data-new aria-label="新建任务" data-prototype-trigger-for="new-task-form">${i('plus')}</button></div>${ts.length?ts.map(taskCard).join(''):'<div class="empty">'+(result.length?'暂时没有任务':'没有匹配的任务')+'</div>'}`;});
    $('result-count').textContent=`${result.length} 项任务`;
    const pr=progress(projectId);$('board-progress').textContent=`项目进度 / ${pr.done} of ${pr.total} · ${pr.pct}%`;
  }
  function renderBoardTools(){
    $('board-tools').innerHTML=`<label class="search-input">${i('search')}<input type="search" id="board-search" aria-label="搜索任务" placeholder="搜索任务名称或描述" value="${e(boardFilter.keyword)}"></label><select id="owner-filter" aria-label="筛选负责人"><option value="all">全部负责人</option>${owners.map(o=>`<option ${boardFilter.owner===o?'selected':''}>${o}</option>`).join('')}</select><button class="clear" data-clear-board>清除筛选</button><span id="result-count" class="result" aria-live="polite"></span>`;
    $('board-search').addEventListener('input',ev=>{boardFilter.keyword=ev.target.value;saveFilters();renderBoard();});
    $('owner-filter').addEventListener('change',ev=>{boardFilter.owner=ev.target.value;saveFilters();renderBoard();});
  }
  function saveFilters(){db.update(d=>{d.filters[projectId]=boardFilter;});}
  function activity(d,text){d.activity.unshift({author:'小林',text,time:'刚刚'});d.activity=d.activity.slice(0,8);}
  function renderTask(){
    const t=db.data.tasks.find(t=>t.id===activeTaskId&&t.project===projectId);
    if(!t){$('task-summary').innerHTML='<div class="empty">找不到这个任务，请返回看板重新选择。</div>';['task-description','task-checklist','task-attachments','task-comments'].forEach(id=>$(id).innerHTML='');return;}
    $('task-number').textContent=`${project.name} / ${t.id}`;
    $('task-summary').innerHTML=`<span class="pill" style="margin-bottom:13px">${e(t.tag)}</span><h2>${e(t.title)}</h2><dl class="detail-props"><dt>当前状态</dt><dd><select id="task-status" aria-label="任务状态">${Object.entries(labels).map(([v,l])=>`<option value="${v}" ${t.status===v?'selected':''}>${l}</option>`).join('')}</select></dd><dt>负责人</dt><dd style="display:flex;align-items:center;gap:8px">${avatar(t.owner,true)}${e(t.owner)}</dd><dt>截止日期</dt><dd>${t.due.replaceAll('-','.')}</dd><dt>优先级</dt><dd><span class="priority-dot"></span> ${e(t.priority)}</dd></dl>`;
    $('task-description').innerHTML=`<h3>任务说明</h3><p>${e(t.description)}</p>`;
    $('task-checklist').innerHTML=`<h3>子任务 <span class="muted mono">${t.checklist.filter(c=>c.done).length}/${t.checklist.length}</span></h3>${t.checklist.map((c,n)=>`<label class="subtask"><input type="checkbox" data-subtask="${n}" ${c.done?'checked':''}><span style="${c.done?'text-decoration:line-through;color:#a0a696':''}">${e(c.title)}</span></label>`).join('')}`;
    const asset=allAssets.find(a=>a.id===t.assetId);
    $('task-attachments').innerHTML=`<h3>相关附件</h3>${asset?link('asset-library',`<img src="../assets/images/${asset.image}" alt=""><span>${e(asset.name)}<small>${asset.format} · ${asset.version} · 查看素材</small></span>`,{project:projectId,asset:asset.id},'attachment'):'<p>还没有添加附件。</p>'}`;
    $('task-comments').innerHTML=`<h3>讨论 <span class="muted mono">${t.comments.length}</span></h3>${t.comments.map(c=>`<div class="comment">${avatar(c.author,true)}<div><b>${e(c.author)}</b><small>${e(c.time)}</small><p>${e(c.text)}</p></div></div>`).join('')}<form id="comment-form" class="comment-form" novalidate><textarea id="comment-input" aria-label="评论内容" maxlength="500" placeholder="说说你的想法，或同步一下进展…"></textarea><p id="comment-error" class="form-error" role="alert"></p><button class="button secondary" type="submit">发表评论 ${i('arrow')}</button></form>`;
    $('task-status').addEventListener('change',ev=>{const status=ev.target.value;if(db.update(d=>{d.tasks.find(t=>t.id===activeTaskId).status=status;activity(d,`将「${t.title}」更新为${labels[status]}`);})){renderBoard();toast(`已更新为${labels[status]}`);}else ev.target.value=t.status;});
    $('comment-form').addEventListener('submit',ev=>{ev.preventDefault();const text=$('comment-input').value.trim();if(!text||text.length>500){$('comment-error').textContent='请输入 1–500 字的评论。';return;}if(db.update(d=>{d.tasks.find(t=>t.id===activeTaskId).comments.push({author:'小林',text,time:'刚刚'});activity(d,`评论了「${t.title}」`);})){renderTask();renderBoard();toast('评论已发表');}});
  }
  function openTask(id){activeTaskId=id;renderTask();openDialog('task-dialog');}
  function renderAssets(){
    const assets=allAssets.filter(a=>a.project===projectId&&a.name.includes(assetFilter.keyword.trim())&&(assetFilter.category==='全部'||a.category===assetFilter.category));
    $('asset-count').textContent=`${assets.length} 份素材`;
    $('asset-grid').innerHTML=assets.length?assets.map(a=>`<article class="asset-card"><div class="asset-image"><button class="asset-open" data-asset="${a.id}" aria-label="预览${e(a.name)}" data-prototype-trigger-for="asset-preview"><img src="../assets/images/${a.image}" alt="${e(a.name)}"></button><button class="favorite ${db.data.favorites.includes(a.id)?'active':''}" data-favorite="${a.id}" aria-label="${db.data.favorites.includes(a.id)?'取消收藏':'收藏'}${e(a.name)}" aria-pressed="${db.data.favorites.includes(a.id)}">${i('star')}</button><span class="asset-format">${a.format}</span><div class="asset-hover"></div></div><div class="asset-info"><h3>${e(a.name)}</h3><p><span>${a.version} · ${a.owner}</span><span>${a.updated} 更新</span></p></div></article>`).join(''):allAssets.some(a=>a.project===projectId)?'<div class="empty" style="grid-column:1/-1"><h3>没有找到匹配的素材</h3><p>换个关键词，或清除筛选再看看。</p><button class="clear" data-clear-assets>清除筛选</button></div>':`<div class="empty" style="grid-column:1/-1"><h3>项目素材还在准备中</h3><p>先回到看板推进任务，交付物会在这里归档。</p>${link('project-board','回到项目看板',projectParams(),'button secondary')}</div>`;
  }
  function renderAssetTools(){
    $('asset-tools').innerHTML=`<label class="search-input">${i('search')}<input type="search" id="asset-search" aria-label="搜索素材" placeholder="搜索项目素材" value="${e(assetFilter.keyword)}"></label><div class="asset-filter">${['全部','品牌','包装','摄影'].map(c=>`<button class="chip ${assetFilter.category===c?'active':''}" data-category="${c}" aria-pressed="${assetFilter.category===c}">${c}</button>`).join('')}</div><span class="result" id="asset-count" aria-live="polite"></span>`;
    $('asset-search').addEventListener('input',ev=>{assetFilter.keyword=ev.target.value;db.update(d=>d.assetFilters[projectId]=assetFilter);renderAssets();});
  }
  function renderPreview(){const a=allAssets.find(a=>a.id===activeAssetId&&a.project===projectId);if(!a){$('asset-preview').innerHTML='<div class="empty">找不到这份素材。</div>';$('asset-metadata').innerHTML='';return;}$('asset-preview').innerHTML=`<img src="../assets/images/${a.image}" alt="${e(a.name)}大图">`;$('asset-metadata').innerHTML=`<div class="eyebrow" style="margin-bottom:12px">${a.category} / ASSET</div><h2>${e(a.name)}</h2><dl><dt>文件格式</dt><dd>${a.format}</dd><dt>当前版本</dt><dd>${a.version}</dd><dt>更新人</dt><dd>${a.owner}</dd><dt>更新时间</dt><dd>2026.${a.updated}</dd></dl><button class="button secondary" data-favorite="${a.id}" aria-pressed="${db.data.favorites.includes(a.id)}">${i('star')} ${db.data.favorites.includes(a.id)?'已收藏':'收藏素材'}</button>`;}
  renderShell();
  if(db.loadError){document.querySelector('main').innerHTML='<div class="empty"><h3>工作区暂时无法读取</h3><p>请检查浏览器存储设置，然后重新加载。</p><button class="button secondary" onclick="location.reload()">重试</button></div>';return;}
  if(page!=='overview'&&!project){document.querySelector('main').innerHTML='<div class="empty"><h3>找不到这个项目</h3>'+link('overview','返回工作总览',{},'button secondary')+'</div>';return;}
  if(page==='overview')renderOverview();else{renderProjectHead();if(page==='project-board'){renderBoardTools();renderBoard();if(params.has('task'))openTask(params.get('task'));}else{renderAssetTools();renderAssets();if(params.has('asset')){activeAssetId=params.get('asset');renderPreview();openDialog('asset-dialog');}}}
  document.addEventListener('click',ev=>{
    const el=ev.target.closest('button,[data-task]');if(!el)return;
    if(el.hasAttribute('data-new')){$('create-form').reset();$('create-error').textContent='';openDialog('new-dialog');}
    if(el.hasAttribute('data-clear-board')){boardFilter={keyword:'',owner:'all'};saveFilters();renderBoardTools();renderBoard();}
    if(el.dataset.task)openTask(el.dataset.task);
    if(el.dataset.category){assetFilter.category=el.dataset.category;db.update(d=>d.assetFilters[projectId]=assetFilter);renderAssetTools();renderAssets();}
    if(el.hasAttribute('data-clear-assets')){assetFilter={keyword:'',category:'全部'};db.update(d=>d.assetFilters[projectId]=assetFilter);renderAssetTools();renderAssets();}
    if(el.dataset.asset){activeAssetId=el.dataset.asset;renderPreview();openDialog('asset-dialog');}
    if(el.dataset.favorite){const id=el.dataset.favorite;if(db.update(d=>{d.favorites=d.favorites.includes(id)?d.favorites.filter(x=>x!==id):[...d.favorites,id];})){renderAssets();if($('asset-dialog').open)renderPreview();toast(db.data.favorites.includes(id)?'素材已收藏':'已取消收藏');}}
  });
  document.addEventListener('keydown',ev=>{if((ev.key==='Enter'||ev.key===' ')&&ev.target.matches('[data-task]')){ev.preventDefault();openTask(ev.target.dataset.task);}});
  document.addEventListener('change',ev=>{if(!ev.target.hasAttribute('data-subtask'))return;const idx=Number(ev.target.dataset.subtask);if(db.update(d=>{d.tasks.find(t=>t.id===activeTaskId).checklist[idx].done=ev.target.checked;})){renderBoard();renderTask();}else ev.target.checked=!ev.target.checked;});
  $('create-form')?.addEventListener('submit',ev=>{ev.preventDefault();const form=new FormData(ev.target),title=String(form.get('title')).trim(),due=String(form.get('due'));if(!title||title.length>60){$('create-error').textContent='请填写 1–60 字的任务名称。';$('new-task-title').focus();return;}if(!/^\d{4}-\d{2}-\d{2}$/.test(due)){$('create-error').textContent='请选择有效的截止日期。';return;}const task={id:'QM-'+crypto.randomUUID().slice(0,8),project:projectId,title,owner:String(form.get('owner')),due,priority:String(form.get('priority')),status:'todo',tag:'视觉设计',description:'在这里记录任务目标，和团队一起把想法落地。',checklist:[],comments:[],cover:null};if(db.update(d=>{d.tasks.push(task);activity(d,`创建了「${title}」`);})){renderBoard();$('new-dialog').close();toast(boardFilter.keyword||boardFilter.owner!=='all'?'任务已创建，可清除筛选查看。':'任务已创建');}});
  const newDialog=$('new-dialog');
  if(newDialog){let dirty=false,closing=false;newDialog.addEventListener('input',()=>dirty=true);newDialog.addEventListener('close',()=>{dirty=false;closing=false;});const guard=ev=>{if(!dirty||closing)return;ev.preventDefault();ev.stopImmediatePropagation();if(confirm('任务还没有保存，确定放弃填写吗？')){closing=true;newDialog.close();}};newDialog.addEventListener('cancel',guard);newDialog.addEventListener('click',ev=>{if(ev.target.closest('[data-close]'))guard(ev);},true);}
})();
