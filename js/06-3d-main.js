(()=>{
const root=document.documentElement;
const $=s=>document.querySelector(s);
const MOB=matchMedia('(pointer:coarse)').matches||innerWidth<=820;
const nv=$('nav.nv'),work=$('#work'),track=$('#track3');
window.__w=0;
/* navbar goes light while it sits over the white wipe / work section */
setInterval(()=>{const r=work.getBoundingClientRect(),tb=track.getBoundingClientRect();
 nv.classList.toggle('lt',!!((r.top<=48&&r.bottom>=48)||(window.__w>.8&&tb.top<=0&&tb.bottom>=48)))},100);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bail=()=>{root.classList.remove('js3d');root.classList.add('no3d')};
if(reduce||!window.THREE||!THREE.GLTFLoader||!window.MeshoptDecoder||typeof MODEL==='undefined'){bail();return}
try{
root.classList.add('js3d');
const c=$('#c3'),glow=$('#glow3'),load=$('#load3'),stage=$('#stage3'),skl=$('#skl');
const wcs=[...document.querySelectorAll('.wc')];
const CARDS=wcs.map(el=>({el,k:(el.querySelector('.k')||{}).textContent||'',t:(el.querySelector('.t')||{}).textContent||'',d:(el.querySelector('.d')||{}).textContent||'',
 rm:((el.querySelector('.rm')||{}).textContent||'').trim(),cls:[...el.classList].find(x=>/^(v\d|vx|bh)$/.test(x))||'',link:el.href,w:582,h:560}));
const WORKLINK='https://www.behance.net/tarunmalviya1';
const FACE=-Math.PI/2;
/* dissolve field shared by the body shader and the particles, so particles leave exactly where the surface vanishes */
const NZ=`float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h31(i),h31(i+vec3(1.,0.,0.)),f.x),mix(h31(i+vec3(0.,1.,0.)),h31(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h31(i+vec3(0.,0.,1.)),h31(i+vec3(1.,0.,1.)),f.x),mix(h31(i+vec3(0.,1.,1.)),h31(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
float dsv(vec3 r){float n=vn(r*5.5)*.65+vn(r*13.+7.)*.35;float hy=clamp((r.y+1.)*.5,0.,1.);return .6*(n*.55+(1.-hy)*.45);}`;
const EDGE=x=>`(wipe+sin(${x}*5.+time*1.6)*.05+sin(${x}*11.-time*2.3)*.025)`;
console.info('[portfolio] build 2026-12-13-f');const T=THREE,R=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true});
R.setClearColor(0x000000,0);let PR=Math.min(devicePixelRatio,1.5);R.setPixelRatio(PR);R.outputEncoding=T.sRGBEncoding;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,100);cam.position.z=8;
scene.add(new T.HemisphereLight(0xffffff,0x555560,.75));
const dl=new T.DirectionalLight(0xffffff,.55);dl.position.set(2,3,5);scene.add(dl);
const U={pa:{value:0},wipe:{value:0},time:{value:0},reveal:{value:0},res:{value:new T.Vector2()},lamp:{value:0},rainA:{value:0},dis:{value:0},dyT:{value:1},dyB:{value:0},gf:{value:0},hy:{value:0},mp:{value:new T.Vector2()},cell:{value:200}};
const tex=(w,h,draw)=>{const k=document.createElement('canvas');k.width=w;k.height=h;draw(k.getContext('2d'));const t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;t.redraw=()=>{const g=k.getContext('2d');g.clearRect(0,0,w,h);draw(g);t.needsUpdate=true};return t};
const bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,depthWrite:false,depthTest:false,
vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`uniform vec2 res,mp;uniform float wipe,lamp,time,gf,cell;
void main(){vec2 u=gl_FragCoord.xy/res;float e=${EDGE('u.x')};
vec3 col=vec3(0.);float al=lamp*.3;
col+=vec3(0.)*lamp*smoothstep(.8,0.,distance(u,vec2(.5+sin(time*.4)*.04,.45)))+vec3(0.)*lamp*smoothstep(.4,0.,distance(u,vec2(.5,.42)))+vec3(0.)*lamp*exp(-u.y*4.);
float act=step(.001,wipe)*step(wipe,1.1);
float eg=exp(-abs(u.y-e)*28.)*.5*act;col+=vec3(0.04,0.441,0.95)*eg;al=max(al,eg);
float th=0.,tp=0.;
for(int k=0;k<1;k++){float fk=float(k),s1=fract(sin(fk*12.9898)*43758.5453),s2=fract(sin(fk*78.233)*12345.6789),dr=mod(fk,2.)*2.-1.;
float yk=e+(s1-.3)*.5*(.3+.7*s2)+sin(u.x*(2.+s2*5.)+time*(.3+s1*.5)*dr+fk*1.9)*(.02+.045*s1)+sin(u.x*9.-time*(1.+s2)+fk)*.005;
float dp=abs(u.y-yk)*res.y,fd=exp(-abs(yk-e)*6.);
float dxx=u.x-fract(s2+time*(.05+.07*s1));float vs=dxx>0.?exp(-dxx*120.):exp(dxx*5.);
th+=((1.-smoothstep(0.,1.5,dp))*.85+exp(-dp*.2)*.2)*(.25+.75*vs)*fd;
tp+=exp(-length(vec2(dxx*res.x,dp))*.1)*fd;}
float ia=0.;
if(u.y<e){vec2 q=u-.5;vec2 g=abs(fract(vec2(q.x*(10.+q.y*q.y*5.)+time*.03,(q.y+q.y*q.x*q.x*.7)*5.))-.5);col=vec3(1.);al=1.;col=mix(col,vec3(0.2,0.475,1.),exp(-(e-u.y)*9.)*.6*act);col=mix(col,vec3(0.016,0.382,0.83),ia*.6);vec2 q2=gl_FragCoord.xy-res*.5;float nx=q2.x/(res.x*.5),ny=q2.y/(res.y*.5);q2.y*=1.-.06*nx*nx;q2.x*=1.-.05*ny*ny;q2-=mp*cell*.35;vec2 dl2=abs(fract(q2/cell)-.5)*cell;float ln=1.-smoothstep(.5,1.5,min(dl2.x,dl2.y));col=mix(col,vec3(.941),ln);}
else{col+=vec3(0.08,0.49,1.)*th*act+vec3(0.36,0.49,1.)*tp*.8*act;al=max(al,ia);}
gl_FragColor=vec4(col*al,al);}`}));
bg.renderOrder=-2;bg.frustumCulled=false;scene.add(bg);

const BU={b:{value:0},n:{value:0},ry:{value:-1.7}},O=[];let CZ=8;const FXG=new T.Group();scene.add(FXG);
{/* curved glowing green lines from left + right (top / centre / bottom), flowing toward the character */
const NC=56,SEG=44,rr=(a,b)=>a+Math.random()*(b-a),C=[];
for(let i=0;i<NC;i++){const sd=i%2?1:-1,zn=(i>>1)%3,sy=zn===0?rr(1,3.6):zn===1?rr(-1.2,1.3):rr(-3.6,-1);
 const P0=[sd*rr(6.8,8.8),sy,rr(-1.5,1.2)],P3=[sd*rr(.15,1),rr(-1.5,1.6),rr(-.2,.8)];
 const dx=P3[0]-P0[0],dy=P3[1]-P0[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,b1=rr(-2.4,2.4),b2=rr(-1.8,1.8),lf=zn===0?rr(0,1.4):zn===2?-rr(0,1.4):0;
 C.push({P:[...P0,P0[0]+dx*.3+nx*b1,P0[1]+dy*.3+ny*b1+lf,P0[2],P0[0]+dx*.68+nx*b2,P0[1]+dy*.68+ny*b2,P3[2],...P3],d:Math.random(),s:Math.random()})}
const mkG=(V,ix)=>{const n=V.length,g=new T.BufferGeometry(),U1=new Float32Array(n),D=new Float32Array(n),S=new Float32Array(n),W=new Float32Array(n),Q=[0,1,2,3].map(()=>new Float32Array(n*3));
 V.forEach((v,k)=>{const c=C[v[0]];U1[k]=v[1];D[k]=c.d;S[k]=c.s;W[k]=v[2]||0;for(let q=0;q<4;q++)for(let m=0;m<3;m++)Q[q][k*3+m]=c.P[q*3+m]});
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));Q.forEach((a,q)=>g.setAttribute('aP'+q,new T.BufferAttribute(a,3)));
 g.setAttribute('aU',new T.BufferAttribute(U1,1));g.setAttribute('aD',new T.BufferAttribute(D,1));g.setAttribute('aS',new T.BufferAttribute(S,1));g.setAttribute('aSd',new T.BufferAttribute(W,1));if(ix)g.setIndex(ix);return g};
const HD='attribute vec3 aP0,aP1,aP2,aP3;attribute float aU,aD,aS,aSd;uniform float time,n;varying float vA,vH,vS;'+
'vec3 bz(float t){float m=1.-t;return m*m*m*aP0+3.*m*m*t*aP1+3.*m*t*t*aP2+t*t*t*aP3;}'+
'float hd(){return fract(time*(.06+aS*.07)+aD)*1.5-.12;}'+
'float lv(float u,out float hot){float h=hd(),L=.3+aS*.22,tl=clamp(1.-(h-u)/L,0.,1.)*(1.-smoothstep(h,h+.02,u));tl=pow(tl,1.6);hot=pow(tl,5.);float ig=smoothstep(aD*.5,aD*.5+.25,n);return(.1+tl)*ig*(1.-smoothstep(.86,1.,u))*smoothstep(0.,.07,u);}';
const PJ='gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}';
const MT=(vs,fs)=>new T.ShaderMaterial({uniforms:{...BU,time:U.time},transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:HD+vs,fragmentShader:fs});
const add=o=>{o.renderOrder=5;o.frustumCulled=false;FXG.add(o)};
const LV=[],RV=[],HV=[],RI=[];
for(let i=0;i<NC;i++){for(let j=0;j<SEG;j++)LV.push([i,j/SEG],[i,(j+1)/SEG]);HV.push([i,0]);
 if(i%3===0){const b0=RV.length;for(let j=0;j<=SEG;j++)RV.push([i,j/SEG,-1],[i,j/SEG,1]);for(let j=0;j<SEG;j++){const a=b0+j*2;RI.push(a,a+1,a+2,a+2,a+1,a+3)}}}
/* hair-like light trails removed */
/* glowing reveal particles (burst-style cloud that lights up along the reveal front) */
{const NS=1500,sp=new Float32Array(NS*3),sv=new Float32Array(NS*3),sr=new Float32Array(NS*2),gs=()=>Math.random()+Math.random()+Math.random()-1.5;
 for(let i=0;i<NS;i++){sp.set([gs()*1.1,rr(-1.7,1.7),rr(-.3,.7)],i*3);const a=Math.random()*6.283,r=rr(.3,1.6);sv.set([Math.cos(a)*r,(Math.random()-.5)*.8,Math.sin(a)*r*.3],i*3);sr.set([Math.random(),Math.random()],i*2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(sp,3));g.setAttribute('aV',new T.BufferAttribute(sv,3));g.setAttribute('aR',new T.BufferAttribute(sr,2));
 add(new T.Points(g,new T.ShaderMaterial({uniforms:{...BU,time:U.time},transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
 vertexShader:'attribute vec3 aV;attribute vec2 aR;uniform float time,ry;varying float vA,vF;void main(){float ph=fract(time*(.05+aR.x*.08)+aR.y);vec3 p=position+aV*ph*(.6+aR.x);p.y+=sin(time*.8+aR.y*6.28)*.08;float fr=exp(-pow((position.y-ry)/.5,2.));float vis=smoothstep(ry+.15,ry-.3,position.y);float tw=.6+.4*sin(time*4.+aR.x*40.);vA=vis*(.25+.9*fr)*tw*(1.-ph*.8);vF=fr;gl_PointSize=(4.+aR.y*12.)*(1.+fr*1.4);'+PJ,
 fragmentShader:'uniform float b;varying float vA,vF;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float k=pow(1.-d,2.);gl_FragColor=vec4(mix(vec3(0.06,0.49,1.),vec3(0.36,0.49,1.),k*k*(.4+vF)),k*vA*b*.9);}'})))}
}
{const A={p:[],t:[],k:[],s:[],d:[]},B={p:[],t:[],k:[],s:[],d:[],sd:[],ix:[]},LP=[],SZ=[];
O.forEach(([x,y,c],gi)=>{const cx=(Math.random()-.5)*.3;LP.push(x,y,.5);SZ.push(110);
for(let i=0;i<c;i++){const tx=cx+(Math.random()-.5)*.9,ty=(Math.random()-.5)*.8,sd=Math.random()*6.28,ox=x+(Math.random()-.5)*.08,oy=y+(Math.random()-.5)*.08,dl=Math.min(.95,gi*.08+(i?.15+Math.random()*.6:0)),soft=i%3===2,Q=soft?B:A;
if(soft){const b0=B.p.length/3;B.ix.push(b0,b0+1,b0+2,b0+2,b0+1,b0+3)}
for(let e=0;e<2;e++)for(const sg of(soft?[-1,1]:[0])){Q.p.push(ox,oy,.5);Q.t.push(tx,ty,0);Q.k.push(e);Q.s.push(sd);Q.d.push(dl);if(soft)Q.sd.push(sg)}}});
LP.push(0,.1,0);SZ.push(480);LP.push(0,.15,0);SZ.push(260);
const mk=(Q,soft)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(Q.p,3));g.setAttribute('aTo',new T.Float32BufferAttribute(Q.t,3));g.setAttribute('aK',new T.Float32BufferAttribute(Q.k,1));g.setAttribute('aS',new T.Float32BufferAttribute(Q.s,1));g.setAttribute('aD',new T.Float32BufferAttribute(Q.d,1));
if(soft){g.setAttribute('aSd',new T.Float32BufferAttribute(Q.sd,1));g.setIndex(Q.ix)}
const head='attribute vec3 aTo;attribute float aK,aS,aD;'+(soft?'attribute float aSd;':'')+'uniform float time,n,ry;varying float a,w;void main(){vec3 t=aTo+vec3(sin(time*1.1+aS)*.12,ry+cos(time*.9+aS*1.7)*.15,0.);float g=smoothstep(aD,aD+.22,n);vec3 p=mix(position,t,aK*g);';
const vs=head+(soft?'vec2 d=normalize(t.xy-position.xy);p.xy+=vec2(-d.y,d.x)*aSd*(.012+aK*.06);w=abs(aSd);':'w=0.;')+'a=pow(aK,1.5)*smoothstep(aD,aD+.1,n);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}';
const fs=soft?'uniform float b;varying float a,w;void main(){float e=1.-w;gl_FragColor=vec4(vec3(0.,0.66,1.)*.8,a*b*.4*e*e);}':'uniform float b;varying float a,w;void main(){gl_FragColor=vec4(vec3(0.,0.66,1.)*(.8+a*.6),a*b*.95);}';
const m=new T.ShaderMaterial({uniforms:{...BU,time:U.time},transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:vs,fragmentShader:fs});
const o=soft?new T.Mesh(g,m):new T.LineSegments(g,m);o.renderOrder=5;o.frustumCulled=false;scene.add(o)};

