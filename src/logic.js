// Ren spellogik – inga DOM-beroenden. Används både i sidan och i node-test.
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

function cloneState(s){return{tubes:s.tubes.map(t=>t.slice()),hand:s.hand.map(l=>l.slice()),bench:s.bench.slice()}}

// Var hamnar en kula med färg c? (src = röret den kom ur, -1 om från handen/bänken)
// 1) rör som redan har färgen (flest vinner)  2) annars ett tomt rör (tar emot vad som helst)  3) annars -1 (bänken)
function pickDest(tubes,c,src,rule){
  if(rule==='back'){ // matchar färgen längst BAK (ingångsänden, index 0). Utknuffad kula får gå tillbaka in i samma rör.
    let best=-1,bs=0;
    for(let j=0;j<tubes.length;j++){
      const t=tubes[j];if(!t.length||t[0].c!==c)continue;
      let run=0;while(run<t.length&&t[run].c===c)run++;
      if(run>bs){bs=run;best=j}
    }
    if(best>=0)return best;
    // första tomma röret kulan PASSERAR på rundbanan. Utknuffad kula åker via närmaste sida:
    // vänster halva → ut åt vänster och längs nedre banan åt höger (rör 0,1,2…), höger halva tvärtom.
    // Röret som just tömdes hoppas över om något annat är tomt.
    const T=tubes.length,left=src<0||src<=(T-1)/2;
    for(let k=0;k<T;k++){const j=left?k:T-1-k;if(j!==src&&tubes[j].length===0)return j}
    if(src>=0&&tubes[src].length===0)return src;
    return -1;
  }
  if(rule==='hybrid')rule=src<0?'top':'count'; // du skickar via toppfärg, utknuffade kulor väljer via flest av färgen
  if(rule==='top'){ // röret med samma färg längst ut (toppen); annars tomt rör; annars bänken
    for(let j=0;j<tubes.length;j++){const t=tubes[j];if(j!==src&&t.length&&t[t.length-1].c===c)return j}
    for(let j=0;j<tubes.length;j++)if(j!==src&&tubes[j].length===0)return j;
    return -1;
  }
  let best=-1,bs=0;
  for(let j=0;j<tubes.length;j++){
    if(j===src)continue;
    let n=0;for(const m of tubes[j])if(m.c===c)n++;
    if(n>bs){bs=n;best=j}
  }
  if(best>=0)return best;
  for(let j=0;j<tubes.length;j++)if(j!==src&&tubes[j].length===0)return j;
  return -1;
}

function stateKey(s){return s.tubes.map(t=>t.map(m=>m.c).join('')).join('|')}

// Skjut en kula och räkna ut hela kedjan. Returnerar steg för animation + slutläge.
function shoot(s0,src,cfg,force){
  const s=cloneState(s0);
  let m=src.t==='hand'?s.hand[src.i].shift():s.bench.splice(src.i,1)[0];
  const lifted=cloneState(s);
  const first=m,steps=[];
  let from=src,source=-1,lost=false,cleared=0,hops=0;
  const seen=new Set(),noRoll=new Set(); // noRoll: kulor som inte rullar upp automatiskt i det här draget
  let missTube,rolled=0;
  const park=excl=>{
    if(s.bench.length>=cfg.B&&missTube!==undefined&&hops===0&&from.t==='hand'&&pickDest(s.tubes,m.c,-1,cfg.rule)>=0){
      // bänken full men kulan HAR en plats: felsiktning är bara en miss, kulan studsar tillbaka
      s.hand[from.i].unshift(m);steps.push({type:'bounce',m,from,miss:missTube,after:cloneState(s)});
    }else if(s.bench.length>=cfg.B){steps.push({type:'overflow',m,from,after:cloneState(s)});lost=true}
    else{s.bench.push(m);if(excl)noRoll.add(m.id);steps.push({type:'park',m,from,slot:s.bench.length-1,miss:missTube,after:cloneState(s)})}
  };
  function run(){
    for(;;){
      let j;
      if(force!=null&&force>=0&&hops===0){ // sikte: spelaren valde röret; matchar det inte studsar kulan till bänken
        if(accepts(s.tubes,force,m.c))j=force;else{j=-1;missTube=force}
      }else j=pickDest(s.tubes,m.c,source,cfg.rule);
      if(j<0){park(missTube!==undefined&&hops===0);return}
      const t=s.tubes[j];
      t.unshift(m);                       // in underifrån
      let ej=null;if(t.length>cfg.C)ej=t.pop(); // toppen knuffas ut
      hops++;
      steps.push({type:'hop',m,from,to:j,ej,after:cloneState(s)});
      if(t.length===cfg.C&&t.every(x=>x.c===t[0].c)){
        const ids=t.map(x=>x.id),color=t[0].c;
        s.tubes[j]=[];cleared++;
        steps.push({type:'clear',tube:j,ids,color,after:cloneState(s)});
      }
      if(!ej)return;
      m=ej;from={t:'tube',i:j};source=j;
      const key=stateKey(s)+':'+ej.c;
      if(seen.has(key)||hops>90){park(true);return} // evig loop → kulan parkeras
      seen.add(key);
    }
  }
  run();
  // bänkens kulor rullar upp av sig själva så fort det finns en plats åt dem
  while(!lost&&rolled<30){
    let bi=-1;
    for(let i=0;i<s.bench.length;i++){const b=s.bench[i];if(!noRoll.has(b.id)&&pickDest(s.tubes,b.c,-1,cfg.rule)>=0){bi=i;break}}
    if(bi<0)break;
    rolled++;
    m=s.bench.splice(bi,1)[0];from={t:'bench',i:bi};source=-1;missTube=undefined;
    steps.push({type:'roll',m,from,after:cloneState(s)});
    run();
  }
  return{steps,lifted,final:s,lost,cleared,hops,m:first,miss:force!=null&&force>=0&&steps.some(x=>x.miss!==undefined),rolled};
}

