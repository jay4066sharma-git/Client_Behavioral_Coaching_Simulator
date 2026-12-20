/* Coaching simulator: client personas, dialogue engine, live client state */
/* =====================================================
   2. COACHING SIMULATOR
===================================================== */
const SKILLS=['Empathy','Reframing','Reality-testing','De-escalation','Process design'];
const CLIENTS=[
{id:'priya',name:'Priya Sharma',init:'PS',age:35,job:'IT professional',city:'Bengaluru',pf:'₹25 lakh',goal:'Retire in 25 years',tag:'Loss aversion 8/10',also:'Recency bias · Anchoring',col:'#922B21',bgc:'#FDEDEC',press:'fear',thr:55,
 st:{fear:82,conf:35,trust:65,stress:75},
 react:{best:'Okay… that actually helps. I had not thought about it that way.',mixed:'Hmm. I am not sure that really answers my worry.',poor:'That does not feel like you are hearing me at all.'},
 out:{good:'Priya agrees to stay invested and books a review for next quarter.',mid:'Priya agrees to wait 48 hours before touching anything, but she is still uneasy.',bad:'Priya moves a large part of the portfolio to FDs that evening.'},
 rounds:[
 {say:'My portfolio is down ₹4.5 lakh! I cannot take this anymore. Should I move everything to FD?',opts:[
  {t:'Yes, FD is safer. Let’s protect what you have.',q:'poor',sk:'Reframing',fb:'Validates panic selling. It locks in the loss and misses the recovery, the costliest advisor mistake.'},
  {t:'I understand the stress. Let’s look at what your portfolio needs to do over 25 years, not today.',q:'best',sk:'Reframing',fb:'Moves the focus from portfolio value to goal progress and engages slower, deliberate thinking (CALM: Clarify + Maintain).'},
  {t:'Markets always recover. Just stop worrying.',q:'poor',sk:'Reframing',fb:'Dismisses the emotion instead of addressing it. Telling clients not to worry erodes trust.'}]},
 {say:'But what if it drops another 20%? I feel sick every time I open the app. My money is disappearing.',opts:[
  {t:'You are right to be worried. Let’s move 50% to safety.',q:'poor',sk:'Empathy',fb:'Partial capitulation still locks in losses and validates fear-driven decisions.'},
  {t:'That fear is completely normal. It means you care about your future. Let’s look at historical recoveries together.',q:'best',sk:'Empathy',fb:'Acknowledges the emotion first (CALM: Acknowledge, Listen), then moves to evidence (Maintain).'},
  {t:'If you move to FD you will never beat inflation. You cannot afford this.',q:'mixed',sk:'Empathy',fb:'The content is right but it lands as pressure. She may comply resentfully or look for another advisor.'}]},
 {say:'I read that we are heading into a recession. Maybe I should move 50% out?',opts:[
  {t:'Ignore that article. Journalists do not understand markets.',q:'poor',sk:'Reality-testing',fb:'Dismisses her source and makes her feel foolish. It sets up an adversarial dynamic.'},
  {t:'Even if a recession comes, and no one can predict that, let’s see what it meant historically for a 25-year investor.',q:'best',sk:'Reality-testing',fb:'Admits uncertainty honestly, uses evidence and ties it to her own horizon. A good antidote to confirmation bias.'},
  {t:'Recessions are great buying opportunities! We should invest more.',q:'poor',sk:'Reality-testing',fb:'Tone-deaf during active panic. She needs grounding, not cheerleading.'}]}
 ]},
{id:'rajesh',name:'Rajesh Gupta',init:'RG',age:45,job:'Entrepreneur',city:'Mumbai',pf:'₹1.2 crore',goal:'Retire at 55',tag:'Overconfidence 9/10',also:'Confirmation bias · Illusion of control',col:'#7D6608',bgc:'#FEF9E7',press:'conf',thr:60,
 st:{fear:15,conf:92,trust:55,stress:20},
 react:{best:'Hm. Fair point. I had not looked at it from that angle.',mixed:'You sound like every cautious advisor I have met.',poor:'Whatever. I will do it my own way.'},
 out:{good:'Rajesh agrees to cap the concentrated position and stress-test it before acting.',mid:'Rajesh agrees to think about it, though he is still drawn to the three stocks.',bad:'Rajesh moves 40% into the three stocks without telling you.'},
 rounds:[
 {say:'I have been in markets for 15 years. Last quarter I made 18% while my fund made only 11%. I know when to buy and sell.',opts:[
  {t:'Impressive! Let’s review your stock picks then.',q:'poor',sk:'Reality-testing',fb:'Reinforces overconfidence. One quarter is statistically meaningless and you have stopped coaching.'},
  {t:'Great quarter. Can we look at your 5-year risk-adjusted return versus the Nifty?',q:'best',sk:'Reality-testing',fb:'Acknowledges the win without inflating it, then brings in longer-term evidence (WRAP: Reality-test).'},
  {t:'One good quarter means nothing. Most active investors underperform.',q:'mixed',sk:'Reality-testing',fb:'Accurate, but delivered adversarially. He will file it under defensive advisor talk.'}]},
 {say:'I want to put 40% into 3 small-cap stocks I have been researching. Very confident about them.',opts:[
  {t:'Three stocks is risky. Let’s limit it to one.',q:'mixed',sk:'Reframing',fb:'An arbitrary compromise with no evidence. He may do all three anyway.'},
  {t:'Tell me about your research process. What would need to be true for all three to go wrong at once?',q:'best',sk:'Reframing',fb:'Widens options and reality-tests. Getting him to articulate the downside engages deliberate thinking without confrontation.'},
  {t:'I cannot recommend 40% in 3 stocks. It is against my fiduciary duty.',q:'mixed',sk:'Reframing',fb:'Correct position, wrong tactic. Invoking duty triggers reactance and he may act without you.'}]},
 {say:'You keep talking about diversification. That is for people who do not know what they are doing.',opts:[
  {t:'You are right. Diversification is for people without conviction.',q:'poor',sk:'Reality-testing',fb:'Abandons your professional responsibility. You are validating a harmful belief.'},
  {t:'Let’s run the numbers: what does your retirement look like if these 3 stocks fall 50%?',q:'best',sk:'Reality-testing',fb:'Making the downside concrete is one of the most effective overconfidence interventions. Specific numbers beat narrative.'},
  {t:'Markowitz won a Nobel Prize for diversification. You think you know better?',q:'poor',sk:'Reality-testing',fb:'A condescending ego threat. He tunes out and stops listening.'}]}
 ]},
{id:'vikram',name:'Vikram & Anjali Desai',init:'VD',age:52,job:'Approaching retirement',city:'Delhi',pf:'₹3.5 crore',goal:'Retire in 3 years',tag:'Panic + loss aversion 9/10',also:'Recency bias · Herding (neighbour effect)',col:'#6C3483',bgc:'#F5EEF8',press:'fear',thr:60,
 st:{fear:90,conf:20,trust:58,stress:95},
 react:{best:'Thank you. It is a relief to hear this step by step.',mixed:'I suppose… but that does not settle it for us.',poor:'That makes us feel even more anxious, honestly.'},
 out:{good:'The Desais agree to review their funded status and hold off on any big changes.',mid:'The Desais pause for a few days but remain divided.',bad:'Vikram sells most of the equity at the bottom. Anjali is furious.'},
 rounds:[
 {say:'Markets are down 35%. We retire in 3 years. Vikram wants to sell everything. I want to hold. Please tell us what to do.',opts:[
  {t:'Vikram is right. Capital preservation is the priority at your age.',q:'poor',sk:'De-escalation',fb:'Capitulates to panic at the wrong moment. A diversified portfolio three years from retirement is not automatically wrong.'},
  {t:'You both did the right thing by calling first. Let’s look at your funded status before deciding anything.',q:'best',sk:'De-escalation',fb:'Acknowledges both views, creates a pause and redirects to data. Manages couple conflict professionally (CALM: Listen first).'},
  {t:'Anjali is right. Vikram, trust the process we set up.',q:'poor',sk:'De-escalation',fb:'Taking sides in a couple’s disagreement costs you trust with one of them.'}]},
 {say:'Our neighbour moved everything to FD after the crash. He says equity is too risky at our age. Are we making a mistake?',opts:[
  {t:'Your neighbour made a mistake. Do not copy him.',q:'mixed',sk:'Reframing',fb:'Dismissing the neighbour dismisses their anxiety. Address the social proof respectfully, then personalise.'},
  {t:'Your neighbour’s situation may differ from yours. Let’s calculate your own funded ratio first.',q:'best',sk:'Reframing',fb:'Separates their situation from the neighbour’s (counters herding) and grounds the answer in their data.'},
  {t:'Markets always recover. Your neighbour will regret this.',q:'poor',sk:'Reframing',fb:'Too generic for a three-year horizon, and predicting the neighbour’s regret is speculation.'}]},
 {say:'If this falls another 10% we will have to delay retirement by 5 years. We cannot do that. What is our actual risk?',opts:[
  {t:'Honestly a 5-year delay might be necessary. Better safe than sorry.',q:'poor',sk:'Process design',fb:'Confirms their worst fear with no data and invites an immediate panic sale.'},
  {t:'Let’s calculate what another 10% fall actually means for your plan. The numbers may be less alarming than you expect.',q:'best',sk:'Process design',fb:'Turns fear into a solvable problem. Concrete numbers are often calmer than imagined scenarios (CALM: Clarify).'},
  {t:'Stop checking your portfolio every day. It is making things worse.',q:'mixed',sk:'Process design',fb:'Probably true, but telling an anxious person to stop being anxious does not work. Address the cause first.'}]}
 ]},
{id:'aarav',name:'Aarav Nair',init:'AN',age:28,job:'Product designer',city:'Pune',pf:'₹6 lakh',goal:'House down-payment in 7 years',tag:'Herding / FOMO',also:'Recency bias · Overconfidence',col:'#1A5276',bgc:'#EBF5FB',press:'conf',thr:60,
 st:{fear:20,conf:85,trust:60,stress:30},
 react:{best:'Okay, that is a fair question. Let me think about it.',mixed:'Yeah, but everyone else is doing it, so…',poor:'Great, so you agree. Let’s do it.'},
 out:{good:'Aarav keeps his core SIP and sets up a small, rule-based satellite position.',mid:'Aarav postpones the switch but keeps checking the fund’s returns every day.',bad:'Aarav redirects his whole SIP into the trending fund at the peak.'},
 rounds:[
 {say:'My friends made 60% on that new thematic small-cap fund this year. I want to move my whole SIP there starting this month.',opts:[
  {t:'Sure, a 60% return is hard to ignore. Let’s switch.',q:'poor',sk:'Reality-testing',fb:'Chases recent returns and validates herd behavior with no discussion of risk or his goal.'},
  {t:'Good that you are thinking about growth. What does the fund hold, and what happens to your down-payment plan if it falls 40%?',q:'best',sk:'Reality-testing',fb:'Validates the intent, then makes the downside concrete and links it to his 7-year goal.'},
  {t:'Thematic funds are volatile. Stay in your current funds.',q:'mixed',sk:'Reality-testing',fb:'The direction is right but it is a directive with no reasoning, so it is easy to dismiss.'}]},
 {say:'Everyone in my office is in it. If I wait I will miss the next leg up.',opts:[
  {t:'You are right. Momentum tends to continue. Let’s put half in.',q:'poor',sk:'Empathy',fb:'Extrapolates a recent run and gives in to fear of missing out.'},
  {t:'Not wanting to miss out is a very human reaction. Let’s look at how past hot-theme funds behaved after a big year.',q:'best',sk:'Empathy',fb:'Normalises the feeling, then offers evidence instead of a lecture (WRAP: Attain distance).'},
  {t:'Herding is a classic behavioral bias. Do not follow the crowd.',q:'mixed',sk:'Empathy',fb:'Naming the bias is accurate but feels like a lecture, and his feelings go unaddressed.'}]},
 {say:'Okay, what if I put just 20% there? That feels reasonable.',opts:[
  {t:'20% is fine. Go ahead.',q:'mixed',sk:'Process design',fb:'A reasonable size, but with no review date or exit rule the position becomes a habit.'},
  {t:'That is workable. Let’s define it as a satellite position with a size cap, a review date and an exit rule written down now.',q:'best',sk:'Process design',fb:'Turns a risky impulse into a rule-based process, so future decisions do not depend on emotion.'},
  {t:'No. Zero percent. Thematic funds are gambling.',q:'poor',sk:'Process design',fb:'Absolute and dismissive. He may do it elsewhere without telling you.'}]}
 ]}
];
let run=null;
const XPQ={best:100,mixed:40,poor:10};
const QL={best:'Best response',mixed:'Partly effective',poor:'Counter-productive'};