const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(LP,3));lg.setAttribute('aSz',new T.Float32BufferAttribute(SZ,1));
const lights=new T.Points(lg,new T.ShaderMaterial({uniforms:BU,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
vertexShader:'attribute float aSz;uniform float ry;varying float s;void main(){s=aSz;vec3 p=position;if(aSz>200.)p.y=ry;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=aSz;}',
fragmentShader:'uniform float b,n;varying float s;void main(){float d=length(gl_PointCoord-.5)*2.;float big=step(400.,s),mid=step(200.,s)*(1.-big);float k=pow(max(1.-d,0.),mix(3.,2.,big));float al=mix(mix(.4,.3*n,mid),.14*n,big);gl_FragColor=vec4(0.04,0.41,1.,k*b*al);}'}));
lights.renderOrder=4;lights.frustumCulled=false;FXG.add(lights)}
// character
const hero=new T.Group();hero.rotation.order='YXZ';scene.add(hero);let dots,BURST=null;const holos=[];

/* idle body motion + head tracking, applied to the shared geometry so every material shows it (shaders stay untouched) */
const rigs=[];
const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
function floatAttr(g,name){const a=g.attributes[name];if(!a)return null;const il=a.isInterleavedBufferAttribute,src=il?a.data.array:a.array,st=il?a.data.stride:a.itemSize,off=il?a.offset:0;
 const m=!a.normalized?1:src instanceof Int16Array?32767:src instanceof Int8Array?127:src instanceof Uint16Array?65535:src instanceof Uint8Array?255:1,out=new Float32Array(a.count*3);
 for(let i=0;i<a.count;i++)for(let k=0;k<3;k++){const v=src[i*st+off+k]/m;out[i*3+k]=a.normalized?Math.max(-1,v):v}
 const f=new T.BufferAttribute(out,3);f.setUsage(T.DynamicDrawUsage);g.setAttribute(name,f);return f}
function addRig(g){const P=floatAttr(g,'position'),N=floatAttr(g,'normal'),p=P.array,n=P.count,W=new Float32Array(n*6);
 for(let i=0;i<n;i++){const x=p[i*3],y=p[i*3+1];
  W[i*6]=ss(-.9,.6,y);W[i*6+1]=ss(.1,.45,y)*(1-ss(.55,.72,y));W[i*6+2]=ss(.33,.6,Math.abs(x+.05))*ss(.35,.6,y);
  W[i*6+3]=1-ss(-.2,0,y);W[i*6+4]=ss(.05,.15,x);W[i*6+5]=ss(.54,.74,y)*(1-ss(.2,.34,Math.abs(x+.07)))}
 rigs.push({P,N,p0:p.slice(),n0:N?N.array.slice():null,W})}
function animateRig(t,k,yaw,pitch,twist){
 const swx=Math.sin(t*.55)*.006*k,swz=Math.sin(t*.43+1)*.004*k,bre=Math.sin(t*1.25)*.012*k;
 const wa=WK.amp,wsn=Math.sin(WK.ph),wcs=Math.cos(WK.ph),wA=WK.A*wa,wsg=WK.s,wsm=v=>{v=Math.max(0,v);return v*v*(3-2*v)};
 const arm=[-1,1].map(g=>{const z=g*.04*Math.sin(t*.8+g)*k+g*WK.ao,x=.03*Math.sin(t*.65+g*2)*k+g*wsg*WK.arm*wa*wsn;return[Math.cos(z),Math.sin(z),Math.cos(x),Math.sin(x)]});
 let lx0=.016*Math.sin(t*.6)*k,lx1=.032*Math.sin(t*.8+1.5)*k;const lz0=.008*Math.sin(t*.5+.7)*k,lz1=.02*Math.sin(t*.7)*k;
 lx0+=wsg*wA*wsn;lx1-=wsg*wA*wsn;const lf0=WK.lift*wa*wsm(-wcs),lf1=WK.lift*wa*wsm(wcs);
 const az=(.012*Math.sin(t*.37)+.008*Math.sin(t*.91))*k-yaw*.07,ay=yaw+(.02*Math.sin(t*.4)+.01*Math.sin(t*.93+1))*k,ax=pitch*CAL.s+(.012*Math.sin(t*.55+.5)+.006*Math.sin(t*1.1))*k;
 const cz=Math.cos(az),sz=Math.sin(az),cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);
 for(const r of rigs){const o=r.P.array,p=r.p0,W=r.W,no=r.N&&!MOB?r.N.array:null,n0=r.n0;
  for(let i=0,j=0,w=0;i<r.P.count;i++,j+=3,w+=6){
   let x=p[j]+swx*W[w],y=p[j+1],z=p[j+2]+swz*W[w];
   const br=1+W[w+1]*bre;x=-.05+(x+.05)*br;z*=br;
   const aw=W[w+2];
   if(aw>0){const g=x+.05<0?-1:1,A=arm[g<0?0:1],ox=-.05+g*.34,qx=x-ox,qy=y-.62,rx=A[0]*qx-A[1]*qy,ry=A[1]*qx+A[0]*qy,uy=A[2]*ry-A[3]*z,uz=A[3]*ry+A[2]*z;
    x+=(ox+rx-x)*aw;y+=(.62+uy-y)*aw;z+=(uz-z)*aw}
   const lw=W[w+3];
   if(lw>0){const sl=W[w+4],a=lx0+(lx1-lx0)*sl,b=lz0+(lz1-lz0)*sl,ox=-.1+.25*sl,qx=x-ox,qy=y+.02,uy=qy-a*z,uz=a*qy+z,rx=qx-b*uy,ry=b*qx+uy;
    x+=(ox+rx-x)*lw;y+=(ry-.02-y)*lw;z+=(uz-z)*lw;if(wa>0){const fw=Math.min(1,Math.max(0,(-p[j+1]-.2)/.55));y+=(lf0+(lf1-lf0)*sl)*lw*fw}}
   {let tw=(y+.15)/.55;tw=tw<=0?0:tw>=1?1:tw*tw*(3-2*tw);
     if(tw>0){const a=twist*tw,ca=1-a*a*.5,sa=a-a*a*a*.1667,qx=x+.05,qz=z+.05;x=-.05+ca*qx+sa*qz;z=-.05-sa*qx+ca*qz;
      if(no){const nx=n0[j],nz=n0[j+2];no[j]=ca*nx+sa*nz;no[j+1]=n0[j+1];no[j+2]=-sa*nx+ca*nz}}}
    const h=W[w+5];
   if(h>0){let qx=x+.05,qy=y-.64,qz=z+.1,u=cz*qx-sz*qy,v=sz*qx+cz*qy;qx=u;qy=v;u=cy*qx+sy*qz;v=-sy*qx+cy*qz;qx=u;qz=v;u=cx*qy-sx*qz;v=sx*qy+cx*qz;qy=u;qz=v;
    x+=(qx-.05-x)*h;y+=(qy+.64-y)*h;z+=(qz-.1-z)*h}
   o[j]=x;o[j+1]=y;o[j+2]=z;
   if(no&&h>0){let qx=n0[j],qy=n0[j+1],qz=n0[j+2],u=cz*qx-sz*qy,v=sz*qx+cz*qy;qx=u;qy=v;u=cy*qx+sy*qz;v=-sy*qx+cy*qz;qx=u;qz=v;u=cx*qy-sx*qz;v=sx*qy+cx*qz;qy=u;qz=v;
    no[j]=n0[j]+(qx-n0[j])*h;no[j+1]=n0[j+1]+(qy-n0[j+1])*h;no[j+2]=n0[j+2]+(qz-n0[j+2])*h}}
  r.P.needsUpdate=true;if(r.N&&!MOB)r.N.needsUpdate=true}}
