const L=require('./logic.js');
const LEVELS=[{T:3,C:4,K:4,h:3},{T:4,C:4,K:5,h:4},{T:4,C:5,K:6,h:5},{T:5,C:5,K:6,h:5},{T:5,C:6,K:7,h:6},{T:5,C:7,K:7,h:6},{T:6,C:6,K:8,h:6}];
LEVELS.forEach((b,li)=>{
  const cfg={...b,B:5,rule:'back'};
  const stats={yes:0,no:0,unknown:0};let t0=Date.now(),maxChain=0,chainSum=0,moves=0,clears=0;
  const N=20;
  for(let s=1;s<=N;s++){
    const st=L.makeLevel(cfg,s*31);
    stats[L.solve(st,cfg,6000)]++;
    // slumpspel för kedjestatistik
    let cur=st,g=0;
    while(!L.isWin(cur)&&L.hasMove(cur,cfg)&&g++<80){
      const mv=L.legalMoves(cur);const m=mv[Math.floor(Math.random()*mv.length)];
      const r=L.shoot(cur,m,cfg);
      if(r.lost)break;
      maxChain=Math.max(maxChain,r.hops);chainSum+=r.hops;moves++;clears+=r.cleared;cur=r.final;
    }
  }
  const g0=Date.now();const gen=L.generate(cfg,12345);
  console.log('L'+(li+1),JSON.stringify(stats),'solve+rand ms/lvl',((Date.now()-t0)/N)|0,'| slump: snittkedja',(chainSum/moves).toFixed(2),'maxkedja',maxChain,'| generate',Date.now()-g0,'ms verified',gen.verified);
});
