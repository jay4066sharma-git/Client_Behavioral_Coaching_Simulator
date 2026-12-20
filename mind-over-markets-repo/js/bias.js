/* Bias profiler: 12-scenario assessment and profile scoring */
/* =====================================================
   1. BIAS PROFILER
===================================================== */
const BN=['Loss aversion','Overconfidence','Herding','Recency bias','Anchoring','Confirmation bias'];
const BIDS=['la','oc','he','re','an','cf'];
const BQ=[
 {b:0,q:'Your ₹10 lakh portfolio falls to ₹8.5 lakh in two months. What is your first instinct?',o:[['Sell some or all of it to stop the bleeding',2],['Check whether the plan still makes sense, then hold',0],['Stop opening the app, but feel uneasy',1]]},
 {b:0,q:'You must choose: a certain loss of ₹50,000, or a 50% chance of losing ₹1,00,000 (and 50% chance of losing nothing).',o:[['Take the gamble to avoid a sure loss',2],['Take the certain ₹50,000 loss',0],['It depends on the situation',1]]},
 {b:1,q:'How likely are you to beat the Nifty 50 over the next five years by picking stocks yourself?',o:[['Very likely. I follow the market closely',2],['Maybe 50/50',1],['Unlikely. Most professionals fail to do it',0]]},
 {b:1,q:'A stock you picked rises 18% in a quarter. You conclude…',o:[['I clearly have an edge. Time to size up',2],['Partly luck. One quarter proves little',0],['Good result. I will keep the same position',1]]},
 {b:2,q:'Your friends’ WhatsApp group is buzzing about a trending small-cap stock.',o:[['Buy quickly before I miss out',2],['Research it first, then decide',1],['Ignore it unless it fits my plan',0]]},
 {b:2,q:'A neighbour moved everything to FDs after a market fall. You think…',o:[['Maybe I should do the same',2],['Interesting. Let me compare it with my own plan',1],['Irrelevant. His goals are not mine',0]]},
 {b:3,q:'Markets rose 25% last year. What do you expect next year?',o:[['Another strong year, around 25%',2],['Something near the long-run average',0],['Probably a fall, since it rose so much',1]]},
 {b:3,q:'After one bad month in the market you usually…',o:[['Change my allocation',2],['Wait for my scheduled review date',0],['Read the news obsessively but do nothing',1]]},
 {b:4,q:'You bought a stock at ₹500. It is now ₹350.',o:[['Wait until it returns to ₹500 before selling',2],['Ask: “would I buy this at ₹350 today?”',0],['Average down mechanically',1]]},
 {b:4,q:'A fund’s NAV fell from ₹100 to ₹80. It looks “cheap”.',o:[['Yes. It is 20% below its peak',2],['Price history is not the test. Fundamentals are',0],['I am not sure',1]]},
 {b:5,q:'A negative news story appears about a stock you own.',o:[['Search for articles saying it is temporary',2],['Read both the bull and bear cases',0],['Skim it and move on',1]]},
 {b:5,q:'Before buying an investment, you mostly…',o:[['Read material that supports my thesis',2],['Actively look for reasons it could fail',0],['Ask a friend what they think',1]]}
];
let bqi=-1,bqa=[],bqo=[];
function bqRender(){
  const el=$('bq');
  if(bqi<0){
    el.innerHTML=`<div class="ctitle">🧭 12-scenario assessment</div><p style="font-size:13px;color:var(--ts);margin-bottom:11px">Answer 12 quick scenarios to measure six biases. Your sliders update automatically.${S.assessed?' <span class="badge bg">Completed</span>':''}</p><button class="btn" onclick="bqStart()">${S.assessed?'Retake':'Start'} assessment</button>`;return;
  }
  const q=BQ[bqi];
  el.innerHTML=`<div class="ctitle">🧭 Question ${bqi+1} of ${BQ.length}</div><div class="gwrap"><div class="gfill" style="width:${bqi/BQ.length*100}%;background:var(--pu)"></div></div><p style="font-size:14px;font-weight:600;margin-bottom:11px;line-height:1.5">${q.q}</p>${bqo.map(i=>`<button class="cbtn" onclick="bqPick(${i})">${q.o[i][0]}</button>`).join('')}`;
}
function bqStart(){bqi=0;bqa=[];bqo=shuf([0,1,2]);bqRender()}
function bqPick(i){
  bqa.push(BQ[bqi].o[i][1]);bqi++;
  if(bqi>=BQ.length){
    const sums=[0,0,0,0,0,0];BQ.forEach((q,k)=>sums[q.b]+=bqa[k]);
    S.bias=sums.map(s=>1+Math.round(s/4*9));
    BIDS.forEach((id,k)=>$('s'+id).value=S.bias[k]);
    const first=!S.assessed;S.assessed=true;if(first)addXp(150);
    bqi=-1;bqRender();ub(false);checkAch();save();toast('Profile updated from your answers');
  }else{bqo=shuf([0,1,2]);bqRender()}
}
function ub(manual){
  const vs=BIDS.map(id=>{const v=+$('s'+id).value;$('v'+id).textContent=v;return v});
  if(manual){S.bias=vs.slice();save()}
  const [la,oc,he,re,an,cf]=vs;
  const ov=Math.round(vs.reduce((a,b)=>a+b,0)/6*10);
  const di=clamp(110-ov,10,100);
  const wt=la*.3+oc*.25+he*.2+re*.15+(an+cf)*.05;
  const gp=wt/10*3.5;
  const dom=BN[vs.indexOf(Math.max(...vs))];
  const base=1.11,g1=Math.pow(base,25),g2=Math.pow(base-gp/100,25);
  $('bstats').innerHTML=`
    <div class="stat"><div class="slbl">Behavioral risk</div><div class="sval">${ov}/100</div><div class="ssub"><span class="badge ${ov>60?'br':ov>40?'ba':'bg'}">${ov>60?'High':ov>40?'Moderate':'Low'}</span></div></div>
    <div class="stat"><div class="slbl">Discipline score</div><div class="sval">${di}/100</div><div class="ssub">Process adherence</div></div>
    <div class="stat"><div class="slbl">Est. behavior gap</div><div class="sval">${gp.toFixed(1)}%</div><div class="ssub">Return drag per year</div></div>`;
  $('bpc').innerHTML=`<div class="ctitle">👤 Your behavioral profile</div><p style="font-size:13px;color:var(--ts);line-height:1.6;margin-bottom:8px">Primary bias: <strong style="color:var(--pu)">${dom}</strong>. Estimated behavior gap: <strong style="color:var(--re)">${gp.toFixed(1)}%</strong> a year.<br>₹1 lakh compounding for 25 years at 11% becomes <strong>₹${g1.toFixed(1)} lakh</strong>. With this gap it becomes <strong>₹${g2.toFixed(1)} lakh</strong>.</p><div class="note">💡 Start coaching ${dom.toLowerCase()} first, using process guardrails and evidence-based reframing.<br>The gap is an illustrative model (research on investor behavior typically reports gaps of a percentage point or two a year, varying by study and market).</div>`;
  const BD=[
    {d:'Losses feel roughly twice as painful as equal gains. It drives panic selling and holding losers.',tip:'Reframe around goal progress. Use pre-commitment rules and cooling-off periods.'},
    {d:'Overestimating skill and control. It leads to excess trading and concentrated bets.',tip:'Compare a 5-year risk-adjusted record with the benchmark. Run a calibration exercise.'},
    {d:'Following the crowd, which feeds bubbles and panics.',tip:'Show how crowd favourites behaved at past market peaks and troughs.'},
    {d:'Projecting recent trends indefinitely into the future.',tip:'Anchor to long-run base rates and return distributions.'},
    {d:'Over-weighting the first number seen, such as purchase price.',tip:'Move the anchor from cost basis to goal progress and fundamentals.'},
    {d:'Seeking evidence that agrees and discounting what does not.',tip:'Pre-mortem analysis, a devil’s advocate and structured contrary evidence.'}
  ];
  $('blist').innerHTML=BD.map((b,i)=>`<div class="biascard"><div style="display:flex;align-items:center;gap:9px;margin-bottom:4px"><span style="font-size:13px;font-weight:700;flex:1">${BN[i]}</span><span class="badge ${vs[i]>7?'br':vs[i]>4?'ba':'bg'}">${vs[i]}/10</span></div><div class="note" style="margin-bottom:4px">${b.d}</div><div class="gwrap"><div class="gfill" style="width:${vs[i]*10}%;background:${vs[i]>7?'#E53935':vs[i]>4?'#F57C00':'#2E7D32'}"></div></div><div style="font-size:12px;color:var(--te);background:var(--lte);padding:6px 9px;border-radius:7px;line-height:1.5">💡 ${b.tip}</div></div>`).join('');
}
