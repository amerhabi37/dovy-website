// 3D truck loader. Item sizes are typical estimates in metres: length, height, width.
{
const I={
queen:['Queen bed',2.05,1.55,.45,'Bedroom'],single:['Single bed',1.95,1,.4,'Bedroom'],robe:['Wardrobe',1.2,1.9,.6,'Bedroom'],drawers:['Chest of drawers',1,1,.5,'Bedroom',1],bedside:['Bedside table',.5,.55,.45,'Bedroom',1],
sofa:['Three-seat sofa',2.1,.85,.9,'Living'],arm:['Armchair',.9,.9,.9,'Living'],coffee:['Coffee table',1.1,.45,.6,'Living'],tv:['Television',1.3,.8,.2,'Living'],books:['Bookcase',.8,1.8,.3,'Living'],piano:['Upright piano',1.5,1.25,.6,'Living'],
fridge:['Fridge',.75,1.8,.75,'Kitchen'],washer:['Washing machine',.6,.85,.65,'Kitchen',1],table:['Dining table',1.6,.75,.9,'Kitchen'],chair:['Dining chair',.45,.9,.5,'Kitchen'],
desk:['Desk',1.4,.75,.7,'Office'],ochair:['Office chair',.65,1,.65,'Office'],filing:['Filing cabinet',.62,1.3,.47,'Office',1],
box:['Packed box',.45,.4,.4,'Extras',1],bbq:['Barbecue',1.2,1.1,.6,'Extras'],bike:['Bicycle',1.7,1,.3,'Extras'],plant:['Large pot plant',.45,1.1,.45,'Extras']};
const P={'Studio':{queen:1,sofa:1,tv:1,fridge:1,box:10},'1 bedroom':{queen:1,bedside:2,drawers:1,sofa:1,coffee:1,tv:1,fridge:1,washer:1,table:1,chair:2,box:14},'2 bedroom':{queen:1,single:1,robe:1,drawers:2,bedside:2,sofa:1,arm:1,coffee:1,tv:1,fridge:1,washer:1,table:1,chair:4,box:20},'Office':{desk:4,ochair:4,filing:3,box:16}};
// Light things may ride on top of furniture; heavier things only on solid pieces.
const LIGHT=['box','bedside','chair','coffee','plant'],FLAT=['robe','drawers','bedside','sofa','arm','coffee','books','piano','fridge','washer','table','desk','filing','box'];
const L=4.8,H=2.15,W=2.1,CAP=L*H*W;
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let c={},hist=[],own=false,view=null;
const saved=Dovy.get();if(saved.items&&Object.keys(saved.items).length){c=saved.items;own=true}
const vol=()=>Object.entries(c).reduce((s,[k,n])=>s+n*I[k][1]*I[k][2]*I[k][3],0),num=()=>Object.values(c).reduce((a,b)=>a+b,0);

// Place each item in the first free corner that supports it.
function pack(){
 const list=[];for(const k in c)for(let n=0;n<c[k];n++)list.push(k+'#'+n);
 const s=k=>I[k.split('#')[0]];
 const li=k=>LIGHT.includes(k.split('#')[0])?1:0,by=[t=>t[2]*t[1],t=>t[2]*10+t[1],t=>t[1]*t[3],t=>t[1]*t[2]*t[3]];let win=null;
 for(const f of by){const l=[...list].sort((a,b)=>li(a)-li(b)||f(s(b))-f(s(a)));const r=fill(l,s);if(!win||r.over<win.over)win=r;if(!win.over)break}
 return win}
function fill(list,s){
 const put=[],pts=[[0,0,0]],E=1e-4,out={};let over=0;
 for(const id of list){const t=s(id),kd=id.split('#')[0],light=LIGHT.includes(kd),flat=FLAT.includes(kd);let best=null;
  pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
  for(const p of pts){for(const r of[0,1]){const l=r?t[3]:t[1],w=r?t[1]:t[3],h=t[2];
   if(p[0]+l>L+E||p[1]+h>H+E||p[2]+w>W+E)continue;
   if(put.some(q=>p[0]<q.x+q.l-E&&p[0]+l>q.x+E&&p[1]<q.y+q.h-E&&p[1]+h>q.y+E&&p[2]<q.z+q.w-E&&p[2]+w>q.z+E))continue;
   if(p[1]>E){let a=0;for(const q of put)if(q.top&&(q.solid||light)&&Math.abs(q.y+q.h-p[1])<E)a+=Math.max(0,Math.min(p[0]+l,q.x+q.l)-Math.max(p[0],q.x))*Math.max(0,Math.min(p[2]+w,q.z+q.w)-Math.max(p[2],q.z));if(a<l*w*.6)continue}
   const e=p[0]+l;if(!best||e<best.e-E)best={e,x:p[0],y:p[1],z:p[2],l,w,h,r,top:flat,solid:t[5]}}
  }
  if(best){put.push(best);pts.push([best.x+best.l,best.y,best.z],[best.x,best.y,best.z+best.w],[best.x+best.l,0,0],[best.x,0,best.z+best.w]);if(best.top)pts.push([best.x,best.y+best.h,best.z]);out[id]=best}
  else{out[id]={x:5.7+Math.floor(over/3)*1.35,y:-.95,z:(over%3)*1.25-.4,l:t[1],w:t[3],h:t[2],r:0,over:1};over++}
 }
 return{out,over}}

function draw(){
 const v=vol(),n=num(),r=pack(),pc=Math.min(100,Math.round(v/CAP*100));
 $('count').textContent=n+(n==1?' item':' items');$('vol').textContent=v.toFixed(1)+' m³';$('fill').style.width=pc+'%';
 $('fit').textContent=!n?'Your truck is empty. Tap an item to start loading.':r.over?`${r.over} ${r.over==1?'item does':'items do'}n't fit in this truck. You may need a larger one or a second trip.`:`Everything fits, using about ${pc}% of the space.`;
 $('eg').hidden=own||!n;$('undo').disabled=!hist.length;$('clear').disabled=!n;$('go').disabled=!n;
 document.querySelectorAll('[data-k]').forEach(b=>{const q=c[b.dataset.k]||0;b.querySelector('output').textContent=q;b.querySelector('[data-d="-1"]').disabled=!q;b.classList.toggle('has',!!q)});
 if(own)Dovy.set({items:c,volume:+v.toFixed(1)});
 if(view)view.sync(r.out)}
const snap=()=>{hist.push(JSON.stringify(c));if(hist.length>60)hist.shift();own=true};
const add=(k,d)=>{const q=Math.max(0,Math.min(40,(c[k]||0)+d));if(q==(c[k]||0))return;snap();if(q)c[k]=q;else delete c[k];draw()};

const groups=[...new Set(Object.values(I).map(x=>x[4]))];
$('tabs').innerHTML=groups.map((g,i)=>`<button data-g="${g}" aria-pressed="${!i}">${g}</button>`).join('');
const show=g=>{document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==g));
 $('items').innerHTML=Object.entries(I).filter(x=>x[1][4]==g).map(([k,x])=>`<div class="it" data-k="${k}"><button class="nm" data-d="1">${x[0]}</button><span><button data-d="-1" aria-label="Remove one ${x[0].toLowerCase()}">−</button><output>0</output><button data-d="1" aria-label="Add one ${x[0].toLowerCase()}">+</button></span></div>`).join('');draw()};
