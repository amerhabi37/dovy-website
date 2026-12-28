{
const N={queen:'Queen bed',single:'Single bed',robe:'Wardrobe',drawers:'Chest of drawers',bedside:'Bedside table',sofa:'Three-seat sofa',arm:'Armchair',coffee:'Coffee table',tv:'Television',books:'Bookcase',piano:'Upright piano',fridge:'Fridge',washer:'Washing machine',table:'Dining table',chair:'Dining chair',desk:'Desk',ochair:'Office chair',filing:'Filing cabinet',box:'Packed box',bbq:'Barbecue',bike:'Bicycle',plant:'Large pot plant'};
const $=i=>document.getElementById(i),m=Dovy.get(),q=new URLSearchParams(location.search),n=Dovy.count(m),it=Object.entries(m.items||{}).filter(x=>N[x[0]]);
$('from').value=q.get('from')||'';$('to').value=q.get('to')||'';if(m.date)$('date').value=m.date;
if(n){$('none').hidden=true;for(const[k,c]of it){const l=document.createElement('li'),a=document.createElement('span'),b=document.createElement('b');a.textContent=N[k];b.textContent=c;l.append(a,b);$('list').append(l)}$('sum').textContent=`${n} ${n==1?'item':'items'}, about ${m.volume} m³`}
$('f').onsubmit=e=>{e.preventDefault();const b=[...new FormData(e.target)].filter(x=>x[1]).map(([k,v])=>k+': '+(k=='Moving date'?Dovy.date(v):v));
if(n)b.push('','My load (about '+m.volume+' m³):',...it.map(([k,c])=>c+' x '+N[k]));
$('note').textContent='Your email app should open now. Press send to finish, or call 0404 363 841.';
location.href='mailto:info@ddwasteremoval.com.au?subject='+encodeURIComponent('Moving quote request')+'&body='+encodeURIComponent(b.join('\n'))};
}
