(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s);
const hero=$('#top'),fig=$('#fig'),img=fig.querySelector('img'),cv=$('#ascii'),ctx=cv.getContext('2d');
const fx=$('#fx'),fc=fx.getContext('2d'),dimEl=$('#dim');
let dpr=Math.min(window.devicePixelRatio||1,2);
const RAMP=' .,:;-=+*#%@',CODE='01{}<>/;=#$*+-~|';
const TOK=['fill:#2447FF','stroke:1px','opacity:.45','auto-layout','pen.path()','eyedropper()','figma.make()'];
const rnd=n=>Math.random()*n|0;
const P={x:-9999,y:-9999,dirty:false};
let cells=[],cols=0,rows=0,cw=6,chh=10,fw=0,fh=0,dm=null,p=0,target=0,run=false,last=0,wasOn=false;
const lit=new Map();

/* ---- photo -> ascii cells (whole figure, no circle) ---- */
function build(){
  const r=fig.getBoundingClientRect();fw=r.width;fh=r.height;if(!fw||!img.naturalWidth)return;
  cv.width=Math.round(fw*dpr);cv.height=Math.round(fh*dpr);cv.style.width=fw+'px';cv.style.height=fh+'px';
  cw=Math.max(4.2,fw/100);chh=cw*1.62;cols=Math.floor(fw/cw);rows=Math.floor(fh/chh);if(cols<2||rows<2)return;
  const o=document.createElement('canvas');o.width=cols;o.height=rows;
  const oc=o.getContext('2d',{willReadFrequently:true});oc.drawImage(img,0,0,cols,rows);
  const d=oc.getImageData(0,0,cols,rows).data;cells=[];
  const m=new Uint8Array(cols*rows),vals=[];
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const k=(j*cols+i)*4,a=d[k+3]/255,l0=(.299*d[k]+.587*d[k+1]+.114*d[k+2])/255*a;
    if(l0>=.03){vals.push(l0)}
  }
  vals.sort((a,b)=>a-b);const hi=vals[Math.floor(vals.length*.94)]||1;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const k=(j*cols+i)*4,a=d[k+3]/255,l0=(.299*d[k]+.587*d[k+1]+.114*d[k+2])/255*a;
    if(l0<.03)continue;
    m[j*cols+i]=1;const l=Math.pow(Math.min(1,l0/hi),.62);
    const hs=(((i*73856093)^(j*19349663))>>>0)%1000/1000;
    cells.push({i,j,x:(i+.5)*cw,y:(j+.5)*chh,l,c:RAMP[Math.max(1,Math.min(RAMP.length-1,Math.round(l*(RAMP.length-1))))],b:Math.random()<.05,tk:0,th:((j+.5)/rows)*.72+hs*.28});
  }
  /* hit area = person, grown by 3 cells so the hover feels steady */
  dm=new Uint8Array(cols*rows);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)if(m[j*cols+i])
    for(let dj=-3;dj<=3;dj++)for(let di=-3;di<=3;di++){const a=i+di,b=j+dj;if(a>=0&&b>=0&&a<cols&&b<rows)dm[b*cols+a]=1}
  /* a few design tokens written into the code rows */
  const idx=new Map(cells.map(c=>[c.j*cols+c.i,c]));
  for(const t of TOK){for(let n=0;n<40;n++){
    const j=3+rnd(Math.max(1,rows-6)),i=rnd(cols);let ok=true;
    for(let k=0;k<t.length;k++)if(!idx.get(j*cols+i+k)||idx.get(j*cols+i+k).tk){ok=false;break}
    if(ok){for(let k=0;k<t.length;k++){const c=idx.get(j*cols+i+k);c.c=t[k];c.tk=1}break}
  }}
  dimEl.textContent=Math.round(fw*.44)+' × '+Math.round(fh*.55);
}
function sizeFx(){dpr=Math.min(window.devicePixelRatio||1,2);fx.width=Math.round(innerWidth*dpr);fx.height=Math.round(innerHeight*dpr)}

/* ---- draw loop: runs only while something is visible ---- */
function frame(t){
  const dt=Math.min(64,t-(last||t));last=t;
  const r=fig.getBoundingClientRect();let over=false;
  if(dm&&P.x>=r.left&&P.x<=r.right&&P.y>=r.top&&P.y<=r.bottom){
    const i=Math.floor((P.x-r.left)/cw),j=Math.floor((P.y-r.top)/chh);over=!!dm[j*cols+i];
  }
  target=over?1:0;
  p+=(target-p)*(target?.055:.09);if(Math.abs(target-p)<.004)p=target;
  if((target===1)!==wasOn){wasOn=target===1;fig.classList.toggle('on',wasOn)}
  fig.style.setProperty('--p',p.toFixed(3));
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,fw,fh);
  if(p>.01&&cells.length){
    ctx.font=(cw*1.12).toFixed(1)+'px ui-monospace,Menlo,Consolas,monospace';ctx.textAlign='center';ctx.textBaseline='middle';
    const tb=Math.floor(t/90);
    for(const c of cells){
      const q=(p-c.th)*5;if(q<=0)continue;
      const alpha=Math.min(1,q)*(.42+.7*c.l);let s=c.c;
      const h=(((c.i*374761393)^(c.j*668265263)^(tb*2147483647))>>>0);
      if(p-c.th<.2&&!c.tk)s=CODE[h%CODE.length];            /* still decoding: scrambled */
      else if(h%47===0&&!c.tk)s=CODE[(h>>>6)%CODE.length];  /* slow shimmer */
      ctx.fillStyle=(c.tk||c.b)?'rgba(125,155,255,'+alpha.toFixed(2)+')':'rgba(238,238,244,'+alpha.toFixed(2)+')';
      ctx.fillText(s,c.x,c.y);
    }
  }
  /* dots -> small code trail that follows the cursor (no circle) */
  const cell=14;
  if(P.dirty){P.dirty=false;
    if(!over&&P.x>-999){const R=40,x0=Math.floor((P.x-R)/cell),x1=Math.ceil((P.x+R)/cell),y0=Math.floor((P.y-R)/cell),y1=Math.ceil((P.y+R)/cell);
      for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){
        const d=Math.hypot(gx*cell+cell/2-P.x,gy*cell+cell/2-P.y);if(d>R)continue;
        const v=1-d/R*.7,k=gx+','+gy,o=lit.get(k);
        if(!o)lit.set(k,{gx,gy,v,s:CODE[rnd(CODE.length)]});else if(v>o.v)o.v=v;
      }}
  }
  fc.setTransform(dpr,0,0,dpr,0,0);fc.clearRect(0,0,innerWidth,innerHeight);
  if(lit.size){
    fc.font='11px ui-monospace,Menlo,Consolas,monospace';fc.textAlign='center';fc.textBaseline='middle';
    const tb=Math.floor(t/120);
    for(const [k,o] of lit){
      o.v-=dt/800;if(o.v<=0){lit.delete(k);continue}
      const h=(((o.gx*374761393)^(o.gy*668265263)^(tb*2147483647))>>>0);
      fc.fillStyle='rgba(150,172,255,'+Math.min(1,o.v*1.1).toFixed(2)+')';
      fc.fillText(h%5===0?CODE[(h>>>5)%CODE.length]:o.s,o.gx*cell+cell/2,o.gy*cell+cell/2);
    }
  }
  if(p>.003||target===1||lit.size||P.dirty){requestAnimationFrame(frame)}else{run=false;last=0}
}
function wake(){if(!run){run=true;requestAnimationFrame(frame)}}
addEventListener('pointermove',e=>{
  P.x=e.clientX;P.y=e.clientY;P.dirty=true;wake();
  if(!reduce){const nx=(e.clientX/innerWidth-.5)*2,ny=(e.clientY/innerHeight-.5)*2;hero.style.setProperty('--px',nx.toFixed(3));hero.style.setProperty('--py',ny.toFixed(3))}
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{P.x=-9999;P.y=-9999;wake();hero.style.setProperty('--px',0);hero.style.setProperty('--py',0)});
addEventListener('resize',()=>{sizeFx();build()});
sizeFx();
(img.decode?img.decode():Promise.resolve()).then(build).catch(build);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(build);

/* ---- small glitch every 5-6 s: blue code boxes + headline slice ---- */
if(!reduce){
  const gl=$('#gl'),mk=$('.mk');
  const spots=[[6,20.5,5.6],[14,34,4.2],[19.5,43.5,5],[82,21.5,6.2],[86.5,33,4.6],[75,44.5,4.8]];
  const CH='.,;:-=+*#%@!|/\\<>~`\'ijlfrtxyzuvcnamkqhdbpg0123456789$&';
  const text=lines=>Array.from({length:lines},()=>Array.from({length:3+rnd(9)},()=>CH[rnd(CH.length)]).join('')).join('\n');
  function glitch(){
    if(!document.hidden){
      const pick=innerWidth>820?spots.slice().sort(()=>Math.random()-.5).slice(0,2+rnd(2)):[];
      const els=pick.map(([x,y,w])=>{
        const b=document.createElement('div');b.className='gl';b.style.left=x+'vw';b.style.top=y+'vw';b.style.width=w+'vw';
        const n=Math.round(w*1.9);b.textContent=text(n);gl.appendChild(b);return {b,n}
      });
      mk.classList.add('glitch');
      const iv=setInterval(()=>els.forEach(o=>o.b.textContent=text(o.n)),90);
      setTimeout(()=>{clearInterval(iv);els.forEach(o=>o.b.remove());mk.classList.remove('glitch')},850);
    }
    setTimeout(glitch,5000+rnd(1500));
  }
  setTimeout(glitch,3200);
}
})();


