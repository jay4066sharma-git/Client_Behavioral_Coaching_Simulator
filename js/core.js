/* Core: utilities, persistent state, XP/levels, achievements, tab navigation */
const AUTHOR='Jay Sharma'; // set to '' to hide the byline in the footer
const $=id=>document.getElementById(id);
const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
if(AUTHOR)$('byline').textContent=' Built by '+AUTHOR+'.';

/* ---------- persistent state ---------- */
const KEY='mom_state_v2';
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
const S=Object.assign({xp:0,answers:0,best:0,skills:{},done:{},sessions:[],assessed:false,lab:false,ach:{},bias:[7,4,5,6,5,4],perfect:false},load()||{});
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let toastT;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),3200)}

/* ---------- levels / xp ---------- */
const LV=[{t:'Self-Aware Investor',x:0,d:'Bias tools and the first client sessions'},{t:'Behavioral Apprentice',x:400,d:'Basic coaching techniques'},{t:'Associate Coach',x:1000,d:'Handles loss-averse and overconfident clients'},{t:'Senior Coach',x:1800,d:'Reliable under crisis pressure'},{t:'Lead Behavioral Coach',x:2800,d:'Designs process-based guardrails'},{t:'Behavioral Specialist',x:4000,d:'Consistent across every client type'},{t:'Behavioral Master',x:5500,d:'Top tier'}];
function levelOf(xp){let l=0;LV.forEach((v,i)=>{if(xp>=v.x)l=i});return l}
function addXp(n){const before=levelOf(S.xp);S.xp+=n;const after=levelOf(S.xp);if(after>before)toast('🎉 Level up: '+LV[after].t);hdr()}
function hdr(){const l=levelOf(S.xp),nx=LV[l+1];$('hlv').textContent='Level '+(l+1);$('hxp').textContent=S.xp+' XP';$('hbar').style.width=(nx?Math.round((S.xp-LV[l].x)/(nx.x-LV[l].x)*100):100)+'%'}

/* ---------- achievements ---------- */
const ACH=[
 {id:'self',n:'Self-Aware',ic:'🔍',d:'Complete the bias assessment',ok:()=>S.assessed},
 {id:'save',n:'First Save',ic:'🛡️',d:'Give a best-practice response',ok:()=>S.best>=1},
 {id:'lab',n:'Stress Tester',ic:'⚓',d:'Run your own crisis scenario',ok:()=>S.lab},
 {id:'steady',n:'Steady Hand',ic:'🤝',d:'Finish a session with a good outcome',ok:()=>S.sessions.some(s=>s.o==='good')},
 {id:'perfect',n:'Flawless Session',ic:'🎯',d:'Three best responses in one session',ok:()=>S.perfect},
 {id:'voice',n:'Trusted Voice',ic:'🗣️',d:'70%+ best responses over 8+ answers',ok:()=>S.answers>=8&&S.best/S.answers>=.7},
 {id:'roster',n:'Full Roster',ic:'👥',d:'Complete a session with every client',ok:()=>CLIENTS.every(c=>S.done[c.id])},
 {id:'calm',n:'Calm in the Storm',ic:'🌊',d:'Good outcome with the pre-retirement couple',ok:()=>S.sessions.some(s=>s.c==='vikram'&&s.o==='good')},
 {id:'reality',n:'Reality Tester',ic:'📏',d:'Good outcome with the overconfident entrepreneur',ok:()=>S.sessions.some(s=>s.c==='rajesh'&&s.o==='good')},
 {id:'master',n:'Mind Over Markets Master',ic:'🏆',d:'Unlock every other achievement',ok:()=>ACH.filter(a=>a.id!=='master').every(a=>S.ach[a.id])}
];
function checkAch(){ACH.forEach(a=>{if(!S.ach[a.id]&&a.ok()){S.ach[a.id]=true;toast('🏅 Achievement: '+a.n)}});save()}

/* ---------- tabs ---------- */
function gt(t){
  const ids=['bias','coach','crisis','prof'];
  document.querySelectorAll('.nb').forEach((b,i)=>b.classList.toggle('on',ids[i]===t));
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('on'));
  $('p-'+t).classList.add('on');
  if(t==='crisis')lab(false);
  if(t==='prof')renderProf();
  window.scrollTo({top:0});
}