const VS='varying vec3 vW,vN,vV;varying vec2 vUv;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 m=viewMatrix*w;vV=-m.xyz;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*m;}';
const FS=`uniform float wipe,time,reveal,lamp,hy;uniform vec2 res;uniform sampler2D map;varying vec3 vW,vN,vV;varying vec2 vUv;
void main(){if(gl_FragCoord.y/res.y<${EDGE('(gl_FragCoord.x/res.x)')})discard;float h=(vW.y-hy+1.7)/3.4;float ed=(reveal*1.45-h)/.3;float hn=fract(sin(dot(floor(vUv*240.)+floor(time*5.),vec2(127.1,311.7)))*43758.5453);if(reveal<.002||ed<hn)discard;
float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.);float line=smoothstep(.82,.98,fract(vW.y*22.-time))*.7+smoothstep(.9,.99,fract(vW.x*18.))*.3;
vec3 col=vec3(0.04,0.49,1.)*(f*1.2+line*.25+.1)+vec3(.35)*smoothstep(.1,0.,reveal*1.45-h);
vec3 t=texture2D(map,vUv).rgb;float shoe=step(.55,min(t.r,min(t.g,t.b)))*step(h,.45);
col+=vec3(0.2,0.49,1.)*lamp*exp(-distance(vW.xy,vec2(sin(time*1.7)*.3,.4+sin(time*1.1)*.6))*3.)*.8;
gl_FragColor=vec4(mix(col,t,shoe*.8),mix(clamp(f+.35+line*.2,0.,1.),1.,shoe)*clamp(ed*1.2,.3,1.));}`;
function setup(gltf){const m=gltf.scene;m.rotation.y=FACE;m.updateMatrixWorld(true);
const box=new T.Box3().setFromObject(m),s=3.4/box.getSize(new T.Vector3()).y,mid=box.getCenter(new T.Vector3());
const w=new T.Group();w.add(m);w.scale.setScalar(s);w.position.copy(mid).multiplyScalar(-s);hero.add(w);w.updateMatrixWorld(true);
const list=[];m.traverse(o=>o.isMesh&&list.push(o));const pts=[],v=new T.Vector3(),BP={p:[],r:[],u:[]};
list.forEach(o=>{addRig(o.geometry);const real=o.material;real.metalness=Math.min(real.metalness,.2);real.transparent=true;real.userData.o0=real.opacity;REALS.push(real);
real.onBeforeCompile=sh=>{sh.uniforms.wipe=U.wipe;sh.uniforms.res=U.res;sh.uniforms.time=U.time;sh.uniforms.dk=U.dk;sh.uniforms.hk=U.hk;
sh.vertexShader='varying vec3 vOP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=transformed;');
sh.fragmentShader='uniform float wipe,time,dk,hk;uniform vec2 res;varying vec3 vOP;\n'+NZ+'\n'+sh.fragmentShader.replace('void main() {','void main() {if(gl_FragCoord.y/res.y>='+EDGE('(gl_FragCoord.x/res.x)')+')discard;float Dd=clamp(dk/1.15,0.,1.);float ml=1.;if(dk>.001){ml=dsv(vOP)-Dd;if(ml<0.)discard;}').replace('#include <dithering_fragment>',`#include <dithering_fragment>
if(hk>.001){float hh2=clamp((vOP.y+1.)*.5,0.,1.);
float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.2);
float sl=smoothstep(.3,.95,.5+.5*sin(gl_FragCoord.y*1.15-time*3.));
float flick=.94+.06*sin(time*37.+hh2*9.);
float bp=fract(hh2*1.5-time*.2);float band=smoothstep(0.,.05,bp)*(1.-smoothstep(.05,.2,bp));
vec3 irid=.5+.5*cos(6.2831*(vec3(0.,.1,.28)+fr*.7+hh2*.5+time*.04));
vec3 hc=vec3(.03,.34,1.)*(.26+fr*1.25+sl*.14)+mix(vec3(.1,.35,.9),irid*vec3(.35,.8,1.),.5)*fr*.5+vec3(.45,.75,1.)*band*.3;
hc*=flick;hc+=vec3(dot(gl_FragColor.rgb,vec3(.299,.587,.114)))*vec3(.1,.28,.6)*.6;
gl_FragColor.rgb=mix(gl_FragColor.rgb,hc,hk*.92);
float eg=(1.-smoothstep(0.,.075,ml))*step(.001,dk);
gl_FragColor.rgb+=vec3(.22,.66,1.)*eg*1.5+vec3(1.)*pow(eg,4.)*.8;}`)};
holos.push(null);const holo=new T.Mesh(o.geometry,new T.ShaderMaterial({uniforms:{...U,map:{value:real.map}},vertexShader:VS,fragmentShader:FS,transparent:true}));o.add(holo);holos[holos.length-1]=holo;
const a=o.geometry.attributes.position,step=Math.max(1,a.count/12000|0);
for(let i=0;i<a.count;i+=step){v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);pts.push(v.x,v.y,v.z)}
const st2=Math.max(1,a.count/(MOB?14000:30000)|0),ua=o.geometry.attributes.uv;for(let i=0;i<a.count;i+=st2){v.fromBufferAttribute(a,i);BP.r.push(v.x,v.y,v.z);v.applyMatrix4(o.matrixWorld);BP.p.push(v.x,v.y,v.z);BP.u.push(ua?ua.getX(i):0,ua?ua.getY(i):0)}});
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
g.setAttribute('rnd',new T.Float32BufferAttribute(pts.map(()=>Math.random()-.5),3));
dots=new T.Points(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
vertexShader:'attribute vec3 rnd;uniform float reveal,time,wipe,pa;varying float a;void main(){float h=(position.y+1.7)/3.4;float k=clamp((h-(reveal*1.45-.3))*2.5,0.,1.);float head=smoothstep(.8,1.,h);float th=fract(sin(dot(rnd.xy,vec2(12.9,78.2)))*43758.5);vec3 p=position+rnd*((k*1.7+head*.9)*pa)+vec3(0.,sin(time+rnd.x*20.)*.03+head*abs(rnd.y)*.7*(.5+.5*sin(time*.6+rnd.x*9.)),0.);a=(.25+k*.6+head*.5)*step(.001,reveal)*smoothstep(th,th+.12,pa);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=(12.+rnd.z*10.)/-m.z*(1.+head*.5)*(.45+.55*pa);if(gl_Position.y/gl_Position.w*.5+.5<wipe)a=0.;}',
fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float g=pow(1.-d*2.,1.6);gl_FragColor=vec4(mix(vec3(0.18,0.49,1.),vec3(1.),g*g),a*(.1+g*.6));}'}));
hero.add(dots);makeBurst(BP);calibrate()}
const loader=new T.GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const fail=e=>{load.dataset.f=1;load.textContent='Could not load 3D model';console.error(e)};
let pct=0,shown=0,done=false;const bump=v=>{pct=Math.max(pct,v)};
const pt=setInterval(()=>{if(!done)pct=Math.max(pct,pct+(94-pct)*.02)},120);
(function tick(){if(load.dataset.f)return;shown+=(pct-shown)*.1;if(done&&shown>99.5)shown=100;load.innerHTML='<b>'+Math.round(shown)+'%</b>';if(shown<100)requestAnimationFrame(tick);else setTimeout(()=>load.remove(),600)})();
const dec=u=>{const s=atob(u.slice(u.indexOf(',')+1)),n=s.length,a=new Uint8Array(n);for(let i=0;i<n;i++)a[i]=s.charCodeAt(i);return a.buffer};
bump(5);Promise.resolve().then(()=>{bump(15);return dec(MODEL)}).then(b=>{bump(35);loader.parse(b,'',g=>{setup(g);done=true;clearInterval(pt);pct=100},fail)}).catch(fail);
/* ---- cards: textures drawn like the real work cards ---- */
const BG={v1:['#0b1946','#0a0d1a'],v2:['#121316','#121316'],v3:['#101524','#0d0f14'],v4:['#151617','#0e0f10'],v5:['#1a1510','#101010'],bh:['#3a2cf2','#3a2cf2']};
function wrapTxt(g,txt,x,y,maxW,lh){const ws=txt.split(' ');let line='';for(const w of ws){const tt=line?line+' '+w:w;if(g.measureText(tt).width>maxW&&line){g.fillText(line,x,y);line=w;y+=lh}else line=tt}g.fillText(line,x,y)}
function drawCard(g,w,h,cd){
 const PJ=(window.PROJECTS||{})[cd.el.dataset.project||'']||{},f=w/582,P=38*f,bh=cd.cls==='bh',cols=(cd.cls==='vx'&&PJ.grad?['#111214','#111214']:BG[cd.cls])||['#111214','#111214'];
 const gr=g.createLinearGradient(0,0,w*.3,h);gr.addColorStop(0,cols[0]);gr.addColorStop(1,cols[cols.length-1]);
 g.fillStyle=gr;g.fillRect(0,0,w,h);
 
 g.textBaseline='alphabetic';
 g.fillStyle=bh?'rgba(255,255,255,.75)':'#868996';g.font='500 '+(14*f)+'px Inter,system-ui,sans-serif';g.fillText(cd.k.toUpperCase(),P,P+12*f);
 g.fillStyle=bh?'#fff':'#f6f4ef';g.font='400 '+(50*f)+'px "Instrument Serif",Georgia,serif';g.fillText(cd.t,P,110*f);
 g.fillStyle=bh?'rgba(255,255,255,.85)':'#9b9eab';g.font='400 '+(17*f)+'px Inter,system-ui,sans-serif';wrapTxt(g,cd.d,P,144*f,255*f,25.5*f);
 const y0=231*f;
 if(!bh){
  if(cd.cls==='v1'){const pw=250*f,x=(w-pw)/2;g.fillStyle='#202127';g.fillRect(x,y0+6*f,pw,h);g.fillStyle='#07080b';g.fillRect(x+8*f,y0+14*f,pw-16*f,h);
   g.fillStyle='rgba(255,255,255,.08)';g.fillRect(x+22*f,y0+36*f,60*f,22*f);g.fillStyle='#cfd2dc';g.font='500 '+(10*f)+'px Inter,sans-serif';g.fillText('My Car',x+30*f,y0+51*f);
   g.fillStyle='#fff';g.font='700 '+(34*f)+'px Inter,sans-serif';g.fillText('420',x+22*f,y0+104*f);
   g.fillStyle='rgba(255,255,255,.1)';g.fillRect(x+22*f,y0+120*f,pw-60*f,6*f);g.fillStyle='#38b6ff';g.fillRect(x+22*f,y0+120*f,(pw-60*f)*.72,6*f);
   g.fillStyle='#0d1218';g.fillRect(x+22*f,y0+140*f,pw-60*f,170*f);}
  else if(cd.cls==='vx'){const a=(PJ.grad||['#17306b','#0a0f24']),gx=g.createLinearGradient(0,y0,w*.6,h);gx.addColorStop(0,a[0]);gx.addColorStop(1,a[1]);g.fillStyle=gx;g.fillRect(0,y0,w,h-y0);
   const rg=g.createRadialGradient(w*.85,y0,0,w*.85,y0,w*.7);rg.addColorStop(0,'rgba(255,255,255,.16)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(0,y0,w,h-y0);
   g.fillStyle='rgba(255,255,255,.16)';for(let yy=y0+10*f;yy<y0+(h-y0)*.55;yy+=20*f)for(let xx=10*f;xx<w;xx+=20*f)g.fillRect(xx,yy,1.5*f,1.5*f);
   g.fillStyle='rgba(255,255,255,.95)';g.font='400 '+(110*f)+'px "Instrument Serif",Georgia,serif';g.fillText(PJ.mono||'',P,h-150*f);
   g.font='500 '+(12*f)+'px Inter,sans-serif';let tx=P;(PJ.tags||[]).forEach(t=>{const tw=g.measureText(t.toUpperCase()).width+24*f;g.fillStyle='rgba(255,255,255,.14)';g.fillRect(tx,h-128*f,tw,30*f);g.fillStyle='#fff';g.fillText(t.toUpperCase(),tx+12*f,h-108*f);tx+=tw+8*f})}
  else{const lw=500*f,x=(w-lw)/2,mon=cd.cls==='v4';g.fillStyle='#202127';g.fillRect(x,y0+10*f,lw,h);g.fillStyle=mon?'#eef1f7':'#08090c';g.fillRect(x+8*f,y0+18*f,lw-16*f,h);
   if(mon){g.fillStyle='#2a5bff';g.fillRect(x+8*f,y0+18*f,(lw-16*f)*.58,230*f);g.fillStyle='#fff';g.font='800 '+(64*f)+'px Inter,sans-serif';g.fillText('A46',x+90*f,y0+150*f);
    g.fillStyle='#fff';for(let k=0;k<3;k++)g.fillRect(x+(lw-16*f)*.6+14*f,y0+30*f+k*74*f,(lw-16*f)*.38-12*f,66*f)}
   else{g.fillStyle='rgba(255,255,255,.04)';g.fillRect(x+8*f,y0+18*f,54*f,h);g.fillStyle='#4d6dff';g.fillRect(x+24*f,y0+36*f,14*f,14*f);
    g.fillStyle='rgba(255,255,255,.07)';for(let k=0;k<3;k++)g.fillRect(x+84*f+k*130*f,y0+34*f,118*f,44*f);
    g.fillStyle='#4d6dff';for(let k=0;k<7;k++){const bh2=[40,62,48,80,56,92,70][k]*1.4*f;g.fillRect(x+84*f+k*44*f,y0+300*f-bh2,30*f,bh2)}}}
 }
 const pw=(bh?170:150)*f,ph=48*f,px=P,py=h-34*f-ph;
 g.fillStyle=bh?'#fff':'rgba(255,255,255,.14)';g.fillRect(px,py,pw,ph);
 g.fillStyle=bh?'#2a1ed8':'#fff';g.font='500 '+(17*f)+'px Inter,sans-serif';g.textBaseline='middle';g.fillText(cd.rm+'  →',px+22*f,py+ph/2+1*f);g.textBaseline='alphabetic';
}
const faces=[],IMC={};function ldImg(s){if(!IMC[s]){const im=new Image();IMC[s]=im;im.crossOrigin='anonymous';im.onload=()=>{clearTimeout(ldImg.t);ldImg.t=setTimeout(()=>{try{buildFaces()}catch(e){}},120)};im.src=s}return IMC[s]}
function imgOK(im){if(im.__ok!==undefined)return im.__ok;try{const k=document.createElement('canvas');k.width=k.height=2;const x=k.getContext('2d');x.drawImage(im,0,0,2,2);x.getImageData(0,0,1,1);im.__ok=true}catch(e){im.__ok=false}return im.__ok}
function drawImg(g,w,h,s){const im=ldImg(s);if(!im.complete||!im.naturalWidth||!imgOK(im))return false;g.fillStyle='#e9eaee';g.fillRect(0,0,w,h);const k=Math.max(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*k,ih=im.naturalHeight*k;g.drawImage(im,(w-iw)/2,(h-ih)/2,iw,ih);return true}
const EXTRA_T=(()=>{const P=window.PROJECTS||{},o=[];Object.keys(P).forEach(k=>P[k].imgs.forEach((m,j)=>{if(m[4]==='i'&&j>0&&m[1]>=1000)o.push([m[0],k])}));return o})();
function buildFaces(){CARDS.forEach((cd,i)=>{cd.w=cd.el.offsetWidth||cd.w;cd.h=cd.el.offsetHeight||cd.h;const w=512,h=Math.max(220,Math.round(512*cd.h/cd.w));
 const cv=cd.el.querySelector('img.cover'),t=tex(w,h,g=>{if(!(cv&&drawImg(g,w,h,cv.getAttribute('src'))))drawCard(g,w,h,cd)});t.encoding=T.LinearEncoding;if(faces[i])faces[i].dispose();faces[i]=t});
 
 }
const cards=[];
buildFaces();
/* ================= PORTFOLIO ITEMS (18 flying cards, reels removed) =================
   id           : 1..27 (just a label)
   type         : 'project' (image card) or 'reel' (vertical video card with play icon)
   aspect       : 'landscape' | 'wide' | 'classic' | 'portrait' | 'square' | 'reel' | or any ratio like '4:5', '16:9'
   mediaUrl     : project image (jpg/png/webp). For a reel this is an optional poster image. '' = coloured placeholder
   reelVideoUrl : reel video (mp4/webm, muted, short loop). '' = placeholder. Only used when type is 'reel'
   title/category : for your own reference (nothing is printed on the floating cards)
   caseStudyUrl : slug of a project in PROJECTS (opens inside the site) or a full link (https://...) that opens in a new tab. '' = card not clickable */
const portfolioItems=window.__FLYING();   /* the flying cards are listed in data/site.js */
const ASPECT={landscape:[1.36,.84],wide:[1.5,.86],classic:[1.1,.82],portrait:[.82,1.1],square:[.95,.95],reel:[.64,1.14]};
function shapeOf(it){if(it.type==='reel')return ASPECT.reel;const a=it.aspect;if(ASPECT[a])return ASPECT[a];const m=/^(\d+(?:\.\d+)?)\s*[:\/x]\s*(\d+(?:\.\d+)?)$/.exec(a||'');if(m){const r=m[1]/m[2],q=Math.sqrt(r);return[+(.95*q).toFixed(3),+(.95/q).toFixed(3)]}return ASPECT.landscape}
const PER=Math.min(MOB?10:20,portfolioItems.length),SPEED=.5*PER/Math.min(20,portfolioItems.length); /* PER: ek round me cards. SPEED: auto movement */
const SHAPES=[[1.36,.84],[.82,1.1],[1.1,.82],[.95,.95],[1.5,.86]];
const bendGeo=new T.PlaneGeometry(1,1,24,1);
const SFZ={value:new T.Vector4(0,0,0,0)};
const CFS=`uniform sampler2D map,map2;uniform float op,mixw,bnd,play,blr,sf,wipe,time;uniform vec2 asp,res;uniform vec4 sfz;varying vec2 vUv;varying float vSh;
vec3 smp(vec2 uv){return mix(texture2D(map,uv).rgb,texture2D(map2,uv).rgb,mixw);}
void main(){
vec2 fc=gl_FragCoord.xy;
/* cards live only inside the white area: nothing is drawn above the wipe edge */
if(fc.y/res.y>=${EDGE('(fc.x/res.x)')})discard;
vec3 c;
if(blr>.002){vec3 acc=vec3(0.);float wt=0.;
 for(int k=0;k<14;k++){float fk=float(k);float a=fk*2.39996;float rr=sqrt((fk+.5)/14.)*blr;vec2 o=vec2(cos(a)/asp.x,sin(a))*rr;float w=1.-.5*(rr/blr);acc+=smp(clamp(vUv+o,.002,.998))*w;wt+=w;}
 c=acc/wt;c=mix(c,vec3(.94,.955,1.),clamp(blr*2.2,0.,.1));}
else c=smp(vUv);
vec2 q=(vUv-.5)*asp;
if(play>0.){vec2 b=q-vec2(0.,0.);float disc=1.-smoothstep(.095,.101,length(b));vec2 t=b+vec2(.022,0.);float tri=step(0.,t.x)*step(abs(t.y),(.07-t.x)*.6);c=mix(c,vec3(0.),disc*.35*play);c=mix(c,vec3(1.),tri*play);}
vec2 r=abs(q)-asp*.5+.04;float d=length(max(r,0.))-.04;
c*=1.-clamp(vSh,0.,.35);
float al=op*(1.-smoothstep(-.004-blr*1.4,.002,d));
/* fade under the navbar / bottom edge / sides so cards never leave the visible white area */
float se=(1.-smoothstep(sfz.x-sfz.y,sfz.x,fc.y))*smoothstep(0.,sfz.z,fc.y)*smoothstep(0.,sfz.w,fc.x)*smoothstep(0.,sfz.w,res.x-fc.x);
al*=mix(1.,se,sf);
gl_FragColor=vec4(c,al);}`;
const CVS='varying vec2 vUv;varying float vSh;uniform float bnd,wx;void main(){vUv=uv;vec3 p=position;float R=1.8;float a=p.x*wx/R;vec3 q=vec3(sin(a)*R/wx,p.y,(cos(a)-1.)*R);p=mix(p,q,bnd);vSh=bnd*((1.-cos(a))*1.6+sin(a)*.06);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}';
/* placeholder art: sirf visual, koi text nahi */
function art(g,w,h,i){const hue=(i*137.5)%360,mono=i%7===4,col=(dh,l)=>'hsl('+((hue+dh)%360)+','+(mono?0:78)+'%,'+l+'%)';
 const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,col(0,55));gr.addColorStop(1,col(60,18));g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let k=0;k<4;k++){const x=w*((i*.37+k*.29)%1),y=h*((i*.53+k*.41)%1),r=Math.min(w,h)*(.18+.1*k);g.fillStyle=col(30+k*45,35+k*12);g.globalAlpha=.75;g.beginPath();
  if((i+k)%2)g.arc(x,y,r,0,6.283);else{g.moveTo(x-r,y+r);g.quadraticCurveTo(x,y-r*2,x+r,y+r)}g.fill()}g.globalAlpha=1}
