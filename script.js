<script>
/* ============ DUMMY DATA ============ */
const days = [];
const base = new Date('2026-05-17');
for(let i=0;i<31;i++){const d=new Date(base);d.setDate(base.getDate()+i);days.push(`${d.getMonth()+1}/${d.getDate()}`);}

const answered = [18,17,24,25,17,18,9,6,9,24,12,10,18,7,11,18,24,19,24,24,5,12,20,21,11,16,13,7,6,13,0];
const dna      = [31,42,38,47,42,30,3,22,46,32,32,17,26,5,21,37,37,49,47,23,15,20,34,26,36,34,32,18,28,39,0];
const apptsD   = [1,2,2,2,0,1,1,2,1,3,1,0,2,0,1,2,2,2,2,1,1,1,2,2,2,0,0,0,0,0,0];

const colors={blue:'#2f7bf6',blueDeep:'#1e5fd6',blueSoft:'#a8c9fb',violet:'#7c3aed',green:'#16a34a',amber:'#d97706',red:'#dc2626',teal:'#0d9488',ink:'#1e293b',soft:'#64748b',line:'#e2e8f0'};

/* ============ KPIs ============ */
const kpis=[
  {key:'total',val:'1,377',cap:'Total Calls',accent:colors.blue,wash:'#eaf2ff',
   icon:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.6.7 2.34a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.74-1.27a2 2 0 0 1 2.11-.45c.74.34 1.53.57 2.34.7A2 2 0 0 1 22 16.92Z"/>'},
  {key:'unique',val:'984',cap:'Unique Calls',accent:colors.violet,wash:'#ede9fe',
   tip:'<b>Unique calls</b> counts each contact only once. If you dialed the same person 4 times, total calls = 4 but unique calls = 1. This shows how many distinct people you actually reached.',
   icon:'<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'},
  {key:'minutes',val:'1,528',cap:'Minutes',accent:colors.teal,wash:'#ccfbf1',
   icon:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'},
  {key:'spent',val:'$305.51',cap:'Spent',accent:colors.green,wash:'#dcfce7',
   icon:'<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'},
  {key:'answered',val:'455',pct:'33.0%',cap:'Answered',accent:colors.blue,wash:'#eaf2ff',
   icon:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.6.7 2.34a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6"/>'},
  {key:'transfers',val:'48',pct:'3.5%',cap:'Transfers',accent:colors.indigo||'#4f46e5',wash:'#e0e7ff',
   icon:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>'},
  {key:'booked',val:'100',pct:'7.3%',cap:'Booked',accent:colors.green,wash:'#dcfce7',
   icon:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>'},
  {key:'busy',val:'126',pct:'9.2%',cap:'Busy',accent:colors.amber,wash:'#fef3c7',
   icon:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>'},
  {key:'noanswer',val:'922',pct:'67.0%',cap:'No Answer',accent:colors.red,wash:'#fee2e2',
   icon:'<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.34.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 8.63 19M1 1l22 22"/>'},
  {key:'voicemail',val:'164',pct:'11.9%',cap:'Voicemail',accent:colors.teal,wash:'#ccfbf1',
   icon:'<circle cx="6" cy="14" r="4"/><circle cx="18" cy="14" r="4"/><line x1="6" y1="18" x2="18" y2="18"/>'},
];

function renderKpis(){
  document.getElementById('kpiGrid').innerHTML=kpis.map(k=>`
    <div class="kpi" style="--accent:${k.accent};--wash:${k.wash}" onclick="drillKpi('${k.key}','${k.cap}')">
      <div class="arrow-cta"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m9 18 6-6-6-6"/></svg></div>
      <div class="ic"><svg viewBox="0 0 24 24">${k.icon}</svg></div>
      <div class="val">${k.val}</div>
      <div class="cap">${k.cap}${k.tip?`<span class="info">i<span class="tip">${k.tip}</span></span>`:''}</div>
      ${k.pct?`<div class="pct">${k.pct} of total</div>`:''}
    </div>`).join('');
}
renderKpis();

/* ============ FUNNEL ============ */
const funnel=[
  {nm:'Total Calls',val:1377,sub:'every dial placed',color:colors.blue,w:100},
  {nm:'Connected',val:455,sub:'someone picked up',color:'#3b82f6',w:74,drop:'67% no answer'},
  {nm:'Engaged 30s+',val:343,sub:'real conversation',color:colors.teal,w:55,drop:'25% quick hang-ups'},
  {nm:'Transferred',val:48,sub:'passed to a human',color:colors.violet,w:30,drop:''},
  {nm:'Booked',val:100,sub:'appointment set',color:colors.green,w:22,drop:''},
];
document.getElementById('funnel').innerHTML=funnel.map(f=>`
  <div class="funnel-row" onclick="drillKpi('${f.nm}','${f.nm}')">
    <div class="funnel-bar-track">
      <div class="funnel-bar" style="background:linear-gradient(90deg,${f.color},${f.color}cc);width:${f.w}%">${f.val.toLocaleString()}</div>
      <div class="funnel-meta"><span class="nm">${f.nm}</span><span class="sb">${f.sub}</span></div>
      ${f.drop?`<span class="funnel-drop">↓ ${f.drop}</span>`:''}
    </div>
  </div>`).join('');

/* ============ DONUT ============ */
const outcome=[
  {l:'No Answer',v:922,c:colors.red},
  {l:'Answered',v:455-100-48,c:colors.blue},
  {l:'Voicemail',v:164,c:colors.teal},
  {l:'Busy',v:126,c:colors.amber},
  {l:'Booked',v:100,c:colors.green},
  {l:'Transferred',v:48,c:colors.violet},
];
const oTotal=outcome.reduce((a,b)=>a+b.v,0);
new Chart(document.getElementById('donut'),{
  type:'doughnut',
  data:{labels:outcome.map(o=>o.l),datasets:[{data:outcome.map(o=>o.v),backgroundColor:outcome.map(o=>o.c),borderWidth:3,borderColor:'#fff',hoverOffset:8}]},
  options:{cutout:'70%',plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>` ${c.label}: ${c.raw} (${(c.raw/oTotal*100).toFixed(1)}%)`}}}}
});
document.getElementById('donutLegend').innerHTML=outcome.map(o=>`
  <div class="legend-item" onclick="drillKpi('${o.l}','${o.l}')">
    <span class="legend-dot" style="background:${o.c}"></span>
    <span class="ln">${o.l}</span>
    <span class="lv">${o.v}</span>
    <span class="lp">${(o.v/oTotal*100).toFixed(1)}%</span>
  </div>`).join('');

/* ============ TREND ============ */
let trendChart;
function buildTrend(group){
  let lbl=days, ans=answered, nc=dna, ap=apptsD;
  if(group==='week'){
    lbl=[];ans=[];nc=[];ap=[];
    for(let i=0;i<days.length;i+=7){
      lbl.push('Wk '+(i/7+1));
      ans.push(answered.slice(i,i+7).reduce((a,b)=>a+b,0));
      nc.push(dna.slice(i,i+7).reduce((a,b)=>a+b,0));
      ap.push(apptsD.slice(i,i+7).reduce((a,b)=>a+b,0));
    }
  }
  const ctx=document.getElementById('trend');
  if(trendChart)trendChart.destroy();
  const g=ctx.getContext('2d');
  const gA=g.createLinearGradient(0,0,0,300);gA.addColorStop(0,'rgba(47,123,246,.35)');gA.addColorStop(1,'rgba(47,123,246,0)');
  trendChart=new Chart(ctx,{
    data:{labels:lbl,datasets:[
      {type:'bar',label:'Answered',data:ans,backgroundColor:'#2f7bf6',borderRadius:6,stack:'s',maxBarThickness:26},
      {type:'bar',label:'Not Connected',data:nc,backgroundColor:'#dbe7f7',borderRadius:6,stack:'s',maxBarThickness:26},
      {type:'line',label:'Appointments',data:ap,borderColor:colors.green,backgroundColor:colors.green,borderWidth:3,tension:.4,pointRadius:4,pointHoverRadius:7,yAxisID:'y2',fill:false},
    ]},
    options:{
      responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},
      onClick:(e,el)=>{if(el.length){drillDay(lbl[el[0].index]);}},
      plugins:{legend:{position:'bottom',labels:{usePointStyle:true,pointStyle:'circle',padding:18,font:{size:12,weight:'600'}}},
        tooltip:{padding:12,boxPadding:6,usePointStyle:true}},
      scales:{
        x:{stacked:true,grid:{display:false},ticks:{font:{size:11},color:colors.soft}},
        y:{stacked:true,beginAtZero:true,grid:{color:'#f1f5f9'},ticks:{font:{size:11},color:colors.soft},title:{display:true,text:'Calls',font:{size:11,weight:'600'},color:colors.soft}},
        y2:{position:'right',beginAtZero:true,grid:{display:false},ticks:{font:{size:11},color:colors.green,stepSize:1},title:{display:true,text:'Bookings',font:{size:11,weight:'600'},color:colors.green}},
      }
    }
  });
}
buildTrend('day');
document.querySelectorAll('#trendSeg button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#trendSeg button').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');buildTrend(b.dataset.g);
});