function accepts(tubes,j,c){const t=tubes[j];if(t.length)return t[0].c===c;return !tubes.some(x=>x.length&&x[0].c===c)}

function isWin(s){return s.tubes.every(t=>!t.length)&&s.hand.every(l=>!l.length)&&!s.bench.length}

function hasMove(s,cfg){
  for(const l of s.hand)if(l.length&&(s.bench.length<cfg.B||pickDest(s.tubes,l[0].c,-1,cfg.rule)>=0))return true;
  for(const m of s.bench)if(pickDest(s.tubes,m.c,-1,cfg.rule)>=0)return true;
  return false;
}

function legalMoves(s){
  const mv=[];
  s.hand.forEach((l,i)=>{if(l.length)mv.push({t:'hand',i})});
  const seen=new Set();
  s.bench.forEach((m,i)=>{if(seen.has(m.c))return;seen.add(m.c);mv.push({t:'bench',i})});
  return mv;
}

function makeLevel(cfg,seed){
  for(let tries=0;;tries++){
    const rnd=mulberry32(seed+tries*7919);
    const sets=[];for(let k=0;k<cfg.K;k++)sets.push(k);
    while(sets.length<cfg.T+cfg.h)sets.push(Math.floor(rnd()*cfg.K));
    const cols=[];sets.forEach(c=>{for(let q=0;q<cfg.C;q++)cols.push(c)});
    for(let i=cols.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[cols[i],cols[j]]=[cols[j],cols[i]]}
    let id=0;const ms=cols.map(c=>({id:id++,c}));
    const tubes=[];for(let i=0;i<cfg.T;i++)tubes.push(ms.slice(i*cfg.C,(i+1)*cfg.C));
    if(tubes.some(t=>t.every(x=>x.c===t[0].c)))continue;
    const hand=[[],[],[]];ms.slice(cfg.T*cfg.C).forEach((m,i)=>hand[i%3].push(m));
    if(!hand.some(h=>h[0]&&tubes.some((t,j)=>accepts(tubes,j,h[0].c))))continue; // minst ett giltigt första drag
    return{tubes,hand,bench:[]};
  }
}

function solve(state,cfg,budget){
  const visited=new Set();let nodes=0;
  const key=s=>stateKey(s)+'#'+s.hand.map(l=>l.map(m=>m.c).join('')).join('/')+'#'+s.bench.map(m=>m.c).sort().join('');
  function dfs(s){
    if(isWin(s))return true;
    const k=key(s);if(visited.has(k))return false;visited.add(k);
    if(++nodes>budget)throw 0;
    const c=[];
    for(const mv of legalMoves(s)){
      const r=shoot(s,mv,cfg);
      if(r.lost)continue;
      if(mv.t==='bench'&&r.steps.length===1&&r.steps[0].type==='park')continue;
      c.push(r);
    }
    c.sort((a,b)=>b.cleared-a.cleared||a.final.bench.length-b.final.bench.length);
    for(const r of c)if(dfs(r.final))return true;
    return false;
  }
  try{return dfs(state)?'yes':'no'}catch(e){return'unknown'}
}

// Hitta en dragföljd som löser läget (null om ingen hittas inom budget)
function findPath(state,cfg,budget){
  const visited=new Set();let nodes=0;const path=[];
  const key=s=>stateKey(s)+'#'+s.hand.map(l=>l.map(m=>m.c).join('')).join('/')+'#'+s.bench.map(m=>m.c).sort().join('');
  function dfs(s){
    if(isWin(s))return true;
    const k=key(s);if(visited.has(k))return false;visited.add(k);
    if(++nodes>budget)throw 0;
    const c=[];
    for(const mv of legalMoves(s)){
      const r=shoot(s,mv,cfg);
      if(r.lost)continue;
      if(mv.t==='bench'&&r.steps.length===1&&r.steps[0].type==='park')continue;
      c.push({r,mv});
    }
    c.sort((a,b)=>b.r.cleared-a.r.cleared||a.r.final.bench.length-b.r.final.bench.length);
    for(const {r,mv} of c){path.push(mv);if(dfs(r.final))return true;path.pop()}
    return false;
  }
  try{return dfs(state)?path:null}catch(e){return undefined} // null = bevisat olösbart, undefined = gav upp (budget)
}

// Hitta en lösbar bana (eller bästa gissning om budgeten tar slut)
function generate(cfg,seed){
  let fallback=null;
  for(let a=0;a<25;a++){
    const sd=seed+a*104729;
    const st=makeLevel(cfg,sd);
    const r=solve(st,cfg,6000);
    if(r==='yes')return{state:st,seed:sd,verified:true};
    if(r==='unknown'&&!fallback)fallback={state:st,seed:sd,verified:false};
  }
  return fallback||{state:makeLevel(cfg,seed),seed,verified:false};
}

if(typeof module!=='undefined')module.exports={accepts,findPath,mulberry32,cloneState,pickDest,shoot,isWin,hasMove,legalMoves,makeLevel,solve,generate};
