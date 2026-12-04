const $=s=>document.querySelector(s);
$('#menu').onclick=e=>{const o=$('nav').classList.toggle('open');e.target.setAttribute('aria-expanded',o)};
const q=new URLSearchParams(location.search);
document.querySelectorAll('[name=size],[name=zip],[name=date]').forEach(el=>{
 if(el.type==='date'){const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());el.min=d.toISOString().slice(0,10)}
 const v=q.get(el.name);if(v)el.value=v});
document.querySelectorAll('form[data-demo]').forEach(f=>f.onsubmit=e=>{e.preventDefault();
 f.querySelector('.msg').textContent='Prototype only: your details look complete, but nothing was sent or booked.';});
