(() => {
 const paths={
  grid:'<rect x="2" y="2" width="8" height="8" rx="2"/><rect x="14" y="2" width="8" height="8" rx="2"/><rect x="2" y="14" width="8" height="8" rx="2"/><rect x="14" y="14" width="8" height="8" rx="2"/>',
  tune:'<path d="M2 6h4m6 0h10M2 18h10m6 0h4"/><circle cx="9" cy="6" r="3"/><circle cx="15" cy="18" r="3"/>',
  screens:'<rect x="1" y="6" width="15" height="12" rx="2"/><path d="M9 3h11q3 0 3 3v9q0 2-3 2"/>',
  camera:'<path d="M3 7h4l2-3h6l2 3h4q2 0 2 2v10q0 2-2 2H3q-2 0-2-2V9q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/>',
  more:'<path d="M3 12h.1M12 12h.1M21 12h.1" stroke-width="3.5"/>',
  mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  pause:'<path d="M7.5 4v16M16.5 4v16" stroke-width="2.7"/>',
  play:'<path d="M6 3 21 12 6 21Z" fill="currentColor"/>',
  silent:'<path d="M2 9h4l6-5v16l-6-5H2ZM16 9l6 6m0-6-6 6"/>',
  sound:'<path d="M2 9h4l6-5v16l-6-5H2ZM16 8q4 4 0 8m3-11q7 7 0 14"/>',
  full:'<path d="M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4m-6 0H5q-2 0-2-2v-4"/>',
  small:'<path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',check:'<path d="m5 12 5 5 9-10" stroke-width="3"/>',
  star:'<path d="M12 1C10 10 10 10 1 12c9 2 9 2 11 11 2-9 2-9 11-11C14 10 14 10 12 1Z"/>',
  moon:'<path d="M10 2a10 10 0 1 0 12 13A10 10 0 0 1 10 2Z"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M11 11h1v6m-1.5 0h3M12 7h.1" stroke-width="2"/>',
  next:'<path d="m9 5 7 7-7 7"/>',date:'<rect x="2" y="5" width="20" height="16" rx="3"/><path d="M7 2v5m10-5v5M2 10h20"/>',
  car:'<path d="m3 10 3-6h12l3 6 2 2v7h-3v-2H4v2H1v-7l2-2Zm0 0h18M4 14h2m12 0h2"/>',
  land:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="m2 17 6-6 4 4 4-4 6 6M15 7h.1" />',
  call:'<circle cx="12" cy="12" r="1.8" fill="currentColor"/><path d="M7 8a6 6 0 0 0 0 8m10 0a6 6 0 0 0 0-8M4 5a10 10 0 0 0 0 14m16 0a10 10 0 0 0 0-14"/>'
 };
 const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+paths[k]+'</svg>';
 const brand='<div class="vBrand"><svg viewBox="0 0 62 43" aria-hidden="true"><path fill="currentColor" d="M32 0C30 11 30 11 19 13Q30 14 32 26C34 15 35 14 46 13Q34 11 32 0Z"/><path fill="none" stroke="currentColor" stroke-width="1.5" d="M45 14C97 9-6 57 4 33q3-6 20-12"/></svg>一路有你</div>';
 const el=id=>document.getElementById(id);
 function dock(sea,act){
   const button=(key,i,label,short=false)=>'<button type="button" id="v'+(key==='Gallery'?'GalleryBtn':key)+'" data-do="'+key+'" aria-label="'+label+'" title="'+label+'">'+icon(i)+(short?'':'<span>'+label+'</span>')+'</button>';
   const nav=document.createElement('nav');
   nav.id='vDock';nav.className='vUi';nav.setAttribute('aria-label','场景操作');
   nav.innerHTML='<div class="vIsland">'+button('Gallery','grid','主题')+button('Custom','tune','定制')+button('Pair','screens','双屏')+button('Film','camera','拍同款')+button('More','more','更多')+'</div><div class="vIsland">'+button('Primary',sea?'call':'mail',sea?'唤它靠近':'写祝福')+button('Pause','pause','暂停',true)+button('Sound','silent','开启声音',true)+button('Full','full','全屏',true)+'</div>';
   (sea?el('tools'):el('menu')).after(nav);
   nav.onclick=e=>{const b=e.target.closest('[data-do]');if(b){if(e.detail)b.blur();act(b.dataset.do)}};
   function sync(p,s,caption){
      const f=!!(document.fullscreenElement||document.webkitFullscreenElement);
      for(const [key,k,text] of [['Pause',p?'play':'pause',p?'继续':'暂停'],['Sound',s?'sound':'silent',s?'静音':'开启声音'],['Full',f?'small':'full',f?'退出全屏':'全屏']]){
        const b=el('v'+key);if(b.dataset.icon!==k){b.innerHTML=icon(k);b.dataset.icon=k;b.title=text;b.setAttribute('aria-label',text)}
      }
      if(caption){const b=el('vPrimary');b.querySelector('span').textContent=b.title=caption;b.setAttribute('aria-label',caption)}
   }
   return sync
 }
 window.Yilu={icon,brand,dock};
})();
