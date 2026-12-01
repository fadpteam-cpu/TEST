/* Approved FADP stock films. One homepage surface; no chapter bar. */
(function(){
'use strict';
const clips = {"original":{"url":"assets/video/hero.mp4"},"A":{"url":"assets/video/land-development.mp4","page":"https://www.pexels.com/video/aerial-view-of-housing-development-in-uk-countryside-32418720/"},"B":{"url":"assets/video/residential.mp4","page":"https://www.pexels.com/video/charming-aerial-view-of-suburban-british-homes-34953843/"},"C":{"url":"assets/video/commercial.mp4","page":"https://www.pexels.com/video/low-angle-footage-of-a-building-6138316/"},"D":{"url":"assets/video/industrial.mp4","page":"https://www.pexels.com/video/industrial-estate-leeds-20321319/"},"F":{"url":"assets/video/open-land.mp4","page":"https://www.pexels.com/video/drone-flying-over-an-open-field-14313774/"}};
const base=document.body.dataset.base||'';
const path=(url)=>url.startsWith('https://')?url:base+url;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let motionOff=false;
try{motionOff=localStorage.getItem('fadp_motion_off')==='1';}catch(e){}
const motionButtons=document.querySelectorAll('[data-motion-toggle]');
function updateMotionButtons(){motionButtons.forEach(b=>{b.setAttribute('aria-pressed',String(motionOff));b.textContent=motionOff?'Enable films':'Reduce motion';});}
updateMotionButtons();
motionButtons.forEach(b=>b.addEventListener('click',()=>{motionOff=!motionOff;try{localStorage.setItem('fadp_motion_off',motionOff?'1':'0');}catch(e){}updateMotionButtons();document.dispatchEvent(new Event('fadp-motion-change'));}));
const saveData=!!(navigator.connection&&navigator.connection.saveData);
const v=document.getElementById('fadp-home-video');
if(v){
  const sequence=['original','A','B','C','D','F'];
  let i=0, timer=0, timeout=0, generation=0, visible=true, blocked=false, failed=new Set();
  const canPlay=()=>!reduced.matches&&!motionOff&&!saveData&&!blocked&&visible&&!document.hidden;
  const clear=()=>{clearTimeout(timer);clearTimeout(timeout);};
  function stop(){++generation;clear();v.pause();}
  function advance(){if(!canPlay())return;for(let n=1;n<=sequence.length;n++){const j=(i+n)%sequence.length;if(!failed.has(sequence[j])){select(j);return;}}stop();}
  function fail(g){if(g!==generation)return;failed.add(sequence[i]);clear();advance();}
  function start(){if(!canPlay())return;clear();const g=++generation;v.muted=true;const attempt=v.play();if(attempt)attempt.catch(e=>{if(g!==generation||e.name==='AbortError')return;if(e.name==='NotAllowedError'){blocked=true;stop();}else fail(g);});timeout=setTimeout(()=>{if(g===generation&&v.readyState<2)fail(g);},8000);}
  function select(j){stop();i=j;v.src=path(clips[sequence[j]].url);v.load();start();}
  v.addEventListener('playing',()=>{clear();if(canPlay())timer=setTimeout(advance,12000);});
  v.addEventListener('waiting',()=>{if(canPlay()){clearTimeout(timeout);const g=generation;timeout=setTimeout(()=>fail(g),8000);}});
  v.addEventListener('ended',advance);
  v.addEventListener('error',()=>{if(v.error&&canPlay())fail(generation);});
  function resume(){if(canPlay()&&v.paused){if(v.error||!v.getAttribute('src'))select(0);else start();}}
  if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible)stop();else resume();},{threshold:.1}).observe(document.getElementById('main'));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else resume();});
  if(reduced.addEventListener)reduced.addEventListener('change',()=>{if(reduced.matches)stop();else resume();});
  document.addEventListener('fadp-motion-change',()=>{if(motionOff)stop();else resume();});
  if(canPlay())select(0);
}
// Homepage sector squares: silent, continuously looping clips, activated in view.
const sectorPosters={B:'residential',C:'commercial',D:'industrial',F:'open-land'};
document.querySelectorAll('[data-home-sector-clip]').forEach(container=>{
  const key=container.dataset.homeSectorClip, clip=clips[key], video=container.querySelector('video');
  if(!clip||!video)return;
  let visible=false;
  const local=!clip.url.startsWith('https://');
  if(local)video.poster=path('assets/img/'+sectorPosters[key]+'-film-poster.jpg');
  video.muted=true;video.loop=true;
  function update(){
    if(!visible||document.hidden||reduced.matches||motionOff||saveData){video.pause();return;}
    if(container.dataset.unavailable==='true')return;
    if(!video.getAttribute('src'))video.src=path(clip.url);
    const attempt=video.play();if(attempt)attempt.catch(()=>{});
  }
  video.addEventListener('error',()=>{if(!local)container.dataset.unavailable='true';video.pause();});
  if('IntersectionObserver'in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update();},{threshold:.05}).observe(container);}else{visible=true;update();}
  document.addEventListener('visibilitychange',update);
  document.addEventListener('fadp-motion-change',update);
  if(reduced.addEventListener)reduced.addEventListener('change',update);
});
// Secondary films: autoplay silently and loop while visible; respect reduced motion and data saver.
document.querySelectorAll('[data-clip]').forEach(container=>{
  const clip=clips[container.dataset.clip], video=container.querySelector('video'), fallback=container.querySelector('.film-unavailable');
  if(!clip||!video)return;
  const names={A:'land-development',B:'residential',C:'commercial',D:'industrial',F:'open-land'};
  video.poster=path('assets/img/'+names[container.dataset.clip]+'-film-poster.jpg');
  video.muted=true;video.loop=true;video.controls=false;video.playsInline=true;
  let visible=false, failed=false;
  function update(){
    if(!visible||document.hidden||reduced.matches||motionOff||saveData||failed){video.pause();return;}
    if(!video.getAttribute('src')){video.src=path(clip.url);video.preload='metadata';}
    const attempt=video.play();if(attempt)attempt.catch(()=>{});
  }
  video.addEventListener('error',()=>{failed=true;video.pause();if(fallback)fallback.hidden=false;});
  if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update();},{threshold:.05}).observe(container);else{visible=true;update();}
  document.addEventListener('visibilitychange',update);
  document.addEventListener('fadp-motion-change',update);
  if(reduced.addEventListener)reduced.addEventListener('change',update);
});
})();
