/* ---- background music (low volume, off until the visitor taps the button) ---- */
(()=>{
  const btn=document.getElementById('snd');if(!btn)return;
  const VOL=0.15,KEY='tm-music';
  const a=new Audio();a.loop=true;a.preload='metadata';a.volume=0;a.src='music.mp3';
  let fade=0;
  const ramp=(to,ms,done)=>{cancelAnimationFrame(fade);const from=a.volume,t0=performance.now();
    const f=now=>{const k=Math.min(1,(now-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k<1)fade=requestAnimationFrame(f);else if(done)done()};fade=requestAnimationFrame(f)};
  const set=on=>{btn.classList.toggle('on',on);btn.setAttribute('aria-pressed',on);btn.setAttribute('aria-label',on?'Turn background music off':'Turn background music on')};
  const play=()=>a.play().then(()=>{set(true);ramp(VOL,1400);try{localStorage.setItem(KEY,'on')}catch(e){}}).catch(()=>set(false));
  const stop=()=>{set(false);ramp(0,600,()=>a.pause());try{localStorage.setItem(KEY,'off')}catch(e){}};
  a.addEventListener('loadedmetadata',()=>{btn.hidden=false;
    let saved='';try{saved=localStorage.getItem(KEY)}catch(e){}
    if(saved==='on'){const go=()=>{play();removeEventListener('pointerdown',go);removeEventListener('keydown',go)};addEventListener('pointerdown',go);addEventListener('keydown',go)}
  });
  a.addEventListener('error',()=>{btn.hidden=true});
  btn.addEventListener('click',e=>{e.stopPropagation();(a.paused||a.volume===0&&!btn.classList.contains('on'))?play():stop()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!a.paused)a.pause();else if(!document.hidden&&btn.classList.contains('on'))a.play().catch(()=>{})});
})();
