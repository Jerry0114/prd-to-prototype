/* Original demo helpers. No network requests or external dependencies. */
(() => {
  'use strict';
  const paths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    board: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m6-16v16M5.5 8h1M11.5 8h1M17.5 8h1M5.5 12h1M11.5 12h1"/>',
    folder: '<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    mountain: '<path d="m2 20 7-15 5 10 3-6 5 11H2Zm4-8 3 2 3-2"/>',
    leaf: '<path d="M20 3C5 3 2 9 6 15s13 3 14-12ZM5 20 16 8"/>',
    message: '<path d="M21 11a8 8 0 0 1-8 8H7l-4 3V11a9 9 0 0 1 18 0Z"/><path d="M7 10h10M7 14h6"/>',
    clip: '<path d="m8 13 7-7a3 3 0 1 1 4 4L9 20a5 5 0 0 1-7-7L13 2m-2 7-6 6a2 2 0 1 0 3 3l9-9"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18m-13 4h2m4 0h2"/>',
    minus: '<path d="M5 12h14"/>',
    ticket: '<path d="M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V7Z"/><path d="M15 7v2m0 4v2m0 2v2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const icon = (name, cls = '') => `<svg class="icon ${cls}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.grid}</svg>`;
  let toastTimer;
  function toast(message, error = false) {
    let el = document.querySelector('#toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
    el.className = `toast visible${error ? ' error' : ''}`; el.textContent = message;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('visible'), 3200);
  }
  function store(key, initial) {
    let data = structuredClone(initial), loadError = false;
    try {
      const raw = localStorage.getItem(key);
      if (raw) { const parsed = JSON.parse(raw); if (parsed.version !== initial.version) throw new Error('version'); data = parsed; }
    } catch { loadError = true; }
    return {
      get data() { return data; }, get loadError() { return loadError; },
      update(fn) {
        const next = structuredClone(data); fn(next);
        try { localStorage.setItem(key, JSON.stringify(next)); data = next; return true; }
        catch { toast('更改未能保存，请检查浏览器存储设置后重试。', true); return false; }
      }
    };
  }
  function go(target, params = {}) {
    if (parent !== window) parent.postMessage({type:'prototype:navigate',target,params,scrollY:window.scrollY},location.origin);
    else location.href = `${target}.html?${new URLSearchParams(params)}`;
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-go]');
    if (link) { event.preventDefault(); go(link.dataset.go, JSON.parse(link.dataset.params || '{}')); }
    if (event.target.closest('[data-close]')) event.target.closest('dialog')?.close();
  });
  document.addEventListener('error', event => {
    if (event.target.tagName !== 'IMG' || event.target.dataset.failed) return;
    const img = event.target; img.dataset.failed='true';
    const retry=document.createElement('button');retry.className='image-retry';retry.textContent='图片未能加载 · 重试';
    retry.addEventListener('click',()=>{delete img.dataset.failed;img.src=img.src.split('?')[0]+'?retry='+Date.now();retry.remove();});img.after(retry);
  }, true);
  window.addEventListener('message', event => {
    if (event.source === parent && event.origin === location.origin && event.data?.type === 'prototype:restoreScroll') {
      requestAnimationFrame(() => {const y=Number(event.data.scrollY)||0;window.scrollTo(0,window.Demo?.restoreScroll?window.Demo.restoreScroll(y):y);});
    }
  });
  const link = (target,label,params={},cls='')=>`<a class="${cls}" href="${target}.html?${esc(new URLSearchParams(params))}" data-go="${target}" data-params='${esc(JSON.stringify(params))}'>${label}</a>`;
  document.addEventListener('scroll',()=>window.dispatchEvent(new Event('resize')),{capture:true,passive:true});
  function openDialog(id) { const dialog=document.getElementById(id);dialog.showModal(); return dialog; }
  document.addEventListener('click', event=>{
    if(event.target.tagName!=='DIALOG')return;
    const rect=event.target.getBoundingClientRect();
    if(event.clientX>=rect.left&&event.clientX<=rect.right&&event.clientY>=rect.top&&event.clientY<=rect.bottom)return;
    if(event.target.dispatchEvent(new Event('cancel',{cancelable:true})))event.target.close();
  });
  window.Demo = {esc,icon,toast,store,go,link,openDialog};
})();