portfolioItems.forEach((it,i)=>{const isReel=it.type==='reel',sh=shapeOf(it),TS=MOB?800:1024,w=sh[0]>sh[1]?TS:Math.round(TS*sh[0]/sh[1]),h=sh[0]>sh[1]?Math.round(TS*sh[1]/sh[0]):TS;
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');art(g,w,h,i);
 const t=new T.CanvasTexture(cv);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;
 const m=new T.Mesh(bendGeo,new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{map:{value:t},map2:{value:t},op:{value:0},mixw:{value:0},bnd:{value:0},play:{value:0},blr:{value:0},wx:{value:1},sf:{value:1},wipe:U.wipe,time:U.time,res:U.res,sfz:SFZ,asp:{value:new T.Vector2(1,1)}},vertexShader:CVS,fragmentShader:CFS}));
 Object.assign(m.userData,{i,op:0,slug:it.caseStudyUrl||'',reel:isReel,sh,hs:1,vid:null});
 /* reel/image file mile to placeholder ki jagah woh dikhega */
 if(it.mediaUrl){const im=new Image();im.onload=()=>{if(!imgOK(im))return;const k=Math.max(w/im.width,h/im.height);g.drawImage(im,(w-im.width*k)/2,(h-im.height*k)/2,im.width*k,im.height*k);t.needsUpdate=true};im.src=it.mediaUrl}
 if(isReel&&it.reelVideoUrl){const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.preload='metadata';
  v.onloadeddata=()=>{const vt=new T.VideoTexture(v);vt.minFilter=T.LinearFilter;m.material.uniforms.map.value=vt;m.userData.vid=v};v.src=it.reelVideoUrl;v.load()}
 m.renderOrder=6;m.visible=false;scene.add(m);cards.push(m)});
buildFaces();
/* hover ke liye soft shadow */
const hsTex=(()=>{const k=document.createElement('canvas');k.width=k.height=128;const g=k.getContext('2d');g.shadowColor='rgba(0,0,0,.38)';g.shadowBlur=18;g.shadowOffsetX=200;g.fillRect(-176,24,80,80);return new T.CanvasTexture(k)})();
const hsh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:hsTex,transparent:true,depthWrite:false,opacity:0}));hsh.renderOrder=5;hsh.visible=false;scene.add(hsh);
let flowV=0,flowS=null,auto=0,autoK=1,hov=null,land=null,cpx=-9e3,cpy=-9e3,bst=0,lastSY=null;const RAY=new T.Raycaster(),PT=new T.Vector2();
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){cpx=e.clientX;cpy=e.clientY}});
/* ---- pointer: parallax + drag to spin + click cards ---- */
let mx=0,my=0,sx=0,sy=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});
let spin=0,spinT=0,spinV=0,last=null,Lg=0,hx1=0,hx2=0,hy1=0,hy2=0;
let dsx=0,dsy=0,dragOn=false;c.onpointerdown=e=>{last=e.clientX;dsx=e.clientX;dsy=e.clientY;dragOn=false;spinV=0;spinT=spin;if(e.pointerType==='mouse')c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(last===null)return;if(!dragOn){const ax=Math.abs(e.clientX-dsx),ay=Math.abs(e.clientY-dsy);if(ax<8||ay>ax*.6)return;dragOn=true;last=e.clientX;return}const dx=Math.max(-40,Math.min(40,e.clientX-last));spinT+=dx*.01;last=e.clientX};
c.onpointerup=c.onpointercancel=()=>{last=null;dragOn=false};
document.documentElement.addEventListener('mouseleave',()=>{mx=0;my=0});
let dn=null;c.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
c.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>6||Lg>.3)return;const r=c.getBoundingClientRect(),ray=new T.Raycaster();
 ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);
 const h=ray.intersectObjects(cards.filter(m=>m.visible&&m.userData.op>.55))[0];if(h){const cd=CARDS[h.object.userData.i%CARDS.length]||{},pj=h.object.userData.slug;if(pj&&window.openProject&&window.openProject(pj))return;if(/^(https?:\/\/|\/|\.\/)/.test(pj||''))window.open(pj,'_blank','noopener')}});
/* floating glass cubes on a blue halftone field (cached sprites, light on CPU) */
const CB=(()=>{const cv=$('#cb3'),x=cv.getContext('2d'),dc=document.createElement('canvas'),dx=dc.getContext('2d');let w=1,h=1,mxp=-9e3,myp=-9e3,lastDots=-1;const Q=[],SP=64;
function spr(blur){const c=document.createElement('canvas');c.width=c.height=SP*2;const g=c.getContext('2d');g.translate(SP,SP);if(blur)g.filter='blur(3px)';const s=SP*.42;
 g.fillStyle='rgba(16,52,190,.75)';g.shadowColor='#1e5bff';g.shadowBlur=s*.7;g.beginPath();g.moveTo(0,-s*.82);g.lineTo(s*1.05,0);g.lineTo(0,s*.82);g.lineTo(-s*1.05,0);g.fill();
 const k=s*.5,t=-k*.35;g.shadowColor='#4fb0ff';g.shadowBlur=s*.5;
 g.fillStyle='rgba(40,130,255,.95)';g.beginPath();g.moveTo(-k,t);g.lineTo(0,t+k*.55);g.lineTo(0,t+k*1.55);g.lineTo(-k,t+k);g.fill();
 g.fillStyle='rgba(22,96,240,.95)';g.beginPath();g.moveTo(k,t);g.lineTo(0,t+k*.55);g.lineTo(0,t+k*1.55);g.lineTo(k,t+k);g.fill();
 g.fillStyle='rgba(120,200,255,.95)';g.beginPath();g.moveTo(0,t-k*.55);g.lineTo(k,t);g.lineTo(0,t+k*.55);g.lineTo(-k,t);g.fill();
 g.shadowBlur=0;g.strokeStyle='rgba(225,242,255,.85)';g.lineWidth=1.4;g.beginPath();g.moveTo(-k,t);g.lineTo(0,t-k*.55);g.lineTo(k,t);g.lineTo(0,t+k*.55);g.closePath();g.moveTo(0,t+k*.55);g.lineTo(0,t+k*1.55);g.stroke();return c}
const S0=spr(false),S1=spr(true);
/* quick flicker: a few random cubes flash 2-3 times, once, when the visitor scrolls here */
let flk=false;
function flick(t,bo){if(bo<.01||scrollY<40){flk=false;Q.forEach(c=>c.f=null);return}
 if(flk||bo<.5)return;flk=true;
 const seen=Q.filter(c=>c.v>.2&&c.v<.8).sort(()=>Math.random()-.5).slice(0,6);
 seen.forEach(c=>c.f={t0:t+Math.random()*.7,n:2+(Math.random()<.5?1:0)})}
for(let r=0;r<4;r++)for(let c=0;c<5;c++)Q.push({u:(c+.3+(r%2)*.45+Math.random()*.25)/5.2,v:(r+.35+Math.random()*.3)/4,z:.75+Math.random()*.5,ph:Math.random()*6.28,ox:0,oy:0,vx:0,vy:0});
function sz(){w=cv.clientWidth;h=cv.clientHeight;cv.width=dc.width=w;cv.height=dc.height=h;lastDots=-1}
sz();addEventListener('resize',sz);
addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mxp=e.clientX-r.left;myp=e.clientY-r.top});
function dots(t,mob,txt){dx.clearRect(0,0,w,h);const g=14;
 for(let yy=g/2;yy<h;yy+=g)for(let xx=g/2;xx<w;xx+=g){const u=xx/w,v=yy/h;
  let n=Math.sin(u*4.6+v*3.1+t*.12)+Math.sin(u*2.2-v*5.6-t*.09)*.8+Math.sin((u+v)*8.+t*.15)*.4;n=(n-.15)/1.5;if(n<=0)continue;n=Math.min(1,n);
  dx.globalAlpha=n*.85*((mob?v>.5:u>.42)?1-.6*txt:1);dx.fillStyle='#265cff';const r=.7+n*1.9;dx.fillRect(xx-r,yy-r,r*2,r*2)}dx.globalAlpha=1}
return {draw(t,op,mob,txt,mc,mr,mR,bo=0){cv.style.opacity=op.toFixed(3);if(op<.01)return;
 flick(t,bo);
 if(t-lastDots>.12){dots(t,mob,txt);lastDots=t}
 x.clearRect(0,0,w,h);x.drawImage(dc,0,0);const S=Math.min(w,h)*.054;
 for(const c of Q){let px=c.u*w,py=c.v*h+Math.sin(t*.6+c.ph)*7;const ddx=px+c.ox-mxp,ddy=py+c.oy-myp,d=Math.hypot(ddx,ddy)||1;
  if(d<150){const f=(1-d/150)*1.6;c.vx+=ddx/d*f;c.vy+=ddy/d*f}c.vx+=-c.ox*.02;c.vy+=-c.oy*.02;c.vx*=.88;c.vy*=.88;c.ox+=c.vx;c.oy+=c.vy;
  px+=c.ox;py+=c.oy;let al=.95;if(txt>.001){const dm=Math.hypot(px-mc,py-mr)/mR,ff=Math.min(1,Math.max(0,(dm-.75)/.3));al*=1-txt*(1-ff)}if(al<.02)continue;
  const back=txt>.001&&(mob?py>h*.5:px>w*.42),sz2=S*c.z*2.4;let on=0;if(bo>.01&&c.f){const k=(t-c.f.t0)/.16;if(k>=0&&k<c.f.n){if(k%1<.5)al*=.2;else on=1}}
  if(back){const ab=al*(1-.7*txt);if(txt<1){x.globalAlpha=ab*(1-txt);x.drawImage(S0,px-sz2/2,py-sz2/2,sz2,sz2)}x.globalAlpha=ab*txt;x.drawImage(S1,px-sz2/2,py-sz2/2,sz2,sz2)}else{x.globalAlpha=al;x.drawImage(S0,px-sz2/2,py-sz2/2,sz2,sz2)}
  if(bo>.01){x.globalCompositeOperation='lighter';x.globalAlpha=al*bo*(on?.7:.2);x.drawImage(S0,px-sz2/2,py-sz2/2,sz2,sz2);x.globalCompositeOperation='source-over'}}x.globalAlpha=1}}})();
