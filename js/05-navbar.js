(()=>{
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---- navbar: shuffle-code on hover, scrolled state, active section ---- */
const G='01<>/\\{}[]()#$%&*+=?!@~^';
if(!reduce)$$('.nl a').forEach(a=>{
  const tx=$('.tx',a),fin=tx.dataset.t;let raf=0;
  const go=()=>{cancelAnimationFrame(raf);const t0=performance.now(),dur=560;
    const tick=now=>{const p=Math.min(1,(now-t0)/dur);let o='';
      for(let i=0;i<fin.length;i++){const th=(i/fin.length)*.62;o+=p>=th+.38?fin[i]:G[Math.random()*G.length|0]}
      tx.textContent=o;if(p<1)raf=requestAnimationFrame(tick);else tx.textContent=fin};
    raf=requestAnimationFrame(tick)};
  a.addEventListener('pointerenter',go);a.addEventListener('focus',go);
});
const nv=$('nav.nv'),onS=()=>nv.classList.toggle('sc',scrollY>40);
addEventListener('scroll',onS,{passive:true});onS();
if('IntersectionObserver' in window){
  const map={};$$('.nl a').forEach(a=>{const h=a.getAttribute('href');if(h&&h[0]==='#')map[h.slice(1)]=a});
  const io=new IntersectionObserver(es=>es.forEach(e=>{const a=map[e.target.id];if(a&&e.isIntersecting){$$('.nl a.on').forEach(x=>x.classList.remove('on'));a.classList.add('on')}}),{rootMargin:'-45% 0px -50% 0px'});
  Object.keys(map).forEach(id=>{const el=document.getElementById(id);if(el)io.observe(el)});
}

/* ---- scroll motion (GSAP ScrollTrigger) ---- */
if(!(window.gsap&&window.ScrollTrigger)||reduce)return;
gsap.registerPlugin(ScrollTrigger);

/* navbar entrance: blur + rise, like the MotionSites choreography */
gsap.from('nav.nv .pl',{scale:0,opacity:0,duration:.6,stagger:.06,delay:.4,ease:'back.out(2)'});
gsap.from($$('.nl li'),{opacity:0,y:-12,filter:'blur(8px)',duration:.9,stagger:.09,delay:.8,ease:'power3.out'});

/* split headings into letters and rise them in */
function split(el){
  const txt=el.textContent;el.setAttribute('aria-label',txt);el.textContent='';
  txt.split(' ').forEach((w,wi,arr)=>{
    const sw=document.createElement('span');sw.className='w';sw.setAttribute('aria-hidden','true');
    [...w].forEach(ch=>{const c=document.createElement('span');c.className='c';c.textContent=ch;sw.appendChild(c)});
    el.appendChild(sw);if(wi<arr.length-1)el.appendChild(document.createTextNode(' '));
  });
  return $$('.c',el);
}
$$('[data-split]').forEach(el=>{
  const cs=split(el);gsap.set(cs,{yPercent:115,opacity:0,filter:'blur(8px)'});
  ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(cs,{yPercent:0,opacity:1,filter:'blur(0px)',duration:1,stagger:.035,ease:'power4.out'})});
});

/* about: lines rise in, stats count up */
const aboutBits=$$('.at > *:not([data-split]),.stats > div');
gsap.set(aboutBits,{y:26,opacity:0});
ScrollTrigger.batch(aboutBits,{start:'top 92%',once:true,onEnter:b=>gsap.to(b,{y:0,opacity:1,duration:.9,stagger:.08,ease:'power3.out',overwrite:true})});
$$('.stats b[data-n]').forEach(b=>{
  const n=+b.dataset.n,suf=b.dataset.s||'',o={v:0};b.textContent='0'+suf;
  ScrollTrigger.create({trigger:b,start:'top 94%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.6,ease:'power2.out',onUpdate:()=>{b.textContent=Math.round(o.v)+suf},onComplete:()=>{b.textContent=n+suf}})});
});

/* experience tree: each block slides in, then its lines type in one by one */
$$('.tree .th,.tree .xr,.tree .xall').forEach(el=>{
  gsap.set(el,{opacity:0,x:-22});
  ScrollTrigger.create({trigger:el,start:'top 92%',once:true,onEnter:()=>{
    gsap.to(el,{opacity:1,x:0,duration:.8,ease:'power3.out'});
      }});
});

/* globe spins faster while you scroll */
window.__gb=0;
ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{window.__gb=Math.max(-.07,Math.min(.07,s.getVelocity()/16000))}});
gsap.ticker.add(()=>{window.__gb*=.93});

/* work cards: rise in, device parallax, right column drifts, spotlight + tilt */
const cards=$$('.wc');
cards.forEach(c=>{const m=$('.mock',c);if(m)gsap.fromTo(m,{yPercent:10},{yPercent:-6,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'bottom top',scrub:.7}})});
gsap.matchMedia().add('(min-width:821px)',()=>{
  gsap.fromTo('.wcol.r',{y:40},{y:-40,ease:'none',scrollTrigger:{trigger:'.wgrid',start:'top bottom',end:'bottom top',scrub:.8}});
});
if(matchMedia('(hover:hover)').matches)cards.forEach(c=>{
  const sh=$('.shot',c);
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.setProperty('--mx',(x*100)+'%');c.style.setProperty('--my',(y*100)+'%');
    if(sh)gsap.to(sh,{rotationX:(.5-y)*5,rotationY:(x-.5)*7,transformPerspective:900,duration:.5,ease:'power2.out',overwrite:'auto'})});
  c.addEventListener('pointerleave',()=>{if(sh)gsap.to(sh,{rotationX:0,rotationY:0,duration:.7,ease:'power3.out'})});
});

addEventListener('load',()=>ScrollTrigger.refresh());
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>ScrollTrigger.refresh());
})();