function chipsRender(){
  $('chips').innerHTML=CLIENTS.map(c=>`<button class="chip ${run&&run.cid===c.id?'on':''}" onclick="startRun('${c.id}')">${c.name.split(' ')[0]}${c.id==='vikram'?' &amp; Anjali':''} · ${c.tag.split(' ')[0]}${S.done[c.id]?' ✓':''}</button>`).join('');
}
function startRun(id){
  const c=CLIENTS.find(x=>x.id===id);
  run={cid:id,r:0,phase:'choose',order:shuf([0,1,2]),log:[{w:'c',t:c.rounds[0].say}],res:[],st:Object.assign({},c.st),last:null};
  renderCoach();
}
function applyFx(c,q){
  const st=run.st,pk=c.press==='fear'?'fear':'conf';
  const E={best:{p:-15,tr:8,sx:-12},mixed:{p:-4,tr:-3,sx:0},poor:{p:8,tr:-12,sx:8}}[q];
  st[pk]=clamp(st[pk]+E.p);
  if(pk==='fear')st.conf=clamp(st.conf+(q==='best'?8:q==='poor'?-6:0));
  else st.fear=clamp(st.fear+(q==='best'?8:q==='poor'?-3:0));
  st.trust=clamp(st.trust+E.tr);st.stress=clamp(st.stress+E.sx);
}
function pick(k){
  if(!run||run.phase!=='choose')return;
  const c=CLIENTS.find(x=>x.id===run.cid),o=c.rounds[run.r].opts[run.order[k]];
  applyFx(c,o.q);
  run.log.push({w:'a',t:o.t},{w:'c',t:c.react[o.q]});
  run.res.push({q:o.q,sk:o.sk});run.last=o;run.phase='fb';
  S.answers++;if(o.q==='best')S.best++;
  const sk=S.skills[o.sk]||(S.skills[o.sk]=[0,0]);sk[1]++;if(o.q==='best')sk[0]++;
  addXp(XPQ[o.q]);checkAch();save();renderCoach();
}
function cont(){
  const c=CLIENTS.find(x=>x.id===run.cid);
  run.r++;
  if(run.r>=c.rounds.length){finishRun(c);return}
  run.log.push({w:'c',t:c.rounds[run.r].say});run.order=shuf([0,1,2]);run.phase='choose';run.last=null;renderCoach();
}
function finishRun(c){
  const pk=c.press==='fear'?'fear':'conf',st=run.st;
  const o=(st.trust>=65&&st[pk]<=c.thr)?'good':(st.trust>=45&&st[pk]<=c.thr+20)?'mid':'bad';
  const nb=run.res.filter(r=>r.q==='best').length;
  run.outcome=o;run.nb=nb;run.phase='end';
  addXp(o==='good'?150:o==='mid'?50:0);
  S.done[c.id]=true;if(nb===run.res.length)S.perfect=true;
  S.sessions.unshift({c:c.id,n:c.name,o,b:nb,t:run.res.length,d:new Date().toISOString().slice(0,10)});S.sessions=S.sessions.slice(0,30);
  checkAch();save();renderCoach();
}
function renderCoach(){
  chipsRender();
  if(!run){startRun('priya');return}
  const c=CLIENTS.find(x=>x.id===run.cid);
  $('cinfo').innerHTML=`<div class="ctitle">👤 Client profile</div><div style="display:flex;align-items:center;gap:11px;margin-bottom:12px"><div class="avi" style="background:${c.bgc};color:${c.col}">${c.init}</div><div><div style="font-size:14px;font-weight:700">${c.name}</div><div class="note">${c.age} · ${c.job} · ${c.city}</div></div></div><div class="note">Portfolio: <strong style="color:var(--tx)">${c.pf}</strong></div><div class="note" style="margin-bottom:8px">Goal: ${c.goal}</div><span class="badge br">${c.tag}</span><div class="note" style="margin-top:7px">Also: ${c.also}</div>`;
  const st=run.st,pk=c.press==='fear'?'fear':'conf';
  const em=[['Fear','fear','#E53935'],['Confidence','conf','#1565C0'],['Trust in you','trust','#2E7D32'],['Stress','stress','#6A1B9A']];
  $('ebars').innerHTML=em.map(([l,k,col])=>`<div class="erow"><div class="elr"><span>${l}${k===pk?' <span class="badge bp" style="margin-left:4px">key driver</span>':''}</span><span>${Math.round(st[k])}%</span></div><div class="gwrap"><div class="gfill" style="width:${st[k]}%;background:${col}"></div></div></div>`).join('');
  $('egoal').textContent=`Goal: bring ${pk==='fear'?'fear':'confidence'} to ${c.thr}% or below and trust to 65% or above.`;
  $('dlg').innerHTML=run.log.map(d=>`<div><div class="blbl" style="text-align:${d.w==='a'?'right':'left'}">${d.w==='c'?c.name:'You (advisor)'}</div><div class="bub ${d.w==='c'?'bcl':'bad'}">${d.t}</div></div>`).join('');
  const dl=$('dlg');dl.scrollTop=dl.scrollHeight;
  const ch=$('choices');
  if(run.phase==='choose'){
    ch.innerHTML=`<div class="ctitle" style="margin-top:4px">🖱️ Your response · round ${run.r+1} of ${c.rounds.length}</div>`+run.order.map((oi,k)=>`<button class="cbtn" onclick="pick(${k})">${c.rounds[run.r].opts[oi].t}</button>`).join('');
  }else if(run.phase==='fb'){
    const o=run.last;
    ch.innerHTML=`<div class="fb ${o.q}"><strong>${QL[o.q]} · +${XPQ[o.q]} XP.</strong> ${o.fb}</div><button class="btn" onclick="cont()">${run.r+1>=c.rounds.length?'See outcome →':'Continue →'}</button>`;
  }else{
    const o=run.outcome,txt={good:['bg','Good outcome'],mid:['ba','Uncertain outcome'],bad:['br','Poor outcome']}[o];
    ch.innerHTML=`<div class="ins"><span class="badge ${txt[0]}">${txt[1]}</span><p style="margin-top:8px"><strong>${c.out[o==='good'?'good':o==='mid'?'mid':'bad']}</strong></p><p style="margin-top:6px">${run.nb} of ${run.res.length} responses were best-practice. ${o==='good'?'Strong coaching.':'Review the CALM and WRAP frameworks and try again.'}</p></div><div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn" onclick="startRun('${c.id}')">Replay this client</button><button class="btn sec" onclick="nextClient()">Next client</button></div>`;
  }
}
function nextClient(){const i=CLIENTS.findIndex(c=>c.id===run.cid);startRun(CLIENTS[(i+1)%CLIENTS.length].id)}
