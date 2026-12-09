// Independent photo rails; native scrolling supports touch and trackpads.
document.querySelectorAll('[data-andes-carousel]').forEach(carousel=>{
 const track=carousel.querySelector('[data-andes-track]');
 const slides=[...track.querySelectorAll('.andes-carousel__slide')];
 const prev=carousel.querySelector('[data-andes-prev]');
 const next=carousel.querySelector('[data-andes-next]');
 const counter=carousel.querySelector('[data-andes-count]');
 if(slides.length<2)return;
 const mobile=window.matchMedia('(max-width: 760px)');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let active=0,frame=0;
 const syncHeight=()=>{
  if(mobile.matches) track.style.height=Math.ceil(slides[active].getBoundingClientRect().height)+'px';
  else track.style.removeProperty('height');
 };
 const sync=()=>{
  frame=0;
  active=Math.max(0,Math.min(slides.length-1,Math.round(track.scrollLeft/track.clientWidth)));
  syncHeight();
  prev.disabled=active===0;
  next.disabled=active===slides.length-1;
  counter.textContent=String(active+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
  slides.forEach((slide,index)=>{slide.querySelector('button').tabIndex=index===active?0:-1;});
 };
 const go=index=>{
  const target=Math.max(0,Math.min(slides.length-1,index));
  track.scrollTo({left:target*track.clientWidth,behavior:reduced.matches?'instant':'smooth'});
 };
 prev.addEventListener('click',()=>go(active-1));
 next.addEventListener('click',()=>go(active+1));
 track.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  event.preventDefault();
  go(event.key==='Home'?0:event.key==='End'?slides.length-1:active+(event.key==='ArrowRight'?1:-1));
 });
 track.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(sync);},{passive:true});
 if('ResizeObserver' in window){
  let width=track.clientWidth;
  new ResizeObserver(()=>{
   if(track.clientWidth===width)return;
   width=track.clientWidth;
   track.scrollTo({left:active*width,behavior:'instant'});
   sync();
  }).observe(track);
 }
 slides.forEach(slide=>slide.querySelector('img').addEventListener('load',syncHeight));
 mobile.addEventListener('change',()=>requestAnimationFrame(sync));
 sync();
});
