/* PROJECTS: edit text above. Click the left/right edge of an open project to go to the previous/next one. */
(()=>{const pj=document.getElementById('pj'),q=s=>pj.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEYS=(window.__ORDER&&window.__ORDER.length)?window.__ORDER.concat(Object.keys(PROJECTS).filter(k=>window.__ORDER.indexOf(k)<0)):Object.keys(PROJECTS),PAL={...Object.fromEntries(Object.entries(PROJECTS).filter(([,p])=>p.grad).map(([k,p])=>[k,p.grad])),voltway:['#0b1946','#0a0d1a'],axle:['#101524','#0d0f14'],'the-meridian':['#1a1510','#101010'],kinetiq:['#131a10','#0d0f0c'],campusflow:['#101b2a','#0b0f16'],'hospital-queue-ux':['#0f2321','#0a1110']};
const panel=q('.pj-s'),cur=q('.pj-cur'),fine=matchMedia('(hover:hover) and (pointer:fine)');
let last=null,curP=null,busy=false,mode='',px=0,py=0,cx=0,cy=0,seen=false,raf=0,ht=0;
const nb=d=>KEYS[(KEYS.indexOf(curP)+d+KEYS.length)%KEYS.length];
function media(m){const[s,w,h,,t]=m;return t==='v'?'<video src="'+s+'" autoplay muted loop playsinline width="'+w+'" height="'+h+'" onerror="this.remove()"></video>':'<img src="'+s+'" alt="" loading="lazy" decoding="async" width="'+w+'" height="'+h+'" onerror="this.remove()">'}
function cover(slug,label){const p=PROJECTS[slug],c=PAL[slug]||['#15161a','#0d0e11'],im=(p.imgs||[]).find(m=>m[4]==='i');
  return '<div class="pj-pc" style="background:linear-gradient(160deg,'+c[0]+','+c[1]+')">'+(im?'<img src="'+esc(im[0])+'" alt="" decoding="async" onerror="this.remove()">':'')+'<div class="pj-cap"><small>'+label+'</small><b>'+esc(p.t)+'</b></div></div>'}
function render(slug){const p=PROJECTS[slug];curP=slug;
  q('.pj-t').textContent=p.t;q('.pj-d').textContent=p.d;
  q('.pj-secs').innerHTML=(p.sections||[]).map(([a,b])=>'<div class="pj-sec"><h4>'+esc(a)+'</h4><p>'+esc(b)+'</p></div>').join('');
  {const bt=[['View on Behance',p.behance||'https://www.behance.net/tarunmalviya1']];if('proto' in p)bt.push(['Open prototype',p.proto||'']);(p.links||[]).forEach(l=>bt.push(l));
  q('.pj-a').innerHTML=bt.map(([a,b])=>b?'<a href="'+esc(b)+'" target="_blank" rel="noopener">'+esc(a)+' ↗</a>':'<a href="#" class="soon" data-msg="'+esc(a)+' link coming soon">'+esc(a)+' ↗</a>').join('')}
  q('.pj-m').innerHTML=[['Client',p.client],['Role',p.role],['Category',p.k],['Tools',p.tools],['Year',p.year]].filter(x=>x[1]).map(([a,b])=>'<dt>['+a+']</dt><dd>'+esc(b)+'</dd>').join('');
  let html='',grp=null;p.imgs.forEach(m=>{const k=m[3];if(k==='full'){if(grp){html+='</div>';grp=null}html+=media(m)}else{if(grp!==k){if(grp)html+='</div>';html+='<div class="pj-g '+k+'">';grp=k}html+=media(m)}});if(grp)html+='</div>';
  const g=p.grad||PAL[slug]||['#15161a','#0d0e11'];
  const pre=(p.mono&&!p.imgs.length?'<div class="pj-hero" style="--a:'+g[0]+';--b:'+g[1]+'"><b>'+esc(p.mono)+'</b></div>':'')
   +((p.stats||[]).length?'<div class="pj-st">'+p.stats.map(([a,b])=>'<div><b>'+esc(a)+'</b><span>'+esc(b)+'</span></div>').join('')+'</div>':'')
   +(p.quote?'<div class="pj-q">'+esc(p.quote)+'</div>':'')
   +(p.blocks||[]).map(([a,items])=>'<div class="pj-blk"><h4>'+esc(a)+'</h4><ol>'+items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ol></div>').join('');
  const r=q('.pj-r');r.innerHTML=pre+html;r.scrollTop=0;panel.scrollTop=0;}
function setMode(m){if(m===mode)return;mode=m;cur.dataset.m=m;const on=!!m&&fine.matches;cur.classList.toggle('on',on);pj.classList.toggle('cur-on',on)}
function want(m){clearTimeout(ht);if((mode==='prev'||mode==='next')&&m==='close')ht=setTimeout(()=>setMode('close'),170);else setMode(m)}
function tick(){cx+=(px-cx)*.24;cy+=(py-cy)*.24;cur.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0)';raf=pj.classList.contains('on')?requestAnimationFrame(tick):0}
function inPanel(e){const r=panel.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}
function go(d){if(busy||KEYS.length<2)return;busy=true;const to=nb(d);setMode('');
  const o=panel.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-d*56)+'px) scale(.985)'}],{duration:240,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});
  o.onfinish=()=>{render(to);const i=panel.animate([{opacity:0,transform:'translateX('+(d*56)+'px) scale(.985)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.7,.2,1)'});o.cancel();i.onfinish=()=>{busy=false}}}
