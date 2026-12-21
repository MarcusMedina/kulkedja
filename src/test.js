const L=require('./logic.js');
const LADDER=[[3,3,4,4],[3,3,4,6],[3,4,4,4],[3,4,4,6],[3,4,5,4],[3,4,5,5],[3,5,4,5],[3,5,4,6],[3,5,5,5],[3,5,5,6],[3,6,4,5],[3,6,5,5],[4,3,5,6],[4,4,5,6],[4,4,5,5],[4,5,5,5],[4,5,5,6],[4,6,5,5],[4,3,6,6],[4,4,6,5],[4,4,6,6],[4,5,6,5],[4,5,6,6],[4,7,5,5],[4,7,5,6],[5,3,6,6],[5,4,6,5],[5,4,6,6],[5,5,6,5],[5,5,6,6],[5,3,7,6],[5,4,7,5],[5,4,7,6],[5,5,7,5],[5,5,7,6],[5,7,6,6],[6,3,8,6],[6,4,7,6],[6,5,7,5],[6,5,7,6],[6,4,8,5],[6,6,7,5],[6,6,7,6],[6,4,8,6],[6,5,8,5],[6,5,8,6],[6,7,7,6],[6,6,8,5],[6,6,8,6],[6,7,8,6]];  // samma som i game.js
const LEVELS=LADDER.map(([T,C,K,h])=>({T,C,K,h}));
LEVELS.forEach((b,li)=>{
  if(li%5!==0&&li!==49)return; // varje femte nivå + sista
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
