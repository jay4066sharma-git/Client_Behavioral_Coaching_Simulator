/* Progress tab: skills, achievements, report export, reset */
/* =====================================================
   4. PROGRESS
===================================================== */
function renderProf(){
  const acc=S.answers?Math.round(S.best/S.answers*100):0,l=levelOf(S.xp),nx=LV[l+1];
  $('pstats').innerHTML=`<div class="stat"><div class="slbl">Level</div><div class="sval" style="font-size:15px">${LV[l].t}</div><div class="ssub">${nx?(nx.x-S.xp)+' XP to next':'Max level'}</div></div><div class="stat"><div class="slbl">Total XP</div><div class="sval">${S.xp}</div><div class="ssub">Across all activities</div></div><div class="stat"><div class="slbl">Best-response rate</div><div class="sval">${acc}%</div><div class="ssub">${S.best} of ${S.answers} responses</div></div><div class="stat"><div class="slbl">Sessions completed</div><div class="sval">${S.sessions.length}</div><div class="ssub">${Object.keys(S.done).length} of ${CLIENTS.length} clients</div></div>`;
  $('skills').innerHTML=SKILLS.map(k=>{const v=S.skills[k]||[0,0],p=v[1]?Math.round(v[0]/v[1]*100):0;return `<div class="erow"><div class="elr"><span>${k}</span><span>${v[1]?p+'%':'—'}</span></div><div class="gwrap"><div class="gfill" style="width:${p}%;background:var(--pu)"></div></div></div>`}).join('')+'<div class="note">Share of best-practice responses for each skill. Complete coaching sessions to fill these in.</div>';
  $('achs').innerHTML=ACH.map(a=>{const ok=!!S.ach[a.id];return `<div class="achitem ${ok?'':'lk'}"><div style="font-size:20px">${a.ic}</div><div><div style="font-size:13px;font-weight:700">${a.n}</div><div class="note">${a.d}</div></div>${ok?'<span class="badge bg" style="margin-left:auto">Earned</span>':'<span class="note" style="margin-left:auto">Locked</span>'}</div>`}).join('');
  $('lvls').innerHTML=LV.map((v,i)=>`<div class="lrow"><div class="ldot ${i<l?'dn':i===l?'cu':'lk'}">${i+1}</div><div style="flex:1"><div style="font-size:13px;font-weight:${i===l?700:500}">${v.t} ${i===l?'<span class="badge bp">Current</span>':''}</div><div class="note">${v.d}</div></div><div class="note">${v.x}+ XP</div></div>`).join('');
  $('hist2').innerHTML=S.sessions.length?S.sessions.slice(0,8).map(s=>`<div class="ivitem"><div style="flex:1;font-size:13px">${s.n}<div class="note">${s.d} · ${s.b}/${s.t} best</div></div><span class="badge ${s.o==='good'?'bg':s.o==='mid'?'ba':'br'}">${s.o==='good'?'Good':s.o==='mid'?'Uncertain':'Poor'}</span></div>`).join(''):'<div class="note">No sessions yet. Try “Coach a Client”.</div>';
}
function exportReport(){
  const l=levelOf(S.xp),acc=S.answers?Math.round(S.best/S.answers*100):0;
  let t=`MIND OVER MARKETS — COACHING REPORT\nGenerated ${new Date().toLocaleDateString()}\n\nLevel: ${LV[l].t}\nXP: ${S.xp}\nBest-response rate: ${acc}% (${S.best}/${S.answers})\n\nBIAS PROFILE (1-10)\n`;
  BN.forEach((n,i)=>t+=`  ${n}: ${S.bias[i]}\n`);
  t+='\nSKILLS\n';SKILLS.forEach(k=>{const v=S.skills[k]||[0,0];t+=`  ${k}: ${v[1]?Math.round(v[0]/v[1]*100)+'%':'n/a'}\n`});
  t+='\nSESSIONS\n';S.sessions.forEach(s=>t+=`  ${s.d}  ${s.n}  ${s.o}  ${s.b}/${s.t}\n`);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download='coaching-report.txt';a.click();
}
function resetAll(){
  if(!confirm('Reset all progress? This cannot be undone.'))return;
  try{localStorage.removeItem(KEY)}catch(e){}
  location.reload();
}
