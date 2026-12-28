// Shared "your move" details, kept only in this browser.
const Dovy={key:'dovyMove',get(){try{return JSON.parse(localStorage.getItem(this.key))||{}}catch(e){return{}}},set(v){const n={...this.get(),...v};try{localStorage.setItem(this.key,JSON.stringify(n))}catch(e){}this.bar(n)},
count:m=>Object.values(m.items||{}).reduce((a,b)=>a+b,0),date:d=>d?d.split('-').reverse().join('/'):'',
bar(m=this.get()){const b=document.getElementById('mybar');if(!b)return;const n=this.count(m),p=[];if(n)p.push(n+(n==1?' item':' items')+', '+m.volume+' m³');if(m.date)p.push('moving '+this.date(m.date));b.hidden=!p.length;document.getElementById('mytext').textContent=p.join(', ')}};
{const m=document.getElementById('menu'),n=document.getElementById('nav');if(m)m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('open'));Dovy.bar()}