/* ---- skills dial (ring is centred on the shrunken model) ---- */
const stops=[...skl.querySelectorAll('.stops li')],ring=skl.querySelector('.ring'),smain=skl.querySelector('.sk-main');
const skn=$('#skn'),skt=$('#skt'),skd=$('#skd'),skg=$('#skg'),NS=stops.length;
let STEP=19,cur=0,idx=0;stops.forEach(li=>{const sp=li.querySelector('span');if(sp)sp.textContent=li.dataset.t});
const SK={cx:0,cy:0,R:300,rx:0,ry:0,mr:200,sc:.6,wx:0,wy:0,mob:false};
/* ---- skills: Figma-style auto design (pointer draws boxes, types the text) ---- */
const skxFX=smain.querySelector('.sk-fx'),skxFrame=skxFX.querySelector('.fxf'),skxSize=skxFrame.querySelector('em'),skxPtrEl=skxFX.querySelector('.fxp'),skxCaret=skxFX.querySelector('.fxc');
const skxP={x:0,y:0},skxF={x:0,y:0,w:0,h:0};let skxTl=null,skxArmed=false,skxT=[],skxD=[],skxChips=[];
function skxPtr(){skxPtrEl.style.transform='translate3d('+skxP.x.toFixed(1)+'px,'+skxP.y.toFixed(1)+'px,0)'}
function skxFrm(){skxFrame.style.transform='translate3d('+skxF.x.toFixed(1)+'px,'+skxF.y.toFixed(1)+'px,0)';skxFrame.style.width=Math.max(0,skxF.w).toFixed(1)+'px';skxFrame.style.height=Math.max(0,skxF.h).toFixed(1)+'px';skxSize.textContent=Math.round(Math.max(0,skxF.w))+' \u00d7 '+Math.round(Math.max(0,skxF.h))}
function skxMk(el,text,fn){el.textContent='';const sr=document.createElement('span');sr.className='sr';sr.textContent=text;
 const v=document.createElement('span');v.setAttribute('aria-hidden','true');const list=[];let w=null,n=0;
 for(const c of text){const i=n++;
  if(fn&&c===' '){w=null;v.appendChild(document.createTextNode(' '));continue}
  const q=document.createElement('span');q.className=fn?'ch '+fn(i):'ch';q.textContent=c;
  if(fn){if(!w){w=document.createElement('span');w.className='wd';v.appendChild(w)}w.appendChild(q)}else v.appendChild(q);list.push(q)}
 el.append(sr,v);return list}
function skxSplit(t){const m=t.search(/\s/);if(m>0)return m+1;const h=t.indexOf('-');return h>0&&h<t.length-1?h+1:t.length}
function skxPos(el){let x=0,y=0,e=el;while(e&&e!==smain){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return {x:x,y:y}}
function skxRect(el,list){const p=skxPos(el);let l=1e9,r=-1e9;list.forEach(q=>{const o=skxPos(q);l=Math.min(l,o.x);r=Math.max(r,o.x+q.offsetWidth)});return {x:l-6,y:p.y-4,w:r-l+12,h:el.offsetHeight+8}}
function skxPut(i,full){const el=stops[i];skn.textContent=String(i+1).padStart(2,'0');
 const sp=skxSplit(el.dataset.t);skxT=skxMk(skt,el.dataset.t,i=>i<sp?'fs':'fi');skxD=skxMk(skd,el.dataset.d);skg.textContent='';
 skxChips=el.dataset.g.split('|').map(x=>{const c=document.createElement('i');c.className='pre';skg.appendChild(c);return {el:c,ch:skxMk(c,x)}});
 if(full){skxT.concat(skxD).forEach(q=>q.classList.add('v'));skxChips.forEach(c=>{c.el.classList.remove('pre');c.ch.forEach(q=>q.classList.add('v'))})}
 if(SK.mob)fitSk()}
let skxMx=-9999,skxMy=-9999,skxRaf=0;
function skxHover(){skxRaf=0;let busy=false;const R=Math.max(150,innerWidth*.12);
 skxT.forEach(q=>{const r=q.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-skxMx,(r.top+r.height/2-skxMy)*.8),g=skxArmed?Math.pow(Math.max(0,1-d/R),1.4):0;
  q._t=(q._t||0)+(g-(q._t||0))*.18;
  if(q._t>.004||g>0){busy=true;const t=q._t;q.style.transform='scaleX('+(1+t*.7).toFixed(3)+')';q.style.filter='blur('+(t*4).toFixed(1)+'px)';
   q.style.textShadow=(-t*16).toFixed(1)+'px 0 #ff2bd6,'+(t*16).toFixed(1)+'px 0 #00e5ff,0 0 '+(t*22).toFixed(1)+'px rgba(255,255,255,.6)'}
  else{q.style.transform=q.style.filter=q.style.textShadow=''}});
 skxRaf=busy?requestAnimationFrame(skxHover):0}
if(!reduce){addEventListener('mousemove',e=>{skxMx=e.clientX;skxMy=e.clientY;if(!skxRaf&&skxArmed)skxRaf=requestAnimationFrame(skxHover)});
 document.addEventListener('mouseleave',()=>{skxMx=skxMy=-9999;if(!skxRaf)skxRaf=requestAnimationFrame(skxHover)})}
function skxHalt(){if(skxTl){skxTl.kill();skxTl=null}skxFrame.style.opacity=0;skxCaret.style.opacity=0;skxPtrEl.style.opacity=0}
function skxBuild(){skxHalt();const g=window.gsap;
 const jobs=[{r:skxRect(skt,skxT),list:skxT,mv:.55,dg:.3,ty:Math.min(.7,Math.max(.3,skxT.length*.035)),hd:.12},
  {r:skxRect(skd,skxD),list:skxD,mv:.4,dg:.3,ty:Math.min(.9,Math.max(.5,skxD.length*.012)),hd:.1}];
 skxChips.forEach(c=>{const p=skxPos(c.el);jobs.push({r:{x:p.x,y:p.y,w:c.el.offsetWidth,h:c.el.offsetHeight},list:c.ch,chip:c.el,mv:.28,dg:.2,ty:Math.min(.35,Math.max(.15,c.ch.length*.022)),hd:.04})});
 const nat=jobs.reduce((a,j)=>a+j.mv+j.dg+j.ty+j.hd,0),S=Math.max(.45,Math.min(1,3.6/nat));
 const tl=skxTl=g.timeline();let t=0;
 /* first the pointer picks the skill on the ring: starts inside the ring, follows the name, clicks it; then designs it */
 {const name=stops[idx].querySelector('span');
  const at=()=>{const o=skxFX.getBoundingClientRect(),q=name.getBoundingClientRect(),k=smain.getBoundingClientRect().width/smain.offsetWidth||1;return {x:(q.left-o.left)/k,y:(q.top-o.top)/k,w:q.width/k,h:q.height/k}};
  const a=at(),from={x:a.x-40,y:a.y+60},m={k:0},tip=skxPtrEl.querySelector('svg');
  skxP.x=from.x;skxP.y=from.y;skxPtr();tl.add(()=>{skxPtrEl.style.opacity=1},0);
  tl.to(m,{k:1,duration:.4,ease:'power2.inOut',onUpdate:()=>{const b=at();skxP.x=from.x+(b.x+b.w*.65-from.x)*m.k;skxP.y=from.y+(b.y+b.h*.6-from.y)*m.k;skxPtr()}},t);t+=.4;
  tl.fromTo(tip,{scale:1},{scale:.72,duration:.06,yoyo:true,repeat:1,transformOrigin:'0 0',immediateRender:false},t);
  tl.add(()=>{const b=at();skxF.x=b.x-8;skxF.y=b.y-6;skxF.w=b.w+16;skxF.h=b.h+12;skxFrm();skxFrame.style.opacity=1},t+.06);t+=.32;
  tl.add(()=>{skxFrame.style.opacity=0},t);t+=.04}
 jobs.forEach(j=>{const r=j.r,st={n:0},cnt={v:0};
  tl.to(skxP,{x:r.x,y:r.y,duration:j.mv*S,ease:'power2.inOut',onUpdate:skxPtr},t);t+=j.mv*S;
  tl.add(()=>{skxF.x=r.x;skxF.y=r.y;skxF.w=0;skxF.h=0;skxFrm();skxFrame.style.opacity=1},t);
  tl.to(skxP,{x:r.x+r.w,y:r.y+r.h,duration:j.dg*S,ease:'power2.out',onUpdate:()=>{skxF.w=skxP.x-skxF.x;skxF.h=skxP.y-skxF.y;skxPtr();skxFrm()}},t);t+=j.dg*S;
  tl.add(()=>{if(j.chip)j.chip.classList.remove('pre');skxCaret.style.opacity=1;skxCaretAt(j.list,0)},t);
  tl.to(cnt,{v:j.list.length,duration:j.ty*S,ease:'none',onUpdate:()=>{const n=Math.floor(cnt.v+1e-6);for(;st.n<n;st.n++)j.list[st.n].classList.add('v');skxCaretAt(j.list,n)}},t);t+=j.ty*S;
  tl.add(()=>{skxCaret.style.opacity=0},t);t+=j.hd*S;
  tl.add(()=>{skxFrame.style.opacity=0},t)});
 tl.to(skxP,{x:'+=40',y:'+=28',duration:.4*S,ease:'power1.out',onUpdate:skxPtr},t);t+=.4*S;
 tl.add(()=>{skxPtrEl.style.opacity=0},t+.5)}
function skxCaretAt(list,n){if(!list.length)return;const q=list[Math.max(0,n-1)],o=skxPos(q);skxCaret.style.height=q.offsetHeight+'px';skxCaret.style.transform='translate3d('+(o.x+(n>0?q.offsetWidth:0)).toFixed(1)+'px,'+o.y.toFixed(1)+'px,0)'}
function show(i){idx=i;skxHalt();const g=window.gsap;
 if(!g||reduce){skxPut(i,true);return}
 if(!skxArmed){skxPut(i);return}
 const els=[skt,skd,skg];g.killTweensOf(els);
 g.to(els,{opacity:0,duration:.12,overwrite:true,onComplete:()=>{skxPut(i);g.set(els,{opacity:1});skxBuild()}})}
function skxTick(u){if(!window.gsap||reduce)return;
 if(!skxArmed&&u>.5){skxArmed=true;skxPut(idx);skxBuild()}
 else if(skxArmed&&u<.05){skxArmed=false;skxHalt();skxPut(idx)}}
skxPut(0,!window.gsap||reduce);
function drawDial(){
 stops.forEach((li,k)=>{const d=k-cur,a=(d*STEP+(SK.mob?90:0))*Math.PI/180;
  li.style.transform='translate('+(SK.rx+SK.R*Math.cos(a)).toFixed(1)+'px,'+(SK.ry+SK.R*Math.sin(a)).toFixed(1)+'px) rotate('+(d*STEP).toFixed(2)+'deg)';
  li.style.opacity=Math.max(0,1-Math.max(0,Math.abs(d)-2)).toFixed(3);li.classList.toggle('on',Math.abs(d)<.5)});
 const i=Math.max(0,Math.min(NS-1,Math.round(cur)));if(i!==idx)show(i)}
/* ---- layout ---- */
let W=1,H=1;
function fitSk(){if(!SK.mob)return;const vis=Math.min(innerHeight,H),lim=vis-Math.max(36,vis*.07),top0=Math.round(vis*.56+46);smain.style.transform='none';smain.style.width='';smain.style.top=top0+'px';const h=smain.offsetHeight;let top=top0;if(top+h>lim)top=Math.max(Math.round(vis*.42),Math.round(lim-h));smain.style.top=top+'px';if(top+h>lim){const sc=Math.max(.7,(lim-top)/h);smain.style.transformOrigin='0 0';smain.style.transform='scale('+sc.toFixed(3)+')';smain.style.width='calc((100% - 16vw) / '+sc.toFixed(3)+')'}}
function layout(){
 const mob=W<=820;SK.mob=mob;const vis=mob?Math.min(innerHeight,H):H;
 const upp=2*CZ*Math.tan(17.5*Math.PI/180)/H;
 SK.cx=mob?W*.5:W*.21;SK.cy=mob?vis*.31:H*.52;skl.classList.toggle('skl-mob',mob);
 SK.R=mob?W*.66:Math.max(H*.62,W*.2);SK.mr=mob?W*.4:H*.5;SK.rx=mob?W*.5:W*.42-SK.R;SK.ry=mob?vis*.56-SK.R:H*.5;
 SK.sc=mob?1.1:.95;
 SK.wx=(SK.cx-W/2)*upp;SK.wy=-(SK.cy-H/2)*upp;
 STEP=Math.max(16,Math.min(34,118/SK.R*180/Math.PI));
 ring.style.width=ring.style.height=(2*SK.R)+'px';ring.style.left=(SK.rx-SK.R)+'px';ring.style.top=(SK.ry-SK.R)+'px';
 smain.style.left=mob?'8vw':Math.round(SK.rx+SK.R+90)+'px';smain.style.top=mob?Math.round(vis*.56+46)+'px':'';smain.style.bottom='auto';smain.style.right=mob?'8vw':'';if(mob)fitSk();
 drawDial()}