$('tabs').onclick=e=>{const b=e.target.closest('[data-g]');if(b)show(b.dataset.g)};
$('items').onclick=e=>{const b=e.target.closest('[data-d]');if(b)add(b.closest('[data-k]').dataset.k,+b.dataset.d)};
$('presets').innerHTML=Object.keys(P).map(p=>`<button data-p="${p}">${p}</button>`).join('');
$('presets').onclick=e=>{const b=e.target.closest('[data-p]');if(b){snap();c={...P[b.dataset.p]};draw()}};
$('clear').onclick=()=>{snap();c={};draw()};$('undo').onclick=()=>{if(hist.length){c=JSON.parse(hist.pop());draw()}};
$('go').onclick=()=>{own=true;draw();const to=()=>location.href='quote.html';if(view&&!calm){$('go').disabled=true;view.leave(to);if($('cv').getBoundingClientRect().top<-120)document.querySelector('.stage').scrollIntoView({behavior:'smooth',block:'start'});setTimeout(to,3200)}else to()};

const pic=new Image();
function scene(){
 const T=THREE,cv=$('cv');const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
 R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,80);
 S.add(new T.HemisphereLight(0xffffff,0x9aa6d6,.62));const sun=new T.DirectionalLight(0xfff4e2,.82);sun.position.set(5,10,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:9,top:7,bottom:-5});sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;S.add(sun);
 const M={},mat=h=>M[h]||(M[h]=new T.MeshStandardMaterial({color:new T.Color(h).convertSRGBToLinear(),roughness:.8}));
 const bx=(g,l,h,w,x,y,z,col)=>{const m=new T.Mesh(new T.BoxGeometry(l,h,w),typeof col=='object'?col:mat(col));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m};
 const cy=(g,r,h,x,y,z,col,ax)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,h,28),mat(col));m.position.set(x,y,z);if(ax=='z')m.rotation.x=Math.PI/2;if(ax=='x')m.rotation.z=Math.PI/2;m.castShadow=m.receiveShadow=true;g.add(m);return m};
 const pad=new T.Mesh(new T.CylinderGeometry(4.5,4.5,.12,72),mat(0x61c4bb));pad.position.set(1.9,-1.02,0);pad.receiveShadow=true;S.add(pad);
 const F=0,tr=new T.Group();S.add(tr);const w0=0xf7f9fc,nv=0x26346d;
 // body: interior runs x 0..L, z -W/2..W/2, floor at y 0
 bx(tr,L+.1,.1,W+.1,L/2,-.05,0,0x8b8f99);bx(tr,.06,H,W+.1,-.03,H/2,0,w0);bx(tr,L,H,.05,L/2,H/2,-W/2-.03,0xe6ebf4);
 for(const x of[.6,1.8,3,4.2])bx(tr,.05,H,.03,x,H/2,-W/2+.012,0xc9d1e0);bx(tr,L,.05,.03,L/2,1.15,-W/2+.012,0x4a5168);
 for(const z of[-W/2-.02,W/2+.02])bx(tr,L+.1,.09,.09,L/2,H+.03,z,w0).castShadow=false;bx(tr,.1,H,.1,L,H/2,-W/2,w0);bx(tr,.1,H,.1,L,H/2,W/2+.02,w0).castShadow=false;bx(tr,.1,.1,W,L,H+.03,0,w0);
 const glass=new T.Mesh(new T.BoxGeometry(L,H,.02),new T.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:.35,transparent:true,opacity:.36,depthWrite:false}));glass.position.set(L/2,H/2,W/2+.03);glass.renderOrder=2;tr.add(glass);
 const sign=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'),w,h);const t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
 const face='Outfit, "Arial Black", sans-serif';
 const skirt=sign(2048,172,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#26346d';x.font='700 124px '+face;x.textBaseline='middle';x.fillText('DOVY REMOVALS',50,h/2+6);x.textAlign='right';x.fillStyle='#e8590c';x.fillText('0404 363 841',w-50,h/2+6)});
 const sk=new T.Mesh(new T.PlaneGeometry(L+.1+F,.41),new T.MeshBasicMaterial({map:skirt}));sk.position.set(L/2-F/2,-.27,W/2+.08);tr.add(sk);bx(tr,L+.1+F,.41,.06,L/2-F/2,-.27,W/2+.04,w0);
 const wall=new T.Mesh(new T.PlaneGeometry(L,H),new T.MeshBasicMaterial({transparent:true,opacity:0,map:sign(1536,688,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);const q=620*pic.width/pic.height;x.drawImage(pic,(w-q)/2,34,q,620)})}));wall.position.set(L/2,H/2,W/2+.09);wall.visible=false;tr.add(wall);
 // see-through logo on the open side: the load stays visible behind it
 const lt=new T.Texture(pic);lt.encoding=T.sRGBEncoding;lt.anisotropy=8;lt.needsUpdate=true;const lh=1.95,mark=new T.Mesh(new T.PlaneGeometry(lh*pic.width/pic.height,lh),new T.MeshBasicMaterial({map:lt,transparent:true,opacity:.8,depthWrite:false}));mark.position.set(L/2,H/2,W/2+.06);mark.renderOrder=3;tr.add(mark);
 const cb0=new T.Group();cb0.position.x=-F;tr.add(cb0);
 // cab
 const cs=new T.Shape();cs.moveTo(-.12,-.55);cs.lineTo(-.12,1.5);cs.quadraticCurveTo(-.15,1.62,-.32,1.62);cs.lineTo(-1.12,1.6);cs.quadraticCurveTo(-1.3,1.56,-1.38,1.35);cs.lineTo(-1.68,.45);cs.lineTo(-1.74,-.5);cs.lineTo(-1.66,-.62);cs.lineTo(-.12,-.62);
 const cg=new T.ExtrudeGeometry(cs,{depth:1.86,bevelSize:.05,bevelThickness:.05,bevelSegments:3});cg.translate(0,0,-.93);const cab=new T.Mesh(cg,mat(w0));cab.castShadow=cab.receiveShadow=true;cb0.add(cab);
 const dk=new T.MeshStandardMaterial({color:0x0b1224,roughness:.25,metalness:.2}),win=new T.Shape();win.moveTo(-.35,.5);win.lineTo(-.35,1.32);win.lineTo(-1.05,1.32);win.lineTo(-1.42,.5);
 for(const z of[.99,-.99]){const g=new T.Mesh(new T.ShapeGeometry(win),dk);g.position.z=z;if(z<0)g.material=dk.clone(),g.material.side=T.BackSide;cb0.add(g)}
 const ws=bx(cb0,.03,.92,1.6,-1.6,.95,0,dk);ws.rotation.z=-.32;bx(cb0,.03,.24,1.1,-1.81,-.1,0,0x3a4256);for(const z of[-.72,.72])bx(cb0,.05,.2,.3,-1.79,-.12,z,0xfff3c4);bx(cb0,.12,.2,1.95,-1.77,-.5,0,nv);bx(cb0,.3,.045,.03,-.55,.22,1,0x9aa3b8);bx(cb0,.07,.42,.16,-1.5,1,1.13,0x2a3042);
 bx(tr,6.2+F,.16,.7,1.7-F/2,-.55,0,0x2a3042);
 const wheels=[];for(const x of[-.95-F,3.55])for(const z of[-.82,.82]){const g=new T.Group();g.position.set(x,-.57,z);cy(g,.41,.3,0,0,0,0x20242e,'z');cy(g,.22,.32,0,0,0,0xd4d9e3,'z');for(let a=0;a<5;a++)cy(g,.03,.34,Math.cos(a*1.257)*.13,Math.sin(a*1.257)*.13,0,0x5a6070,'z');tr.add(g);wheels.push(g)}
 bx(tr,.85,.05,W,L+.5,-.03,0,0x4b5160);for(const z of[-.9,.9])bx(tr,.06,.16,.2,L+.07,-.25,z,0xd22f27);
 // items
 const legs=(g,l,w,h,t,col)=>{for(const x of[-1,1])for(const z of[-1,1])bx(g,t,h,t,x*(l/2-t/2),h/2,z*(w/2-t/2),col)};
 const make={
 queen(g,l,h,w){bx(g,l,h,.26,0,h/2,-w/2+.13,0xf1ece2);for(const y of[.3,.75,1.2])bx(g,l+.002,.02,.264,0,y,-w/2+.13,0xcfc6b5);bx(g,l*.8,1.05,.09,0,.525,w/2-.08,0x9a6a42);bx(g,.06,h+.003,.27,-.4,h/2,-w/2+.13,0x2f7fb8)},
 single(g,l,h,w){bx(g,l,h,.22,0,h/2,-w/2+.11,0xe9eef7);bx(g,l*.95,.85,.08,0,.425,w/2-.08,0xb98955);bx(g,.06,h+.003,.23,.3,h/2,-w/2+.11,0xe8590c)},
 robe(g,l,h,w){bx(g,l,h,w-.04,0,h/2,-.02,0xc99a64);for(const s of[-1,1]){bx(g,l/2-.03,h-.12,.03,s*l/4,h/2+.02,w/2-.02,0xd8ad79);bx(g,.03,.3,.03,s*.07,h/2,w/2+.005,0x4b3a28)}},
 drawers(g,l,h,w){bx(g,l,h,w-.04,0,h/2,-.02,0xf4f4f1);for(const y of[.18,.48,.78]){bx(g,l-.07,.26,.03,0,y+.02,w/2-.02,0xffffff);for(const s of[-1,1])bx(g,.07,.03,.03,s*.24,y+.03,w/2+.003,0x394057)}},
 bedside(g,l,h,w){bx(g,l,h,w-.03,0,h/2,-.015,0xa8774a);bx(g,l-.07,.2,.03,0,h*.7,w/2-.015,0xc0905f);bx(g,.09,.03,.03,0,h*.7,w/2,0x2e2a26)},
 sofa(g,l,h,w){const a=0x2f8f8a,b=0x3ba59f;bx(g,l,.3,w,0,.25,0,a);bx(g,l,h-.1,.24,0,(h-.1)/2+.1,-w/2+.12,a);for(const s of[-1,1]){bx(g,.2,.55,w,s*(l/2-.1),.37,0,a);bx(g,.07,.1,.07,s*(l/2-.12),.05,w/2-.1,0x4b3a28)}for(const x of[-.57,0,.57]){bx(g,.55,.16,.62,x,.48,.1,b);bx(g,.55,.36,.14,x,.7,-w/2+.29,b)}},
 arm(g,l,h,w){const a=0xe08a3c,b=0xee9f55;bx(g,l,.3,w,0,.24,0,a);bx(g,l,h-.1,.22,0,(h-.1)/2+.1,-w/2+.11,a);for(const s of[-1,1])bx(g,.18,.55,w,s*(l/2-.09),.36,0,a);bx(g,.54,.17,.62,0,.47,.08,b)},
 coffee(g,l,h,w){bx(g,l,.06,w,0,h-.03,0,0xb27a45);legs(g,l,w,h-.06,.06,0x6b4526);bx(g,l-.12,.03,w-.12,0,.14,0,0xc99a64)},
 tv(g,l,h){bx(g,l,h-.08,.07,0,h/2+.04,0,0x171b26);bx(g,l-.05,h-.14,.01,0,h/2+.04,.038,0x34436e);bx(g,.5,.08,.19,0,.04,0,0x171b26)},
 books(g,l,h,w){bx(g,l,h,.03,0,h/2,-w/2+.015,0x8d6239);for(const s of[-1,1])bx(g,.04,h,w,s*(l/2-.02),h/2,0,0xa8774a);for(let i=0;i<=4;i++)bx(g,l,.04,w,0,.02+i*(h-.04)/4,0,0xa8774a);const q=[0xd2493f,0x26346d,0x61c4bb,0xf0c04f,0xffffff];for(let i=0;i<4;i++)for(let j=0;j<5;j++)bx(g,.07,.22+(j*7%3)*.04,.17,-.28+j*.09+(i%2)*.18,.16+i*(h-.04)/4,0,q[(i+j)%5])},
 piano(g,l,h,w){const a=0x5b2f1b;bx(g,l,h,.32,0,h/2,-w/2+.16,a);bx(g,l,.12,w,0,.66,0,a);bx(g,l-.14,.03,.2,0,.735,w/2-.14,0xffffff);for(let i=0;i<16;i++)if(i%7!=2&&i%7!=6)bx(g,.035,.03,.11,-.62+i*.083,.76,w/2-.18,0x15161b);for(const s of[-1,1])bx(g,.1,.62,.1,s*(l/2-.06),.31,w/2-.07,a);bx(g,l+.001,.05,.34,0,h-.02,-w/2+.17,0x74402a)},
 fridge(g,l,h,w){bx(g,l,h,w-.05,0,h/2,-.025,0xd9dee6);bx(g,l-.02,1.12,.05,0,.6,w/2-.03,0xeef1f5);bx(g,l-.02,.56,.05,0,1.48,w/2-.03,0xeef1f5);for(const y of[.95,1.35])bx(g,.03,.3,.04,-l/2+.1,y,w/2,0x737c8e)},
 washer(g,l,h,w){bx(g,l,h,w-.03,0,h/2,-.015,0xf6f8fb);cy(g,.2,.03,0,.4,w/2-.02,0x8f99ad,'z');cy(g,.155,.04,0,.4,w/2-.018,0x2a3654,'z');bx(g,l-.08,.1,.02,0,h-.1,w/2-.025,0xd5dbe6)},
 table(g,l,h,w){bx(g,l,.07,w,0,h-.035,0,0x9c6236);legs(g,l-.08,w-.08,h-.07,.08,0x7b4a27)},
 chair(g,l,h,w){bx(g,l,.05,w-.04,0,.46,0,0x26346d);legs(g,l,w-.04,.45,.045,0xb98955);for(const s of[-1,1])bx(g,.04,.45,.04,s*(l/2-.02),.68,-w/2+.04,0xb98955);bx(g,l,.2,.04,0,h-.12,-w/2+.04,0x26346d)},
 desk(g,l,h,w){bx(g,l,.05,w,0,h-.025,0,0xe2c79c);bx(g,.42,h-.05,w-.06,l/2-.22,(h-.05)/2,0,0xf4f4f1);for(const y of[.16,.37,.58])bx(g,.36,.17,.02,l/2-.22,y,w/2-.025,0xffffff);for(const z of[-1,1])bx(g,.05,h-.05,.05,-l/2+.04,(h-.05)/2,z*(w/2-.05),0x394057)},
 ochair(g,l,h){bx(g,.5,.09,.5,0,.5,0,0x394057);bx(g,.46,.5,.08,0,.75,-.22,0x4a5480);cy(g,.035,.4,0,.26,0,0x9aa3b8);bx(g,l-.05,.05,.07,0,.08,0,0x20242e);bx(g,.07,.05,l-.05,0,.08,0,0x20242e)},
 filing(g,l,h,w){bx(g,l,h,w-.03,0,h/2,-.015,0x9aa6ba);for(let i=0;i<4;i++){bx(g,l-.05,.28,.03,0,.17+i*.32,w/2-.015,0xb4bfd0);bx(g,.16,.03,.03,0,.22+i*.32,w/2+.003,0x394057)}},
 box(g,l,h,w){bx(g,l-.015,h-.01,w-.015,0,h/2,0,0xcf9d63);bx(g,l-.01,.012,.07,0,h-.005,0,0xead2a8);for(const s of[-1,1])bx(g,.012,.13,.07,s*(l/2-.006),h-.07,0,0xead2a8);bx(g,.13,.1,.008,.1,.14,w/2-.006,0x26346d)},
 bbq(g,l,h,w){bx(g,.75,.6,w-.1,0,.36,0,0x2a3042);const m=cy(g,.27,.75,0,.76,0,0x394057,'x');bx(g,.6,.03,.03,0,.84,w/2-.03,0xd4d9e3);for(const s of[-1,1])bx(g,.22,.04,w-.12,s*.48,.68,0,0x9aa3b8);for(const s of[-1,1])cy(g,.08,.06,s*.32,.08,w/2-.08,0x15161b,'z')},
 bike(g){for(const x of[-.52,.52]){const t=new T.Mesh(new T.TorusGeometry(.31,.028,8,32),mat(0x20242e));t.position.set(x,.34,0);t.castShadow=true;g.add(t)}const bar=(a,b,q,d,col=0xe8590c)=>{const m=cy(g,.022,Math.hypot(q-a,d-b),(a+q)/2,(b+d)/2,0,col);m.rotation.z=Math.atan2(a-q,d-b)};bar(-.52,.34,-.18,.74);bar(-.52,.34,-.05,.34);bar(-.05,.34,-.2,.8);bar(-.05,.34,.38,.74);bar(-.18,.74,.38,.74);bar(.52,.34,.36,.92);bx(g,.24,.05,.1,-.2,.84,0,0x20242e);bx(g,.05,.04,.28,.36,.94,0,0x20242e)},
 plant(g){cy(g,.18,.32,0,.16,0,0xc56a43);for(let i=0;i<9;i++){const m=new T.Mesh(new T.SphereGeometry(.15,10,8),mat(i%2?0x3f8f52:0x57a967));m.scale.set(.55,1.5,.55);const a=i*2.4;m.position.set(Math.cos(a)*.1,.52+i*.045,Math.sin(a)*.1);m.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);m.castShadow=true;g.add(m)}}};
 const live={};let yaw=.62,pitch=.34,ty=yaw,tp=pitch,run=0,vis=true,go=0,cb=null,first=true;
 const aim=()=>{const a=cam.aspect,d=innerWidth<=1080?(a<1.25?14.2:12.6):a<1.25?17.5:a<1.6?15.6:14.6;cam.position.set(1.75+Math.sin(yaw)*Math.cos(pitch)*d,.6+Math.sin(pitch)*d,Math.cos(yaw)*Math.cos(pitch)*d);cam.lookAt(1.75,innerWidth>1080?1.55:-.35,0)};
 const kick=()=>{if(!run&&vis){last=performance.now();run=requestAnimationFrame(tick)}};let last=0;
 function tick(t){const dt=Math.min(.05,(t-last)/1000);last=t;let busy=false;
  yaw+=(ty-yaw)*Math.min(1,dt*10);pitch+=(tp-pitch)*Math.min(1,dt*10);if(Math.abs(ty-yaw)+Math.abs(tp-pitch)>.001)busy=true;
  for(const id in live){const o=live[id];if(o.wait>0){o.wait-=dt;busy=true;continue}o.g.visible=true;
   const k=calm?1:Math.min(1,dt*7);const p=o.g.position,q=o.t;p.x+=(q.x-p.x)*k;p.z+=(q.z-p.z)*k;const far=Math.hypot(q.x-p.x,q.z-p.z);const yy=q.y+Math.min(1.1,far*.55);p.y+=(yy-p.y)*(calm?1:Math.min(1,dt*9));
   o.g.rotation.y+=(o.r-o.g.rotation.y)*k;if(far+Math.abs(yy-p.y)+Math.abs(o.r-o.g.rotation.y)>.003)busy=true;else{p.set(q.x,q.y,q.z);o.g.rotation.y=o.r;if(o.die){tr.remove(o.g);S.remove(o.g);delete live[id]}}}
  if(go){go+=dt;busy=true;wall.visible=true;mark.visible=false;wall.material.opacity=Math.min(1,go/.5);if(go>.75){const u=go-.75;tr.position.x=-6*u*u;wheels.forEach(w=>w.rotation.z=12*u*u)}if(go>2.15){cb();go=0;busy=false}}
  aim();R.render(S,cam);run=0;if(busy)kick()}
 const size=()=>{const b=cv.parentNode.getBoundingClientRect();R.setSize(b.width,b.height,false);cam.aspect=b.width/b.height;cam.updateProjectionMatrix();kick()};
 const ro=new ResizeObserver(size);ro.observe(cv.parentNode);const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()});io.observe(cv);
 let dr=null;cv.onpointerdown=e=>{dr={x:e.clientX,y:e.clientY,a:ty,b:tp,m:0};cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!dr)return;const x=e.clientX-dr.x,y=e.clientY-dr.y;dr.m=Math.max(dr.m,Math.abs(x)+Math.abs(y));ty=Math.max(-.5,Math.min(1.5,dr.a-x*.008));tp=Math.max(.08,Math.min(1.15,dr.b+y*.006));kick()};
 cv.onpointerup=e=>{if(dr&&dr.m<6){const b=cv.getBoundingClientRect(),r=new T.Raycaster();r.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);const h=r.intersectObjects(Object.values(live).filter(o=>!o.die).map(o=>o.g),true)[0];if(h){let g=h.object;while(!g.userData.k)g=g.parent;add(g.userData.k,-1)}}dr=null};cv.onpointercancel=()=>dr=null;
 cv.onkeydown=e=>{const k={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(k){e.preventDefault();ty=Math.max(-.5,Math.min(1.5,ty+k[0]));tp=Math.max(.08,Math.min(1.15,tp+k[1]));kick()}};
 view={sync(out){let n=0;
  for(const id in live)if(!out[id]&&!live[id].die){live[id].die=1;live[id].wait=0;live[id].t={x:9.5,y:-.6,z:2.5}}
  for(const id in out){const q=out[id],k=id.split('#')[0];let o=live[id];if(o&&o.die){tr.remove(o.g);o=null}
   if(!o){const g=new T.Group();make[k](g,I[k][1],I[k][2],I[k][3]);g.userData.k=k;tr.add(g);g.position.set(calm?q.x+q.l/2:7.6,-.5,calm?0:.6);g.visible=false;o=live[id]={g,wait:calm?0:(first?.5:0)+n++*(first?.09:.05)}}
   o.t={x:q.x+q.l/2,y:q.y,z:q.over?q.z:q.z+q.w/2-W/2};o.r=q.r?Math.PI/2:0}
  first=false;kick()},
 leave(f){cb=f;go=.001;ty=.35;tp=.2;kick()}};
 window.dovyReady=()=>!run;
}
if(!own)c={...P['1 bedroom']};
const start=async()=>{pic.src='logo.webp';try{await pic.decode()}catch(e){}try{scene()}catch(e){document.querySelector('.stage').classList.add('flat')}show(groups[0])};
(document.fonts&&document.fonts.load?Promise.race([document.fonts.load('700 40px Outfit'),new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(start,start);
}
