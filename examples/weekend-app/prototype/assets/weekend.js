(() => {
  'use strict';
  const {esc:e,icon:i,link,go,toast,store,openDialog}=Demo;
  const page=document.body.dataset.page,params=new URLSearchParams(location.search),$=id=>document.getElementById(id);
  const experienceSeeds=[
    {id:'creek',title:'沿着溪谷，走进山野',subtitle:'把脚步放慢，让山风替生活留白。',category:'徒步',image:'creek.webp',tag:'山野轻徒步',duration:'约 4 小时',distance:'8 公里',level:'入门友好',price:168,meeting:'青溪山谷入口 · 拾野集合点',intro:'在树影和流水之间，走一段不必赶时间的路。我们沿着山谷步道缓缓前行，听溪水经过石头，寻找藏在城市之外的小小风景。',equipment:['防滑徒步鞋','轻便背包','饮用水 1L','遮阳帽','防晒用品'],times:['09:00 山谷入口集合','09:30 沿着溪流进入山谷','11:30 林间休息与轻食','13:00 带着好心情返回']},
    {id:'lake',title:'等一场湖畔日落',subtitle:'一块野餐布，和一个慢下来的傍晚。',category:'露营',image:'lake.webp',tag:'湖畔野餐',duration:'约 3 小时',distance:'1 公里',level:'轻松休闲',price:128,meeting:'松影湖畔 · 白石营地入口',intro:'选一块湖畔的草地，放下包，也放下忙碌。一起准备简单的野餐，等光线变暖，看晚霞慢慢落在湖面。',equipment:['薄外套','水杯','遮阳帽','驱蚊用品'],times:['15:30 白石营地入口集合','16:00 准备野餐与自由漫步','17:30 湖畔日落时光','18:30 收拾场地与返回']},
    {id:'craft',title:'在林间，捏一只小碗',subtitle:'把一小段安静的时间，留在指尖。',category:'手作',image:'craft.webp',tag:'自然手作',duration:'约 2.5 小时',distance:'室内外',level:'零基础可约',price:198,meeting:'林间小屋 · 木门工坊',intro:'从一团柔软的陶土开始，用手掌的温度和自己的节奏，做一只不必完美的小碗。窗外是树影，桌上是今天的专注。',equipment:['方便活动的衣物','水杯','好奇心'],times:['10:00 木门工坊集合','10:15 认识陶土与基础手法','11:00 自由创作与细节修整','12:30 作品登记与合影']},
    {id:'forest',title:'山谷步道的晨光漫游',subtitle:'听鸟鸣，看阳光从树叶间落下。',category:'徒步',image:'creek.webp',tag:'森林慢行',duration:'约 3 小时',distance:'5 公里',level:'入门友好',price:148,meeting:'青溪山谷入口 · 木桥集合点',intro:'清晨走入山谷，以轻松的节奏认识林间植物，记录溪流和鸟鸣。全程沿缓坡步道行走，适合第一次尝试自然徒步的你。',equipment:['防滑徒步鞋','饮用水','遮阳帽'],times:['08:30 木桥集合','09:00 林间观察与漫步','10:30 溪边休息','11:30 返回木桥']},
    {id:'camp',title:'把半天时间交给湖风',subtitle:'没有紧凑计划，只有湖边的好天气。',category:'露营',image:'lake.webp',tag:'营地慢生活',duration:'约 4 小时',distance:'1 公里',level:'轻松休闲',price:158,meeting:'松影湖畔 · 草地集合点',intro:'在湖畔营地支起桌椅，冲一杯喜欢的饮品。一起准备轻食，也给自己一些自由阅读、散步和发呆的时间。',equipment:['薄外套','水杯','喜欢的一本书'],times:['13:30 草地集合','14:00 轻食准备','15:30 自由漫步与阅读','17:30 整理与返程']},
    {id:'ceramic',title:'一杯咖啡，一件陶器',subtitle:'与泥土相处，给日常做一点小改变。',category:'手作',image:'craft.webp',tag:'慢时光工坊',duration:'约 2 小时',distance:'室内外',level:'零基础可约',price:188,meeting:'林间小屋 · 南窗工作台',intro:'在午后自然光里认识手捏陶的质感。用简单工具塑造一件随手的小器物，喝一杯咖啡，给忙碌的一周留一个柔软的句点。',equipment:['方便活动的衣物','水杯'],times:['14:00 工坊集合','14:15 手捏陶入门','15:00 创作与咖啡时间','16:00 作品登记']}
  ];
  const activityTimes={creek:'09:00',lake:'15:30',craft:'10:00',forest:'08:30',camp:'13:30',ceramic:'14:00'};
  const initialSlots=Object.fromEntries(experienceSeeds.map(x=>[x.id,[{id:'s1',date:'2026-05-16',week:'周六',time:activityTimes[x.id],remaining:6},{id:'s2',date:'2026-05-17',week:'周日',time:activityTimes[x.id],remaining:2},{id:'s3',date:'2026-05-23',week:'周六',time:activityTimes[x.id],remaining:0}]]));
  const db=store('shiye-weekend-demo-v1',{version:1,favorites:[],slots:initialSlots,drafts:{},discover:{keyword:'',category:'全部',scroll:0},tripFilter:'all',bookings:[{id:'SY-INITIAL',code:'SY0516A01',experienceId:'lake',slotId:'s1',date:'2026-05-16',week:'周六',time:'15:30',people:1,amount:128,status:'reserved',createdAt:1}]});
  let experienceId=params.get('id')||'creek',experience=experienceSeeds.find(x=>x.id===experienceId),gallery=0,submitting=false,activeTripId;
  let discoverFilter={...db.data.discover};let tripFilter=db.data.tripFilter||'all';
  Demo.restoreScroll=y=>page==='discover'?(discoverFilter.scroll||y):y;
  const image=(x,cls='',style='')=>`<img class="${cls}" src="../assets/images/${x.image}" alt="${e(x.title)}的自然场景" style="${style}">`;
  const favorite=id=>db.data.favorites.includes(id);
  const heartButton=(x,cls='heart')=>`<button class="${cls} ${favorite(x.id)?'active':''}" data-heart="${x.id}" aria-label="${favorite(x.id)?'取消收藏':'收藏'}${e(x.title)}" aria-pressed="${favorite(x.id)}">${i('heart')}</button>`;
  const recover=(title,target='discover',label='回到发现')=>`<div class="empty">${i('leaf')}<h2>${title}</h2><p>换个入口，继续发现周末的好去处。</p>${link(target,label,{},'primary light')}</div>`;
  function bottomNav(){if(!$('bottom-navigation'))return;$('bottom-navigation').innerHTML=link('discover',i('leaf')+'<span>发现</span>',{},page==='discover'?'active':'')+link('trips',i('ticket')+'<span>行程</span>',{},page==='trips'?'active':'');}
  $('status-bar').innerHTML='<span>9:41</span><span class="signal"><span style="letter-spacing:-1px">▂▃▅▆</span><span style="font-size:12px">⌁</span><span class="battery"></span></span>';bottomNav();
  if(db.loadError){document.querySelector('main').innerHTML='<div class="empty"><h2>内容暂时无法读取</h2><p>请检查浏览器存储设置后重试。</p><button class="primary light" onclick="location.reload()">重新加载</button></div>';document.querySelector('.reserve-bar')?.remove();return;}
  function saveDiscover(){db.update(d=>d.discover={...discoverFilter,scroll:window.scrollY});}
  function renderDiscoverList(){
    const list=experienceSeeds.filter(x=>x.title.includes(discoverFilter.keyword.trim())&&(discoverFilter.category==='全部'||x.category===discoverFilter.category));
    $('experience-list').innerHTML=`<div class="section-heading"><div><div class="eyebrow">YOUR NEXT LITTLE ESCAPE</div><h2>下一站，小小出走</h2></div><span>${list.length} 个好去处</span></div>${list.length?`<div class="experience-grid">${list.map((x,n)=>`<article class="experience-card"><div class="experience-card-image">${link('experience-detail',image(x,'',n>2?'object-position:30% 50%':''),{id:x.id})}${heartButton(x)}<span class="card-badge">${x.tag}</span></div>${link('experience-detail',`<h3>${e(x.title)}</h3>`,{id:x.id})}<p class="card-meta">${x.duration} · ${x.level}</p><p class="card-price">¥${x.price}<small>/ 人</small></p></article>`).join('')}</div>`:`<div class="empty">${i('search')}<h2>还没找到喜欢的体验？</h2><p>换个关键词，或看看全部好去处。</p><button class="clear-button" data-clear-discover>清除筛选</button></div>`}`;
  }
  function renderCategories(){const icons=['grid','mountain','sun','leaf'];$('experience-categories').innerHTML=['全部','徒步','露营','手作'].map((c,n)=>`<button class="category ${c===discoverFilter.category?'active':''}" data-category="${c}" aria-pressed="${c===discoverFilter.category}">${i(icons[n])}${c}</button>`).join('');}
  function renderDiscover(){
    $('app-brand').innerHTML=`<div class="wordmark">${i('leaf')}拾野<span class="brand-caption">SHIYE<br>WEEKEND CLUB</span></div><span class="brand-right">周末，去野一下。</span>`;
    $('discover-search').innerHTML=`<label class="search-box">${i('search')}<input id="discover-keyword" type="search" aria-label="搜索体验" placeholder="想去哪里，让心情透透气" value="${e(discoverFilter.keyword)}"></label>`;
    $('featured-experience').innerHTML=link('experience-detail',`${image(experienceSeeds[0])}<span class="hero-label">THE WEEKEND EDIT / VOL. 01</span><div class="hero-copy"><h1 class="serif">去山野，<br>找回自己。</h1><p>跟着溪水的声音，走进一个绿色周末。</p><span class="hero-cta">发现这段旅程 ${i('arrow')}</span></div><span class="hero-side">BREATHE A LITTLE DEEPER</span>`,{id:'creek'},'hero');
    renderCategories();renderDiscoverList();
    $('discover-keyword').addEventListener('input',ev=>{discoverFilter.keyword=ev.target.value;saveDiscover();renderDiscoverList();});
    if(discoverFilter.scroll)requestAnimationFrame(()=>window.scrollTo(0,discoverFilter.scroll));
  }
  function renderGallery(){
    const positions=['50% 50%','32% 58%','5% 35%'];
    $('experience-gallery').innerHTML=`${image(experience,'',`object-position:${positions[gallery]};transform:scale(${gallery?1.22:1})`)}<div class="detail-top"><button class="round-button" data-return-discover aria-label="返回发现">${i('back')}</button>${heartButton(experience,'round-button')}</div><div class="gallery-controls"><div class="gallery-dots">${positions.map((_,n)=>`<button class="gallery-dot ${gallery===n?'active':''}" data-photo="${n}" aria-label="查看第 ${n+1} 张图片" aria-pressed="${gallery===n}"></button>`).join('')}</div><span class="gallery-counter">0${gallery+1} / 03</span></div>`;
  }
  function renderDetail(){
    if(!experience){$('experience-gallery').hidden=true;document.querySelector('main').innerHTML=recover('这个体验暂时找不到了');$('reserve-actions').remove();$('status-bar').style.color='var(--ink)';return;}
    renderGallery();const x=experience;
    $('experience-summary').innerHTML=`<span class="tag">${x.tag}</span><h1>${e(x.title)}</h1><p class="detail-subtitle">${x.subtitle}</p><div class="detail-price">¥${x.price}<small>/ 人</small></div><div class="detail-stats"><div class="detail-stat">${i('clock')}${x.duration}<small>慢一点的节奏</small></div><div class="detail-stat">${i('mountain')}${x.distance}<small>活动范围</small></div><div class="detail-stat">${i('leaf')}${x.level}<small>尽情享受自然</small></div></div>`;
    $('experience-intro').innerHTML=`<div class="eyebrow">A LITTLE ABOUT THIS JOURNEY</div><h2>关于这次出走</h2><p>${x.intro}</p>`;
    $('experience-itinerary').innerHTML=`<h2>把时间交给风景</h2>${x.times.map((t,n)=>`<div class="timeline-item"><span class="timeline-dot"></span><div><strong>${t}</strong><p>${['提前 10 分钟抵达，和伙伴们打个招呼。','跟着领队，慢慢感受周围的风景。','留一点自由的时间，也记得照顾好自己。','不留垃圾，只带走今天的好心情。'][n]}</p></div></div>`).join('')}`;
    $('experience-inclusions').innerHTML=`<h2>费用里，已经包含</h2><div class="check-list">${['活动组织与领队陪同',x.category==='手作'?'基础陶土、工具与作品烧制':'行程中的公共装备与简单补给','活动期间的基础保险'].map(t=>`<li>${i('check')}${t}</li>`).join('')}</div>`;
    $('experience-equipment').innerHTML=`<h2>带上这些，就很好</h2><div class="equipment">${x.equipment.map(t=>`<span>${t}</span>`).join('')}</div>`;
    $('experience-notice').innerHTML=`<h2>出发前的小提醒</h2><p>集合地点：${x.meeting}。请根据自身状况选择适合的活动，遵守领队安排。天气不适合出行时，组织方将调整安排。预约后可在「行程」查看完整信息或取消预约。</p>`;
    const available=db.data.slots[x.id].some(s=>s.remaining>0);
    $('reserve-actions').innerHTML=`<div class="reserve-price"><b>¥${x.price}</b><small>/ 人</small><p>给周末留一点期待</p></div><button class="primary" data-start-booking ${available?'':'disabled'}>${available?'预约这次出走':'暂无可约场次'} ${i('arrow')}</button>`;
  }
  function selection(){const slots=db.data.slots[experienceId]||[];const draft=db.data.drafts[experienceId]||{};const slot=slots.find(s=>s.id===draft.slotId&&s.remaining>0)||slots.find(s=>s.remaining>0);return {slot,people:slot?Math.max(1,Math.min(draft.people||1,4,slot.remaining)):0};}
  function updateSelection(slotId,people){return db.update(d=>d.drafts[experienceId]={slotId,people});}
  function renderBookingControls(){
    const {slot,people}=selection(),max=slot?Math.min(4,slot.remaining):0;
    $('booking-slots').innerHTML=`<div class="form-heading"><h2>选择出发日期</h2><small>一起把周末空出来</small></div><div class="slots">${db.data.slots[experienceId].map(s=>`<button class="slot ${slot?.id===s.id?'active':''}" data-slot="${s.id}" ${s.remaining?'':'disabled'} aria-pressed="${slot?.id===s.id}"><span>${s.week}</span><b>${s.date.slice(5).replace('-','.')}</b><small>${s.remaining?`余 ${s.remaining} 位 · ${s.time}`:'暂时满额'}</small></button>`).join('')}</div>`;
    $('booking-people').innerHTML=`<div class="form-heading"><h2>几个人，一起出发？</h2><small>最多 4 位</small></div><div class="stepper-row"><p>出行人数<small>好风景，值得一起分享</small></p><div class="stepper"><button data-people="-1" aria-label="减少人数" ${people<=1?'disabled':''}>${i('minus')}</button><span id="people-value" aria-live="polite">${people}</span><button data-people="1" aria-label="增加人数" ${people>=max?'disabled':''}>${i('plus')}</button></div></div>`;
    $('booking-prices').innerHTML=`<div class="form-heading"><h2>费用明细</h2></div><div class="price-row"><span>活动费用</span><strong>¥${experience.price} × ${people} 人</strong></div><div class="price-row"><span>其他费用</span><strong>¥0</strong></div><div class="price-row total"><span>合计</span><strong id="price-total">¥${experience.price*people}</strong></div>`;
    $('booking-actions').innerHTML=`<div class="reserve-price"><b>¥${experience.price*people}</b><small>合计</small><p>${people} 人 · 含活动费用</p></div><button class="primary" id="submit-booking" ${!slot||submitting?'disabled':''}>${submitting?'正在预约…':slot?'提交预约':'暂无可约场次'} ${i('arrow')}</button>`;
  }
  function renderBooking(){
    if(!experience){document.querySelector('main').innerHTML=recover('这个体验暂时找不到了');$('booking-actions').remove();return;}
    $('booking-header').innerHTML=`<button data-back-detail aria-label="返回活动详情">${i('back')}</button>确认预约<span class="eyebrow">RESERVE</span>`;
    $('booking-summary').innerHTML=`${image(experience)}<div><h2>${experience.title}</h2><p>${experience.duration} · ${experience.level}</p><div class="summary-price">¥${experience.price}<small> / 人</small></div></div>`;
    $('booking-agreement').innerHTML='<div class="booking-notice"><strong>给周末的一点小约定</strong><br>出发前请留意行程安排，带好所需装备。如需取消，可在行程详情中操作。</div><label class="agreement"><input type="checkbox" id="agreement"><span>我已阅读并同意 <button type="button" data-open-notice data-prototype-trigger-for="notice-detail">预约须知</button></span></label><p class="form-error" id="booking-error" role="alert"></p>';
    renderBookingControls();
  }
  function renderTripFilters(){const labels={all:'全部',reserved:'待出发',cancelled:'已取消'};$('trip-filters').innerHTML=Object.entries(labels).map(([v,l])=>`<button class="trip-filter ${tripFilter===v?'active':''}" data-trip-filter="${v}" aria-pressed="${tripFilter===v}">${l}</button>`).join('');}
  function renderTrips(){
    $('trips-heading').innerHTML='<div class="eyebrow">COLLECT MOMENTS, NOT THINGS.</div><h1>我的小小出走</h1><p>每一次出发，都是给生活的礼物。</p>';renderTripFilters();renderTripList();
    if(params.has('trip')){activeTripId=params.get('trip');renderTripDetail();openDialog('trip-dialog');}
    const success=params.get('success');
    let shown=false;try{shown=sessionStorage.getItem('shiye-success-'+success)==='1';}catch{}
    if(success&&db.data.bookings.some(b=>b.id===success)&&!shown){$('booking-success').hidden=false;$('booking-success').innerHTML=`<div class="success-note">${i('check')}<div><h2>预约成功，期待和你一起出发</h2><p>集合安排和装备清单，已为你准备好。</p></div></div>`;try{sessionStorage.setItem('shiye-success-'+success,'1');}catch{} }
  }
  function renderTripList(){const bookings=db.data.bookings.filter(b=>tripFilter==='all'||b.status===tripFilter).sort((a,b)=>b.createdAt-a.createdAt);
    $('trip-list').innerHTML=bookings.length?bookings.map(b=>{const x=experienceSeeds.find(x=>x.id===b.experienceId);return `<article class="trip-card"><div class="trip-card-img">${image(x)}<span class="trip-status ${b.status==='cancelled'?'cancelled':''}">${b.status==='cancelled'?'已取消':'已预约 · 待出发'}</span></div><div class="trip-card-info"><h2>${x.title}</h2><p>${i('calendar')}${b.date.replaceAll('-','.')} ${b.week} · ${b.time}</p><p>${i('person')}${b.people} 人同行 <span style="margin-left:auto;color:#9d9e7d">合计 ¥${b.amount}</span></p><div class="trip-card-footer"><small>${e(b.code)}</small><button class="trip-view" data-trip="${b.id}" data-prototype-trigger-for="trip-information">查看行程 ${i('chevron')}</button></div></div></article>`;}).join(''):`<div class="empty">${i('ticket')}<h2>${tripFilter==='cancelled'?'还没有取消的行程':'下一段旅程，在等你'}</h2><p>去发现一个适合周末的好去处。</p>${link('discover','去发现体验',{},'primary light')}</div>`;
  }
  function renderTripDetail(){const b=db.data.bookings.find(b=>b.id===activeTripId);if(!b){$('trip-information').innerHTML=recover('找不到这段行程','trips','回到我的行程');['trip-meeting','trip-equipment','trip-cancel'].forEach(id=>$(id).innerHTML='');return;}const x=experienceSeeds.find(x=>x.id===b.experienceId);
    $('trip-information').innerHTML=`<h3 style="font-size:18px;line-height:1.8;margin-bottom:17px">${x.title}</h3>${[['预约状态',b.status==='reserved'?'已预约 · 待出发':'已取消'],['出发日期',b.date.replaceAll('-','.')+' '+b.week],['集合时间',b.time],['同行人数',b.people+' 人'],['预约金额','¥'+b.amount],['预约编号',b.code]].map(([l,v])=>`<div class="trip-detail-row"><span>${l}</span><span>${e(v)}</span></div>`).join('')}`;
    $('trip-meeting').innerHTML=`<h3>${i('pin')} 在这里，和大家见面</h3><p>${x.meeting}<br>请提前 10 分钟到达，穿着适合活动的衣物。</p>`;
    $('trip-equipment').innerHTML=`<h3>出发前，再检查一下</h3><div class="equipment">${x.equipment.map(t=>`<span>${t}</span>`).join('')}</div>`;
    $('trip-cancel').innerHTML=b.status==='reserved'?'<button class="cancel-button" data-request-cancel data-prototype-trigger-for="cancel-confirm">取消预约</button>':'<p style="text-align:center">这段行程已取消，期待下一次出发。</p>';
  }
  if(page==='discover')renderDiscover();else if(page==='experience-detail')renderDetail();else if(page==='booking')renderBooking();else renderTrips();
  document.addEventListener('click',ev=>{
    const button=ev.target.closest('button');if(!button)return;
    if(button.dataset.heart){const id=button.dataset.heart;if(db.update(d=>{d.favorites=d.favorites.includes(id)?d.favorites.filter(x=>x!==id):[...d.favorites,id];})){if(page==='discover')renderDiscoverList();else renderGallery();toast(favorite(id)?'已收藏这次出走':'已取消收藏');}}
    if(button.dataset.category){discoverFilter.category=button.dataset.category;saveDiscover();renderCategories();renderDiscoverList();}
    if(button.hasAttribute('data-clear-discover')){discoverFilter={keyword:'',category:'全部',scroll:0};saveDiscover();$('discover-keyword').value='';renderCategories();renderDiscoverList();}
    if(button.hasAttribute('data-return-discover'))go('discover');
    if(button.hasAttribute('data-start-booking'))go('booking',{id:experienceId});
    if(button.hasAttribute('data-back-detail'))go('experience-detail',{id:experienceId});
    if(button.hasAttribute('data-photo')){gallery=Number(button.dataset.photo);renderGallery();}
    if(button.dataset.slot&&!submitting){const s=db.data.slots[experienceId].find(s=>s.id===button.dataset.slot);if(!s||s.remaining<1)return;const before=selection().people,people=Math.min(before,4,s.remaining);if(updateSelection(s.id,people)){renderBookingControls();if(people<before)toast(`这个场次还剩 ${s.remaining} 位，已调整为 ${people} 人。`);}}
    if(button.dataset.people&&!submitting){const {slot,people}=selection(),next=people+Number(button.dataset.people);if(slot&&next>=1&&next<=Math.min(4,slot.remaining)&&updateSelection(slot.id,next))renderBookingControls();}
    if(button.hasAttribute('data-open-notice')){ev.preventDefault();openDialog('notice-dialog');}
    if(button.id==='submit-booking')submitBooking();
    if(button.dataset.tripFilter){tripFilter=button.dataset.tripFilter;if(db.update(d=>d.tripFilter=tripFilter)){renderTripFilters();renderTripList();}}
    if(button.dataset.trip){activeTripId=button.dataset.trip;renderTripDetail();openDialog('trip-dialog');}
    if(button.hasAttribute('data-request-cancel')){const b=db.data.bookings.find(b=>b.id===activeTripId);if(!b||b.status!=='reserved')return;const x=experienceSeeds.find(x=>x.id===b.experienceId);$('cancel-copy').textContent=`${x.title} · ${b.date.replaceAll('-','.')} · ${b.people} 人。取消后，这次预约将不再保留；你可以重新选择有名额的场次。`;openDialog('cancel-dialog');}
    if(button.id==='confirm-cancel'){button.disabled=true;const b=db.data.bookings.find(b=>b.id===activeTripId);if(b?.status==='reserved'&&db.update(d=>{const booking=d.bookings.find(b=>b.id===activeTripId);booking.status='cancelled';d.slots[booking.experienceId].find(s=>s.id===booking.slotId).remaining+=booking.people;})){$('cancel-dialog').close();renderTripDetail();renderTripList();toast('预约已取消，期待下一次出发');}button.disabled=false;}
  });
  function submitBooking(){
    if(submitting)return;const {slot,people}=selection();if(!slot){$('booking-error').textContent='当前没有可预约的场次，请返回查看其他体验。';return;}if(!$('agreement').checked){$('booking-error').textContent='请先阅读并同意预约须知。';$('agreement').focus();return;}
    $('booking-error').textContent='';submitting=true;renderBookingControls();
    setTimeout(()=>{const current=db.data.slots[experienceId].find(s=>s.id===slot.id);if(!current||current.remaining<people){submitting=false;$('booking-error').textContent='这个场次的名额不足，请重新选择人数或日期。';renderBookingControls();return;}
      const id='SY-'+crypto.randomUUID(),booking={id,code:'SY0512'+id.slice(-6).toUpperCase(),experienceId,slotId:slot.id,date:slot.date,week:slot.week,time:slot.time,people,amount:experience.price*people,status:'reserved',createdAt:Date.now()};
      if(db.update(d=>{d.slots[experienceId].find(s=>s.id===slot.id).remaining-=people;d.bookings.push(booking);d.tripFilter='all';})){go('trips',{success:id});}else{submitting=false;$('booking-error').textContent='预约未能保存，请检查浏览器存储设置后重试。';renderBookingControls();}
    },350);
  }
  if(page==='discover'){
    let scrollTimer;window.addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{if(!document.hidden)saveDiscover();},150);},{passive:true});
    document.addEventListener('click',ev=>{if(ev.target.closest('[data-go]'))saveDiscover();},true);
  }
})();