function size(){W=stage.clientWidth||innerWidth;H=stage.clientHeight||innerHeight;R.setSize(W,H,false);R.getDrawingBufferSize(U.res.value);cam.aspect=W/H;CZ=cam.position.z=Math.max(8,8.5/cam.aspect*.8);cam.updateProjectionMatrix();layout()}
size();
let rz=0;addEventListener('resize',()=>{size();clearTimeout(rz);rz=setTimeout(buildFaces,300)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{buildFaces();layout()});
addEventListener('load',()=>buildFaces());
/* ---- master timeline (s = screens scrolled since the stage came into view) ---- */
const sm=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
const vT=new T.Vector3(),vB=new T.Vector3();
/* EXTRA = extra screens of scrolling in the white cards section, TURNS = extra full model turns there */
/* ===== scroll gate: 2 rotation interactions + 1 interaction that opens Work; gravity finale in between ===== */
/* SC = scroll length of the 3D stage (1 = original, smaller = shorter). ROT_STEPS = how many scroll steps spin the model + cards before the next one opens Work. STEP_V = turn units per step (2 = one full turn), STEP_RATE = spin speed (higher = shorter spin, 3.4 was the old value) */
const EXTRA=0,TURNS=2,HOLD=9.4,OFFS=3,SC=1,ROT_STEPS=3,STEP_V=2,STEP_RATE=5.5;track.style.height=(1+(10+EXTRA)*SC)*100+'vh';
U.hk={value:0};U.dk={value:0};
let MB=1;const MOBK=1.14;const REALS=[],GY=-2.05,FT=1.7,GRAV=13,LEVY=.65,STRIDE=5.8,VMAX=2.4;
const FIN={ph:'free',step:0,V:0,Vt:0,vb:0,from:0,to:0,t0:0,dur:2.1,run:false,F:-1,fAt:-1,pend:false,fin:false,lockY:Infinity,absTop:0,o:null};
const P={mode:'hover',y:0,vy:0,sy:1,sxz:1,q:0,qv:0,tL:-1,x:0,op:1,lastOp:1,gone:false,gk:0,turn:0,ph:0,wv:0,dk:0,mat:1,rs:0};
const WK={ph:0,amp:0,A:.38,s:1,arm:.2,lift:.075,ao:0};
const CAL={walk:false,T0:0,s:1,ZS:1.94,leg:.88};
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a)),nowS=()=>performance.now()/1000;
/* find which way the model faces (feet point forward) so the walk never goes backwards; if unclear, no walk */
function calibrate(){
 let ymin=1e9,ymax=-1e9;
 for(const r of rigs){const p=r.p0;for(let i=1;i<p.length;i+=3){if(p[i]<ymin)ymin=p[i];if(p[i]>ymax)ymax=p[i]}}
 const H=ymax-ymin;if(!(H>0))return;
 let fx=0,fz=0,nf=0,hx=0,hz=0,nh=0;
 for(const r of rigs){const p=r.p0;for(let i=0;i<p.length;i+=3){const u=(p[i+1]-ymin)/H;
  if(u<.06){fx+=p[i];fz+=p[i+2];nf++}else if(u>.15&&u<.3){hx+=p[i];hz+=p[i+2];nh++}}}
 CAL.ZS=3.4/H;CAL.leg=Math.max(.5,-ymin-.02);
 if(nf>20&&nh>20){const dx=fx/nf-hx/nh,dz=fz/nf-hz/nh,onZ=Math.abs(dz)>=Math.abs(dx),strong=Math.max(Math.abs(dx),Math.abs(dz))>.012*H;
  if(onZ){CAL.s=dz>=0?1:-1;CAL.T0=dz>=0?0:Math.PI;CAL.walk=strong}
  else{CAL.s=1;CAL.T0=dx>0?-Math.PI/2:Math.PI/2;CAL.walk=false}
  console.info('[finale] front axis',onZ?'z':'x','dz',dz.toFixed(3),'dx',dx.toFixed(3),'walk',CAL.walk)}
 WK.s=CAL.s;WK.A=Math.min(.46,(.5*(Math.PI/STRIDE)*VMAX)/(CAL.ZS*CAL.leg));WK.arm=.55*WK.A}

/* blue particles that the hologram-model breaks into (shares the model's sample points) */
function makeBurst(B){
  const n=B.p.length/3;if(!n)return;
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));
  g.setAttribute('aRaw',new T.Float32BufferAttribute(B.r,3));
  g.setAttribute('aUv',new T.Float32BufferAttribute(B.u,2));
  const rn=new Float32Array(n*4);for(let i=0;i<rn.length;i++)rn[i]=Math.random();
  g.setAttribute('aR',new T.BufferAttribute(rn,4));
  const vs='attribute vec3 aRaw;attribute vec2 aUv;attribute vec4 aR;uniform float dk,time;uniform vec2 res;uniform sampler2D map;varying float vA;varying float vK;varying float vB;varying vec3 vC;\n'+NZ+`
void main(){
 float D=clamp(dk/1.15,0.,1.);
 float q=clamp((D-dsv(aRaw))/.42,0.,1.);
 float e=1.-pow(1.-q,2.2);
 vec3 alb=pow(texture2D(map,aUv).rgb,vec3(.6));
 vec3 outw=normalize(vec3(position.x,0.,position.z)+vec3(.001));
 vec3 rnd=aR.xyz*2.-1.;
 vec3 dir=normalize(outw*.9+vec3(rnd.x*.8,.35+abs(rnd.y)*.6,rnd.z*.8));
 float ang=time*.6*(.5+aR.w)+aR.x*6.28;
 vec3 sw=vec3(sin(ang+position.y*3.),cos(ang*.8+position.x*2.)*.5,cos(ang+position.y*3.))*.12;
 vec3 p=position+dir*e*(.55+aR.w*1.35)*1.15+vec3(0.,e*e*.45,0.)+sw*e;
 float big=step(.93,aR.y);
 vA=smoothstep(0.,.08,q)*(1.-smoothstep(.55,1.,q))*step(.0001,q)*step(.001,dk)*(.85+.15*sin(time*9.+aR.x*40.));
 vK=1.-q;vB=big;
 vec3 hot=vec3(.55,.85,1.),cool=vec3(.05,.38,1.);
 vC=mix(alb*1.3,mix(hot,cool,smoothstep(.1,.7,q)),smoothstep(0.,.3,q))+vec3(.9,.95,1.)*pow(1.-q,6.)*.9;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 float sz=mix(2.4+aR.z*3.2,14.+aR.z*14.,big);
 gl_PointSize=sz*(res.y/900.)*(8./-mv.z)*(1.-q*.55)*(.85+.3*aR.w);
}`;
  const fs=`varying float vA;varying float vK;varying float vB;varying vec3 vC;
void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;
 float core=exp(-d*d*9.);float halo=exp(-d*3.2)*.35;
 float a=(core+halo)*(1.-smoothstep(.85,1.,d))*vA*mix(1.,.3,vB);
 vec3 col=vC*(.55+core*1.1)+vec3(.7,.9,1.)*core*core*vK*.8;
 gl_FragColor=vec4(col,a);}`;
  const m=new T.ShaderMaterial({uniforms:{dk:U.dk,time:U.time,res:U.res,map:{value:(REALS[0]&&REALS[0].map)||null}},transparent:true,depthWrite:false,depthTest:true,blending:T.AdditiveBlending,vertexShader:vs,fragmentShader:fs});
  const pts=new T.Points(g,m);pts.frustumCulled=false;pts.renderOrder=8;pts.visible=false;hero.add(pts);BURST=pts}
/* contact shadow (depth cue) + landing dust ring */
const shTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);
 gr.addColorStop(0,'rgba(24,26,34,.9)');gr.addColorStop(.45,'rgba(24,26,34,.4)');gr.addColorStop(1,'rgba(24,26,34,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false,opacity:0}));
shadow.rotation.x=-Math.PI/2;shadow.position.y=GY+.004;shadow.renderOrder=3;shadow.visible=false;shadow.frustumCulled=false;
const DN=64,dPos=new Float32Array(DN*3),dSz=new Float32Array(DN),dAl=new Float32Array(DN);let dPt=[];
const dGeo=new T.BufferGeometry();dGeo.setAttribute('position',new T.BufferAttribute(dPos,3));dGeo.setAttribute('aS',new T.BufferAttribute(dSz,1));dGeo.setAttribute('aA',new T.BufferAttribute(dAl,1));
const dMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{sc:{value:1}},
 vertexShader:'attribute float aS,aA;uniform float sc;varying float vA;void main(){vA=aA;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=aS*sc/-m.z;}',
 fragmentShader:'varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float k=1.-d;k=k*k*(3.-2.*k);gl_FragColor=vec4(.6,.61,.66,k*vA);}'});
const dust3=new T.Points(dGeo,dMat);dust3.frustumCulled=false;dust3.renderOrder=7;dust3.visible=false;scene.add(dust3);
function spawnDust(cx){dPt=[];for(let i=0;i<DN;i++){const a=(i+Math.random()*.8)/DN*Math.PI*2,sp=1.5+Math.random()*1.3,r0=.28+Math.random()*.12;
 dPt.push({x:cx+Math.cos(a)*r0,y:GY+.03+Math.random()*.06,z:Math.sin(a)*r0*.9,vx:Math.cos(a)*sp,vy:.18+Math.random()*.35,vz:Math.sin(a)*sp*.9,age:0,life:.9+Math.random()*.6,s0:.3+Math.random()*.2,s1:.8+Math.random()*.5})}}
function fxStep(t,dt){
 const air=Math.max(0,(P.y-FT*P.sy)-GY),on=ss(.08,.7,FIN.V)*(P.gone?0:1)*(1-ss(.5,1.1,P.dk));
 shadow.visible=false;
 if(shadow.visible){const r=1.05+air*.28;shadow.material.opacity=.2*on/(1+air*1.4);shadow.scale.set(r*1.7,r*1.05,1);shadow.position.x=hero.position.x}
 let any=false;
 for(let i=0;i<DN;i++){const p=dPt[i];if(!p){dAl[i]=0;continue}
  p.age+=dt;const u=p.age/p.life;if(u>=1){dPt[i]=null;dAl[i]=0;continue}
  const dr=Math.exp(-2.4*dt);p.vx*=dr;p.vz*=dr;p.vy-=.5*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y=Math.max(GY+.02,p.y+p.vy*dt);
  dPos[i*3]=p.x;dPos[i*3+1]=p.y;dPos[i*3+2]=p.z;dSz[i]=p.s0+(p.s1-p.s0)*Math.sqrt(u);dAl[i]=.14*ss(0,.08,u)*(1-ss(.25,1,u));any=true}
 dust3.visible=any;
 if(any){dMat.uniforms.sc.value=U.res.value.y/.6306;dGeo.attributes.position.needsUpdate=dGeo.attributes.aS.needsUpdate=dGeo.attributes.aA.needsUpdate=true}}
