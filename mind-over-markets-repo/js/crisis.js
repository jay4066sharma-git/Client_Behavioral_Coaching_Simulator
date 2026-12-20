/* Crisis Lab: Monte Carlo portfolio simulation, SVG chart, call planner */
/* =====================================================
   3. CRISIS LAB (Monte Carlo)
===================================================== */
let seed=42;
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gauss(r){let u=0;while(!u)u=r();const v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
const SE=.16,ME=Math.log(1.11)-SE*SE/2;
function simulate(p){
  const N=1000,r=rng(p.seed),eq=[],db=[];
  for(let i=0;i<N;i++){const a=new Float64Array(p.Y+1),b=new Float64Array(p.Y+1);for(let y=1;y<=p.Y;y++){a[y]=Math.max(-.6,Math.exp(ME+SE*gauss(r))-1);b[y]=.065+.015*gauss(r)}eq.push(a);db.push(b)}
  const strat=[{k:'Stay invested',panic:false,delay:0,col:'#1D6A39'},{k:'Panic-sell, return later',panic:true,delay:p.D,col:'#B9770E'},{k:'Panic-sell, never return',panic:true,delay:Infinity,col:'#922B21'}];
  return strat.map(s=>{
    const cols=[];for(let y=0;y<=p.Y;y++)cols.push(new Float64Array(N));
    for(let i=0;i<N;i++){
      let E=p.c0*p.w,Dd=p.c0*(1-p.w);cols[0][i]=p.c0;
      for(let y=1;y<=p.Y;y++){
        const tot=E+Dd+p.sipY,out=s.panic&&y>p.cy&&y<=p.cy+s.delay;
        if(out){E=0;Dd=tot}else{E=tot*p.w;Dd=tot*(1-p.w)}
        E*=1+(y===p.cy?-p.cr/100:eq[i][y]);Dd*=1+db[i][y];
        cols[y][i]=E+Dd;
      }
    }
    const q=(a,f)=>a[Math.min(a.length-1,Math.floor(f*a.length))];
    const p10=[],p50=[],p90=[];
    cols.forEach(c=>{const a=Float64Array.from(c).sort();p10.push(q(a,.1));p50.push(q(a,.5));p90.push(q(a,.9))});
    const fin=cols[p.Y];let hit=0;for(let i=0;i<N;i++)if(fin[i]>=p.G)hit++;
    return Object.assign({},s,{p10,p50,p90,prob:hit/N});
  });
}
const fmtL=v=>v>=100?'₹'+(v/100).toFixed(2)+' Cr':'₹'+v.toFixed(1)+' L';
const fmtT=v=>v>=100?(v/100).toFixed(1)+' Cr':Math.round(v)+' L';
function fan(res,p){
  const W=640,H=290,m={l:52,r:12,t:12,b:30},iw=W-m.l-m.r,ih=H-m.t-m.b;
  const ymax=Math.max(res[0].p90[p.Y],res[2].p90[p.Y],p.G)*1.08;
  const X=y=>m.l+iw*y/p.Y,Y=v=>m.t+ih*(1-v/ymax);
  const band=s=>{let d='';for(let y=0;y<=p.Y;y++)d+=(y?'L':'M')+X(y)+' '+Y(s.p90[y]);for(let y=p.Y;y>=0;y--)d+='L'+X(y)+' '+Y(s.p10[y]);return `<path d="${d}Z" fill="${s.col}" opacity=".13"/>`};
  const line=(s,dash)=>{let d='';for(let y=0;y<=p.Y;y++)d+=(y?'L':'M')+X(y).toFixed(1)+' '+Y(s.p50[y]).toFixed(1);return `<path d="${d}" fill="none" stroke="${s.col}" stroke-width="2.2" ${dash?'stroke-dasharray="5 4"':''}/>`};
  let g='';
  for(let i=0;i<=4;i++){const v=ymax*i/4,yy=Y(v);g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${yy}" y2="${yy}" stroke="#E9ECEF"/><text x="${m.l-6}" y="${yy+4}" text-anchor="end" font-size="10" fill="#566573">${fmtT(v)}</text>`}
  const step=Math.max(1,Math.ceil(p.Y/7));
  for(let y=0;y<=p.Y;y+=step)g+=`<text x="${X(y)}" y="${H-10}" text-anchor="middle" font-size="10" fill="#566573">${y}</text>`;
  g+=`<text x="${W/2}" y="${H}" text-anchor="middle" font-size="9" fill="#8895a0">years</text>`;
  const gx=Y(p.G);
  g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${gx}" y2="${gx}" stroke="#6C3483" stroke-dasharray="4 4"/><text x="${W-m.r-2}" y="${gx-4}" text-anchor="end" font-size="10" fill="#6C3483">goal ${fmtT(p.G)}</text>`;
  g+=`<line x1="${X(p.cy)}" x2="${X(p.cy)}" y1="${m.t}" y2="${H-m.b}" stroke="#922B21" stroke-dasharray="2 3"/><text x="${X(p.cy)+4}" y="${m.t+10}" font-size="10" fill="#922B21">crash</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" role="img" aria-label="Simulated portfolio value by strategy">${g}${band(res[0])}${band(res[2])}${line(res[0])}${line(res[1],true)}${line(res[2])}</svg>`;
}
const HIST=[
 {n:'1987 Black Monday (S&P 500)',dd:34,m:23},
 {n:'2000 Dot-com bust (S&P 500)',dd:49,m:91},
 {n:'2007–09 Global financial crisis (S&P 500)',dd:57,m:65},
 {n:'2008 Global financial crisis (Sensex)',dd:61,m:34},
 {n:'2020 COVID crash (S&P 500)',dd:34,m:6},
 {n:'2020 COVID crash (Sensex)',dd:38,m:10}
];
function histRender(){
  const mx=Math.max(...HIST.map(h=>h.m));
  $('hist').innerHTML=HIST.map(h=>`<div class="hbar"><div class="nm">${h.n}</div><div class="tr"><i style="width:${h.m/mx*100}%"></i></div><div class="vl">${h.m} mo · −${h.dd}%</div></div>`).join('');
}
let labInit=false;
function newDraw(){seed=Math.floor(Math.random()*1e6);S.lab=true;lab(false);checkAch()}
function lab(user){
  if(user&&!S.lab){S.lab=true;checkAch()}
  const g=id=>+$(id).value;
  const Y=g('ly');
  const cyEl=$('lcy');cyEl.max=Y-1;if(+cyEl.value>Y-1)cyEl.value=Y-1;
  const p={c0:g('lc0'),sipY:g('lsip')*12/100,w:g('lw')/100,Y,G:g('lg'),cr:g('lcr'),cy:g('lcy'),D:g('ld'),seed};
  $('vlc0').textContent=fmtL(p.c0);$('vlsip').textContent='₹'+g('lsip')+'k';$('vlw').textContent=g('lw')+'%';$('vly').textContent=Y+' yr';$('vlg').textContent=fmtL(p.G);
  $('vlcr').textContent='−'+p.cr+'%';$('vlcy').textContent='Year '+p.cy;$('vld').textContent=p.D+' yr';
  $('seedn').textContent='Draw #'+seed;
  const res=simulate(p);
  $('fan').innerHTML=fan(res,p);
  $('legend').innerHTML=res.map(s=>`<span><span class="dot" style="background:${s.col}"></span>${s.k}</span>`).join('');
  const base=res[0];
  $('lres').innerHTML=`<table class="t"><tr><th>Strategy</th><th>Median</th><th>Bad case (10th pct)</th><th>Chance of goal</th></tr>${res.map(s=>`<tr><td><span class="dot" style="background:${s.col}"></span>${s.k}</td><td><b>${fmtL(s.p50[p.Y])}</b></td><td>${fmtL(s.p10[p.Y])}</td><td><b>${Math.round(s.prob*100)}%</b></td></tr>`).join('')}</table>`;
  const cost=base.p50[p.Y]-res[1].p50[p.Y],costN=base.p50[p.Y]-res[2].p50[p.Y];
  $('lins').innerHTML=`<strong>Coaching insight:</strong> A ${p.cr}% fall in year ${p.cy} is survivable on paper. Selling at the bottom and staying out for ${p.D} year${p.D>1?'s':''} costs the median outcome about <strong>${fmtL(Math.max(0,cost))}</strong> and moves the chance of reaching the goal from <strong>${Math.round(base.prob*100)}%</strong> to <strong>${Math.round(res[1].prob*100)}%</strong>. Never returning costs <strong>${fmtL(Math.max(0,costN))}</strong> (goal chance ${Math.round(res[2].prob*100)}%). Show clients this chart <em>before</em> the next crash.`;
  // call planner
  const pk=g('spk'),tr=g('str2');
  $('vpk').textContent=pk+'/10';$('vtr').textContent=tr+'/10';
  const sr=clamp(pk*10+p.cr*.4-tr*5-Y*1.2,5,97);
  const ug=pk>=8?'Critical':pk>=6?'High':pk>=4?'Moderate':'Low',uc=pk>=8?'br':pk>=6?'ba':pk>=4?'bt':'bg';
  $('cstats').innerHTML=`<div class="stat"><div class="slbl">Panic-sell risk index</div><div class="sval">${Math.round(sr)}%</div><div class="ssub">Heuristic, not a probability</div></div><div class="stat"><div class="slbl">Urgency</div><div class="sval"><span class="badge ${uc}">${ug}</span></div><div class="ssub">Reach out ${pk>=7?'today':pk>=4?'this week':'at next review'}</div></div>`;
  const iv=[];
  if(pk>=7)iv.push(['📞','Call rather than email. A live conversation lets you hear the emotion and respond to it.','Critical','br']);
  if(tr<=5)iv.push(['📜','Reference earlier turbulence you navigated together, or the plan you built, to rebuild credibility.','High','ba']);
  if(Y>=10)iv.push(['🎯',`With ${Y} years to go, show their funded ratio and the simulation above. There is more time to recover than the client feels.`,'High','ba']);
  else iv.push(['🧭','With a short horizon, verify the glide path and cash buffer before you reassure anyone.','High','ba']);
  if(p.cr>=25)iv.push(['📊','Show the historical recovery chart honestly: recoveries took months to years, and nothing is guaranteed.','Medium','bt']);
  iv.push(['📋','Invoke the Investment Policy Statement: “We wrote this rule for exactly this situation.”','Standard','bp']);
  iv.push(['⏸️','Offer a 48-hour cooling-off period before any portfolio change.','Standard','bp']);
  $('civs').innerHTML=iv.map(v=>`<div class="ivitem"><div style="font-size:17px">${v[0]}</div><div style="flex:1;font-size:13px;line-height:1.5">${v[1]}</div><span class="badge ${v[3]}">${v[2]}</span></div>`).join('');
  if(!labInit){histRender();labInit=true}
}
