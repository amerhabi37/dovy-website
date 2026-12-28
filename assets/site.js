{
const m=document.getElementById('menu'),n=document.getElementById('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('open'));
const q=new URLSearchParams(location.search);
for(const k of['from','to']){const i=document.getElementById(k);if(i&&q.get(k))i.value=q.get(k)}
const d=document.getElementById('date');
if(d){const t=new Date();d.min=[t.getFullYear(),String(t.getMonth()+1).padStart(2,'0'),String(t.getDate()).padStart(2,'0')].join('-')}
const f=document.querySelector('form.form');
// No server yet: the form opens the visitor's email app. Swap for a Wix form later.
if(f)f.addEventListener('submit',e=>{e.preventDefault();
const b=[...new FormData(f)].map(([k,v])=>k+': '+(/^\d{4}-\d\d-\d\d$/.test(v)?v.split('-').reverse().join('/'):v)).join('\n');
f.querySelector('.note').textContent='Your email app should open now. Press send to finish, or call 0404 363 841.';
location.href='mailto:info@ddwasteremoval.com.au?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(b)});
}
