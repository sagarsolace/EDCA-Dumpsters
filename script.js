// EDCA prototype. Prices from alldumpstersrental.com (taxes included).
const PRICES={
 general:{
  '15':{label:'15-yard',tons:3,dims:"16' × 7' × 4'",use:'Cleanouts, yard waste, small remodels',p:{1:[350,35],3:[390,35],7:[430,15],30:[650,0]}},
  '20':{label:'20-yard',tons:4,dims:"16' × 7' × 5'",use:'Remodels, moving, flooring',p:{1:[450,35],3:[490,35],7:[530,15],30:[750,0]}},
  '25':{label:'25-yard',tons:4,dims:"16' × 7' × 6'",use:'Construction and big cleanouts',p:{3:[565,35],7:[630,15],30:[890,0]}}
 },
 roofing:{
  '15':{label:'15-yard roofing',tons:3,dims:"16' × 7' × 4'",use:'Roofing material only',p:{3:[480,0]}},
  '20':{label:'20-yard shingles',tons:null,dims:"16' × 7' × 5'",use:'Shingle tear-offs, flat rate',p:{4:[560,0]}}
 }
};
const PERIOD={1:'1 day',3:'3 days',4:'Up to 4 days',7:'7 days',30:'30 days'};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+n.toLocaleString('en-US');
// mobile menu
const mb=$('#menu');if(mb)mb.onclick=()=>{const o=$('nav').classList.toggle('open');mb.setAttribute('aria-expanded',o)};

// ---------- homepage quick quote ----------
const qq=$('#qq');
if(qq){let size='20',per='7';
 const draw=()=>{const s=PRICES.general[size];if(!s.p[per])per=Object.keys(s.p)[0];
  $$('#qq-size button').forEach(b=>b.classList.toggle('on',b.dataset.v===size));
  $('#qq-per').innerHTML=Object.keys(s.p).map(k=>`<button type="button" data-v="${k}" class="${k===per?'on':''}">${PERIOD[k]}</button>`).join('');
  $$('#qq-per button').forEach(b=>b.onclick=()=>{per=b.dataset.v;draw()});
  const [amt,extra]=s.p[per];
  $('#qq-price').innerHTML=`${money(amt)} <small>taxes included</small>`;
  $('#qq-meta').textContent=`${s.dims} · up to ${s.tons} tons${extra?` · +$${extra} per extra day`:' · no extra-day charges'}`;
  $('#qq-go').href=`book.html?type=general&size=${size}&period=${per}`;};
 $$('#qq-size button').forEach(b=>b.onclick=()=>{size=b.dataset.v;draw()});draw();}

// ---------- booking flow ----------
const bk=$('#booking');
if(bk){const q=new URLSearchParams(location.search);
 const st={type:q.get('type')||'general',size:q.get('size')||'20',period:q.get('period')||'7'};
 const d=$('#date');if(d){const t=new Date();t.setDate(t.getDate()+1);t.setMinutes(t.getMinutes()-t.getTimezoneOffset());d.min=t.toISOString().slice(0,10);if(!d.value)d.value=d.min}
 const render=()=>{
  const sizes=PRICES[st.type];if(!sizes[st.size])st.size=Object.keys(sizes).pop();
  const s=sizes[st.size];if(!s.p[st.period])st.period=Object.keys(s.p).includes('7')?'7':Object.keys(s.p)[0];
  $$('[data-type]').forEach(b=>b.classList.toggle('on',b.dataset.type===st.type));
  $('#sizes').innerHTML=Object.entries(sizes).map(([k,v])=>{const lo=Math.min(...Object.values(v.p).map(x=>x[0]));return `<button type="button" class="opt ${k===st.size?'on':''}" data-size="${k}"><b>${v.label}</b><small>${v.dims}${v.tons?` · ${v.tons} tons`:''}</small><span class="pr">from ${money(lo)}</span></button>`}).join('');
  $$('[data-size]').forEach(b=>b.onclick=()=>{st.size=b.dataset.size;render()});
  $('#periods').innerHTML=Object.entries(s.p).map(([k,[a,x]])=>`<button type="button" class="opt ${k===st.period?'on':''}" data-period="${k}"><b>${PERIOD[k]}</b><span class="pr">${money(a)}</span><small>${x?`+$${x}/extra day`:'flat rate'}</small></button>`).join('');
  $$('[data-period]').forEach(b=>b.onclick=()=>{st.period=b.dataset.period;render()});
  const [amt,extra]=s.p[st.period];
  $('#s-size').textContent=s.label;$('#s-period').textContent=PERIOD[st.period];
  $('#s-tons').textContent=s.tons?`up to ${s.tons} tons`:'shingles only';
  $('#s-extra').textContent=extra?`+$${extra}/day`:'none';
  $('#s-date').textContent=d&&d.value?new Date(d.value+'T12:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}):'–';
  $('#s-total').textContent=money(amt);
  $('#oneday').style.display=(st.type==='general'&&st.period==='1')?'block':'none';
 };
 $$('[data-type]').forEach(b=>b.onclick=()=>{st.type=b.dataset.type;render()});
 if(d)d.onchange=render;render();
 bk.onsubmit=e=>{e.preventDefault();$('#msg').textContent='Prototype only: nothing was sent or charged. On the live site this order goes straight into your booking system (Docket or your current cart) and the customer gets a confirmation text.'};
}
