(() => {
'use strict';
document.querySelectorAll('[data-carousel]').forEach(carousel => {
 const img=carousel.querySelector('.gallery-image'), caption=carousel.querySelector('.gallery-caption');
 const zoom=carousel.querySelector('.gallery-zoom');
 function openLightbox(){
  const previous=document.activeElement, overlay=document.createElement('div');
  overlay.className='gallery-lightbox';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Expanded dashboard screenshot');
  overlay.innerHTML='<button type="button" class="lightbox-close" aria-label="Close expanded screenshot">Close ×</button><img alt="">';
  const large=overlay.querySelector('img');large.src=img.src;large.alt=img.alt;
  document.body.appendChild(overlay);document.body.style.overflow='hidden';
  const close=()=>{overlay.remove();document.body.style.overflow='';previous?.focus?.();document.removeEventListener('keydown',onKey)};
  const onKey=e=>{if(e.key==='Escape')close()};
  overlay.querySelector('button').addEventListener('click',close);
  overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
  document.addEventListener('keydown',onKey);overlay.querySelector('button').focus();
 }
 zoom?.addEventListener('click',openLightbox);
 const dots=[...carousel.querySelectorAll('.gallery-dots button')], prev=carousel.querySelector('.gallery-prev'), next=carousel.querySelector('.gallery-next'), pause=carousel.querySelector('.gallery-pause');
 const slides=[
  {src:img.getAttribute('src'),alt:img.alt,label:'Full dashboard overview'},
  {src:img.getAttribute('src').replace('01-dashboard-overview','02-filters-and-kpis'),alt:img.alt.replace('overview','filters and KPI area'),label:'Filters and KPI area'},
  {src:img.getAttribute('src').replace('01-dashboard-overview','03-analytical-visuals'),alt:img.alt.replace('overview','analytical visualizations'),label:'Analytical visualizations'}
 ];
 let index=0,timer=null,paused=false,startX=null;
 function show(n){index=(n+slides.length)%slides.length;img.classList.add('is-changing');const slide=slides[index];const pre=new Image();pre.onload=()=>{img.src=slide.src;img.alt=slide.alt;caption.textContent=String(index+1).padStart(2,'0')+' / 03 · '+slide.label;img.classList.remove('is-changing')};pre.onerror=()=>img.classList.remove('is-changing');pre.src=slide.src;dots.forEach((d,i)=>d.setAttribute('aria-current',i===index?'true':'false'))}
 function stop(){if(timer){clearInterval(timer);timer=null}}
 function start(){stop();if(!paused&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show(index+1),3500)}
 function setPaused(v){paused=v;pause.setAttribute('aria-pressed',String(v));pause.textContent=v?'Resume slideshow':'Pause slideshow';if(v)stop();else start()}
 prev.addEventListener('click',()=>{show(index-1);start()});next.addEventListener('click',()=>{show(index+1);start()});dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);start()}));pause.addEventListener('click',()=>setPaused(!paused));
 carousel.addEventListener('mouseenter',stop);carousel.addEventListener('mouseleave',start);carousel.addEventListener('focusin',stop);carousel.addEventListener('focusout',start);
 carousel.addEventListener('touchstart',e=>{startX=e.changedTouches[0].screenX},{passive:true});carousel.addEventListener('touchend',e=>{if(startX===null)return;const dx=e.changedTouches[0].screenX-startX;if(Math.abs(dx)>45){show(index+(dx<0?1:-1));start()}startX=null},{passive:true});
 document.addEventListener('visibilitychange',()=>document.hidden?stop():start());start();
});
})();