/* ============ DROP-OFF ============ */
new Chart(document.getElementById('dropoff'),{
  type:'bar',
  data:{labels:['0–10 sec','10–30 sec','30–60 sec','60+ sec'],
    datasets:[{data:[27,85,103,231],backgroundColor:['#fecaca','#fca5a5','#93c5fd','#2f7bf6'],borderRadius:10,maxBarThickness:90}]},
  options:{responsive:true,maintainAspectRatio:false,
    onClick:(e,el)=>{if(el.length)drillKpi('drop','Calls in '+['0–10 sec','10–30 sec','30–60 sec','60+ sec'][el[0].index]+' bucket')},
    plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>` ${c.raw} calls`}}},
    scales:{x:{grid:{display:false},ticks:{font:{size:12,weight:'600'},color:colors.soft}},
      y:{beginAtZero:true,grid:{color:'#f1f5f9'},ticks:{font:{size:11},color:colors.soft}}}}
});

/* ============ APPTS LINE ============ */
const aCtx=document.getElementById('appts').getContext('2d');
const aGrad=aCtx.createLinearGradient(0,0,0,260);aGrad.addColorStop(0,'rgba(22,163,74,.3)');aGrad.addColorStop(1,'rgba(22,163,74,0)');
new Chart(aCtx,{
  type:'line',
  data:{labels:days,datasets:[{data:apptsD,borderColor:colors.green,backgroundColor:aGrad,borderWidth:2.5,tension:.4,fill:true,pointRadius:3,pointHoverRadius:7,pointBackgroundColor:colors.green}]},
  options:{responsive:true,maintainAspectRatio:false,
    onClick:(e,el)=>{if(el.length)drillDay(days[el[0].index])},
    plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>` ${c.raw} booked`}}},
    scales:{x:{grid:{display:false},ticks:{font:{size:10},color:colors.soft,maxRotation:0,autoSkip:true,maxTicksLimit:10}},
      y:{beginAtZero:true,grid:{color:'#f1f5f9'},ticks:{font:{size:11},color:colors.soft,stepSize:1}}}}
});

