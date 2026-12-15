/* hero intro: the Figma-style pointer designs the navbar and the whole hero, then steps aside */
(()=>{const d=document.documentElement;if(!d.classList.contains('hdx'))return;clearTimeout(window.__hdxT);
let tl=null,over=null,done=false,restore=null;const g=window.gsap;
const EV=['pointerdown','click','wheel','touchstart','touchmove','keydown'],OPT={capture:true,passive:false};
const hold=e=>{if(e.target&&e.target.closest&&e.target.closest('#snd'))return;
 if(e.type==='keydown'&&(e.ctrlKey||e.metaKey||e.altKey||/^(F\d+|Tab)$/.test(e.key)))return;
 if(e.ctrlKey&&e.type==='wheel')return;
 if(e.cancelable)e.preventDefault();e.stopImmediatePropagation()};
const top0=()=>{if(window.scrollY>0)window.scrollTo({top:0,behavior:'instant'})};
function finish(){if(done)return;done=true;try{tl&&tl.kill()}catch(e){}
 restore&&restore();
 d.classList.remove('hdx');const f=document.querySelector('.hero .fig');if(f)f.style.clipPath='';
 EV.forEach(e=>removeEventListener(e,hold,OPT));removeEventListener('scroll',top0);
 if(over){over.style.opacity=0;setTimeout(()=>{over&&over.remove();over=null},450)}}
window.__hdxT=setTimeout(finish,20000);
try{
 if(!g){finish();return}
 window.scrollTo({top:0,behavior:'instant'});EV.forEach(e=>addEventListener(e,hold,OPT));addEventListener('scroll',top0);
 const $=s=>document.querySelector(s);
 const nav=$('nav.nv'),sigA=$('.nv .sig'),sigT=$('.nv .sig span'),nl=$('.nv .nl'),mk=$('.hero .mk'),fig=$('.hero .fig'),hi=$('.hero .hi'),sub=$('.hero .sub'),nm=$('.hero .name'),des=$('.hero .des');
 if(!(nav&&mk&&fig&&hi&&sub&&nm&&des)){finish();return}
 over=document.createElement('div');over.id='hdx';over.setAttribute('aria-hidden','true');
 over.innerHTML='<div class="hxf"><b class="tl"></b><b class="tr"></b><b class="bl"></b><b class="br"></b><em></em></div><span class="hxc"></span><div class="hxp"><svg width="18" height="22" viewBox="0 0 18 22"><path d="M1.5 1.2V17l4.1-3.8 3 6.8 2.8-1.2-2.9-6.6h5.7z" fill="#2447ff" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg><svg class="drop" width="22" height="22" viewBox="0 0 16 16" fill="#fff" stroke="#2447ff" stroke-width="1.1" stroke-linejoin="round"><path d="M9.6 2.6c1-1 2.6-1 3.6 0s1 2.6 0 3.6l-1.5 1.5.7.7-1 1-4.8-4.8 1-1 .7.7zM8.1 5.8l2.1 2.1-5.3 5.3-2.9.9-.1-.1.9-2.9z"/></svg><span>Tarun</span></div>';
 document.body.appendChild(over);
 const fr=over.querySelector('.hxf'),fs=fr.querySelector('em'),cr=over.querySelector('.hxc'),pt=over.querySelector('.hxp');
 const P={x:innerWidth*.5,y:innerHeight*.55},F={x:0,y:0,w:0,h:0};
 const ptr=()=>{pt.style.transform='translate3d('+P.x.toFixed(1)+'px,'+P.y.toFixed(1)+'px,0)'};
 const frm=()=>{fr.style.transform='translate3d('+F.x.toFixed(1)+'px,'+F.y.toFixed(1)+'px,0)';fr.style.width=Math.max(0,F.w).toFixed(1)+'px';fr.style.height=Math.max(0,F.h).toFixed(1)+'px';fs.textContent=Math.round(Math.max(0,F.w))+' \u00d7 '+Math.round(Math.max(0,F.h))};
 const PEN='<svg class="pensv" width="24" height="24" viewBox="0 0 24 24"><path d="M3 21l1.2-5L16 4.2a2.2 2.2 0 013.1 0l.7.7a2.2 2.2 0 010 3.1L8 19.8 3 21z" fill="#fff" stroke="#2447ff" stroke-width="1.3" stroke-linejoin="round"/><path d="M14.5 5.8l3.7 3.7" stroke="#2447ff" stroke-width="1.3"/></svg>';
 pt.insertAdjacentHTML('beforeend',PEN);
 const SV='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">';
 over.insertAdjacentHTML('beforeend','<div class="hxt"><i><svg viewBox="0 0 16 16" fill="currentColor"><path d="M3 2v11l3-2.8 2 4.3 2-.9-2-4.2H12z"/></svg></i><i>'+SV+'<path d="M2 14l1.4-4L11 2.5 13.5 5 6 12.6 2 14z"/><path d="M9.6 4l2.4 2.4"/></svg></i><i>'+SV+'<path d="M3 4V3h10v1M8 3v10M6 13h4"/></svg></i><i>'+SV+'<rect x="2.5" y="2.5" width="11" height="11" rx="1.5"/></svg></i></div>');
 const tb=over.querySelector('.hxt'),tis=[...tb.querySelectorAll('i')];
 ptr();
 /* text-only box (ignores the wave image) */
 const TT=e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let a=null,b=null,n;while(n=w.nextNode()){if(!n.textContent.trim())continue;a=a||n;b=n}if(!a)return T(e);const q=document.createRange();q.setStart(a,a.textContent.search(/\S/));q.setEnd(b,b.textContent.replace(/\s+$/,'').length);const r=q.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}};
 function split(el){const out=[];(function w(n){[...n.childNodes].forEach(k=>{if(k.nodeType===3){if(!k.textContent.length)return;const f=document.createDocumentFragment();for(const c of k.textContent){const s=document.createElement('span');s.className='hc';s.textContent=c;f.appendChild(s);out.push(s)}k.replaceWith(f)}else if(k.nodeType===1&&!/^(IMG|BR|svg|SVG|CANVAS)$/.test(k.tagName))w(k)})})(el);return out}
 const R=e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}};
 const T=e=>{const q=document.createRange();q.selectNodeContents(e);const r=q.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}};
 const pad=(r,p)=>({x:r.x-p,y:r.y-p,w:r.w+2*p,h:r.h+2*p});
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 const img=fig.querySelector('img'),hand=hi.querySelector('.hand');
 const ready=Promise.resolve(document.fonts&&document.fonts.ready).catch(()=>0);
 Promise.race([ready,new Promise(r=>setTimeout(r,250))]).then(()=>{
  try{if(done)return;
  sigT.style.animation='none';const sigTxt=sigT.textContent,ulp=sigA.querySelector('svg path');if(ulp){ulp.style.animation='none';ulp.style.strokeDashoffset='1'}restore=()=>{sigT.textContent=sigTxt;[sigT,hi,des].forEach(e=>e.style.clipPath='');if(ulp)ulp.style.strokeDashoffset='0'};const sc=[],mc=split(mk),hc=[],bc=split(sub),dc=[];
  const hs=clamp(innerWidth/1300,.85,1.25),hr0=hand?R(hand):null;if(hr0&&hr0.w<2)hr0.w=hr0.h;
  const tSig=TT(sigT),tHi=TT(hi),tDes=TT(des);
  const nc=[...nm.querySelectorAll('.ch')],nmc=nc.length?nc:split(nm);
  const lis=[...nav.querySelectorAll('.nl li')];
  const jobs=[
   {r:R(nav),mv:.5,dg:.38,ty:.3,items:[],start:()=>{nav.classList.add('hx-in');g.fromTo(nav,{opacity:0},{opacity:1,duration:.3,clearProps:'opacity'})}},
   {hw:1,r:pad(tSig,6),tr:tSig,el:sigT,ts:.7,below:1,n:5,ty:.55,ul:ulp,nt:1.8,items:[],start:()=>sigA.classList.add('hx-in')},
   {r:pad(R(nl),4),mv:.25,dg:.25,ty:.45,items:lis,cls:'hx-in'},
   {r:pad(T(mk),8),mv:.45,dg:.4,ty:clamp(mc.length*.032,.4,.9),items:mc,cls:'v',caret:1,start:()=>mk.classList.add('hx-in')},
   {r:R(fig),mv:.4,dg:.45,ty:.7,items:[],start:()=>{fig.style.clipPath='inset(0 0 100% 0)';fig.classList.add('hx-in');g.to(fig,{clipPath:'inset(0 0 0% 0)',duration:.7,ease:'power2.inOut',onComplete:()=>{fig.style.clipPath=''}})}},
   {hw:1,r:pad(tHi,8),tr:tHi,el:hi,ts:hs,n:7,ty:.7,hand:hand,hr:hr0?pad(hr0,4):null,nt:2.7,items:[],start:()=>hi.classList.add('hx-in'),end:()=>hand&&hand.classList.add('hx-in')},
   {r:pad(T(sub),8),mv:.35,dg:.3,ty:clamp(bc.length*.032,.4,.8),items:bc,cls:'v',caret:1,start:()=>sub.classList.add('hx-in'),
    pick:[[sub.querySelector('em'),'pk1','#ed57d9'],[sub.querySelector('b'),'pk2','#03dbf4']]},
   {r:pad(T(nm),10),mv:.35,dg:.35,ty:clamp(nmc.length*.04,.4,.7),items:nmc,cls:'v',caret:1,start:()=>nm.classList.add('hx-in')},
   {hw:1,r:pad(tDes,8),tr:tDes,el:des,ts:hs,n:31,ty:.95,nt:1.9,items:[],start:()=>des.classList.add('hx-in')}];
  const nat=jobs.reduce((a,j)=>a+(j.hw?j.nt:j.mv+j.dg+j.ty+.08),0),S=clamp(5.8/nat,.5,1);
  tl=g.timeline();let t=0;pt.style.opacity=1;
  const caret=(j,n)=>{const it=j.items;if(!j.caret||!it.length)return;const q=it[Math.max(0,n-1)].getBoundingClientRect();cr.style.height=q.height+'px';cr.style.transform='translate3d('+(n>0?q.right:q.left).toFixed(1)+'px,'+q.top.toFixed(1)+'px,0)'};
  jobs.forEach(j=>{const r=j.r,off=r.w<2||r.h<2||r.y>innerHeight*.96||r.y+r.h<0;
   if(off){tl.add(()=>{j.start&&j.start();j.items.forEach(e=>e.classList.add(j.cls));j.end&&j.end()},t);return}
   if(j.hw){const el=j.el,tr=j.tr,s=j.ts,TW=123*s,TH=36*s,er=el.getBoundingClientRect(),L=er.left,EW=er.width,w={v:0},tip=pt.querySelector('svg');
    const bx=clamp(tr.x-8,8,Math.max(8,innerWidth-TW-8)),by=j.below?tr.y+tr.h+16:Math.max(8,tr.y-TH-16);
    const ic=k=>({x:bx+(5+13+k*29)*s,y:by+(5+13)*s}),sel=ic(0),pen=ic(1);
    const wr=p=>{const wx=(tr.x-L)+p*tr.w;el.style.clipPath='inset(-60% '+(EW-wx).toFixed(1)+'px -60% -30px)';P.x=tr.x+p*tr.w;P.y=tr.y+tr.h*(.64+.2*Math.sin(p*j.n*2.1));ptr()};
    const click=fn=>{tl.fromTo(tip,{scale:1},{scale:.72,duration:.06,yoyo:true,repeat:1,transformOrigin:'0 0',immediateRender:false},t);tl.add(fn,t+.06);t+=.16};
    /* 1. pointer goes to the corner, a tiny toolbar pops open */
    tl.to(P,{x:pen.x,y:pen.y,duration:.38*S,ease:'power2.inOut',onUpdate:ptr},t);
    tl.add(()=>{tb.style.left=bx+'px';tb.style.top=by+'px';tis.forEach((i,k)=>i.classList.toggle('on',k===0))},t+.08*S);
    tl.fromTo(tb,{scale:s*.3,opacity:0},{scale:s,opacity:1,duration:.22*S+.05,ease:'back.out(2.2)',transformOrigin:'0 0',immediateRender:false},t+.08*S);t+=.38*S;
    /* 2. pen tool selected */
    click(()=>{tis.forEach((i,k)=>i.classList.toggle('on',k===1));pt.classList.add('penm')});
    /* 3. handwriting */
    tl.to(P,{x:tr.x,y:tr.y+tr.h*.64,duration:.22*S,ease:'power2.inOut',onUpdate:ptr},t);t+=.22*S;
    tl.add(()=>{wr(0);j.start&&j.start()},t);
    tl.to(w,{v:1,duration:j.ty*S,ease:'none',onUpdate:()=>wr(w.v)},t);t+=j.ty*S;
    tl.add(()=>{el.style.clipPath=''},t);
    if(j.ul){const sv=j.ul.ownerSVGElement.getBoundingClientRect(),len=j.ul.getTotalLength(),u={v:0};
     tl.to(P,{x:sv.left+sv.width*.01,y:sv.top+sv.height*.7,duration:.12*S,ease:'power2.inOut',onUpdate:ptr},t);t+=.12*S;
     tl.to(u,{v:1,duration:.3*S,ease:'power1.inOut',onUpdate:()=>{j.ul.style.strokeDashoffset=(1-u.v).toFixed(3);const q=j.ul.getPointAtLength(u.v*len);P.x=sv.left+q.x*sv.width/200;P.y=sv.top+q.y*sv.height/10;ptr()}},t);t+=.3*S}
    /* 4. back to the select tool, then the hand is dragged out and dropped in */
    if(j.hand&&j.hr){const hr=j.hr;
     tl.to(P,{x:sel.x,y:sel.y,duration:.3*S,ease:'power2.inOut',onUpdate:ptr},t);t+=.3*S;
     tl.add(()=>pt.classList.remove('penm'),t);
     click(()=>tis.forEach((i,k)=>i.classList.toggle('on',k===0)));
     tl.to(P,{x:hr.x,y:hr.y,duration:.25*S,ease:'power2.inOut',onUpdate:ptr},t);t+=.25*S;
     tl.add(()=>{F.x=hr.x;F.y=hr.y;F.w=0;F.h=0;frm();fr.style.opacity=1},t);
     tl.to(P,{x:hr.x+hr.w,y:hr.y+hr.h,duration:.25*S,ease:'power2.out',onUpdate:()=>{F.w=P.x-F.x;F.h=P.y-F.y;ptr();frm()}},t);t+=.25*S;
     tl.add(()=>{j.hand.classList.add('hx-in');g.fromTo(j.hand,{scale:.4,rotation:-28,opacity:0},{scale:1,rotation:0,opacity:1,duration:.4,ease:'back.out(2)',clearProps:'transform,opacity'})},t);t+=.2;
     tl.add(()=>{fr.style.opacity=0},t)}
    /* 5. toolbar closes */
    tl.to(tb,{scale:s*.4,opacity:0,duration:.16*S+.04,ease:'power2.in',transformOrigin:'0 0'},t);
    tl.add(()=>pt.classList.remove('penm'),t);t+=.14*S;
    return}
   const st={n:0},cnt={v:0};
   tl.to(P,{x:r.x,y:r.y,duration:j.mv*S,ease:'power2.inOut',onUpdate:ptr},t);t+=j.mv*S;
   tl.add(()=>{F.x=r.x;F.y=r.y;F.w=0;F.h=0;frm();fr.style.opacity=1},t);
   tl.to(P,{x:r.x+r.w,y:r.y+r.h,duration:j.dg*S,ease:'power2.out',onUpdate:()=>{F.w=P.x-F.x;F.h=P.y-F.y;ptr();frm()}},t);t+=j.dg*S;
   tl.add(()=>{j.start&&j.start();if(j.caret){cr.style.opacity=1;caret(j,0)}},t);
   if(j.items.length)tl.to(cnt,{v:j.items.length,duration:j.ty*S,ease:'none',onUpdate:()=>{const n=Math.floor(cnt.v+1e-6);for(;st.n<n;st.n++)j.items[st.n].classList.add(j.cls);caret(j,n)}},t);
   t+=j.ty*S;
   tl.add(()=>{cr.style.opacity=0;j.end&&j.end()},t);t+=.08*S;
   tl.add(()=>{fr.style.opacity=0},t);
   /* colour picker: move to the word, show the swatch, fill the colour */
   if(j.pick){const tag=pt.querySelector('span');
    j.pick.forEach(([el,cls,hex])=>{const q=el.getBoundingClientRect();
     tl.add(()=>{pt.classList.add('pick');tag.textContent=hex.toUpperCase();tag.style.background=hex;tag.style.color=cls==='pk2'?'#04121c':''},t);
     tl.to(P,{x:q.left+q.width*.6,y:q.top+q.height*.6,duration:.4,ease:'power2.inOut',onUpdate:ptr},t);t+=.4;
     tl.add(()=>sub.classList.add(cls),t+.1);t+=.55});
    tl.add(()=>{pt.classList.remove('pick');tag.textContent='Tarun';tag.style.background='';tag.style.color=''},t)}});
  tl.to(P,{x:'+=70',y:'+=50',duration:.45*S,ease:'power1.out',onUpdate:ptr},t);t+=.45*S;
  tl.add(()=>{pt.style.opacity=0},t+.15);tl.add(finish,t+.5)
  }catch(e){console.error(e);finish()}});
}catch(e){console.error(e);finish()}
})();
