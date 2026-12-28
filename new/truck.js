// 3D truck loader. Item sizes are typical estimates in metres: length, height, width.
{
const I={
queen:['Queen bed',2.05,1.55,.45,'Bedroom'],king:['King bed',2.05,1.85,.45,'Bedroom'],dbl:['Double bed',1.9,1.4,.45,'Bedroom'],single:['Single bed',1.95,1,.4,'Bedroom'],bunk:['Bunk bed',2,1.65,.95,'Bedroom'],cot:['Cot',1.3,1,.7,'Bedroom'],matt:['Mattress only',2.03,1.53,.28,'Bedroom'],robe:['Wardrobe',1.2,1.9,.6,'Bedroom'],robe3:['Large wardrobe',1.8,2.05,.6,'Bedroom'],drawers:['Chest of drawers',1,1,.5,'Bedroom',1],tall:['Tallboy',.8,1.3,.45,'Bedroom',1],bedside:['Bedside table',.5,.55,.45,'Bedroom',1],vanity:['Dressing table',1.1,1.4,.45,'Bedroom'],mirror:['Large mirror',.8,1.7,.1,'Bedroom'],
sofa:['Three-seat sofa',2.1,.85,.9,'Living'],sofa2:['Two-seat sofa',1.55,.85,.9,'Living'],corner:['Corner lounge',2.6,.85,1.6,'Living'],recl:['Recliner',.95,1.05,.95,'Living'],arm:['Armchair',.9,.9,.9,'Living'],otto:['Ottoman',.7,.42,.7,'Living',1],coffee:['Coffee table',1.1,.45,.6,'Living'],side:['Side table',.45,.55,.45,'Living'],tv:['Television',1.3,.8,.2,'Living'],tvu:['TV unit',1.7,.5,.42,'Living',1],books:['Bookcase',.8,1.8,.3,'Living'],disp:['Display cabinet',.9,1.85,.4,'Living'],lamp:['Floor lamp',.4,1.6,.4,'Living'],rug:['Rolled rug',2,.25,.25,'Living',1],art:['Framed picture',1,.75,.08,'Living'],clock:['Grandfather clock',.5,1.95,.35,'Living'],tank:['Fish tank (empty)',1,.55,.4,'Living'],
fridge:['Fridge',.75,1.8,.75,'Kitchen'],fridge2:['Double-door fridge',.92,1.8,.75,'Kitchen'],barf:['Bar fridge',.5,.85,.52,'Kitchen',1],freez:['Chest freezer',1.1,.87,.65,'Kitchen',1],washer:['Washing machine',.6,.85,.65,'Kitchen',1],dryer:['Clothes dryer',.6,.85,.6,'Kitchen',1],dish:['Dishwasher',.6,.85,.6,'Kitchen',1],oven:['Oven',.6,.9,.6,'Kitchen',1],micro:['Microwave',.52,.3,.42,'Kitchen',1],pantry:['Pantry cupboard',.8,1.9,.5,'Kitchen'],buffet:['Sideboard',1.6,.85,.45,'Kitchen',1],table:['Dining table',1.6,.75,.9,'Kitchen'],table8:['Large dining table',2.2,.76,1,'Kitchen'],chair:['Dining chair',.45,.9,.5,'Kitchen'],stool:['Bar stool',.4,.75,.4,'Kitchen'],highc:['High chair',.55,1,.55,'Kitchen'],
desk:['Desk',1.4,.75,.7,'Office'],stand:['Standing desk',1.5,.75,.75,'Office'],board:['Boardroom table',2.4,.75,1.1,'Office'],recep:['Reception desk',1.8,1.1,.8,'Office'],ochair:['Office chair',.65,1,.65,'Office'],filing:['Filing cabinet',.62,1.3,.47,'Office',1],cupb:['Storage cupboard',.9,1.8,.45,'Office'],shelf:['Metal shelving',.9,1.8,.45,'Office'],copier:['Photocopier',.65,1.15,.7,'Office'],mon:['Computer and monitor',.6,.5,.25,'Office'],wboard:['Whiteboard',1.5,1,.08,'Office'],rack:['Server rack',.6,2,.8,'Office'],safe:['Safe',.55,.75,.55,'Office',1],
bbq:['Barbecue',1.2,1.1,.6,'Outdoor'],otable:['Outdoor table',1.6,.74,.9,'Outdoor'],ochr:['Outdoor chair',.6,.85,.6,'Outdoor'],olounge:['Outdoor lounge',1.9,.75,.8,'Outdoor'],umb:['Garden umbrella',2.2,.2,.2,'Outdoor'],plant:['Large pot plant',.45,1.1,.45,'Outdoor'],mower:['Lawn mower',1.4,1,.55,'Outdoor'],tools:['Garden tools',1.5,.25,.25,'Outdoor'],ladder:['Ladder',2.1,.45,.15,'Outdoor'],toolb:['Tool chest',.7,.95,.46,'Outdoor',1],bench:['Workbench',1.5,.9,.6,'Outdoor'],wbar:['Wheelbarrow',1.4,.65,.8,'Outdoor'],bin:['Wheelie bin',.68,1.05,.72,'Outdoor'],kennel:['Dog kennel',1,.85,.75,'Outdoor'],motor:['Motorbike',2.1,1.1,.75,'Outdoor'],tramp:['Trampoline, taken apart',2,.45,.4,'Outdoor',1],
bike:['Bicycle',1.7,1,.3,'Hobbies'],kbike:["Child's bike",1.1,.7,.25,'Hobbies'],piano:['Upright piano',1.5,1.25,.6,'Hobbies'],keyb:['Keyboard and stand',1.3,.9,.4,'Hobbies'],guitar:['Guitar case',1.1,.42,.16,'Hobbies',1],drums:['Drum kit',1.4,1.1,.8,'Hobbies'],tread:['Treadmill',1.8,1.35,.85,'Hobbies'],xbike:['Exercise bike',1.1,1.3,.55,'Hobbies'],wbench:['Weights bench',1.4,1.1,.9,'Hobbies'],pool:['Pool table',2.3,.87,1.3,'Hobbies'],pong:['Table tennis, folded',1.55,1.55,.6,'Hobbies'],golf:['Golf bag',.4,1.25,.35,'Hobbies'],surf:['Surfboard',2.1,.55,.12,'Hobbies'],kayak:['Kayak',3,.38,.7,'Hobbies'],pram:['Pram',.9,1.05,.6,'Hobbies'],toys:['Toy box',.8,.5,.45,'Hobbies',1],doll:['Dollhouse',.75,.95,.35,'Hobbies'],
box:['Packed box',.45,.4,.4,'Boxes',1],boxs:['Small box',.4,.3,.3,'Boxes',1],boxl:['Large box',.6,.5,.45,'Boxes',1],boxw:['Wardrobe box',.6,1.1,.48,'Boxes',1],tub:['Plastic tub',.6,.4,.42,'Boxes',1],case:['Suitcase',.5,.75,.3,'Boxes'],bag:['Bag of clothes',.6,.45,.5,'Boxes'],crate:['Fragile crate',.7,.6,.5,'Boxes',1],vase:['Vase or statue',.35,.8,.35,'Boxes']};
const own_=[];for(const x of(Dovy.get().custom||[]))own_.push(x);const reg=x=>I[x.id]=[x.n,x.l,x.h,x.w,'Your own',1];own_.forEach(reg);
const P={'Studio':{queen:1,sofa:1,tv:1,fridge:1,box:10},'1 bed':{queen:1,bedside:2,drawers:1,sofa:1,coffee:1,tv:1,fridge:1,washer:1,table:1,chair:2,box:14},'2 bed':{queen:1,single:1,robe:1,drawers:2,bedside:2,sofa:1,arm:1,coffee:1,tv:1,fridge:1,washer:1,table:1,chair:4,box:20},'3 bed':{queen:2,single:1,robe:1,drawers:2,bedside:4,sofa:1,arm:1,coffee:1,tv:1,tvu:1,books:1,fridge:1,washer:1,dryer:1,table:1,chair:6,bbq:1,bike:2,box:24,boxl:6},'Office':{desk:4,ochair:4,filing:3,box:16}};
// Light things may ride on top of furniture; heavier things only on solid pieces.
const X={Furniture:{sofa:1,sofa2:1,recl:1,table8:1,chair:6,buffet:1,robe3:1,lamp:1},Luxury:{piano:1,clock:1,art:4,vase:2,disp:1,crate:4,mirror:1},Rubbish:{matt:2,sofa2:1,bag:6,bin:1,mon:1,shelf:1},Storage:{sofa:1,queen:1,boxl:10,box:14,tub:6,buffet:1,rug:1}};
const LIGHT=['boxs','boxl','tub','bag','case','crate','art','micro','mon','stool','side','otto','lamp','rug','golf','guitar','toys','vase','kbike','tools','umb','box','bedside','chair','coffee','plant'],FLAT=['robe3','tall','sofa2','corner','otto','tvu','disp','rug','fridge2','barf','freez','dryer','dish','oven','micro','pantry','buffet','table8','stand','board','recep','cupb','copier','safe','otable','olounge','toolb','bench','tramp','pool','toys','boxs','boxl','boxw','tub','crate','guitar','robe','drawers','bedside','sofa','arm','coffee','books','piano','fridge','washer','table','desk','filing','box'];
const L=4.8,H=2.15,W=2.1,CAP=L*H*W;
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let c={},hist=[],own=false,view=null;
const saved=Dovy.get();if(saved.items){for(const k in saved.items)if(I[k])c[k]=saved.items[k];own=Object.keys(c).length>0}
const want=new URLSearchParams(location.search).get('load');
if(want&&(P[want]||X[want])){if(own)hist.push(JSON.stringify(c));c={...(P[want]||X[want])};own=true;history.replaceState(null,'',location.pathname)}
const vol=()=>Object.entries(c).reduce((s,[k,n])=>s+n*I[k][1]*I[k][2]*I[k][3],0),num=()=>Object.values(c).reduce((a,b)=>a+b,0);

// Place each item in the first free corner that supports it.
function pack(){
 const list=[];for(const k in c)for(let n=0;n<c[k];n++)list.push(k+'#'+n);
 const s=k=>I[k.split('#')[0]];
 const li=k=>{const z=k.split('#')[0];return LIGHT.includes(z)||(I[z][4]=='Your own'&&I[z][1]*I[z][2]*I[z][3]<.15)?1:0},by=[t=>t[2]*t[1],t=>t[2]*10+t[1],t=>t[1]*t[3],t=>t[1]*t[2]*t[3],t=>t[1]];let win=null;
 for(const f of by){const l=[...list].sort((a,b)=>li(a)-li(b)||f(s(b))-f(s(a)));const r=fill(l,s);if(!win||r.over<win.over)win=r;if(!win.over)break}
 return win}
const MIN=.2,seen=t=>[t[0],Math.max(t[1],MIN),Math.max(t[2],MIN*.8),Math.max(t[3],MIN),t[4],t[5]];
function fill(list,s0){const s=k=>{const t=s0(k);return t[4]=='Your own'?seen(t):t};
 const put=[],pts=[[0,0,0]],E=1e-4,out={};let over=0;
 for(const id of list){const t=s(id),kd=id.split('#')[0],mine=t[4]=='Your own',light=LIGHT.includes(kd)||['kayak','ladder','surf','bike'].includes(kd)||(mine&&t[1]*t[2]*t[3]<.15),flat=FLAT.includes(kd)||mine;let best=null;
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
 $('count').textContent=n+(n==1?' item':' items');$('vol').textContent=n&&v<.1?'under 0.1 m³':v.toFixed(1)+' m³';$('fill').style.width=pc+'%';
 $('fit').textContent=!n?'Your truck is empty. Tap an item to start loading.':r.over?`${r.over} ${r.over==1?'item does':'items do'}n't fit in this truck. You may need a larger one or a second trip.`:`Everything fits, using ${pc<1?'less than 1':'about '+pc}% of the space.`;
 $('eg').hidden=own||!n;$('undo').disabled=!hist.length;$('clear').disabled=!n;$('go').disabled=!n;
 document.querySelectorAll('[data-k]').forEach(b=>{const q=c[b.dataset.k]||0;b.querySelector('.qn').value=q;b.querySelector('[data-d="-1"]').disabled=!q;b.classList.toggle('has',!!q)});
 if(own)Dovy.set({items:c,volume:+v.toFixed(1),custom:own_,names:Object.fromEntries(Object.keys(c).map(k=>[k,I[k][0]]))});
 if(view)view.sync(r.out)}
const snap=()=>{hist.push(JSON.stringify(c));if(hist.length>60)hist.shift();own=true};
const put=(k,n)=>{const q=Math.max(0,Math.min(99,Math.round(n)||0));if(q==(c[k]||0))return draw();snap();if(q)c[k]=q;else delete c[k];draw()},add=(k,d)=>put(k,(c[k]||0)+d);

const ALSO={sofa:'couch lounge settee',sofa2:'couch lounge settee',corner:'couch sofa l-shape',otto:'footstool pouf',tvu:'entertainment',books:'bookshelf shelves',robe:'closet cupboard',robe3:'closet cupboard',drawers:'dresser',vanity:'makeup',fridge:'refrigerator',fridge2:'refrigerator',buffet:'buffet credenza hutch',art:'painting frame canvas',ochair:'computer chair',mon:'pc screen laptop',copier:'printer',shelf:'shelves rack',tread:'gym running',xbike:'gym spin',wbench:'gym',bbq:'bbq grill',plant:'tree flowers',case:'luggage bag',box:'carton medium',tools:'shovel rake',toolb:'toolbox',pram:'stroller',rug:'carpet',cot:'crib baby',lamp:'light',vase:'sculpture ornament',matt:'mattress',motor:'motorcycle scooter',pong:'ping pong',pool:'billiards snooker',keyb:'piano',barf:'mini fridge',tub:'container storage'};
const groups=[...new Set(Object.values(I).map(x=>x[4]).filter(x=>x!='Your own')),'Your own'];
$('tabs').innerHTML=groups.map((g,i)=>`<button data-g="${g}" aria-pressed="${!i}">${g}</button>`).join('');
const esc=t=>t.replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';');
const row=([k,x])=>`<div class="it" data-k="${k}"><button class="nm" data-d="1">${esc(x[0])}</button><span><button data-d="-1" aria-label="Remove one ${esc(x[0].toLowerCase())}">−</button><input class="qn" type="number" inputmode="numeric" min="0" max="99" value="0" aria-label="How many: ${esc(x[0].toLowerCase())}"><button data-d="1" aria-label="Add one ${esc(x[0].toLowerCase())}">+</button></span></div>`;
const form=n=>`<form id="mine"><label class="wide">What is it?<input name="n" required maxlength="40" value="${esc(n||'')}" placeholder="For example, rocking horse"></label><label>Length (cm)<input name="l" type="number" inputmode="numeric" min="1" max="600" required></label><label>Width (cm)<input name="w" type="number" inputmode="numeric" min="1" max="400" required></label><label>Height (cm)<input name="h" type="number" inputmode="numeric" min="1" max="300" required></label><div class="many"><label for="qty">How many?</label><span><button type="button" data-q="-1" aria-label="One fewer">−</button><input id="qty" name="q" type="number" inputmode="numeric" min="1" max="99" value="1" required><button type="button" data-q="1" aria-label="One more">+</button></span><span class="fast">${[2,5,10].map(x=>`<button type="button" data-v="${x}">${x}</button>`).join('')}</span></div><button class="b n" id="putin">Put it in the truck</button></form>`;
const say=()=>{const q=$('qty');if(q){const n=Math.max(1,Math.min(99,+q.value||1));$('putin').textContent=n>1?`Put ${n} in the truck`:'Put it in the truck'}};
let tab='';const show=g=>{tab=g;document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==g));$('find').value='';
 const l=Object.entries(I).filter(x=>x[1][4]==g);$('items').innerHTML=l.map(row).join('')+(g=='Your own'?form():'');$('items').scrollTop=0;draw()};