/* ---- v3 scripts ---- */
(()=>{const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* hand: glow + sparks */
(()=>{const hd=document.querySelector('.hi .hand');if(!hd)return;let lt=0;
function burst(n){const r=hd.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
for(let i=0;i<n;i++){const s=document.createElement('i');s.className='hspark';document.body.appendChild(s);const a=Math.random()*6.283,d=30+Math.random()*90;
s.animate([{transform:'translate('+cx+'px,'+cy+'px) scale(1)',opacity:1},{transform:'translate('+(cx+Math.cos(a)*d)+'px,'+(cy+Math.sin(a)*d)+'px) scale(0)',opacity:0}],{duration:600+Math.random()*500,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>s.remove()}}
hd.addEventListener('mouseenter',()=>{if(Date.now()-lt>700){lt=Date.now();burst(9)}});
hd.addEventListener('click',()=>{burst(28);hd.classList.add('pop');setTimeout(()=>hd.classList.remove('pop'),600)})})();
/* name: blur + RGB split near cursor */
(()=>{const n=document.querySelector('.name');if(!n||red)return;const cs=[];
(function w(node){[...node.childNodes].forEach(k=>{if(k.nodeType===3){const f=document.createDocumentFragment();[...k.textContent].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.textContent=ch;f.appendChild(s);cs.push({s,t:0})});k.replaceWith(f)}else w(k)})})(n);
n.setAttribute('aria-label',n.textContent);let mx=-9999,my=-9999,raf=0;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;if(!raf)raf=requestAnimationFrame(step)});
document.addEventListener('mouseleave',()=>{mx=my=-9999;if(!raf)raf=requestAnimationFrame(step)});
function step(){const R=Math.max(150,innerWidth*.12);let busy=false;
cs.forEach(o=>{const r=o.s.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-mx,(r.top+r.height/2-my)*.8),g=Math.pow(Math.max(0,1-d/R),1.4);
o.t+=(g-o.t)*.18;if(o.t>.004||g>0){busy=true;const t=o.t;o.s.style.transform='scaleX('+(1+t*.7).toFixed(3)+')';o.s.style.filter='blur('+(t*4).toFixed(1)+'px)';
o.s.style.textShadow=(-t*16).toFixed(1)+'px 0 #ff2bd6,'+(t*16).toFixed(1)+'px 0 #00e5ff,0 0 '+(t*22).toFixed(1)+'px rgba(255,255,255,.6)'}
else{o.s.style.transform=o.s.style.filter=o.s.style.textShadow=''}});
raf=busy?requestAnimationFrame(step):0}})();
/* hero background words: appear on their own, drag away from cursor */
(()=>{const h=document.querySelector('.hero');if(!h||red||innerWidth<821)return;
const L=document.createElement('div');L.id='bw';L.setAttribute('aria-hidden','true');h.prepend(L);
const T=[['Auto layout'],['Accessibility'],['Usability'],['WCAG 2.2 AA'],['Wireframes'],['Prototype'],['Design tokens'],['Empathy map'],['A/B test'],['User flow'],['Personas'],['Heuristics'],['Contrast 4.5:1'],['Variants'],['8pt grid'],['Product thinking'],['Info architecture'],['Microinteractions'],['.tsx',1],['npm run dev',1],['<Button />',1],['useState()',1],['flex-col',1],['git commit -m "ship"',1],['SELECT * FROM users',1],['+12% CTR'],['NPS 72'],['Onboarding'],['Design system']];
const live=[];let mx=-999,my=-999,pvx=0,pvy=0,lx=0,ly=0;
h.addEventListener('mousemove',e=>{const r=h.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;pvx=mx-lx;pvy=my-ly;lx=mx;ly=my});
h.addEventListener('mouseleave',()=>{mx=my=-999});
function spawn(){if(document.hidden||live.length>=16)return;const q=T[Math.random()*T.length|0],e=document.createElement('span');e.textContent=q[0];if(q[1])e.className='c';L.appendChild(e);
const W=h.clientWidth,H=h.clientHeight;let x,y,k=0;do{x=Math.random()*(W-130);y=Math.random()*(H-30);k++}while(x>W*.27&&x<W*.66&&y>H*.2&&y<H*.9&&k<8);
live.push({e,x,y,vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2,age:0,life:420+Math.random()*300})}
setInterval(spawn,520);for(let i=0;i<8;i++)spawn();
(function loop(){for(let i=live.length-1;i>=0;i--){const o=live[i];o.age++;
const dx=o.x+30-mx,dy=o.y+8-my,d=Math.hypot(dx,dy)||1;
if(d<130){const f=1-d/130;o.vx+=pvx*.07*f+dx/d*.4*f;o.vy+=pvy*.07*f+dy/d*.4*f}
o.vx*=.94;o.vy*=.94;o.x+=o.vx;o.y+=o.vy;
if(o.age>o.life){o.e.remove();live.splice(i,1);continue}
o.e.style.transform='translate('+o.x.toFixed(1)+'px,'+o.y.toFixed(1)+'px)';o.e.style.opacity=(Math.min(1,o.age/50,(o.life-o.age)/50)*.9).toFixed(2)}
pvx*=.8;pvy*=.8;requestAnimationFrame(loop)})()})();
/* footer: glyph particles on hover */
(()=>{const f=document.getElementById('contact'),c=document.getElementById('fp');if(!f||!c)return;
const x=c.getContext('2d'),G='✦†∅×;,·+✧'.split(''),P=[];let W,H,dpr,raf=0,lx=-1,ly=-1;
function sz(){dpr=Math.min(devicePixelRatio||1,2);const r=f.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr}
sz();addEventListener('resize',sz);
f.addEventListener('mousemove',e=>{const r=f.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;
if(lx>=0){const n=Math.min(6,1+(Math.hypot(px-lx,py-ly)/14|0));for(let i=0;i<n;i++)P.push({x:px+(Math.random()-.5)*44,y:py+(Math.random()-.5)*44,vx:(Math.random()-.5)*.8,vy:(Math.random()-.5)*.8-.15,l:1,s:10+Math.random()*16,g:G[Math.random()*G.length|0],p:Math.random()<.25});if(P.length>300)P.splice(0,30)}
lx=px;ly=py;if(!raf)raf=requestAnimationFrame(tick)});
f.addEventListener('mouseleave',()=>{lx=-1});
function tick(){x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);x.textAlign='center';x.textBaseline='middle';
for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx;p.y+=p.vy;p.l-=.014;if(p.l<=0){P.splice(i,1);continue}
x.globalAlpha=p.l;x.fillStyle=p.p?'#c3b0ff':'#fff';x.font=p.s+'px ui-monospace,Menlo,monospace';x.fillText(p.g,p.x,p.y)}
raf=P.length?requestAnimationFrame(tick):0}})();
/* rotating globe with Bhopal pin */
(()=>{const c=document.getElementById('globe');if(!c)return;const x=c.getContext('2d');
const D='0gd0ge0gf0gg0gh0gi0gj0gk0gw0gx0gy0gz0h00h10h20h30h40h50h60l70l90la0lb0lc0ld0le0lf0lg0lh0li0lj0lm0ln0lo0lp0lq0lr0ls0lt0lu0lv0lw0lx0ly0lz0m00m10m20m30m40m50m60m70m80m90ma0nt0q10q20q70q80q90qb0qc0qd0qe0qf0qk0ql0qm0qn0qo0qp0qq0qr0qs0qt0qu0qv0qw0qx0qy0qz0r00r10r20r30r40r50r60r70ro0rp0rq0rr0rs0su0sv0sw0sx0uu0uv0v60v90va0vb0vc0vd0vi0vj0vk0vl0vm0vn0vo0vp0vq0vr0vs0vt0vu0vv0vw0vx0vy0vz0w00w10w20w30w40w50w60w70w80wq0xx0xy0zy0zz10010410610810910a10b10c10d10p10q10r10s10t10u10v10w10x10y10z11011111211311411511611712a12b12p12q12r12s12t12u12v12w12x12y12z13013113f13g13h13j13k14s14t14u14w15015415615715915a15b15c15e15f15q15r15s15t15u15v15w15x15y15z16016116216316416516617817917m17n17o17p17q17r17s17t17u17v17w17x17y17z18018118218318418518618818919019b19c19s19v19w19x19y19z1a01a11a61a71aa1ab1ac1ad1ae1af1ag1ah1as1at1au1av1aw1ax1ay1az1b01b11b21b31b41b61bu1bv1bw1c91cf1cg1ch1cj1ck1cl1cm1cn1co1cp1cq1cr1cs1ct1cu1cv1cw1cx1cy1cz1d01d11d21d31d41d51d61d71d81d91da1dc1dd1de1df1dg1dh1di1dj1dk1dl1do1dz1e81e91ea1eb1ec1ed1ee1ef1eg1eh1ei1ej1ek1em1en1eo1ep1eq1er1es1et1eu1ex1ey1ez1f21f51f71f81f91fb1fc1fg1fh1fi1fj1fs1ft1fu1fv1fw1fx1fy1fz1g01g11g21g31g41gr1gs1gt1gu1gv1gw1gx1gy1gz1hc1hd1he1hg1hh1hj1hk1hl1hm1hn1ho1hp1hq1hr1hs1ht1hu1hv1hw1hx1hy1hz1i01i11i21i31i41i51i61i71i81i91ia1ib1ic1id1ie1if1ig1ih1ii1ij1ik1il1im1in1io1ip1iq1ir1is1it1iv1iw1ix1iy1iz1j01j11j21j81j91ja1jb1jc1jd1je1jf1jg1jh1ji1jj1jk1jl1jm1jn1jo1jp1jq1jr1js1jt1ju1jv1jw1jx1jy1jz1k01k11k21k31k41k51k61k71k81k91ka1kb1kc1kh1ki1kj1kk1kl1kr1ks1kt1ku1kv1kw1kx1ky1kz1l01lp1lq1lr1ls1lt1lu1lv1lw1lx1ly1lz1m01m11m21m41m61m71m81m91ma1mb1mc1md1me1mf1mg1mh1mj1mk1ml1mm1mn1mo1mp1mq1mr1ms1mt1mu1mv1mw1mx1my1mz1n01n11n21n31n41n51n61n71n81n91na1nb1nc1nd1ne1nf1ng1nh1ni1nj1nk1nl1nm1nn1no1np1nq1nr1ns1nt1nu1nv1nw1nx1ny1nz1o21o31o71o81o91oa1ob1oc1od1oe1of1og1oh1oi1oj1ok1ol1om1on1oo1op1oq1or1os1ot1ou1ov1ow1ox1oy1oz1p01p11p21p31p41p51p61p71p81p91pb1pf1pg1ph1pi1pj1pk1ps1pt1pu1pv1pw1px1q71q81q91qa1qo1qp1qq1qr1qs1qv1qw1qx1qy1r01r21r31r41r51r61r71r81r91ra1rb1rc1rd1re1rf1rg1rh1ri1rj1rk1rl1rm1rn1ro1rp1rq1rr1rs1rt1ru1rv1rw1rx1ry1rz1s01s11s21s31s41s51s61s71s81s91sa1sb1sc1sd1se1sf1sg1sh1si1sj1sk1sl1sm1sn1so1sp1sq1sr1ss1st1su1sv1sw1sx1sy1sz1t81t91ta1tb1tc1td1te1tf1tg1th1ti1tj1tk1tl1tm1tn1to1tp1tq1tr1ts1tt1tu1tv1tw1tx1ty1tz1u01u11u21u31u41u51u61u71u81ui1uj1ul1ut1uu1uv1uw1vm1vn1vo1vp1vq1vt1vu1vv1vw1vx1vy1vz1w01w11w21w31w41w51w61w71w81w91wa1wb1wc1wd1we1wf1wg1wh1wi1wj1wk1wl1wm1wn1wo1wp1wq1wr1ws1wt1wu1wv1ww1wx1wy1wz1x01x11x21x31x41x51x61x71x81x91xa1xb1xc1xd1xe1xf1xg1xh1xi1xj1xk1xl1xm1xn1xo1xp1xq1xr1xs1xt1xu1xv1xw1xx1xy1xz1y71y81y91ya1yb1yc1yd1yf1yg1yh1yi1yj1yk1yl1ym1yn1yo1yp1yq1yr1ys1yt1yu1yv1yw1yx1yy1yz1z01z11z21z31z41z51z61zf1zg1zh1zi1zu1zv1zw20l20m20n20o20p20q20t20u20v20w20x20y20z21021121221321421521621721821921a21b21c21d21e21f21g21h21i21j21k21l21m21n21o21p21q21r21s21t21u21v21w21x21y21z22022122222322422522622722822922a22b22c22d22e22f22g22h22i22j22k22l22m22n22q22s22t22u22v23923a23b23c23l23m23n23o23p23q23r23s23t23u23v23w23x23y23z24024124224324424524624f24g24h24i24l25l25m25n25o25p25q25u25v25w25x25y25z26026126226326426526626726826926a26b26c26d26e26f26g26h26i26j26k26l26m26n26o26p26q26r26s26t26u26v26w26x26y26z27027127227327427527627727827927a27b27c27d27e27f27g27m27q28b28n28o28p28q28r28s28t28u28v28w28x28y28z29029129229329429529629729829g29h29i29j29k29l29m2af2ag2am2ao2ap2at2au2av2aw2ax2ay2az2b02b12b22b32b42b52b62b72b82b92ba2bb2bc2bd2be2bf2bg2bh2bi2bj2bk2bl2bm2bn2bo2bp2bq2br2bs2bt2bu2bv2bw2bx2by2bz2c02c12c22c32c42c52c62c72c82c92ca2cb2cc2cd2ce2co2cp2cq2cr2d82dp2dq2dr2ds2dt2du2dv2dw2dx2dy2dz2e02e12e22e32e42e52e62e72e82e92ea2eb2ec2ef2eg2eh2ei2ej2ek2el2em2en2eo2fe2ff2fg2fm2fs2ft2fu2fv2fw2fx2fy2fz2g02g12g22g32g42g52g62g72g82g92ga2gb2gc2gd2ge2gf2gg2gh2gi2gj2gk2gl2gm2gn2go2gp2gq2gr2gs2gt2gu2gv2gw2gx2gy2gz2h02h12h22h32h42h52h62h72h82h92ha2hb2hc2hd2ho2hp2hq2ip2iq2ir2is2it2iu2iv2iw2ix2iy2iz2j02j12j22j32j42j52j62j72j82j92ja2jb2jc2jf2jg2jh2ji2jj2jk2jl2jm2jn2jo2jp2kd2ke2kg2kh2kk2kl2km2kn2ko2kp2kq2kr2ks2kt2ku2kv2kw2kx2ky2kz2l02l12l22l32l42l52l62l72l82l92la2lb2lc2ld2le2lf2lg2lh2li2lj2lk2ll2lm2ln2lo2lp2lq2lr2ls2lt2lu2lv2lw2lx2ly2lz2m02m12m22m32m42m52m62m72m82m92ma2mb2mc2md2me2mf2mg2mh2mo2nq2nr2ns2nt2nu2nv2nw2nx2ny2nz2o02o12o22o32o42o52o62o72o82o92oa2ob2oc2od2oe2of2og2oh2oi2oj2ok2ol2om2on2oo2op2pg2ph2pj2pk2pl2pm2pn2po2pp2pq2pr2ps2pt2pu2pv2pw2px2py2pz2q02q12q22q32q42q52q62q72q82q92qa2qb2qc2qd2qe2qf2qg2qh2qi2qj2qk2ql2qm2qn2qo2qp2qq2qr2qs2qt2qu2qv2qw2qx2qy2qz2r02r12r22r32r42r52r62r72r82r92ra2rb2rc2rd2re2rf2rh2sr2st2su2sv2sw2sx2sy2sz2t02t12t22t32t42t52t62t72t82t92ta2tb2tc2td2te2tf2tg2th2ti2tj2tl2tp2tq2uh2ui2uj2uk2ul2um2un2uo2up2uq2ur2us2ut2uu2uv2uw2ux2uy2uz2v02v12v22v32v42v52v62v72v82v92va2vb2vc2vd2ve2vf2vg2vh2vi2vj2vk2vl2vm2vn2vo2vp2vq2vr2vs2vt2vu2vv2vw2vx2vy2vz2w02w12w22w32w42w52w62w72w82w92wa2wb2wc2wd2we2wf2wh2xs2xt2xu2xv2xw2xx2xy2xz2y02y12y22y32y42y52y62y72y82y92ya2yb2yc2yd2ye2yf2yg2yh2yi2yj2yk2yl2yr2zh2zi2zj2zk2zl2zm2zn2zo2zp2zq2zr2zs2zt2zu2zv2zw2zx2zy2zz30030130230330430530630730830930a30b30c30d30e30f30g30h30i30j30k30l30m30n30o30p30q30r30s30t30u30v30w30x30y30z31031131231331431531631731831931a31b31c31d31e31h32s32t32u32v32w32x32y32z33033133233333433533633733833933a33b33c33d33e33f33g33h33i33j33l33m34h34i34j34k34l34m34n34p34q34r34s34t34u34v34w34z35135235335435535835935a35b35c35d35e35f35g35h35i35j35k35l35m35n35o35p35q35r35s35t35u35v35w35x35y35z36036136236336436536636736836936a36b36c36d37s37t37u37v37w37x37y37z38038138238338438538638738838938a38b38c38d38e38f38g38h38i39d39e39f39g39h39i39j39n39o39r39s39t39u39v3a23a33a43a53a83a93aa3ab3ac3ad3ae3af3ag3ah3ai3aj3ak3al3am3an3ao3ap3aq3ar3as3at3au3av3aw3ax3ay3az3b03b13b23b33b43b53b63b73b83b93ba3bb3bc3bg3bh3cs3ct3cu3cv3cw3cx3cy3cz3d03d13d23d33d43d53d63d73d83d93da3db3dc3dd3de3df3dg3dh3ee3ef3eg3eh3em3ep3eq3es3et3eu3ev3ex3ey3ez3f03f13f23f33f43f53f63f93fa3fb3fc3fd3fe3ff3fg3fh3fi3fj3fk3fl3fm3fn3fo3fp3fq3fr3fs3ft3fu3fv3fw3fx3fy3fz3g03g13g23g33g43g53g63g73g83g93ga3gg3hs3ht3hu3hv3hw3hx3hy3hz3i03i13i23i33i43i53i63i73i83i93ia3ib3ic3id3ie3if3jd3je3jf3jg3jh3jq3js3jt3jv3jw3jx3jy3jz3k03k13k23k33k43k53k63k93ka3kb3kc3kd3ke3kf3kg3kh3ki3kj3kk3kl3km3kn3ko3kp3kq3kr3ks3kt3ku3kv3kw3kx3ky3kz3l03l13l23l33l43l93lg3mt3mu3mv3mw3mx3my3mz3n03n13n23n33n43n53n63n73n83n93na3nb3nc3nd3ne3nf3of3og3ol3om3on3op3ow3ox3oy3oz3p03p13p23p33p43p53p63p93pa3pb3pc3pd3pe3pf3pg3ph3pi3pj3pk3pl3pm3pn3po3pp3pq3pr3ps3pt3pu3pv3pw3px3py3pz3q03q13q23q33q43q53q63q93qa3qe3qf3ru3rv3rw3rx3ry3rz3s03s13s23s33s43s53s63s73s83s93sa3sb3sc3sd3se3sf3tf3tg3th3ti3tj3tk3tl3tm3tu3ty3u03u13u23u33u43u53u63u73u83u93ua3ub3uc3ud3ue3uf3ug3uh3ui3uj3uk3ul3um3un3uo3up3uq3ur3us3ut3uu3uv3uw3ux3uy3uz3v03v13v23v33v43v53v93vc3vd3ve3vf3wv3ww3wx3wy3wz3x03x13x23x33x43x53x63x73x83x93xa3xb3xc3xd3ye3yf3yg3yh3yi3yj3yk3yl3ym3yn3z03z13z23z33z43z53z63z73z83z93za3zb3zc3zd3ze3zf3zg3zh3zi3zj3zk3zl3zm3zn3zo3zp3zq3zr3zs3zt3zu3zv3zw3zx3zy3zz40040140240340440540b40c41w41x41y41z42042142242342442542642742842942a42b42c43d43e43f43g43h43i43j43k43l43m43n43o43p43q43s43t43u43v43x43y43z44044144244344444544644744844944a44b44c44d44e44f44g44h44i44j44k44l44m44n44o44p44q44r44s44t44u44v44w44x44y44z45045145245345445545646y46z47047147247347447547d48d48e48f48g48h48i48j48k48l48m48n48o48p48q48r48s48t48u48v48w48x48y48z49049149249349449549749849949a49b49c49d49e49f49g49h49i49j49k49l49m49n49o49p49q49r49s49t49u49v49w49x49y49z4a04a14a24a34a44a54a64bx4bz4c04c14c24c34c44cd4db4dc4dd4de4df4dg4dh4di4dj4dk4dl4dm4dn4do4dp4dq4dr4ds4dt4du4dv4dw4dx4dy4e04e14e24e34e44e54e64e94ea4eb4ec4ed4ee4ef4eg4eh4ei4ej4ek4el4em4en4eo4ep4eq4er4es4et4eu4ev4ew4ex4ey4ez4f04f14f24f34f44f54gy4h04h14h24h34h44ib4ic4id4ie4if4ig4ih4ii4ij4ik4il4im4in4io4ip4iq4ir4is4it4iu4iv4iw4ix4iy4j14j24j34j44j54j64j74j94jf4jg4jh4ji4jj4jk4jl4jm4jn4jo4jp4jq4jr4js4jt4ju4jv4jw4jx4jy4jz4k04k14k24k34k44k54m14m24m34m44mc4md4na4nb4nc4nd4ne4nf4ng4nh4ni4nj4nk4nl4nm4nn4no4np4nq4nr4ns4nt4nu4nv4nw4nx4ny4nz4o14o24o34o44o54o64o74o84o94oa4ob4oh4oi4oj4ok4ol4om4on4oo4op4oq4or4os4ot4ou4ov4ow4ox4oy4oz4p04p14p24p34p64r14r24r34r44r94ra4rf4s94sa4sb4sc4sd4se4sf4sg4sh4si4sj4sk4sl4sm4sn4so4sp4sq4sr4ss4st4su4sv4sw4sx4sy4sz4t04t24t34t44t54t64t74t84t94ta4th4ti4tj4tk4tl4tm4tn4to4tp4ts4tt4tu4tv4tw4tx4ty4tz4w24w34w44w54w84w94wi4xa4xb4xc4xd4xe4xf4xg4xh4xi4xj4xk4xl4xm4xn4xo4xp4xq4xr4xs4xt4xu4xv4xw4xx4xy4xz4y04y34y44y54y64y74y84y94ya4yi4yj4yk4yl4ym4yn4yt4yu4yv4yw4yx4yy4z051451551651751851952a52b52c52d52e52f52g52h52i52j52k52l52m52n52o52p52q52r52s52t52u52v52w52x52y52z53053353453553653753853j53k53l53m53t53u53v53w53x53y53z54656856956a56b57957a57b57c57d57e57f57g57h57i57j57k57l57m57n57o57p57q57r57s57t57u57v57w57x57y57z58058158358458558658j58k58l58v58w58x58y58z5965ba5bb5ca5cb5cc5cd5ce5cf5cg5ch5ci5cj5ck5cl5cm5cn5co5cp5cq5cr5cs5ct5cu5cv5cw5cx5cy5cz5d05d15d25d45dj5dk5dl5dv5dw5dx5dy5dz5e05e65gb5gg5gh5gi5gj5ha5hb5hc5hd5he5hf5hg5hh5hi5hj5hk5hl5hm5hn5ho5hp5hq5hr5hs5ht5hu5hv5hw5hx5hy5hz5i05i15i25i35i65i75ik5il5iv5iy5iz5j85lc5le5lg5lh5li5lj5lk5ll5lm5ln5mb5mc5md5me5mf5mg5mh5mi5mj5mk5ml5mm5mn5mo5mp5mq5mr5ms5mt5mu5mv5mw5mx5my5mz5n05n15n25n35n45n55n65nk5nm5nv5ny5qf5qg5qh5qi5qj5qk5ql5qm5qn5qo5rc5rd5re5rf5rg5rh5ri5rj5rk5rl5rm5rn5ro5rp5rq5rr5rs5rt5ru5rv5rw5rx5ry5rz5s05s15s25s35s45s55s65sm5t85vf5vg5vh5vi5vj5vk5vl5vm5vn5vo5vp5vq5vr5wd5we5wg5wl5wm5wn5wo5wp5wq5wr5ws5wt5wu5wv5ww5wx5wy5wz5x05x15x25x35x45x55xu5xw5xx5y35y460f60g60h60i60j60k60l60m60n60o60p60q60r60s61n61o61p61q61r61s61t61u61v61w61x61y61z62062162262362462v62x63263363465e65f65g65h65i65j65k65l65m65n65o65p65q65r65s66n66o66p66q66r66s66t66u66v66w66x66y66z67067167267367v67w6816826836846866ae6af6ag6ah6ai6aj6ak6al6am6an6ao6ap6aq6ar6as6at6au6bm6bn6bo6bp6bq6br6bs6bt6bu6bv6bw6bx6by6bz6c06c16c26cw6cx6d16d26d36d46db6dc6fe6ff6fg6fh6fi6fj6fk6fl6fm6fn6fo6fp6fq6fr6fs6ft6fu6fv6fw6fx6gn6go6gp6gq6gr6gs6gt6gu6gv6gw6gx6gy6gz6h06h16hx6hy6i16i26i36i56i66ia6ic6ie6if6ig6kd6ke6kf6kg6kh6ki6kj6kk6kl6km6kn6ko6kp6kq6kr6ks6kt6ku6kv6kw6kx6ky6kz6lo6lp6lq6lr6ls6lt6lu6lv6lw6lx6ly6lz6m06m16my6n76nf6ng6nh6ni6pe6pf6pg6ph6pi6pj6pk6pl6pm6pn6po6pp6pq6pr6ps6pt6pu6pv6pw6px6py6pz6q06qo6qp6qq6qr6qs6qt6qu6qv6qw6qx6qy6qz6r06r16rz6s06s16sf6sg6sh6si6sj6so6uf6ug6uh6ui6uj6uk6ul6um6un6uo6up6uq6ur6us6ut6uu6uv6uw6ux6uy6uz6vo6vp6vq6vr6vs6vt6vu6vv6vw6vx6vy6vz6w06w16x46x86xg6xh6xj6xq6zf6zg6zh6zi6zj6zk6zl6zm6zn6zo6zp6zq6zr6zs6zt6zu6zv6zw6zx6zy70p70q70r70s70t70u70v70w70x70y70z71071174g74h74i74j74k74l74m74n74o74p74q74r74s74t74u74v74w74x74y75o75p75q75r75s75t75u75v75w75x75y75z76076176677b77c77d77h79g79h79i79j79k79l79m79n79o79p79q79r79s79t79u79v79w79x79y7ao7ap7aq7ar7as7at7au7av7aw7ax7ay7az7b07b17b67c87c97ca7cb7cc7cd7ch7ci7ct7ei7ej7ek7el7em7en7eo7ep7eq7er7es7et7eu7ev7ew7ex7fo7fp7fq7fr7fs7ft7fu7fv7fw7fx7fy7fz7g07g47g57g67h77h87h97ha7hb7hc7hd7he7hh7hi7jj7jk7jl7jm7jn7jo7jp7jq7jr7js7jt7ju7jv7jw7jx7ko7kp7kq7kr7ks7kt7ku7kv7kw7kx7ky7kz7l47l57l67m77m87m97ma7mb7mc7md7me7mf7mg7mh7mi7oj7ok7ol7om7on7oo7op7oq7or7os7ot7ou7ov7ow7ox7pp7pq7pr7ps7pt7pu7pv7pw7px7py7pz7q47q57r47r57r67r77r87r97ra7rb7rc7rd7re7rf7rg7rh7ri7rj7rk7rs7tj7tk7tl7tm7tn7to7tp7tq7tr7ts7tt7tu7tv7up7uq7ur7us7ut7uu7uv7uw7ux7uy7uz7v47v57w37w47w57w67w77w87w97wa7wb7wc7wd7we7wf7wg7wh7wi7wj7wk7yj7yk7yl7ym7yn7yo7yp7yq7yr7ys7yt7zp7zq7zr7zs7zt7zu7zv7zw7zx7zy80481381481581681781881981a81b81c81d81e81f81g81h81i81j81k81l83j83k83l83m83n83o83p83q83r83s83t84q84r84s84t84u84v84w84x86386486586686786886986a86b86c86d86e86f86g86h86i86j86k86l86m88i88j88k88l88m88n88o88p88q88r88s89q89r89s89t89u89v89w89x8b38b48b58b68b78b88b98ba8bb8bc8bd8be8bf8bg8bh8bi8bj8bk8bl8bm8di8dj8dk8dl8dm8dn8do8dp8dq8dr8ds8er8es8et8eu8ev8ew8g48g58g68g78g88g98ga8gb8gc8gd8ge8gf8gg8gh8gi8gj8gk8gl8gm8ii8ij8ik8il8im8in8io8ip8iq8ir8jr8js8jt8ju8jv8l48l58l68l78ld8le8lf8lg8lh8li8lj8lk8ll8ni8nj8nk8nl8nm8nn8no8q48qf8qg8qh8qi8qj8qk8qw8sh8si8sj8sk8sl8sm8sn8so8sp8vg8vh8vi8vj8vk8vx8xh8xi8xj8xk8xl8xm90x90y92h92i92j92k92m95i95j95w95x97i97j97k97l9aj9av9aw9ch9ci9cj9ck9fu9fv9hh9hi9hj9hk9mg9mh9mi9mj9og9rg9rh9ri9wh9wi9wja1ia1jaqmavkavlax7ax8ax9axaaxqaxwaxxaxyaxzay0ay1ay2ay3ay4ay7ay8ay9ayaaybaycaydayeayfaygayhayib0kb0lb1zb22b23b24b25b26b27b28b29b2ab2bb2cb2db2eb2fb2gb2lb2mb2nb2ob2pb2qb2rb2sb2tb2ub2vb2wb2xb2yb2zb30b31b32b33b34b35b36b37b38b39b3ab3bb3cb3db3eb3fb3gb3hb3ib3jb3kb3lb3mb3nb5ib5jb5kb5lb5mb6jb6kb6lb6mb6nb6ob6pb6qb6rb6sb6tb6ub6vb6wb6xb6yb6zb70b71b72b73b74b75b76b77b78b79b7ab7bb7cb7db7eb7fb7ib7jb7kb7lb7mb7nb7ob7pb7qb7rb7sb7tb7ub7vb7wb7xb7yb7zb80b81b82b83b84b85b86b87b88b89b8ab8bb8cb8db8eb8fb8gb8hb8ib8jb8kb8lb8mb8nb8ob8pb8qb8rb8sb8tba2ba3ba4ba9bakbalbambanbbbbbcbbdbbebbfbbgbbhbbibbjbbkbblbbmbbnbbobbpbbqbbrbbsbbtbbubbvbbwbbxbbybbzbc0bc1bc2bc3bc4bc5bc6bc7bc8bc9bcabcbbccbcdbcebcfbcgbchbcibcjbckbclbcmbcnbcobcpbcqbcrbcsbctbcubcvbcwbcxbcybczbd0bd1bd2bd3bd4bd5bd6bd7bd8bd9bdabdbbdcbddbdebdfbdgbdhbdibdjbdkbdlbdmbdnbdobdpbdqbdrbdsbdtbdubekbelbembenbeobepbeqberbesbetbeubevbewbexbeybezbf1bf4bf5bf6bf7bf8bf9bfabfbbfcbfdbfebffbfgbfhbfibfjbfkbflbg9bgabgbbgcbgdbgebgfbggbghbgibgjbgkbglbgmbgnbgobgpbgqbgrbgsbgtbgubgvbgwbgxbgybgzbh0bh1bh2bh3bh4bh5bh6bh7bh8bh9bhabhbbhcbhdbhebhfbhgbhhbhibhjbhkbhlbhmbhnbhobhpbhqbhrbhsbhtbhubhvbhwbhxbhybhzbi0bi1bi2bi3bi4bi5bi6bi7bi8bi9biabibbicbidbiebifbigbihbiibijbikbilbimbinbiobipbiqbirbisbjfbjgbjhbjibjjbjkbjlbjmbjnbjobjpbjqbjrbjsbjtbjubjvbjwbjxbjybjzbk0bk1bk2bk3bk4bk5bk6bk7bk8bk9bkabkbbkcbkdbkebl3bl4bl5bl6bl7bl8bl9blablbblcbldbleblfblgblhblibljblkbllblmblnbloblpblqblrblsbltblublvblwblxblyblzbm0bm1bm2bm3bm4bm5bm6bm7bm8bm9bmabmbbmcbmdbmebmfbmgbmhbmibmjbmkbmlbmmbmnbmobmpbmqbmrbmsbmtbmubmvbmwbmxbmybmzbn0bn1bn2bn3bn4bn5bn6bn7bn8bn9bnabnbbncbndbnebnfbngbnhbnibnjbnkbnlbnmbnnbnobnpbnqbnrbo9bocbodboebofbogbohboibojbokbolbombonboobopboqborbosbotboubovbowboxboybozbp0bp1bp2bp3bp4bp5bp6bp7bp8bp9bpabpbbpcbpdbpebptbpubpvbq0bq1bq2bq3bq4bq5bq6bq7bq8bq9bqabqbbqcbqdbqebqfbqgbqhbqibqjbqkbqlbqmbqnbqobqpbqqbqrbqsbqtbqubqvbqwbqxbqybqzbr0br1br2br3br4br5br6br7br8br9brabrbbrcbrdbrebrfbrgbrhbribrjbrkbrlbrmbrnbrobrpbrqbrrbrsbrtbrubrvbrwbrxbrybrzbs0bs1bs2bs3bs4bs5bs6bs7bs8bs9bsabsbbscbsdbsebsfbsgbshbsibsjbskbslbsmbsnbsobspbsqbsrbtgbthbtibtjbtkbtlbtmbtnbtobtpbtqbtrbtsbttbtubtvbtwbtxbtybtzbu0bu1bu2bu3bu4bu5bu6bu7bu8bu9buabubbucbudbuebufbugbuhbuibusbv0bv1bv2bv3bv4bv5bv6bv7bv8bv9bvabvbbvcbvdbvebvfbvgbvhbvibvjbvkbvlbvmbvnbvobvpbvqbvrbvsbvtbvubvvbvwbvxbvybvzbw0bw1bw2bw3bw4bw5bw6bw7bw8bw9bwabwbbwcbwdbwebwfbwgbwhbwibwjbwkbwlbwmbwnbwobwpbwqbwrbwsbwtbwubwvbwwbwxbwybwzbx0bx1bx2bx3bx4bx5bx6bx7bx8bx9bxabxbbxcbxdbxebxfbxgbxhbxibxjbxkbxlbxmbxnbxobxpbydbyebyfbygbyhbyibyjbykbylbymbynbyobypbyqbyrbysbytbyubyvbywbyxbyybyzbz0bz1bz2bz3bz4bz5bz6bz7bz8bz9bzabzbbzcbzdbzebzfbzgbzhbzibzjbzkbzlbzmbznbzobzpbzqbzrbzsbztbzubzvbzwbzxbzybzzc00c01c02c03c04c05c06c07c08c09c0ac0bc0cc0dc0ec0fc0gc0hc0ic0jc0kc0lc0mc0nc0oc0pc0qc0rc0sc0tc0uc0vc0wc0xc0yc0zc10c11c12c13c14c15c16c17c18c19c1ac1bc1cc1dc1ec1fc1gc1hc1ic1jc1kc1lc1mc1nc1oc1pc1qc1rc1sc1tc1uc1vc1wc1xc1yc1zc20c21c22c23c24c25c26c27c28c29c2ac2bc2cc2dc2ec2fc2gc2hc2ic2jc2kc2lc2mc2nc2oc2pc2qc2rc2sc30c31c32c33c34c35c36c37c38c3ic3jc3kc3lc3mc3nc3oc3pc3qc3rc3sc3tc3uc3vc3wc3xc3yc3zc40c41c42c43c44c45c46c47c48c49c4ac4bc4cc4dc4ec4fc4gc4hc4ic4jc4kc4lc4mc4nc4oc4pc4qc4rc4sc4tc4uc4vc4wc4xc4yc4zc50c51c52c53c54c55c56c57c58c59c5ac5bc5cc5dc5ec5fc5gc5hc5ic5jc5kc5lc5mc5nc5oc5pc5qc5rc5sc5tc5uc5vc5wc5xc5yc5zc60c61c62c63c64c65c66c67c68c69c6ac6bc6cc6dc6ec6fc6gc6hc6ic6jc6kc6lc6mc6nc6oc6pc6qc6rc6sc6tc6uc6vc6wc6xc6yc6zc70c71c72c73c74c75c76c77c78c79c7ac7bc7cc7dc7ec7fc7gc7hc7ic7jc7kc7lc7mc7nc7oc7pc7qc7rc7sc7tc7uc7vc7wc7xc7yc7zc80c81c82c83c84c85c86c87c88c89c8ac8bc8cc8dc8ec8fc8gc8hc8ic8jc8kc8lc8mc8nc8oc8pc8qc8rc8sc8tc8uc8vc8wc8xc8yc8zc90c91c92c93c94c95c96c97c98c99c9ac9bc9cc9dc9ec9fc9gc9hc9ic9jc9kc9lc9mc9nc9oc9pc9qc9rc9sc9tc9uc9vc9wc9xc9yc9zca0ca1ca2ca3ca4ca5ca6ca7ca8ca9caacabcaccadcaecafcagcahcaicajcakcalcamcancaocapcaqcarcascatcaucavcawcaxcaycazcb0cb1cb2cb3cb4cb5cb6cb7cb8cb9cbacbbcbccbdcbecbfcbgcbhcbicbjcbkcblcbmcbncbocbpcbqcbrcbscbtcbucbvcbwcbxcbycbzcc0cc1cc2cc3cc4cc5cc6cc7cc8cc9ccaccbcccccdcceccfccgcchcciccjcckcclccmccnccoccpccqccrccscctccuccvccwccxccycczcd0cd1cd2cd3cd4cd5cd6cd7cd8cd9cdacdbcdccddcdecdfcdgcdhcdicdjcdkcdlcdmcdncdocdpcdqcdrcdscdtcducdvcdwcdxcdycdzce0ce1ce2ce3ce4ce5ce6ce7ce8ce9ceacebceccedceecefcegcehceicejcekcelcemcenceocepceqcercescetceucevcewcexceycezcf0cf1cf2cf3cf4cf5cf6cf7cf8cf9cfacfbcfccfdcfecffcfgcfhcficfjcfkcflcfmcfncfocfpcfqcfrcfscftcfucfvcfwcfxcfycfzcg0cg1cg2cg3cg4cg5cg6cg7cg8cg9cgacgbcgccgdcgecgfcggcghcgicgjcgkcglcgmcgncgocgpcgqcgrcgscgtcgucgvcgwcgxcgycgzch0ch1ch2ch3ch4ch5ch6ch7ch8ch9chachbchcchdchechfchgchhchichjchkchlchmchnchochpchqchrchschtchuchvchwchxchychz',pts=[];(D.match(/.{3}/g)||[]).forEach(k=>{const v=parseInt(k,36);pts.push([(89-2*Math.floor(v/180))*Math.PI/180,(-179+2*(v%180))*Math.PI/180])});
const rd=Math.PI/180,bla=23.26*rd,blo=77.41*rd,P0=.36;let p0=P0,S=0,dpr=1,spin=0,on=true,tm=0,drag=false,lx=0,ly=0,vel=0;
function sz(){const r=c.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);S=r.width;c.width=c.height=Math.round(S*dpr)}
sz();addEventListener('resize',sz);
if('IntersectionObserver' in window)new IntersectionObserver(e=>{on=e[0].isIntersecting}).observe(c);
function pr(la,lo,l0){const dl=lo-l0,cl=Math.cos(la);return[cl*Math.sin(dl),Math.cos(p0)*Math.sin(la)-Math.sin(p0)*cl*Math.cos(dl),Math.sin(p0)*Math.sin(la)+Math.cos(p0)*cl*Math.cos(dl)]}
c.setAttribute('role','img');c.setAttribute('aria-label','Interactive globe showing Bhopal, India. Drag or use the left and right arrow keys to rotate.');c.tabIndex=0;
c.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;vel=0;try{c.setPointerCapture(e.pointerId)}catch(_){}});
c.addEventListener('pointermove',e=>{if(!drag)return;const R=S*.42,dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;
spin+=dx/R;vel=dx/R;p0=Math.max(-.5,Math.min(1.1,p0+dy/R*.8))});
const end=()=>{drag=false};
c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);c.addEventListener('lostpointercapture',end);
c.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){spin-=.15;e.preventDefault()}else if(e.key==='ArrowRight'){spin+=.15;e.preventDefault()}});
function step(){if(drag)return;if(!red)spin+=.0035+(window.__gb||0);spin+=vel;vel*=.94;p0+=(P0-p0)*.02}
function frame(){requestAnimationFrame(frame);if(!on||!S)return;tm++;step();const l0=blo-spin,R=S*.42,cx=S/2,cy=S/2;
x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,S,S);
let g=x.createRadialGradient(cx,cy,R*.92,cx,cy,R*1.14);g.addColorStop(0,'rgba(110,135,255,.28)');g.addColorStop(1,'rgba(110,135,255,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R*1.14,0,7);x.fill();
g=x.createRadialGradient(cx-R*.3,cy-R*.35,R*.1,cx,cy,R);g.addColorStop(0,'#272832');g.addColorStop(1,'#0a0a0e');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
const cb=Math.cos(7*rd),ci=Math.cos(20*rd);
for(const q of pts){const v=pr(q[0],q[1],l0);if(v[2]<.03)continue;
const ca=Math.sin(q[0])*Math.sin(bla)+Math.cos(q[0])*Math.cos(bla)*Math.cos(q[1]-blo);
let col,sr;if(ca>cb){col='rgba(77,109,255,1)';sr=2.1}else if(ca>ci){col='rgba(150,168,255,'+(.35+.5*v[2])+')';sr=1.5}else{col='rgba(190,192,205,'+(.18+.5*v[2])+')';sr=1.25}
x.fillStyle=col;x.beginPath();x.arc(cx+R*v[0],cy-R*v[1],sr*S/420+.3,0,7);x.fill()}
const b=pr(bla,blo,l0);
if(b[2]>0){const sx=cx+R*b[0],sy=cy-R*b[1],ph=(tm%90)/90;
x.strokeStyle='rgba(77,109,255,'+(1-ph)+')';x.lineWidth=1.5;x.beginPath();x.arc(sx,sy,5+ph*22,0,7);x.stroke();
x.shadowColor='#2447ff';x.shadowBlur=16;x.fillStyle='#6f8bff';x.beginPath();x.arc(sx,sy,4.5,0,7);x.fill();x.shadowBlur=0;
const fs=Math.max(11,Math.min(15,S/26)),tx='Bhopal, India';x.font='500 '+fs+'px "JetBrains Mono",ui-monospace,Menlo,Consolas,monospace';
const tw=x.measureText(tx).width,pw=tw+fs*1.5,ph2=fs*2.1;let lx0=sx+fs*1.4,ly0=sy-fs*3.2;
if(lx0+pw>S-4)lx0=sx-fs*1.4-pw;if(ly0<4)ly0=sy+fs*1.4;
const al=Math.min(1,b[2]*3);x.globalAlpha=al;
x.strokeStyle='rgba(77,109,255,.8)';x.lineWidth=1;x.beginPath();x.moveTo(sx,sy);x.lineTo(lx0<sx?lx0+pw:lx0,ly0+ph2/2);x.stroke();
x.shadowColor='#2447ff';x.shadowBlur=18;x.fillStyle='rgba(8,12,34,.9)';x.beginPath();x.rect(lx0,ly0,pw,ph2);x.fill();
x.shadowBlur=0;x.strokeStyle='#4d6dff';x.lineWidth=1.6;x.stroke();
x.shadowColor='#2447ff';x.shadowBlur=10;x.fillStyle='#8fa6ff';x.textBaseline='middle';x.textAlign='center';x.fillText(tx,lx0+pw/2,ly0+ph2/2+.5);
x.shadowBlur=0;x.globalAlpha=1;
}}
frame()})();
})();