/* ============ AGENT BARS ============ */
const agentRate=[
  {nm:'SimpleTalk Inbound',v:100},{nm:'Website Demo Call',v:22.45},{nm:'SimpleTalk PAYGO',v:22.22},
  {nm:'Lead Score 2 Opt-in',v:6.48},{nm:'Lead Score 3 Opt-in',v:5.26},
];
document.getElementById('agentRate').innerHTML=agentRate.map(a=>`
  <div class="hbar" onclick="drillKpi('agent','${a.nm} — booking rate')">
    <div class="hbar-top"><span class="nm">${a.nm}</span><span class="vl">${a.v}%</span></div>
    <div class="hbar-track"><div class="hbar-fill" style="width:${a.v}%"></div></div>
  </div>`).join('');

const agentTime=[
  {nm:'Lead Score 3 Opt-in',v:6.5,mx:7},{nm:'SimpleTalk PAYGO',v:5.78,mx:7},{nm:'Website Demo Call',v:5.01,mx:7},
  {nm:'Lead Score 2 Opt-in',v:4.07,mx:7},{nm:'SimpleTalk Inbound',v:1.7,mx:7},
];
document.getElementById('agentTime').innerHTML=agentTime.map(a=>`
  <div class="hbar" onclick="drillKpi('agent','${a.nm} — talk time')">
    <div class="hbar-top"><span class="nm">${a.nm}</span><span class="vl">${a.v} min</span></div>
    <div class="hbar-track"><div class="hbar-fill" style="width:${a.v/a.mx*100}%"></div></div>
  </div>`).join('');