/* hover while the cards turn, then gravity: fall -> squash/dust -> short pause -> turn + walk -> fade */
const hoverY=t=>LEVY*ss(.15,1.7,FIN.V)+Math.sin(t*1.1)*.1+P.rs;
function finaleStep(t,dt){
 if(FIN.F>=0&&P.gone)return;
 if(FIN.F<0){
  if(P.mat<1)P.mat=Math.min(1,P.mat+dt/1.1);{const m=P.mat,e=m*m*(3-2*m);P.dk=1.15*(1-e);U.dk.value=P.dk;U.hk.value=1-ss(.4,1,m)}
  if(FIN.fAt>0&&t>=FIN.fAt&&FIN.ph==='locked'){FIN.F=0;P.mode='fall';P.y=hero.position.y;P.vy=0;/* start falling from where the model actually is (no jump up) */P.q=0;P.qv=0;P.x=0}
  else{P.y=hoverY(t);P.sy=1;P.sxz=1;P.turn=0;WK.amp=0;WK.ao=0;return}
 }
 FIN.F+=dt;const F=FIN.F;
 if(P.mode==='fall'){
  P.vy-=GRAV*dt;P.y+=P.vy*dt;const sp=Math.min(1,Math.max(0,-P.vy)/5);P.sy=1+.03*sp;P.sxz=1-.015*sp;
  WK.ao=.42*Math.min(1,Math.max(0,-P.vy+.2)/3);
  if(P.y-FT*P.sy*MB<=GY){const vi=Math.max(1,-P.vy);P.mode='land';P.tL=F;P.qv=Math.min(6,vi)*.34;P.q=0;spawnDust(P.x+sx*.08)}
 }
 if(P.mode==='land'){
  const W2=14,Z=.34;P.qv+=(-W2*W2*P.q-2*Z*W2*P.qv)*dt;P.q+=P.qv*dt;P.sy=1-P.q;P.sxz=1+P.q*.5;P.y=GY+FT*P.sy*MB;
  WK.ao+=(0-WK.ao)*(1-Math.exp(-dt*7));
  const tt=F-P.tL;
  /* short pause -> turns into a blue hologram -> breaks into particles that scatter and vanish */
  U.hk.value=ss(.4,1.0,tt);
  const d=Math.max(0,Math.min(1,(tt-.85)/2.8));P.dk=1.15*d*d*(3-2*d);U.dk.value=P.dk;
  if(P.dk>=.8&&FIN.ph==='locked')openWork();   /* Work starts opening while the last particles vanish */
  if(P.dk>=1.15){P.gone=true;FIN.fin=true;dPt=[]}
 }
}
function openWork(){FIN.ph='opening';FIN.pend=false;FIN.o={t0:nowS(),y0:scrollY,y1:FIN.absTop+10*SC*innerHeight,dur:1.55}}
function skipTo(){FIN.ph='done';FIN.step=ROT_STEPS+1;FIN.V=ROT_STEPS*STEP_V;FIN.vv=0;FIN.Vt=ROT_STEPS*STEP_V+.5;FIN.run=false;FIN.F=999;FIN.fin=true;FIN.pend=false;P.mode='land';P.gone=true;P.op=0}
function resetFinale(){FIN.ph='free';FIN.step=0;FIN.F=-1;FIN.fAt=-1;FIN.fin=false;FIN.pend=false;P.mode='hover';P.gone=false;P.mat=0;P.x=0;P.q=0;P.qv=0;P.tL=-1;P.ph=0;P.wv=0;P.turn=0;WK.amp=0;WK.ao=0;dPt=[];
 /* keep the card orbit continuous: the turns already done stay in the offset, the model restarts its own turn from 0 */
 FIN.vb+=FIN.V;FIN.V=0;FIN.vv=0;FIN.Vt=0;FIN.run=false}
function startV(to,dur){FIN.from=FIN.V;FIN.to=to;FIN.t0=nowS();FIN.dur=dur;FIN.run=true}
function interact(dir){
 if(FIN.ph!=='locked'||FIN.F>=0||FIN.run)return;
 if(dir>0){
  if(FIN.step===0){FIN.step=1;startV(1,2.4)}
  else if(FIN.step===1){FIN.step=2;startV(2,2.4)}
  else if(FIN.step===2){FIN.step=3;FIN.fAt=nowS()}
 }else if(FIN.step>=1){FIN.step--;startV(FIN.step,2)}
}
/* input: wheel / touch / keys are intercepted only while the stage is locked.
   ONE scroll gesture = ONE step: steps 1..ROT_STEPS each spin the model + cards once; the next gesture starts the finale and opens Work. */
const upKeys=['ArrowUp','PageUp','Home'],dnKeys=['ArrowDown','PageDown','End',' '],STEP_COOL=700;
let tY=null,tAcc=0,tDone=false,wLast=0,wDone=false,stepUntil=0;
const atStart=()=>FIN.step===0&&FIN.F<0;
function gate(dir){
 if(FIN.ph!=='locked'||FIN.F>=0)return;
 const now=performance.now();if(now<stepUntil)return;
 if(dir>0){
  if(FIN.step<ROT_STEPS){FIN.step++;FIN.Vt=FIN.step*STEP_V;stepUntil=now+STEP_COOL}
  else if(FIN.fAt<0){FIN.step=ROT_STEPS+1;FIN.Vt=ROT_STEPS*STEP_V;FIN.fAt=nowS();stepUntil=now+STEP_COOL}
 }else if(FIN.step>0){FIN.step--;FIN.Vt=FIN.step*STEP_V;stepUntil=now+STEP_COOL}
}
const pjOpen=()=>!!document.querySelector('#pj.on');
addEventListener('wheel',e=>{if(e.ctrlKey||pjOpen())return;
 if(FIN.ph==='opening'){e.preventDefault();return}
 if(FIN.ph!=='locked')return;
 const dy=e.deltaMode===1?e.deltaY*32:e.deltaY,now=performance.now();
 if(now-wLast>180)wDone=false;wLast=now;
 if(dy<0&&atStart()){FIN.ph='free';return}
 e.preventDefault();
 if(!wDone&&Math.abs(dy)>=4){wDone=true;gate(dy>0?1:-1)}},{passive:false});
addEventListener('touchstart',e=>{tY=e.touches[0].clientY;tAcc=0;tDone=false},{passive:true});
addEventListener('touchend',()=>{tY=null},{passive:true});
addEventListener('touchmove',e=>{
 if(pjOpen())return;
 if(FIN.ph==='opening'){if(e.cancelable)e.preventDefault();return}
 if(FIN.ph!=='locked'||tY===null)return;const y=e.touches[0].clientY,d=tY-y;tY=y;tAcc+=d;
 if(tAcc<-14&&atStart()&&!tDone){FIN.ph='free';return}
 if(e.cancelable)e.preventDefault();
 if(!tDone&&Math.abs(tAcc)>=28){tDone=true;gate(tAcc>0?1:-1)}},{passive:false});
addEventListener('keydown',e=>{
 const k=e.key;if(pjOpen()||!upKeys.includes(k)&&!dnKeys.includes(k))return;
 if(e.target&&/input|textarea|select/i.test(e.target.tagName))return;
 if(FIN.ph!=='locked')return;
 const up=upKeys.includes(k)||(k===' '&&e.shiftKey);
 if(up){if(atStart()){FIN.ph='free'}else{e.preventDefault();if(!e.repeat)gate(-1)}}
 else{e.preventDefault();if(!e.repeat)gate(1)}});
addEventListener('scroll',()=>{
 if(FIN.ph!=='free'&&FIN.ph!=='locked')return;
 if(FIN.ph==='free'){const r=track.getBoundingClientRect();FIN.absTop=r.top+scrollY;FIN.lockY=FIN.absTop+(HOLD-.5)*SC*innerHeight}
 if(scrollY>=FIN.lockY-.5){FIN.ph='locked';if(scrollY>FIN.lockY+.5)scrollTo({top:FIN.lockY,behavior:'instant'})}},{passive:true});
/* nav links that jump past the stage skip the gate */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||FIN.ph==='done')return;
 const id=a.getAttribute('href').slice(1),el=id&&document.getElementById(id);if(!el)return;
 const r=track.getBoundingClientRect();FIN.absTop=r.top+scrollY;FIN.lockY=FIN.absTop+(HOLD-.5)*SC*innerHeight;
 if(el.getBoundingClientRect().top+scrollY>FIN.lockY+2)skipTo()},true);