$('find').oninput=()=>{const q=$('find').value.trim().toLowerCase();if(!q)return show(tab);const l=Object.entries(I).filter(x=>x[1][0].toLowerCase().includes(q)||(ALSO[x[0]]||'').includes(q));document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',false));$('items').innerHTML=l.length?l.map(row).join(''):form($('find').value.trim());draw()};
$('items').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),x={id:'own'+Date.now().toString(36),n:f.get('n').trim(),l:f.get('l')/100,w:f.get('w')/100,h:f.get('h')/100},q=Math.max(1,+f.get('q')||1);if(!x.n)return;const same=own_.find(o=>o.n.toLowerCase()==x.n.toLowerCase()&&o.l==x.l&&o.w==x.w&&o.h==x.h);if(!same){own_.push(x);reg(x)}add((same||x).id,q);show('Your own')};
$('items').addEventListener('change',e=>{if(e.target.matches('.qn'))put(e.target.closest('[data-k]').dataset.k,+e.target.value)});
$('items').addEventListener('focusin',e=>{if(e.target.matches('.qn,#qty'))e.target.select()});
$('items').addEventListener('input',e=>{if(e.target.id=='qty')say()});
$('items').addEventListener('click',e=>{const b=e.target.closest('[data-q],[data-v]');if(!b)return;const q=$('qty');q.value=b.dataset.v||Math.max(1,Math.min(99,(+q.value||1)+ +b.dataset.q));say()});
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
 const skirt=sign(2048,172,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#e8590c';x.font='700 128px '+face;x.textBaseline='middle';x.textAlign='center';x.fillText('0404 363 841',w/2,h/2+6)});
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
 const OWN={},make={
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
 king(g,l,h,w){make.queen(g,l,h,w)},dbl(g,l,h,w){make.queen(g,l,h,w)},
 matt(g,l,h,w){bx(g,l,h,w,0,h/2,0,0xf1ece2);for(const y of[.3,.75,1.2])bx(g,l+.004,.02,w+.004,0,y,0,0xc9bfae)},
 bunk(g,l,h,w){const a=0xb98955;for(const x of[-1,1])for(const z of[-1,1])bx(g,.07,h,.07,x*(l/2-.035),h/2,z*(w/2-.035),a);for(const y of[.35,1.15]){bx(g,l,.1,w,0,y,0,a);bx(g,l-.16,.14,w-.1,0,y+.12,0,y<1?0x7fb6e6:0xf0c04f);bx(g,.3,.07,w-.3,-l/2+.3,y+.22,0,0xffffff)}bx(g,l,.08,.04,0,1.42,w/2-.02,a);for(let i=0;i<4;i++)bx(g,.34,.04,.04,l/2-.3,.45+i*.25,w/2-.01,a)},
 cot(g,l,h,w){const a=0xffffff;legs(g,l,w,h,.05,a);for(const z of[-1,1]){for(const y of[.35,h-.03])bx(g,l,.05,.04,0,y,z*(w/2-.02),a);for(let i=1;i<10;i++)bx(g,.02,h-.4,.02,-l/2+i*l/10,.35+(h-.4)/2,z*(w/2-.02),a)}for(const s of[-1,1])bx(g,.04,h-.35,w,s*(l/2-.02),.35+(h-.35)/2,0,a);bx(g,l-.1,.12,w-.1,0,.46,0,0xa9dcd6)},
 unit(g,l,h,w,col,face,cols,rows,feet=0){bx(g,l,h-feet,w-.04,0,feet+(h-feet)/2,-.02,col);if(feet)legs(g,l-.1,w-.1,feet,.05,0x4b3a28);const H0=h-feet;for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const cw=l/cols,ch=H0/rows,x=-l/2+cw*(i+.5),y=feet+ch*(j+.5);bx(g,cw-.03,ch-.03,.03,x,y,w/2-.015,face);if(rows>=cols&&ch<.5)bx(g,Math.min(.14,cw*.3),.025,.03,x,y,w/2+.005,0x394057);else bx(g,.025,Math.min(.26,ch*.4),.03,x+(i%2?-1:1)*(cw/2-.07),y,w/2+.005,0x394057)}},
 robe3(g,l,h,w){make.unit(g,l,h,w,0xe9e4da,0xf7f4ee,3,1)},tall(g,l,h,w){make.unit(g,l,h,w,0x9c6236,0xb27a45,1,5)},tvu(g,l,h,w){make.unit(g,l,h,w,0xb98955,0xe2c79c,3,1,.12)},pantry(g,l,h,w){make.unit(g,l,h,w,0xdfe5ec,0xf6f8fb,2,2)},buffet(g,l,h,w){make.unit(g,l,h,w,0x7b4a27,0x9c6236,4,1,.16)},cupb(g,l,h,w){make.unit(g,l,h,w,0x8796ad,0xa3b0c4,2,1)},toolb(g,l,h,w){make.unit(g,l,h,w,0xb5281f,0xd2392e,1,5,.1)},
 vanity(g,l,h,w){bx(g,l,.05,w,0,.75,0,0xffffff);legs(g,l,w,.73,.05,0xe6d3bd);for(const s of[-1,1])bx(g,.36,.16,w-.05,s*(l/2-.2),.65,.02,0xf4ece2);bx(g,.62,h-.85,.04,0,.8+(h-.85)/2,-w/2+.04,0xc9a06d);bx(g,.54,h-.93,.045,0,.8+(h-.85)/2,-w/2+.045,0xbfd9e6)},
 mirror(g,l,h,w){bx(g,l,h,w-.02,0,h/2,-.01,0xc9a14f);bx(g,l-.12,h-.12,.02,0,h/2,w/2-.01,0xc4dcea);bx(g,.05,h*.7,.022,-.12,h/2,w/2-.01,0xe8f3f9)},
 sofa2(g,l,h,w){const a=0x3f5aa8,b=0x5570c0;bx(g,l,.3,w,0,.25,0,a);bx(g,l,h-.1,.24,0,(h-.1)/2+.1,-w/2+.12,a);for(const s of[-1,1]){bx(g,.18,.55,w,s*(l/2-.09),.37,0,a);bx(g,.56,.16,.62,s*.29,.48,.1,b);bx(g,.56,.36,.14,s*.29,.7,-w/2+.29,b)}},
 corner(g,l,h,w){const a=0x8a94a8,b=0xa3adc0;bx(g,l,.32,.9,0,.24,-w/2+.45,a);bx(g,l,h-.08,.22,0,(h-.08)/2+.08,-w/2+.11,a);bx(g,.9,.32,w,-l/2+.45,.24,0,a);bx(g,.22,h-.08,w,-l/2+.11,(h-.08)/2+.08,0,a);bx(g,.18,.55,.9,l/2-.09,.36,-w/2+.45,a);for(const x of[-.05,.65])bx(g,.66,.15,.62,x,.47,-w/2+.56,b);bx(g,.62,.15,1.2,-l/2+.56,.47,.14,b);for(const x of[-.05,.65])bx(g,.64,.34,.14,x,.7,-w/2+.29,b)},
 recl(g,l,h,w){const a=0x6d4431,b=0x855640;bx(g,l,.34,w,0,.25,0,a);bx(g,l-.1,h-.15,.26,0,(h-.15)/2+.15,-w/2+.13,b);for(const s of[-1,1])bx(g,.2,.62,w-.08,s*(l/2-.1),.37,.02,a);bx(g,l-.42,.18,.62,0,.5,.1,b);bx(g,l-.42,.3,.08,0,.28,w/2-.02,b)},
 otto(g,l,h,w){bx(g,l,h-.08,w,0,h/2+.04,0,0xe08a3c);legs(g,l-.08,w-.08,.08,.06,0x4b3a28);bx(g,l+.004,.02,w+.004,0,h*.7,0,0xc06f28)},
 side(g,l,h,w){cy(g,l/2,.04,0,h-.02,0,0xc99a64);cy(g,.025,h-.04,0,h/2,0,0x394057);cy(g,l*.36,.03,0,.015,0,0x394057)},
 disp(g,l,h,w){bx(g,l,h,.03,0,h/2,-w/2+.015,0x7b4a27);for(const s of[-1,1])bx(g,.05,h,w,s*(l/2-.025),h/2,0,0x8d5a33);for(let i=0;i<=4;i++)bx(g,l,.04,w,0,.02+i*(h-.04)/4,0,0x8d5a33);bx(g,l-.08,.42,.03,0,.25,w/2-.02,0x9c6236);for(let i=1;i<4;i++)for(let k=0;k<4;k++)cy(g,.05,.14+(k%2)*.08,-.27+k*.18,.13+i*(h-.04)/4,0,[0x61c4bb,0xffffff,0xe08a3c,0x3f5aa8][(i+k)%4])},
 cone(g,a,b,h,x,y,z,col){const m=new T.Mesh(new T.CylinderGeometry(a,b,h,24),mat(col));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m},
 lamp(g,l,h){cy(g,.15,.03,0,.015,0,0x394057);cy(g,.016,h-.25,0,h/2-.1,0,0x394057);make.cone(g,.12,.2,.3,0,h-.15,0,0xf6dfae)},
 rug(g,l,h){cy(g,h/2,l,0,h/2,0,0xa83c4a,'x');for(const x of[-.7,-.2,.3,.8])cy(g,h/2+.003,.08,x,h/2,0,0xf0d9b0,'x');for(const s of[-1,1])cy(g,h*.24,.01,s*(l/2+.002),h/2,0,0x5e1f29,'x')},
 art(g,l,h,w){bx(g,l,h,w-.02,0,h/2,-.01,0xc9a14f);bx(g,l-.12,h-.12,.02,0,h/2,w/2-.012,0x7fc3dd);bx(g,l-.12,.2,.022,0,.16,w/2-.011,0x3f8f52);bx(g,.3,.2,.024,.1,.34,w/2-.01,0xe8a33c);bx(g,.16,.16,.024,-.25,h-.2,w/2-.01,0xfff0b8)},
 clock(g,l,h,w){const a=0x6b3a20;bx(g,l,.35,w,0,.175,0,a);bx(g,l-.14,h-.8,w-.08,0,.35+(h-.8)/2,0,0x7e4728);bx(g,l,.45,w,0,h-.225,0,a);cy(g,.16,.02,0,h-.23,w/2,0xfaf4e2,'z');bx(g,.02,.11,.02,0,h-.19,w/2+.012,0x1c2130);bx(g,.09,.02,.02,.04,h-.23,w/2+.012,0x1c2130);bx(g,.2,h-1,.02,0,.35+(h-.8)/2,w/2-.04,0xc4dcea);cy(g,.06,.03,0,.65,w/2-.03,0xd9ae4c,'z')},
 tank(g,l,h,w){bx(g,l,h-.06,w,0,h/2,0,new T.MeshStandardMaterial({color:0x8fd4ee,transparent:true,opacity:.45}));for(const y of[.03,h-.03])bx(g,l+.01,.06,w+.01,0,y,0,0x1c2130);bx(g,l-.06,.06,w-.06,0,.09,0,0xd8b98a)},
 fridge2(g,l,h,w){bx(g,l,h,w-.05,0,h/2,-.025,0x9aa3b3);for(const s of[-1,1]){bx(g,l/2-.02,1.1,.05,s*l/4,1.23,w/2-.03,0xc3cad6);bx(g,.03,.6,.05,s*.06,1.2,w/2+.01,0x596276)}bx(g,l-.02,.6,.05,0,.34,w/2-.03,0xc3cad6);bx(g,.5,.03,.05,0,.55,w/2+.01,0x596276);bx(g,.16,.24,.01,-.24,1.35,w/2,0x2a3042)},
 barf(g,l,h,w){bx(g,l,h,w-.04,0,h/2,-.02,0x2a3042);bx(g,l-.02,h-.06,.04,0,h/2,w/2-.02,0x394057);bx(g,.025,.3,.04,-l/2+.07,h-.28,w/2+.005,0xc3cad6)},
 freez(g,l,h,w){bx(g,l,h-.12,w,0,(h-.12)/2,0,0xf4f7fb);bx(g,l+.004,.11,w+.004,0,h-.055,0,0xdfe5ee);bx(g,.2,.04,.03,0,h-.1,w/2+.01,0x8f99ad)},
 dryer(g,l,h,w){make.washer(g,l,h,w);cy(g,.12,.05,0,.4,w/2-.012,0xc3cad6,'z')},
 dish(g,l,h,w){bx(g,l,h,w-.04,0,h/2,-.02,0xb9c1cf);bx(g,l-.03,h-.2,.04,0,h/2-.05,w/2-.02,0xd5dbe6);bx(g,.4,.03,.04,0,h-.2,w/2+.005,0x596276);bx(g,.1,.03,.045,.18,h-.06,w/2-.02,0x26324f)},
 oven(g,l,h,w){bx(g,l,h,w-.04,0,h/2,-.02,0x394057);bx(g,l-.05,.5,.04,0,.38,w/2-.02,0x1c2130);bx(g,.44,.03,.05,0,.67,w/2,0xc3cad6);for(let i=0;i<4;i++)cy(g,.03,.05,-.18+i*.12,h-.1,w/2-.02,0xd4d9e3,'z');for(const x of[-1,1])for(const z of[-1,1])cy(g,.09,.02,x*.14,h+.003,z*.13,0x15161b)},
 micro(g,l,h,w){bx(g,l,h,w-.03,0,h/2,-.015,0xd5dbe6);bx(g,l*.66,h-.07,.03,-.07,h/2,w/2-.015,0x1c2130);bx(g,.09,h-.07,.03,.19,h/2,w/2-.014,0x596276)},
 table8(g,l,h,w){bx(g,l,.08,w,0,h-.04,0,0x7b4a27);legs(g,l-.12,w-.12,h-.08,.1,0x5e371d);bx(g,l-.3,.05,.06,0,.2,0,0x5e371d)},
 stool(g,l,h){cy(g,.18,.06,0,h-.03,0,0x26346d);legs(g,.32,.32,h-.06,.035,0xb98955);bx(g,.3,.03,.03,0,.25,.14,0xb98955);bx(g,.3,.03,.03,0,.25,-.14,0xb98955)},
 highc(g,l,h,w){legs(g,l,w,.6,.04,0xf4f4f1);bx(g,.38,.08,.36,0,.6,0,0x61c4bb);bx(g,.38,.4,.06,0,h-.2,-.18,0x61c4bb);bx(g,.46,.03,.24,0,.76,.18,0xffffff)},
 stand(g,l,h,w){bx(g,l,.05,w,0,h-.025,0,0xf4f4f1);for(const s of[-1,1]){bx(g,.08,h-.08,.1,s*(l/2-.25),h/2,0,0x596276);bx(g,.08,.04,w-.05,s*(l/2-.25),.02,0,0x394057)}bx(g,l-.6,.06,.05,0,h-.1,0,0x596276)},
 board(g,l,h,w){bx(g,l,.07,w,0,h-.035,0,0x6b3a20);for(const s of[-1,1]){bx(g,.12,h-.1,w*.6,s*l*.3,h/2-.02,0,0x4b2917);bx(g,.3,.05,w*.75,s*l*.3,.025,0,0x4b2917)}bx(g,.5,.012,.16,0,h+.001,0,0x1c2130)},
 recep(g,l,h,w){bx(g,l,h-.06,.1,0,(h-.06)/2,w/2-.05,0x26346d);for(const s of[-1,1])bx(g,.1,h-.06,w,s*(l/2-.05),(h-.06)/2,0,0x26346d);bx(g,l,.06,.36,0,h-.03,w/2-.18,0xe2c79c);bx(g,l-.2,.05,w-.15,0,.74,-.05,0xe2c79c);bx(g,l*.5,.1,.012,0,h*.55,w/2+.004,0x61c4bb)},
 shelf(g,l,h,w){legs(g,l,w,h,.045,0x596276);for(let i=0;i<5;i++)bx(g,l,.03,w,0,.1+i*(h-.13)/4,0,0x9aa6ba)},
 copier(g,l,h,w){bx(g,l,.78,w,0,.45,0,0xe6eaf1);for(let i=0;i<3;i++)bx(g,l-.08,.18,.03,0,.2+i*.22,w/2,0xc6cedb);bx(g,l*.6,.12,w-.1,-.12,.92,0,0x394057);bx(g,l,.14,w,0,h-.09,0,0xf4f7fb);bx(g,.2,.03,.14,.2,h-.01,.2,0x3f5aa8);for(const x of[-1,1])for(const z of[-1,1])cy(g,.04,.05,x*.25,.04,z*.27,0x15161b,'x')},
 mon(g,l,h){bx(g,l,h-.12,.04,0,h/2+.06,0,0x1c2130);bx(g,l-.04,h-.17,.01,0,h/2+.065,.022,0x4a7fc0);bx(g,.05,.14,.05,0,.08,-.02,0x596276);bx(g,.26,.02,.2,0,.01,0,0x596276)},
 wboard(g,l,h,w){bx(g,l,h,.04,0,h/2,0,0x9aa6ba);bx(g,l-.06,h-.06,.01,0,h/2,.022,0xffffff);bx(g,.6,.03,.012,-.3,h*.7,.024,0x3f5aa8);bx(g,.8,.03,.012,-.2,h*.55,.024,0xd2392e);bx(g,.5,.04,.05,0,.05,.03,0x9aa6ba)},
 rack(g,l,h,w){bx(g,l,h,w,0,h/2,0,0x20242e);for(let i=0;i<11;i++){bx(g,l-.08,.13,.02,0,.14+i*.165,w/2,0x394057);for(let k=0;k<3;k++)bx(g,.02,.02,.025,.12+k*.05,.14+i*.165,w/2+.003,(i+k)%3?0x57d08a:0xf0c04f)}},
 safe(g,l,h,w){bx(g,l,h,w,0,h/2,0,0x465066);bx(g,l-.08,h-.08,.03,0,h/2,w/2,0x596682);cy(g,.08,.05,.05,h*.55,w/2+.02,0xc3cad6,'z');bx(g,.16,.03,.03,-.12,h*.55,w/2+.03,0xc3cad6)},
 otable(g,l,h,w){for(let i=0;i<6;i++)bx(g,l,.04,w/6-.015,0,h-.02,-w/2+(i+.5)*w/6,0xb8804f);legs(g,l-.1,w-.1,h-.04,.07,0x8d5a33)},
 ochr(g,l,h,w){for(let i=0;i<5;i++)bx(g,l-.08,.03,.09,0,.42,-.2+i*.1,0xb8804f);for(let i=0;i<4;i++)bx(g,l-.08,.08,.03,0,.52+i*.1,-w/2+.05,0xb8804f);legs(g,l,w,.62,.05,0x8d5a33);for(const s of[-1,1])bx(g,.07,.03,w,s*(l/2-.035),.63,0,0x8d5a33)},
 olounge(g,l,h,w){const a=0x7a6350,b=0xe6ddcc;bx(g,l,.28,w,0,.2,0,a);bx(g,l,h-.06,.12,0,h/2+.03,-w/2+.06,a);for(const s of[-1,1])bx(g,.12,.5,w,s*(l/2-.06),.31,0,a);for(const s of[-1,1]){bx(g,.8,.14,.6,s*.41,.41,.05,b);bx(g,.8,.3,.12,s*.41,.6,-w/2+.18,b)}},
 umb(g,l,h){cy(g,.025,l,0,h/2,0,0xf4f4f1,'x');const m=make.cone(g,.05,.1,1.5,.25,h/2,0,0x2f8f8a);m.rotation.z=Math.PI/2;bx(g,.05,.19,.19,.1,h/2,0,0xf4f4f1)},
 mower(g,l,h){bx(g,.65,.2,.46,-.3,.24,0,0xd2392e);bx(g,.3,.18,.28,-.3,.42,0,0x20242e);for(const x of[-.55,-.05])for(const z of[-.24,.24])cy(g,.12,.06,x,.12,z,0x20242e,'z');for(const z of[-.2,.2]){const m=bx(g,1,.03,.03,.3,.62,z,0x596276);m.rotation.z=.72}bx(g,.04,.04,.44,.67,.95,0,0x20242e);bx(g,.36,.28,.4,.2,.34,0,0x394057)},
 tools(g,l,h){const q=[0xb98955,0xc99a64,0xa8774a];for(let i=0;i<3;i++){cy(g,.018,l-.25,-.1,.05+i*.07,-.06+i*.06,q[i],'x');bx(g,.24,.16,.03,l/2-.13,.08+i*.07,-.06+i*.06,[0x596276,0x3f8f52,0xd2392e][i])}bx(g,.05,.22,.2,-.3,.12,0,0x3f5aa8)},
 ladder(g,l,h,w){for(const y of[.03,h-.03])for(const z of[-1,1])bx(g,l,.05,.03,0,y,z*(w/2-.02),0xc3cad6);for(let i=1;i<8;i++)for(const z of[-1,1])bx(g,.04,h-.08,.03,-l/2+i*l/8,h/2,z*(w/2-.02),0xf0a83c)},
 bench(g,l,h,w){bx(g,l,.08,w,0,h-.04,0,0xc99a64);legs(g,l-.05,w-.05,h-.08,.09,0x596276);bx(g,l-.15,.04,w-.12,0,.25,0,0xc99a64);bx(g,.18,.14,.16,-.5,h+.0,w/2-.1,0x3f5aa8).position.y=h-.09},
 wbar(g,l,h,w){const m=make.cone(g,.4,.24,.3,-.05,.45,0,0x3f8f52);m.scale.x=1.25;cy(g,.17,.08,-.52,.17,0,0x20242e,'z');for(const z of[-.2,.2]){bx(g,1.1,.035,.035,.12,.32,z,0x596276);bx(g,.035,.3,.035,.3,.16,z,0x596276);bx(g,.14,.045,.045,.62,.32,z,0x20242e)}},
 bin(g,l,h,w){const m=make.cone(g,.34,.27,h-.16,0,h/2-.03,0,0x2f6b4a);m.scale.z=1.05;bx(g,l,.07,w-.05,0,h-.06,0,0xd2392e);for(const x of[-1,1])cy(g,.1,.06,x*.2,.1,-w/2+.12,0x15161b,'x')},
 kennel(g,l,h,w){bx(g,l-.1,.5,w-.08,0,.27,0,0xc9785a);for(const s of[-1,1]){const m=bx(g,.62,.05,w,s*.24,.66,0,0x4a5878);m.rotation.z=-s*.62}bx(g,.32,.36,.02,0,.21,w/2-.03,0x2b1a14)},
 motor(g,l,h){for(const x of[-.7,.7]){const t=new T.Mesh(new T.TorusGeometry(.25,.075,10,28),mat(0x15161b));t.position.set(x,.33,0);t.castShadow=true;g.add(t);cy(g,.12,.1,x,.33,0,0xc3cad6,'z')}bx(g,.5,.34,.26,0,.42,0,0x596276);const k=bx(g,.55,.22,.26,.12,.76,0,0xd2392e);k.rotation.z=.12;bx(g,.6,.1,.26,-.42,.76,0,0x20242e);const f=bx(g,.06,.72,.16,.6,.62,0,0xc3cad6);f.rotation.z=.35;bx(g,.05,.05,.7,.44,1,0,0x20242e);cy(g,.09,.1,.62,.85,0,0xfff0b8,'x');bx(g,.7,.08,.08,-.35,.28,.18,0xc3cad6)},
 tramp(g,l,h,w){for(let i=0;i<5;i++)cy(g,.03,l,0,.06+i*.075,-.12+(i%2)*.09,0x9aa6ba,'x');cy(g,.13,l-.3,0,.18,.08,0x20242e,'x');for(const x of[-.6,.6])bx(g,.06,h-.02,w-.02,x,h/2,0,0x3f5aa8)},
 kbike(g){const q=new T.Group();make.bike(q);q.scale.set(.64,.7,.8);g.add(q);for(const z of[-.09,.09])cy(g,.07,.03,-.4,.07,z,0xd2392e,'z')},
 keyb(g,l,h,w){bx(g,l,.1,w-.05,0,h-.05,0,0x20242e);bx(g,l-.15,.02,.16,0,h+.002,.08,0xffffff);for(let i=0;i<20;i++)if(i%7!=2&&i%7!=6)bx(g,.03,.025,.09,-.52+i*.054,h+.008,.05,0x15161b);for(const s of[-1,1]){const m=bx(g,1,.04,.04,0,h/2-.04,s*.1,0x596276);m.rotation.z=s*.85}},
 guitar(g,l,h,w){const a=0x3a2a20;cy(g,h/2,w,-l/2+h/2,h/2,0,a,'z');cy(g,h/2-.04,w,-.05,h/2,0,a,'z');bx(g,.62,.16,w,l/2-.31,h/2,0,a);bx(g,.06,.05,w+.03,-.2,h-.02,0,0xd9ae4c)},
 drums(g,l,h,w){cy(g,.3,.4,0,.32,.05,0xd2392e,'z');cy(g,.28,.41,0,.32,.05,0xf4f4f1,'z');for(const s of[-1,1]){cy(g,.15,.2,s*.18,.74,0,0xd2392e);cy(g,.17,.015,s*.18,.85,0,0xf4f4f1)}cy(g,.2,.36,.5,.4,.1,0xd2392e);cy(g,.2,.015,.5,.59,.1,0xf4f4f1);cy(g,.17,.14,-.48,.55,.15,0xc3cad6);for(const[x,y]of[[-.5,1.03],[.5,1.08]]){cy(g,.19,.012,x,y,-.25,0xe0b84e);cy(g,.012,y,x,y/2,-.25,0x9aa6ba)}},
 tread(g,l,h,w){bx(g,l,.16,w-.1,0,.1,0,0x394057);bx(g,l-.3,.02,.5,-.08,.19,0,0x15161b);for(const z of[-1,1]){const m=bx(g,.06,h-.25,.05,l/2-.2,h/2,z*(w/2-.08),0x9aa6ba);m.rotation.z=-.08}bx(g,.12,.26,w-.12,l/2-.18,h-.14,0,0x20242e);bx(g,.02,.16,.3,l/2-.25,h-.12,0,0x61c4bb);for(const z of[-1,1])bx(g,.4,.04,.04,l/2-.38,.95,z*(w/2-.08),0x20242e)},
 xbike(g,l,h,w){for(const x of[-1,1])bx(g,.06,.06,w-.05,x*.42,.03,0,0x20242e);bx(g,.9,.06,.07,0,.09,0,0x596276);cy(g,.24,.06,.25,.34,0,0xd2392e,'z');bx(g,.06,.75,.06,-.2,.45,0,0x596276);bx(g,.26,.07,.2,-.22,.86,0,0x15161b);const m=bx(g,.06,1,.06,.35,.7,0,0x596276);m.rotation.z=-.1;bx(g,.05,.05,.44,.38,1.2,0,0x15161b);bx(g,.03,.16,.2,.42,1.22,0,0x61c4bb)},
 wbench(g,l,h,w){bx(g,1.1,.09,.28,-.1,.45,0,0x20242e);for(const x of[-.55,.35])bx(g,.06,.42,.3,x,.21,0,0x596276);for(const z of[-.3,.3])bx(g,.06,h-.05,.06,.5,h/2-.02,z,0x596276);cy(g,.018,w-.02,.5,h-.06,0,0xc3cad6,'z');for(const z of[-1,1])cy(g,.18,.07,.5,h-.16,z*(w/2-.08),0x15161b,'z')},
 pool(g,l,h,w){bx(g,l,.24,w,0,h-.12,0,0x6b3a20);bx(g,l-.24,.02,w-.24,0,h,0,0x1f8a5a);legs(g,l-.2,w-.2,h-.24,.16,0x5e371d);for(const x of[-1,0,1])for(const z of[-1,1])cy(g,.055,.03,x*(l/2-.12),h,z*(w/2-.12),0x15161b);cy(g,.03,.05,.5,h+.03,0,0xffffff);for(const[x,z,q]of[[-.5,0,0xd2392e],[-.58,.06,0xf0c04f],[-.58,-.06,0x3f5aa8]])cy(g,.03,.05,x,h+.03,z,q)},
 pong(g,l,h,w){for(const z of[-1,1]){bx(g,l,h-.25,.04,0,h/2+.1,z*.1,0x2360a8);bx(g,l,.03,.045,0,h/2+.1,z*.1,0xffffff)}legs(g,l-.3,w,.3,.05,0x394057);bx(g,l-.2,.05,w-.05,0,.28,0,0x394057)},
 golf(g,l,h){cy(g,.14,.85,0,.45,0,0x26346d);cy(g,.15,.08,0,.86,0,0xf4f4f1);bx(g,.16,.36,.1,0,.36,.14,0xe8590c);for(let i=0;i<6;i++){const a=i*1.05,x=Math.cos(a)*.07,z=Math.sin(a)*.07;cy(g,.01,.3,x,1,z,0xc3cad6);bx(g,.09,.06,.05,x+.02,h-.08-(i%2)*.04,z,i%2?0x20242e:0xc3cad6)}},
 surf(g,l,h,w){const m=cy(g,.5,.07,0,h/2,0,0xfaf6ea,'z');m.scale.set(l,1,h);bx(g,l-.05,.02,.075,0,h/2,0,0x61c4bb);bx(g,.3,h*.9,.076,-.35,h/2,0,0xe8590c)},
 kayak(g,l,h,w){const m=new T.Mesh(new T.SphereGeometry(.5,28,14),mat(0xf0a020));m.scale.set(l,h,w);m.position.set(0,h/2,0);m.castShadow=true;g.add(m);const k=cy(g,.5,.05,0,h-.03,0,0x20242e);k.scale.set(.75,1,.4);cy(g,.015,1.8,.1,h-.01,.2,0xc3cad6,'x')},
 pram(g,l,h,w){for(const x of[-.28,.28])for(const z of[-1,1])cy(g,.13,.05,x,.13,z*(w/2-.05),0x20242e,'z');bx(g,.62,.05,w-.15,0,.3,0,0x596276);bx(g,.6,.24,.4,0,.55,0,0x3f5aa8);const m=cy(g,.26,.4,.14,.72,0,0x26346d,'z');m.scale.y=1;const f=bx(g,.04,.6,.4,-.36,.78,0,0x596276);f.rotation.z=.45},
 toys(g,l,h,w){bx(g,l,h-.1,w,0,(h-.1)/2,0,0xf0c04f);bx(g,l,.05,w,0,h-.08,0,0xe8590c);cy(g,.09,.1,-.2,h-.02,0,0xd2392e);bx(g,.14,.12,.14,.15,h-.03,.05,0x3f8f52);bx(g,.3,.14,.01,0,.2,w/2+.004,0x3f5aa8)},
 doll(g,l,h,w){bx(g,l-.08,.62,w-.04,0,.31,0,0xf4c4cf);for(const s of[-1,1]){const m=bx(g,.5,.04,w,s*.17,.77,0,0xb5486a);m.rotation.z=-s*.75}for(const x of[-.2,.2])for(const y of[.2,.46])bx(g,.14,.14,.02,x,y,w/2-.015,0xffffff);bx(g,.1,.2,.02,0,.1,w/2-.014,0xb5486a)},
 boxs(g,l,h,w){make.box(g,l,h,w)},boxl(g,l,h,w){make.box(g,l,h,w)},boxw(g,l,h,w){make.box(g,l,h,w);bx(g,l+.003,.05,w+.003,0,h*.6,0,0x61c4bb)},
 tub(g,l,h,w){bx(g,l-.04,h-.06,w-.04,0,(h-.06)/2,0,new T.MeshStandardMaterial({color:0x7fb9e0,transparent:true,opacity:.75}));bx(g,l,.05,w,0,h-.03,0,0x3f5aa8);bx(g,l-.16,h*.5,w-.14,0,h*.28,0,0xf0c9a0)},
 case(g,l,h,w){bx(g,l,h-.08,w,0,h/2+.04,0,0x2f8f8a);for(let i=0;i<4;i++)bx(g,.03,h-.16,w+.01,-l/2+.1+i*.1,h/2+.04,0,0x277a75);bx(g,.2,.03,.04,0,h-.005,0,0x20242e);for(const x of[-1,1])cy(g,.04,.05,x*.18,.04,0,0x15161b,'x')},
 bag(g,l,h,w){const m=new T.Mesh(new T.SphereGeometry(.5,20,14),mat(0x394057));m.scale.set(l,h*.86,w);m.position.y=h*.43;m.castShadow=true;g.add(m);make.cone(g,.09,.04,.12,0,h-.06,0,0x4a5480)},
 crate(g,l,h,w){bx(g,l-.04,h-.04,w-.04,0,h/2,0,0xd9b27c);for(const x of[-1,1])for(const z of[-1,1])bx(g,.06,h,.06,x*(l/2-.03),h/2,z*(w/2-.03),0xa8774a);for(const y of[.03,h-.03])for(const z of[-1,1])bx(g,l,.06,.05,0,y,z*(w/2-.025),0xa8774a);bx(g,.18,.18,.01,0,h/2,w/2-.012,0xd2392e)},
 vase(g,l,h){make.cone(g,.17,.1,.36,0,.2,0,0x3f7fb0);make.cone(g,.07,.17,.2,0,.48,0,0x3f7fb0);cy(g,.06,.12,0,.63,0,0x3f7fb0);make.cone(g,.1,.06,.06,0,.72,0,0x5a9aca);cy(g,.174,.05,0,.34,0,0xf4ecd8)},
 own(g,L0,h0,W0,n){const l=L0*.95,h=h0*.97,w=W0*.95;let q=0;for(const x of n)q=(q*31+x.charCodeAt())%997;const pal=[[0xf0b24a,0xf7c66f],[0x5b8fd6,0x7aa8e6],[0xe07a5f,0xec9680],[0x6fb98f,0x8dcca8],[0xb388c9,0xc6a2d8]][q%5];bx(g,l,h,w,0,h/2,0,pal[(OWN.k=(OWN.k||0)+1)%2]);const t=OWN[n]||(OWN[n]=sign(512,256,(x,a,b)=>{x.fillStyle='#fff';x.fillRect(0,0,a,b);x.fillStyle='#26346d';x.textAlign='center';x.textBaseline='middle';let q=90;do{x.font='600 '+q+'px '+face;q-=4}while(x.measureText(n).width>a-40&&q>22);x.fillText(n,a/2,b/2)}));const pw=Math.min(l*.86,h*1.7),m=new T.Mesh(new T.PlaneGeometry(pw,pw/2),new T.MeshBasicMaterial({map:t}));m.position.set(0,h/2,w/2+.006);g.add(m);const e=Math.min(.05,l/8);for(const s of[-1,1])bx(g,e,h+.004,w+.004,s*l*.42,h/2,0,0x26346d)},
 plant(g){cy(g,.18,.32,0,.16,0,0xc56a43);for(let i=0;i<9;i++){const m=new T.Mesh(new T.SphereGeometry(.15,10,8),mat(i%2?0x3f8f52:0x57a967));m.scale.set(.55,1.5,.55);const a=i*2.4;m.position.set(Math.cos(a)*.1,.52+i*.045,Math.sin(a)*.1);m.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);m.castShadow=true;g.add(m)}}};
 const live={};let yaw=.62,pitch=.34,ty=yaw,tp=pitch,run=0,vis=true,go=0,cb=null,first=true;
 const aim=()=>{const a=cam.aspect,d=innerWidth<=1080?(a<1.25?14.2:12.6):a<1.12?17.5*1.12/a:a<1.25?17.5:a<1.6?15.6:14.6;cam.position.set(1.75+Math.sin(yaw)*Math.cos(pitch)*d,.6+Math.sin(pitch)*d,Math.cos(yaw)*Math.cos(pitch)*d);cam.lookAt(1.75,innerWidth>1080?1.55:-.35,0)};
 const kick=()=>{if(!run&&vis){last=performance.now();run=requestAnimationFrame(tick)}};let last=0,peek=0;
 function tick(t){const dt=Math.min(.05,(t-last)/1000);last=t;let busy=false;
  yaw+=(ty-yaw)*Math.min(1,dt*10);pitch+=(tp-pitch)*Math.min(1,dt*10);if(Math.abs(ty-yaw)+Math.abs(tp-pitch)>.001)busy=true;
  for(const id in live){const o=live[id];if(o.wait>0){o.wait-=dt;busy=true;continue}o.g.visible=true;
   const k=calm?1:Math.min(1,dt*7);const p=o.g.position,q=o.t;p.x+=(q.x-p.x)*k;p.z+=(q.z-p.z)*k;const far=Math.hypot(q.x-p.x,q.z-p.z);const yy=q.y+Math.min(1.1,far*.55);p.y+=(yy-p.y)*(calm?1:Math.min(1,dt*9));
   o.g.rotation.y+=(o.r-o.g.rotation.y)*k;if(far+Math.abs(yy-p.y)+Math.abs(o.r-o.g.rotation.y)>.003)busy=true;else{p.set(q.x,q.y,q.z);o.g.rotation.y=o.r;if(o.die){tr.remove(o.g);S.remove(o.g);delete live[id]}}}
  if(go){go+=dt;busy=true;wall.visible=true;mark.visible=false;wall.material.opacity=Math.min(1,go/.5);if(go>.75){const u=go-.75;tr.position.x=-6*u*u;wheels.forEach(w=>w.rotation.z=12*u*u)}if(go>2.15){cb();go=0;busy=false}}
  if(!go){const o=peek>0?.16:.8;if(peek>0){peek-=dt;busy=true}mark.material.opacity+=(o-mark.material.opacity)*(calm?1:Math.min(1,dt*6));if(Math.abs(o-mark.material.opacity)>.01)busy=true}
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
   if(!o){const g=new T.Group();{const z=I[k][4]=='Your own'?seen(I[k]):I[k];(make[k]||make.own)(g,z[1],z[2],z[3],z[0])}g.userData.k=k;tr.add(g);g.position.set(calm?q.x+q.l/2:7.6,-.5,calm?0:.6);g.visible=false;o=live[id]={g,wait:calm?0:(first?.5:0)+n++*(first?.09:.05)}}
   o.t={x:q.x+q.l/2,y:q.y,z:q.over?q.z:q.z+q.w/2-W/2};o.r=q.r?Math.PI/2:0}
  if(n&&!first&&!calm)peek=2.6;first=false;kick()},
 leave(f){cb=f;go=.001;ty=.35;tp=.2;kick()}};
 window.dovyReady=()=>!run;
}
if(!own)c={...P['1 bed']};
const start=async()=>{pic.src='logo.webp';try{await pic.decode()}catch(e){}try{scene()}catch(e){document.querySelector('.stage').classList.add('flat')}show(groups[0])};
(document.fonts&&document.fonts.load?Promise.race([document.fonts.load('700 40px Outfit'),new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(start,start);
}