window.openProject=slug=>{if(!PROJECTS[slug])return false;if(!pj.classList.contains('on'))last=document.activeElement;
  render(slug);setMode('');seen=false;pj.classList.add('on');requestAnimationFrame(()=>pj.classList.add('in'));document.documentElement.style.overflow='hidden';
  if(window.lenis&&lenis.stop)lenis.stop();q('.pj-x').focus({preventScroll:true});if(!raf)raf=requestAnimationFrame(tick);return true};
function close(){clearTimeout(ht);setMode('');pj.classList.remove('in');setTimeout(()=>{if(!pj.classList.contains('in')){pj.classList.remove('on');q('.pj-r').innerHTML=''}},350);document.documentElement.style.overflow='';if(window.lenis&&lenis.start)lenis.start();if(last)last.focus({preventScroll:true})}
pj.addEventListener('pointermove',e=>{if(!fine.matches||!pj.classList.contains('on'))return;px=e.clientX;py=e.clientY;if(!seen){cx=px;cy=py;seen=true}
  pj.style.setProperty('--py',((e.clientY/innerHeight-.5)*-16).toFixed(1)+'px');
  const t=e.target;let m='';
  if(inPanel(e)){if(KEYS.length>1&&!(t.closest&&t.closest('a,button'))){const r=panel.getBoundingClientRect(),f=(e.clientX-r.left)/r.width;m=f<.22?'prev':f>.78?'next':''}}
  else m='close';
  want(m)});
pj.addEventListener('pointerleave',()=>want(''));
pj.addEventListener('click',e=>{const t=e.target;if(t.closest('.pj-x')||t.closest('.pj-n'))return;
  if(!inPanel(e)){close();return}
  if(t.closest('a,button')||!fine.matches)return;
  if(mode==='prev')go(-1);else if(mode==='next')go(1)});
function toast(m){let t=document.getElementById('pjt');if(!t){t=document.createElement('div');t.id='pjt';t.className='pj-toast';pj.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)}
q('.pj-a').addEventListener('click',e=>{const a=e.target.closest('a.soon');if(!a)return;e.preventDefault();e.stopPropagation();toast(a.dataset.msg)});
q('.pj-x').onclick=close;q('.pj-pv').onclick=()=>go(-1);q('.pj-nx').onclick=()=>go(1);
addEventListener('keydown',e=>{if(!pj.classList.contains('on'))return;if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1);else if(e.key==='Escape')close()});
document.querySelectorAll('.wc[data-project]').forEach(c=>c.addEventListener('click',e=>{if(PROJECTS[c.dataset.project]){e.preventDefault();openProject(c.dataset.project)}}));
})();