let RL=0,S=0,S1=0,first=true,domOp=-1,Sg=null,rigN=0,rigEvery=MOB?2:1,rigAvg=0,glowN=0,gvN=0,gvS=0;
R.setAnimationLoop(ms=>{
 const t=ms/1000,dt=Math.min(.05,t-(RL||t));RL=t;
 gvS+=dt;if(++gvN>=45){const av=gvS/gvN;gvN=gvS=0;if(av>.026&&PR>1){PR=Math.max(1,PR-.25);R.setPixelRatio(PR);size()}}
 const tb=track.getBoundingClientRect(),vh=innerHeight;
 FIN.absTop=tb.top+scrollY;FIN.lockY=FIN.absTop+(HOLD-.5)*SC*vh;
 if(tb.bottom<-60||tb.top>vh+60)return;
 const sI=.5+(-tb.top)/(vh*SC);
 if(first&&sI>HOLD+.25)skipTo();
 if(FIN.ph==='free'&&scrollY>=FIN.lockY-.5&&!first)FIN.ph='locked';
 if(FIN.ph==='done'&&sI<HOLD-.06)resetFinale();
 if(FIN.ph==='locked'&&scrollY<FIN.lockY-40){if(FIN.step===0&&FIN.F<0)FIN.ph='free';else scrollTo({top:FIN.lockY,behavior:'instant'})}
 const sT=FIN.ph==='locked'?HOLD:sI;if(first){S=S1=sT;first=false}
 const ek=1-Math.exp(-dt*12);S1+=(sT-S1)*ek;S+=(S1-S)*ek;
 /* timeline pauses at HOLD for EXTRA screens while the model and cards keep turning */
 if(FIN.ph==='locked'||FIN.ph==='free'){{const tg=Math.min(FIN.Vt,ROT_STEPS*STEP_V),om=3.6;FIN.vv=FIN.vv||0;FIN.vv+=(om*om*(tg-FIN.V)-2*om*FIN.vv)*dt;FIN.V+=FIN.vv*dt}}
 if(FIN.ph==='opening'){const o=FIN.o,u=Math.max(0,Math.min(1,(t-o.t0)/o.dur)),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;scrollTo({top:o.y0+(o.y1-o.y0)*e,behavior:'instant'});if(u>=1)FIN.ph='done'}
 Sg=Sg===null?Math.max(0,S):Sg+(Math.max(0,S)-Sg)*(1-Math.exp(-dt*4));
 const raw=Math.max(0,S),V=FIN.V,s=FIN.ph==='locked'?Math.min(raw,HOLD):raw,rawO=Sg+OFFS*(FIN.vb+V)/(2*STEP_V),turn=V;
 const lampOn=sm(.05,.5,s),reveal=sm(.3,1.7,s),pa=sm(.2,1.7,s);
 const skA=sm(1.75,2.5,s)*(1-sm(6.85,7.6,s)),uiA=sm(2,2.6,s)*(1-sm(6.8,7.3,s));
 const w=sm(7.7,8.8,s),c0=sm(7.7,7.8,s),L=sm(9.5,10.4,s),dis=0,gf=sm(9.5,10.4,s),hf=sm(10.15,10.45,s);
 Lg=L;window.__w=w;
  /* the model climbs steadily while you scroll (it settles back onto the skills ring, then keeps climbing) */
  P.rs=0;/* no climbing while scrolling: the model stays put */
  MB=1+((SK.mob?MOBK:1)-1)*sm(7.2,8.2,s);
  finaleStep(t,dt);
 {const ke=1-Math.exp(-dt*5);sx+=(mx-sx)*ke;sy+=(my-sy)*ke}
 /* drag spin: eased while dragging, then momentum glides ~1.5s with ease-out */
 if(last!==null){const p0=spin;spin+=(spinT-spin)*(1-Math.exp(-dt*14));spinV+=((spin-p0)/Math.max(dt,.004)-spinV)*(1-Math.exp(-dt*10));spinV=Math.max(-2.4,Math.min(2.4,spinV))}
 else{spin+=spinV*dt;spinV*=Math.exp(-dt*5);if(Math.abs(spinV)<.0005)spinV=0;spinT=spin}
 const camZ=CZ*(1-.04*sm(.3,2,s)*(1-L));
 cam.position.set(sx*.3*(1-L),-sy*.2*(1-L),camZ);cam.lookAt(0,0,0);
 FXG.position.set(-sx*.35+SK.wx*skA,sy*.22+SK.wy*skA,0);FXG.rotation.y=sx*.06;
 U.time.value=t;U.lamp.value=lampOn;U.reveal.value=reveal;U.pa.value=pa;U.wipe.value=-.12+w*1.27;U.dis.value=dis;U.gf.value=gf;
 holos.forEach(h=>{if(h){h.visible=w<1;h.parent.material.visible=w>0}});
 hero.visible=reveal>.002&&!P.gone;
 const b=lampOn*(1-sm(7.6,8.3,s));BU.b.value=b*(.9+.1*Math.sin(t*6));BU.n.value=sm(.05,1.8,s);
 {const hfv=Math.min(1.05,Math.max(0,reveal*1.45-.15)),lv=sm(1.7,2.3,s);BU.ry.value=(-1.7+hfv*3.4+P.rs)*(1-lv)+.2*lv}
 /* model: reveal -> shrink left + slow turn (skills) -> back to centre -> cards -> dissolve */
 const RRV=(q,tn)=>.3*sm(.3,1.7,q)+2.15*sm(2,6.7,q)+.05*sm(6.8,7.6,q)+.12*sm(7.7,9.4,q)+.08*sm(9.4,10.5,q)+tn;
 const sg=FIN.F>=0?HOLD:(FIN.ph==='locked'?Math.min(Sg,HOLD):Sg),rrv=RRV(sg,turn);
 /* the two interaction turns end exactly facing the camera, so the drop starts from a clean pose */
 const dY=wrapA((CAL.T0+Math.PI/2)-(-Math.PI/2+RRV(HOLD,ROT_STEPS*STEP_V)*Math.PI)),lk=ss(.4,2,V),spE=spin*(1-ss(1.2,2,V));
 P.gk+=((P.mode==='land'||P.gone?1:0)-P.gk)*(1-Math.exp(-dt*6));
 const gk=P.gk,scl=(1+(SK.sc-1)*skA)*MB;
 hero.scale.set(scl*P.sxz,scl*P.sy,scl*P.sxz);
 hero.rotation.set((sy*.11+Math.sin(t*.7)*.02)*(1-gk)+.045*WK.amp*CAL.s,spE-Math.PI/2+rrv*Math.PI+Math.sin(t*.27)*.09*(1-gk)+sx*.34*(1-gk)*(1-.65*lk)+dY*lk+(Math.PI/2)*P.turn,Math.sin(t*.5)*.045*(1-gk)+Math.sin(P.ph)*.014*WK.amp);
 const fz=1-sm(7.4,8.2,s),FIXY=.05;/* from the cards phase on the model holds one fixed spot */
 hero.position.set(sx*.14*(1-gk)+Math.sin(t*.35)*.05*(1-gk)*fz+SK.wx*skA+P.x+(P.mode==='hover'?.03*Math.sin(t*.5)*fz:0),(P.mode==='hover'?P.y*fz+FIXY*(1-fz):P.y)+(P.mode==='hover'?.09*Math.sin(t*.6)*fz:0)+SK.wy*skA+.035*WK.amp*Math.cos(2*P.ph),0);
 fxStep(t,dt);
 U.hy.value=hero.position.y;if(BURST)BURST.visible=U.dk.value>.001;hero.updateMatrixWorld(true);cam.updateMatrixWorld(true);
 if(hero.visible){const tot=hero.rotation.y-Math.PI/2-CAL.T0,ps=Math.atan2(Math.sin(tot),Math.cos(tot)),fc=(1-sm(1.35,2.3,Math.abs(ps)))*(1-P.turn);
  /* look from the head's on-screen position toward the cursor */
  vT.set(0,1.35,0);hero.localToWorld(vT);vT.project(cam);
  const away=mx===0&&my===0,dx=away?0:Math.max(-1.4,Math.min(1.4,(mx-vT.x)*cam.aspect*.62)),dy=away?0:Math.max(-1.2,Math.min(1.2,(my+vT.y)*.9));
   const soft=(x,m)=>m*Math.tanh(x/m),ty=soft(dx*.95-ps*.25,.85)*fc,tp=soft(dy*.55,.42)*fc,k=1-Math.exp(-dt*6);
   hx1+=(ty-hx1)*k;hx2+=(hx1-hx2)*k;hy1+=(tp-hy1)*k;hy2+=(hy1-hy2)*k;
   if(++rigN>=rigEvery){rigN=0;const r0=performance.now();animateRig(t,sm(.4,1.5,s)*(1-.55*WK.amp),hx2,hy2,hx2*.32);rigAvg=rigAvg*.85+(performance.now()-r0)*.15;rigEvery=rigAvg>9?4:rigAvg>5?3:rigAvg>2.2?2:1}}
 vT.set(0,1.7,0);hero.localToWorld(vT);vT.project(cam);vB.set(0,-1.7,0);hero.localToWorld(vB);vB.project(cam);
 U.dyT.value=vT.y*.5+.5;U.dyB.value=vB.y*.5+.5;
 /* skills dial */
 /* cubes: fully lit and blinking until the model starts to reveal, then as before */
 {const bo=1-sm(.3,.9,s);CB.draw(t,Math.max(bo,lampOn*(1-sm(7.4,8.2,s))),SK.mob,sm(1.2,2.8,s)*(1-sm(6.8,7.3,s)),SK.cx,SK.cy,SK.mr,bo)
  /* keep them below the role line: the stage overlaps the bottom of the hero */
  const cb=$('#cb3'),des=$('.hero .des'),lim=bo>.01&&des?Math.max(0,des.getBoundingClientRect().bottom-stage.getBoundingClientRect().top)*bo:0;
  cb.style.background='rgba(0,0,0,'+(1-bo).toFixed(3)+')';
  const mk=bo>.01&&des?'linear-gradient(to bottom,transparent '+(lim+40*bo).toFixed(0)+'px,rgba(0,0,0,.2) '+(lim+130*bo).toFixed(0)+'px,rgba(0,0,0,.55) '+(lim+230*bo).toFixed(0)+'px,#000 '+(lim+340*bo).toFixed(0)+'px)':'none';cb.style.webkitMaskImage=cb.style.maskImage=mk}
 skl.style.opacity=uiA.toFixed(3);skl.style.visibility=uiA>.01?'visible':'hidden';
 {const tg=Math.min(NS-1,Math.max(0,(s-2.5)/.85)),i0=Math.floor(tg),f=tg-i0,x=Math.min(1,Math.max(0,(f-.35)/.3)),e2=x*x*(3-2*x);
  const tgt=Math.min(NS-1,i0+e2);cur+=(tgt-cur)*(1-Math.exp(-dt*14));if(uiA>.01)drawDial();skxTick(uiA)}
 /* cards: floating gallery wall, neeche se upar */
 U.mp.value.set(sx,-sy);U.cell.value=200*U.res.value.y/H;
 {const N=portfolioItems.length,TH=Math.tan(17.5*Math.PI/180),upp=2*(camZ-.5)*TH/H,sr=stage.getBoundingClientRect(),mob=W<=820;
  {const nr=nv.getBoundingClientRect(),kk=U.res.value.y/H,navB=Math.max(0,nr.bottom-sr.top);SFZ.value.set((H-navB)*kk,H*.075*kk,H*.07*kk,W*.035*kk)}
  const halfW=(camZ-.5)*TH*cam.aspect,halfH=(camZ-.5)*TH,sc=mob?1.0:.88,show=c0>0&&hf<1;
  if(show&&L<.02){RAY.setFromCamera(PT.set((cpx-sr.left)/W*2-1,-(cpy-sr.top)/H*2+1),cam);const h=RAY.intersectObjects(cards.filter(m=>m.visible&&m.userData.op>.55))[0];hov=h?h.object:null}else hov=null;
  c.style.cursor=hov?'pointer':'';
  {const hl=window.__hvl||(window.__hvl=document.createElement('div'));if(!hl.parentNode){hl.textContent='VIEW WORK';hl.style.cssText='position:fixed;left:0;top:0;z-index:30;pointer-events:none;font:500 9px/1 Inter,system-ui,sans-serif;letter-spacing:.06em;color:#fff;background:#111;padding:5px 7px;border-radius:3px;opacity:0;transition:opacity .2s;white-space:nowrap';document.body.appendChild(hl)}
   hl.style.transform='translate3d('+(cpx+16)+'px,'+(cpy+14)+'px,0)';hl.style.opacity=hov?1:0}
  autoK+=((hov||L>0?0:1)-autoK)*(1-Math.exp(-dt*6));{const sy0=window.scrollY||0,vs=lastSY===null?0:Math.abs(sy0-lastSY)/Math.max(dt,.001)/Math.max(H,1);lastSY=sy0;const tg=Math.min(mob?16:12,vs*(mob?11:8));bst+=(tg-bst)*(1-Math.exp(-dt*(tg>bst?9:2.2)))}
  if(show)auto+=dt*SPEED*(autoK+(hov||L>0?0:bst));
  const goal=(FIN.vb+V)/STEP_V*(N/ROT_STEPS);if(flowS===null){flowS=goal;flowV=0}else{const om=3.4;flowV+=(om*om*(goal-flowS)-2*om*flowV)*dt;flowS+=flowV*dt}
  const flow=PER-.5+auto+flowS,uOf=i=>(((flow-i)%N)+N)%N;
  if(L<=0)land=null;else if(!land)land=cards.map((m,i)=>i).filter(i=>uOf(i)<PER).sort((a,b)=>uOf(b)-uOf(a)).slice(0,CARDS.length);
  hsh.material.opacity*=.85;
  cards.forEach((m,i)=>{const d=m.userData,u=uOf(i),k=land?land.indexOf(i):-1;
   m.visible=show&&(u<PER||k>=0);
   if(d.vid){if(m.visible&&d.vid.paused)d.vid.play().catch(()=>{});else if(!m.visible&&!d.vid.paused)d.vid.pause()}
   if(!m.visible){d.op=0;return}
   /* har card ka apna slot: paas-paas wale cards screen par door rehte hain */
   const j=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,ph=u/PER,idx=i%PER;
   d.hp=Math.max(0,Math.min(1,(d.hp||0)+(m===hov?1:-1)*dt/.8));const he=d.hp<.5?4*d.hp*d.hp*d.hp:1-Math.pow(-2*d.hp+2,3)/2;d.hs=1+.08*he;
   /* Positions: wide ring round the centre, 16 scattered cards, each climbing from the bottom edge to the top edge while it circles once.
      Card VIEW (only this part follows the original scene): the card turns with the ring (ry = a) and wraps round the cylinder (bnd = 1). */
   const a=ph*6.2832*1.8+((idx*7)%PER)/PER*6.2832+.1*Math.sin(t*.3+i*1.7)+spin*.5,z=Math.cos(a);
   const rj=.5+.62*((idx*.618034)%1),jv=Math.abs(Math.sin(i*78.233)*12345.678)%1;
   let px=Math.sin(a)*halfW*(mob?.95:.74)*rj*(.9+.2*j)+(((idx*.7548777)%1)-.5)*halfW*.35+Math.sin(t*.45+i*1.7)*.04,py=(ph-.5)*(halfH*2+1.8)+(jv-.5)*1.1+.08*Math.sin(t*.5+i*1.3),pz=z*(mob?3.1:2.6)+(((idx*.381966)%1)-.5)*1.6+.25*he;
   /* a card only shows once the white wipe has passed its height, so the white area is never empty and cards are already circling */
   const yN=Math.min(1.25,py/halfH*.5+.5),vis=sm(yN-.02,yN+.16,-.12+1.27*w);
   const nx=px/halfW,side=sm(.22,.85,Math.abs(nx));
   /* bottom: springy stretch-in, top: stretch-out and vanish. Scale + fade only, artwork is never warped */
   const tIn=Math.min(1,Math.max(0,(py+halfH+.6)/1.9)),bk=1+2.70158*Math.pow(tIn-1,3)+1.70158*Math.pow(tIn-1,2),tOut=sm(halfH-1.5,halfH+.1,py),Lk=1-L,
    gr=.8+.2*bk,fx=1+(gr*(1+.5*tOut+.4*(1-tIn))-1)*Lk,fy=1+(gr*(1-.38*tOut)*(1-.28*(1-tIn))-1)*Lk;
   let rx=Math.sin(t*.4+i)*.09+(tOut-(1-tIn))*.95*Lk,ry=a-Math.round(a/6.2832)*6.2832+Math.sin(t*.31+i*1.3)*.05,rz=Math.sin(t*.33+i*2)*.07,bnd=1,scx=d.sh[0]*sc*d.hs*fx,scy=d.sh[1]*sc*d.hs*fy,mixw=0,
    opv=c0*vis*(.9+.1*(z+1)/2)*sm(-halfH-.3,-halfH+.55,py)*(1-sm(halfH-.75,halfH+.05,py));
   /* phone: front/back cards pass to the left or right of the model instead of straight through its centre */
   if(mob)px+=((idx%2)*2-1)*halfW*.3*z*z*(1-L);
   /* keep every card inside the screen width (soft clamp, perspective-aware) */
   {const lim=Math.max(.25,(camZ-pz)*TH*cam.aspect*.96-scx*.5),cl=lim*Math.tanh(px/lim);px+=(cl-px)*(1-L)}
   if(k>=0){const r=CARDS[k].el.getBoundingClientRect(),tx=(r.left+r.width/2-W/2)*upp,ty=-(r.top-sr.top+r.height/2-H/2)*upp;
    px+=(tx-px)*L;py+=(ty-py)*L;pz+=(.5-pz)*L;ry*=1-L;rx*=1-L;rz*=1-L;bnd*=1-L;scx+=(r.width*upp-scx)*L;scy+=(r.height*upp-scy)*L;opv+=(1-opv)*L;mixw=sm(.2,.8,L);
    m.material.uniforms.map2.value=faces[k];d.slug=CARDS[k].el.dataset.project||''}
   else{opv*=1-Math.min(1,L*1.6);d.slug=portfolioItems[i].caseStudyUrl||''}
   opv*=1-hf;{const dq=(1-sm(-2.4,.2,pz))*(1-L);opv*=1-(mob?.06:.2)*dq}d.op=opv;m.position.set(px,py,pz);m.rotation.set(rx,ry,rz);m.scale.set(scx,scy,1);
   const un=m.material.uniforms;un.op.value=opv;un.bnd.value=bnd;un.mixw.value=mixw;un.play.value=d.reel?1-mixw:0;un.asp.value.set(scx/scy,1);un.wx.value=scx;un.blr.value=(1-he)*(mob?.034:.045)*(1-sm(-2.6,.25,pz))*(1-L);un.sf.value=1-L;
   if(m===hov){hsh.position.set(px,py-.1,pz-.05);hsh.rotation.copy(m.rotation);hsh.scale.set(scx*1.55,scy*1.55,1);hsh.material.opacity=0}})}
 if(Math.abs(hf-domOp)>.002){domOp=hf;wcs.forEach(el=>{el.style.opacity=hf.toFixed(3);el.style.pointerEvents=hf>.9?'':'none'})}
 stage.style.setProperty('--tf',(8*(1-sm(.3,.9,s)))+'%');
 R.render(scene,cam);
 const o=1-w;glow.style.opacity=o;
 if(o>0&&(glowN=(glowN+1)%(MOB?3:2))===0){const gw=Math.round(innerWidth/(MOB?6:4)),gh=Math.round(innerHeight/(MOB?6:4));if(glow.width!==gw||glow.height!==gh){glow.width=gw;glow.height=gh}const gx=glow.__x||(glow.__x=glow.getContext('2d'));gx.clearRect(0,0,gw,gh);gx.drawImage(c,0,0,gw,gh)}
});
}catch(e){console.error(e);root.classList.remove('js3d');root.classList.add('no3d')}
})();