/* ============ DRILLDOWN ============ */
const names=['Jordan M.','Casey L.','Riley P.','Avery T.','Morgan S.','Drew K.','Quinn R.','Sasha B.','Devon W.','Harper J.'];
const statuses=[['Booked','#16a34a','#dcfce7'],['Answered','#2f7bf6','#eaf2ff'],['No Answer','#dc2626','#fee2e2'],['Voicemail','#0d9488','#ccfbf1'],['Transferred','#7c3aed','#ede9fe']];
function randLog(n=8){let h='';for(let i=0;i<n;i++){const nm=names[i%names.length];const s=statuses[Math.floor(Math.random()*statuses.length)];const min=(Math.random()*6).toFixed(1);
  h+=`<div class="log-row"><div class="av">${nm.split(' ')[0][0]}${nm.split(' ')[1][0]}</div>
    <div class="li"><div class="nm">${nm}</div><div class="mt">+1 (555) ${100+i}-${4000+i*7} · ${min} min</div></div>
    <span class="st" style="background:${s[2]};color:${s[1]}">${s[0]}</span></div>`;}return h;}
function drillKpi(key,title){openDrawer(title,'Showing matching call logs from this period');}
function drillDay(d){openDrawer('Calls on '+d,'All calls placed on this day');}
function openDrawer(title,sub){
  document.getElementById('drawerTitle').textContent=title;
  document.getElementById('drawerSub').textContent=sub;
  document.getElementById('drawerBody').innerHTML=randLog(10);
  document.getElementById('drawer').classList.add('show');
  document.getElementById('drawerBg').classList.add('show');
}
function closeDrawer(){document.getElementById('drawer').classList.remove('show');document.getElementById('drawerBg').classList.remove('show');}

/* ============ COMPARISON ============ */
let saved=[];let selected=[];
function openSaveModal(){document.getElementById('saveModal').classList.add('show');}
function closeSaveModal(){document.getElementById('saveModal').classList.remove('show');}
function quickRange(f,t,n){document.getElementById('rangeFrom').value=f;document.getElementById('rangeTo').value=t;document.getElementById('rangeName').value=n;}
function fmt(d){const[y,m,da]=d.split('-');return `${+m}/${+da}`;}
function metricsFor(seed){
  // deterministic-ish dummy metrics
  const r=(min,max)=>Math.round(min+Math.abs(Math.sin(seed))*(max-min));
  return {
    'Total Calls':r(900,1400),'Unique Calls':r(700,1000),'Answered':r(350,500),
    'Booked':r(60,120),'Spent ($)':r(200,360),'Answer Rate (%)':r(28,40),'Booking Rate (%)':(r(50,90)/10),
  };
}
let seedCounter=1;
function saveRange(){
  const n=document.getElementById('rangeName').value.trim()||'Untitled range';
  const f=document.getElementById('rangeFrom').value, t=document.getElementById('rangeTo').value;
  if(saved.length>=4){toast('Max 4 saved ranges');return;}
  const m=metricsFor(seedCounter*1.7+saved.length);seedCounter++;
  saved.push({id:Date.now(),name:n,from:f,to:t,metrics:m});
  closeSaveModal();renderChips();
  // auto-select up to 2
  selected=saved.slice(-2).map(s=>s.id);renderCmp();
  toast('Range saved — '+n);
}
function renderChips(){
  const wrap=document.getElementById('savedChips');
  const add=`<button class="btn btn-ghost" onclick="openSaveModal()"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>Save current range</button>`;
  wrap.innerHTML=saved.map(s=>`
    <div class="saved-chip ${selected.includes(s.id)?'sel':''}" onclick="toggleSel(${s.id})">
      <span class="dot"></span>${s.name} <span style="color:var(--ink-faint);font-weight:500">(${fmt(s.from)}–${fmt(s.to)})</span>
      <span class="x" onclick="event.stopPropagation();delRange(${s.id})">✕</span>
    </div>`).join('')+add;
}
function toggleSel(id){
  if(selected.includes(id)){selected=selected.filter(x=>x!==id);}
  else{if(selected.length>=2)selected.shift();selected.push(id);}
  renderChips();renderCmp();
}
function delRange(id){saved=saved.filter(s=>s.id!==id);selected=selected.filter(x=>x!==id);renderChips();renderCmp();}
function renderCmp(){
  const area=document.getElementById('cmpArea');
  if(selected.length===0){
    area.innerHTML=`<div class="empty-cmp">
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="18" rx="1.5"/><rect x="14" y="3" width="7" height="18" rx="1.5"/></svg>
      <p>Save a date range, then save a second one — they'll appear here side by side so you can compare bookings, spend and answer rates at a glance.</p></div>`;
    return;
  }
  if(selected.length===1){
    const a=saved.find(s=>s.id===selected[0]);
    area.innerHTML=`<div class="cmp-grid"><div class="cmp-col a">${colHead(a,'A')}${colRows(a)}</div>
      <div class="cmp-col" style="border-style:dashed;display:grid;place-items:center;min-height:200px">
        <div class="empty-cmp" style="padding:20px"><p>Pick a second saved range to compare against <b>${a.name}</b>.</p></div></div></div>`;
    return;
  }
  const a=saved.find(s=>s.id===selected[0]),b=saved.find(s=>s.id===selected[1]);
  const keys=Object.keys(a.metrics);
  area.innerHTML=`<div class="cmp-grid">
    <div class="cmp-col a">${colHead(a,'A')}${colRows(a)}</div>
    <div class="cmp-col b">${colHead(b,'B')}${colRows(b,a)}</div>
  </div>${verdict(a,b)}`;
}
function colHead(s,tag){return `<div class="cmp-col-head"><span class="rng">${s.name} <span style="font-weight:500;color:var(--ink-faint);font-size:12px">${fmt(s.from)}–${fmt(s.to)}</span></span><span class="tag">${tag}</span></div>`;}
function colRows(s,compareTo){
  return `<div class="cmp-rows">`+Object.entries(s.metrics).map(([k,v])=>{
    let d='';
    if(compareTo){const o=compareTo.metrics[k];const diff=v-o;const p=o?((diff/o)*100):0;
      const cls=diff>0?'up':diff<0?'down':'flat';const ar=diff>0?'▲':diff<0?'▼':'—';
      d=`<span class="delta ${cls}">${ar} ${Math.abs(p).toFixed(0)}%</span>`;}
    return `<div class="cmp-row"><span class="ck">${k}</span><span class="cv"><span class="cval">${v}</span>${d}</span></div>`;
  }).join('')+`</div>`;
}
function verdict(a,b){
  const bookA=a.metrics['Booking Rate (%)'],bookB=b.metrics['Booking Rate (%)'];
  const better=bookB>=bookA?b:a, worse=bookB>=bookA?a:b;
  const diff=Math.abs(bookB-bookA).toFixed(1);
  const spendA=a.metrics['Spent ($)'],spendB=b.metrics['Spent ($)'];
  return `<div class="verdict">
    <div class="vic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></div>
    <div><h4>What changed</h4>
    <p><b>${better.name}</b> booked at <b>${better.metrics['Booking Rate (%)']}%</b> vs ${worse.metrics['Booking Rate (%)']}% — a ${diff}-point swing. It spent $${better.metrics['Spent ($)']} for ${better.metrics['Booked']} bookings, while ${worse.name} spent $${worse.metrics['Spent ($)']} for ${worse.metrics['Booked']}. ${better===b?'Recent effort is paying off — keep doing what changed.':'The earlier period performed better — worth reviewing what shifted.'}</p></div></div>`;
}
renderCmp();

/* ============ TOAST ============ */
let toastT;
function toast(msg){
  const t=document.getElementById('toast');
  t.innerHTML=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>${msg}`;
  t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2600);
}

/* esc closes */
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();closeSaveModal();}});
</script>
