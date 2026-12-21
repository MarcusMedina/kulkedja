// ---------- Språk (en/sv) ----------
const LANGS={
sv:{how:'Så funkar det',sets:'Set',moves:'Drag',chain:'Kedja',new:'Ny',aim:'Sikte',cust:'Egen bana',
 c_tubes:'Rör',c_len:'Längd på rören',c_col:'Färger',c_speed:'Siktets fart',c_play:'Spela egen bana',
 c_note:"Fler färger än rör gör det svårare, och längre rör ger längre kedjor men fler kulor att hålla koll på. ⚠ vid banans namn betyder att jag inte kunde bevisa att den går att lösa (vanligt vid få rör och många färger).",help:"<p>Varje rör är en kö: kulor kommer in <b>underifrån (bak)</b> och lämnar <b>uppe (fram)</b>. En kula får bara gå in i ett rör där kulan längst ner har samma färg. Ett tomt rör tar bara emot en kula om inget annat rör har den färgen längst ner. Den knuffar ut kulan längst upp, som rullar rundbanan och gör samma sak – det är kedjan. Fyll ett helt rör med en färg så rullar det ut.</p>\n<p><b>🎯 Sikte:</b> siktet hänger som en pendel i taket och svänger över rören. Tryck var som helst på en handbana (den skjuter kulan längst fram) eller på en kula på bänken när siktet är över rätt rör. Prickarna under rören visar vilka kulor som passar där. Fel rör: kulan studsar till bänken.</p>\n<p><b>Auto:</b> kulan väljer själv röret med flest av sin färg.</p>\n<p>Kulor på bänken rullar upp av sig själva så fort det finns ett rör som passar dem (efter varje drag, och de kan sätta igång nya kedjor). Undantag: en kula du just siktade fel med väntar till nästa drag. Bänken rymmer fem kulor. Det är först slut när en kula inte har någonstans att ta vägen och bänken är full. Fastnar du ger 💡 ett tips: den lyser upp kulan och röret för nästa drag (visas inte om banan redan har blivit olösbar, ångra då). Siktar du fel med en kula som egentligen har en plats studsar den tillbaka. Autopiloten tar över när varje rör bara innehåller en färg (eller är tomt).</p>\n<p>Din pågående bana sparas i webbläsaren, så du kan fortsätta nästa gång.</p>",
 t_hint:'Tips: visa nästa drag',t_undo:'Ångra',t_restart:'Starta om',t_new:'Ny bana',t_snd:'Ljud',t_lang:'Switch to English',
 level:'Nivå ',custom:'Egen',unproven:'Kunde inte bevisa att banan går att lösa',bench:'BÄNK',chainN:'Kedja',
 words:[[14,'LEGENDARISK'],[10,'GALET'],[7,'WOW'],[4,'SNYGGT']],
 noPath:'Ingen väg hittad – ångra',toBench:'Till bänken',
 unsolv:'Olösbart läge: lösaren ser ingen väg härifrån. Ångra för att backa.',
 noMoves:'Inga drag kvar',lostFull:'En kula saknade plats och bänken var full',noRoom:'Ingen plats för: ',
 done:'Klart!',doneTxt:(m,c)=>`Alla kulor borta på ${m} drag. Längsta kedja: ×${c}.`,next:'Nästa nivå',newLvl:'Ny bana',
 undo:'Ångra',restart:'Starta om',colors:['röd','gul','grön','cyan','blå','lila','rosa','silver']},
en:{how:'How it works',sets:'Sets',moves:'Moves',chain:'Chain',new:'New',aim:'Aim',cust:'Custom level',
 c_tubes:'Tubes',c_len:'Tube length',c_col:'Colours',c_speed:'Sight speed',c_play:'Play custom level',
 c_note:"More colours than tubes makes it harder, and longer tubes give longer chains but more marbles to keep track of. ⚠ next to the level name means I could not prove the level is solvable (common with few tubes and many colours).",help:"<p>Each tube is a queue: marbles enter <b>from below (the back)</b> and leave <b>at the top (the front)</b>. A marble may only enter a tube where the bottom marble has the same colour. An empty tube only accepts a marble if no other tube has that colour at the bottom. It pushes out the marble at the top, which rolls round the loop and does the same thing – that is the chain. Fill a whole tube with one colour and it rolls away.</p>\n<p><b>🎯 Aim:</b> the sight hangs like a pendulum from the ceiling and swings over the tubes. Tap anywhere on a hand lane (it fires the front marble) or on a bench marble when the sight is over the right tube. The dots under the tubes show which marbles fit there. Wrong tube: the marble bounces to the bench.</p>\n<p><b>Auto:</b> the marble picks the tube with most of its colour by itself.</p>\n<p>Marbles on the bench roll up by themselves as soon as a tube fits them (after every move, and they can start new chains). Exception: a marble you just missed with waits until the next move. The bench holds five marbles. It is only over when a marble has nowhere to go and the bench is full. If you get stuck, 💡 gives a hint: it lights up the marble and the tube for the next move (it does not show if the level has already become unsolvable – undo then). If you miss with a marble that actually has a place, it bounces back. Autopilot takes over when every tube holds only one colour (or is empty).</p>\n<p>Your progress is saved in this browser, so you can pick up where you left off.</p>",
 t_hint:'Hint: show the next move',t_undo:'Undo',t_restart:'Restart',t_new:'New level',t_snd:'Sound',t_lang:'Byt till svenska',
 level:'Level ',custom:'Custom',unproven:'Could not prove the level is solvable',bench:'BENCH',chainN:'Chain',
 words:[[14,'LEGENDARY'],[10,'CRAZY'],[7,'WOW'],[4,'NICE']],
 noPath:'No way found – undo',toBench:'To the bench',
 unsolv:'Unsolvable position: the solver sees no way from here. Undo to go back.',
 noMoves:'No moves left',lostFull:'A marble had no place and the bench was full',noRoom:'No room for: ',
 done:'Done!',doneTxt:(m,c)=>`All marbles gone in ${m} moves. Longest chain: ×${c}.`,next:'Next level',newLvl:'New level',
 undo:'Undo',restart:'Restart',colors:['red','yellow','green','cyan','blue','purple','pink','silver']}
};
let lang=(()=>{try{const q=new URLSearchParams(location.search).get('lang');if(q==='sv'||q==='en')return q;const s=localStorage.getItem('kk-lang');if(s==='sv'||s==='en')return s}catch(e){}
  return 'en'})(); // engelska är standard, svenska är ett val (sparas)
const t=(k,...a)=>{const v=LANGS[lang][k]??LANGS.en[k]??k;return typeof v==='function'?v(...a):v};
function applyLang(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i]').forEach(e=>{e.innerHTML=t(e.dataset.i)});
  document.querySelectorAll('[data-ti]').forEach(e=>{e.title=t(e.dataset.ti)});
  const h=document.getElementById('help');if(h)h.innerHTML=t('help');
  const l=document.getElementById('mLang');if(l)l.textContent=lang==='sv'?'EN':'SV';
}

// ---------- Konfiguration ----------
const COLORS=[
  {n:'röd',   a:'#ff8a8a',b:'#e5322d',c:'#7d0f12',g:'▲'},
  {n:'gul',   a:'#ffe98a',b:'#f5b50a',c:'#8a5a00',g:'■'},
  {n:'grön',  a:'#9af5a8',b:'#22b84c',c:'#0b5a25',g:'◆'},
  {n:'cyan',  a:'#9aeeff',b:'#14b8d6',c:'#0a5770',g:'★'},
  {n:'blå',   a:'#9db4ff',b:'#3d63f0',c:'#16257e',g:'✚'},
  {n:'lila',  a:'#e0a8ff',b:'#a13ce0',c:'#4a1275',g:'●'},
  {n:'rosa',  a:'#ffb3d9',b:'#f0529c',c:'#7d1a4d',g:'♥'},
  {n:'silver',a:'#ffffff',b:'#c4cbe0',c:'#5b6385',g:'✦'}
];
// 50 nivåer, jämn trappa: [T rör, C rörlängd, K färger (alltid fler än rör), h extra set i handen]
// Först fler rör, sedan fler färger, sedan längre rör. Siktet blir snabbare linjärt (3.8 → 2.2 s).
const LADDER=[[3,3,4,4],[3,3,4,6],[3,4,4,4],[3,4,4,6],[3,4,5,4],[3,4,5,5],[3,5,4,5],[3,5,4,6],[3,5,5,5],[3,5,5,6],[3,6,4,5],[3,6,5,5],[4,3,5,6],[4,4,5,6],[4,4,5,5],[4,5,5,5],[4,5,5,6],[4,6,5,5],[4,3,6,6],[4,4,6,5],[4,4,6,6],[4,5,6,5],[4,5,6,6],[4,7,5,5],[4,7,5,6],[5,3,6,6],[5,4,6,5],[5,4,6,6],[5,5,6,5],[5,5,6,6],[5,3,7,6],[5,4,7,5],[5,4,7,6],[5,5,7,5],[5,5,7,6],[5,7,6,6],[6,3,8,6],[6,4,7,6],[6,5,7,5],[6,5,7,6],[6,4,8,5],[6,6,7,5],[6,6,7,6],[6,4,8,6],[6,5,8,5],[6,5,8,6],[6,7,7,6],[6,6,8,5],[6,6,8,6],[6,7,8,6]];
const NLEV=LADDER.length;
const cfgFor=n=>{const i=Math.max(0,Math.min(n-1,NLEV-1));const [T,C,K,h]=LADDER[i];return{T,C,K,h,B:5,rule:'back',aim:+(3.8-1.6*i/(NLEV-1)).toFixed(2)}};

// ---------- Tillstånd ----------
const $=s=>document.querySelector(s);
const board=$('#board'),svgNS='http://www.w3.org/2000/svg';
// ---------- Sparad bana (localStorage) ----------
const SKEY='kk-save-v1',PKEY='kk-prefs-v1';
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function saveGame(){
  if(!G||!G.state)return;
  lsSet(SKEY,{v:1,level:G.level,custom:G.custom?G.cfg:null,cfg:G.cfg,seed:G.seed,verified:G.verified,state:G.state,start:G.start,
    undo:G.undo.slice(-20),cleared:G.cleared,total:G.total,moves:G.moves,bestChain:G.bestChain});
}
const savePrefs=()=>lsSet(PKEY,{mode,tilt,muted});
let G=null,LY=null,els=new Map(),byId=new Map(),hintEl=null;
let P=[],fxCtx=null,fxW=0,fxH=0,fxRun=false,fxLast=0,chainN=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let best=0,muted=false,actx=null,mode='aim',tilt=true,sightPh=0,aimTube=0,lastT=0;

// ---------- Ljud ----------
function ensureAudio(){try{if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume()}catch(e){}}
const PENTA=[0,2,4,7,9];
function note(i,vol=.07,type='triangle',dur=.22){
  if(muted||!actx)return;
  try{
    const deg=PENTA[i%5]+12*Math.floor(i/5);
    const f=261.63*Math.pow(2,Math.min(deg,31)/12);
    const o=actx.createOscillator(),g=actx.createGain();
    o.type=type;o.frequency.value=f;
    g.gain.setValueAtTime(0,actx.currentTime);
    g.gain.linearRampToValueAtTime(vol,actx.currentTime+.012);
    g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+dur);
    o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+dur+.02);
  }catch(e){}
}
function chime(){[0,2,4,7].forEach((d,k)=>setTimeout(()=>note(d+5,.06,'sine',.5),k*70))}

// ---------- Layout ----------
function computeLayout(W,T,C,B,maxH){
  const M=20,p=(W-2*M)/T;let d=Math.min(p*.7,52),o;
  for(;;){
    const sp=d*1.1,railY=12,y0=34,y1=y0+C*sp+16,beltY=y1+24;
    const benchY=beltY+d*.5+22,handY=benchY+d*.5+d*.5+16,step=d*.78;
    const H=handY+3*step+d*.5+30;
    o={W,M,p,d,sp,railY,y0,y1,beltY,benchY,handY,step,H,T,C,B,xl:9,xr:W-9};
    if(H<=maxH||d<=28)return o;
    d-=2;
  }
}
const tubeX=i=>LY.M+LY.p*(i+.5);
const laneX=l=>LY.M+(LY.W-2*LY.M)*(l+.5)/3;
const benchX=s=>LY.M+(LY.W-2*LY.M)*(s+.5)/LY.B;
function locPos(loc){
  const L=LY;
  if(loc.t==='tube')return{x:tubeX(loc.i),y:L.y1-8-L.sp*(loc.k+.5),s:1,o:1};
  if(loc.t==='bench')return{x:benchX(loc.i),y:L.benchY,s:.82,o:1};
  const k=loc.k,sc=[1,.9,.8,.7][Math.min(k,3)];
  return{x:laneX(loc.i),y:L.handY+Math.min(k,3)*L.step,s:sc,o:k>3?0:[1,.88,.7,.5][k]};
}

function buildBoard(){
  const W=Math.min(board.parentElement.clientWidth,420);
  const cfg=G.cfg;LY=computeLayout(W,cfg.T,cfg.C,cfg.B,Math.max(520,innerHeight-110));
  board.style.width=W+'px';board.style.height=LY.H+'px';
  fitStage();
  board.innerHTML='';els=new Map();
  const L=LY;
  // rundbana (SVG)
  const svg=document.createElementNS(svgNS,'svg');
  svg.setAttribute('width',W);svg.setAttribute('height',L.H);svg.style.cssText='position:absolute;left:0;top:0';
  const dpath=`M${L.xl},${L.railY} H${L.xr} V${L.beltY} H${L.xl} Z`;
  const p1=document.createElementNS(svgNS,'path');p1.setAttribute('d',dpath);p1.setAttribute('class','track');
  const p2=document.createElementNS(svgNS,'path');p2.setAttribute('d',dpath);p2.setAttribute('class','trackdash');
  svg.append(p1,p2);board.append(svg);
  // rör
  for(let i=0;i<cfg.T;i++){
    const t=document.createElement('div');t.className='tube';t.id='tube'+i;
    const w=L.d+14;
    t.style.cssText=`left:${tubeX(i)-w/2}px;top:${L.y0}px;width:${w}px;height:${L.y1-L.y0}px;border-radius:6px 6px ${w/2}px ${w/2}px`;
    board.append(t);
  }
  // bänk
  const bl=document.createElement('div');bl.className='lbl';bl.id='benchLbl';bl.style.cssText=`left:${L.M}px;top:${L.beltY+7}px`;board.append(bl);
  for(let s=0;s<cfg.B;s++){
    const sl=document.createElement('div');sl.className='slot';const sd=L.d*.82;
    sl.style.cssText=`left:${benchX(s)-sd/2}px;top:${L.benchY-sd/2}px;width:${sd}px;height:${sd}px`;board.append(sl);
  }
  // handbanor
  for(let l=0;l<3;l++){
    const ln=document.createElement('div');ln.className='lane';const w=L.d+12;
    ln.dataset.lane=l;ln.addEventListener('pointerdown',e=>{e.preventDefault();fire('hand',l)});
    ln.style.cssText=`left:${laneX(l)-w/2}px;top:${L.handY-L.d/2-6}px;width:${w}px;height:${3*L.step+L.d+12}px`;board.append(ln);
    const c=document.createElement('div');c.className='lbl cnt';c.id='cnt'+l;c.style.cssText=`left:${laneX(l)-30}px;width:60px;text-align:center;top:${L.handY+3*L.step+L.d/2+10}px`;board.append(c);
  }
  hintEl=document.createElement('div');hintEl.id='hints';board.append(hintEl);
  const bm=document.createElement('div');bm.id='beam';board.append(bm);
  const pv=document.createElement('div');pv.id='pivot';
  pv.style.cssText=`left:${(tubeX(0)+tubeX(cfg.T-1))/2-7}px;top:-2px`;board.append(pv);
  const sg=document.createElement('div');sg.id='sight';
  sg.innerHTML='<svg viewBox="-20 -20 40 40" width="40" height="40"><circle r="13" fill="none" stroke="currentColor" stroke-width="2.5"/><circle r="3" fill="currentColor"/><path d="M0-19V-8M0 8V19M-19 0H-8M8 0H19" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>';
  board.append(sg);
  const ht=document.createElement('div');ht.id='heat';board.append(ht);
  const cv=document.createElement('canvas');cv.id='fx';const dpr=Math.min(devicePixelRatio||1,2);
  cv.width=W*dpr;cv.height=LY.H*dpr;cv.style.width=W+'px';cv.style.height=LY.H+'px';
  fxCtx=cv.getContext('2d');fxCtx.scale(dpr,dpr);fxW=W;fxH=LY.H;P=[];board.append(cv);
  const ov=document.createElement('div');ov.id='chainBadge';board.append(ov);
  const ovl=document.createElement('div');ovl.id='overlay';ovl.hidden=true;board.append(ovl);
  if(!$('#warn')){const w=document.createElement('div');w.id='warn';w.hidden=true;$('#stage').append(w)}
}

function makeEl(m){
  const el=document.createElement('div');el.className='marble';
  const col=COLORS[m.c],d=LY.d;
  el.style.width=el.style.height=d+'px';
  el.style.background=`radial-gradient(circle at 32% 26%,#fff 0,#fff0 14%),radial-gradient(circle at 38% 34%,${col.a} 0,${col.b} 55%,${col.c} 100%)`;
  el.innerHTML=`<i style="font-size:${d*.4}px">${col.g}</i>`;
  el.dataset.id=m.id;el.dataset.c=m.c;
  el.addEventListener('pointerdown',onMarble);
  board.append(el);els.set(m.id,el);return el;
}
function place(el,loc){
  const p=locPos(loc),d=LY.d;
  el.style.transform=`translate(${p.x-d/2}px,${p.y-d/2}px) scale(${p.s})`;
  el.style.opacity=p.o;
  el.classList.toggle('front',(loc.t==='hand'&&loc.k===0)||loc.t==='bench');
  el.style.pointerEvents=((loc.t==='hand'&&loc.k===0)||loc.t==='bench')?'auto':'none';
  el.dataset.loc=loc.t+':'+loc.i;
}

function render(st,keep){
  keep=keep||new Set();
  const present=new Map();
  st.tubes.forEach((t,i)=>t.forEach((m,k)=>present.set(m.id,{t:'tube',i,k})));
  st.hand.forEach((l,i)=>l.forEach((m,k)=>present.set(m.id,{t:'hand',i,k})));
  st.bench.forEach((m,i)=>present.set(m.id,{t:'bench',i,k:0}));
  for(const [id,el] of els)if(!present.has(id)&&!keep.has(id)&&!G.rolling.has(id)){el.remove();els.delete(id)}
  for(const [id,loc] of present){
    const el=els.get(id)||makeEl(byId.get(id));
    place(el,loc);
  }
  // räknare
  st.hand.forEach((l,i)=>{$('#cnt'+i).textContent=l.length?('× '+l.length):''});
  $('#benchLbl').textContent=`${t('bench')} ${st.bench.length}/${G.cfg.B}`;
  $('#benchLbl').classList.toggle('warn',st.bench.length>=G.cfg.B-1);
}

function renderHints(){
  hintEl.innerHTML='';
  els.forEach(e=>e.classList.remove('tobench'));
  if(G.busy||G.over)return;
  const st=G.state,L=LY,per=new Map();
  const add=(j,c)=>{(per.get(j)||per.set(j,new Set()).get(j)).add(c)};
  const consider=(m,isHand)=>{
    if(mode==='aim'){ // alla rör som tar emot kulan
      st.tubes.forEach((t,j)=>{if(accepts(st.tubes,j,m.c))add(j,t.length?m.c:-1)});
    }else{
      const j=pickDest(st.tubes,m.c,-1,G.cfg.rule);
      if(j>=0)add(j,m.c);else if(isHand)els.get(m.id)?.classList.add('tobench');
    }
  };
  st.hand.forEach(l=>{if(l.length)consider(l[0],true)});
  st.bench.forEach(m=>consider(m,false));
  per.forEach((set,j)=>{
    const u=[...set];const w=u.length*9;
    u.forEach((c,q)=>{
      const dt=document.createElement('div');dt.className='hint';
      dt.style.cssText=`left:${tubeX(j)-w/2+q*9+1}px;top:${L.y1+3}px;background:${c<0?'#fff':COLORS[c].b}`;
      hintEl.append(dt);
    });
  });
}

// ---------- Effekter ----------
const R=Math.random;
function fxLoop(t){
  if(!fxCtx){fxRun=false;return}
  const dt=Math.min(.04,((t-fxLast)/1000)||.016);fxLast=t;
  const c=fxCtx;c.clearRect(0,0,fxW,fxH);c.globalCompositeOperation='lighter';
  for(let i=P.length-1;i>=0;i--){
    const p=P[i];p.t+=dt;
    if(p.t>=p.life){P.splice(i,1);continue}
    const k=p.t/p.life;
    if(p.ring){
      c.strokeStyle=p.col;c.globalAlpha=(1-k)*.85;c.lineWidth=4*(1-k)+1;
      c.beginPath();c.arc(p.x,p.y,p.r0+(p.r1-p.r0)*(1-(1-k)*(1-k)),0,6.283);c.stroke();continue;
    }
    p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-p.drag*dt;
    c.globalAlpha=Math.min(1,(1-k)*1.3);c.fillStyle=p.col;
    if(p.rect){c.save();c.translate(p.x,p.y);c.rotate(p.rot+p.vr*p.t);c.fillRect(-p.s,-p.s*.5,p.s*2,p.s);c.restore()}
    else{c.beginPath();c.arc(p.x,p.y,Math.max(.3,p.s*(1-k*.6)),0,6.283);c.fill()}
  }
  c.globalAlpha=1;
  if(P.length)requestAnimationFrame(fxLoop);else{fxRun=false;c.clearRect(0,0,fxW,fxH)}
}
function fxKick(){if(!fxRun&&P.length){fxRun=true;fxLast=performance.now();requestAnimationFrame(fxLoop)}}
function burst(x,y,col,n,sp,size){
  if(reduced||P.length>420)return;
  for(let i=0;i<n;i++){const a=R()*6.283,s=sp*(.35+R()*.9);
    P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,g:300,drag:1.6,life:.4+R()*.45,t:0,s:size*(.6+R()*.9),col})}
  fxKick();
}
function trail(x,y,col,k){
  if(reduced||P.length>420)return;
  P.push({x:x+R()*5-2.5,y:y+R()*5-2.5,vx:R()*40-20,vy:R()*40-20,g:0,drag:3,life:.3+.3*k,t:0,s:2.5+3*k,col});
}
function ring(x,y,col,r1){if(reduced)return;P.push({ring:1,x,y,r0:6,r1,life:.5,t:0,col});fxKick()}
function confetti(x,y,cols,n,spread,up){
  if(reduced)return;
  for(let i=0;i<n&&P.length<460;i++)P.push({x,y,vx:(R()-.5)*spread,vy:-R()*up-60,g:520,drag:.9,life:.9+R()*.8,t:0,s:3+R()*3,rect:1,rot:R()*6,vr:(R()-.5)*14,col:cols[i%cols.length]});
  fxKick();
}
function shake(a){
  if(reduced)return;
  const kf=[{transform:'translate(0,0)'}];
  for(let i=0;i<7;i++){const f=1-i/7;kf.push({transform:`translate(${(R()*2-1)*a*f}px,${(R()*2-1)*a*f}px)`})}
  kf.push({transform:'translate(0,0)'});
  $('#stage').animate(kf,{duration:340,easing:'linear'});
}
function setHeat(n){board.style.setProperty('--heat',Math.min(1,n/12));board.style.setProperty('--hue',(200+n*14)%360)}
function vib(p){if(muted)return;try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
// glödande spår efter en kula i rörelse (läser animerad transform)
function follow(el){
  let live=true;
  if(!reduced){
    const col=COLORS[+el.dataset.c]?.a||'#fff',d=LY.d;
    const tick=()=>{
      if(!live)return;
      try{
        const m=new DOMMatrix(getComputedStyle(el).transform),k=Math.min(1,chainN/10);
        trail(m.m41+d/2,m.m42+d/2,col,k);if(k>.35)trail(m.m41+d/2,m.m42+d/2,'#fff',k*.5);
        fxKick();
      }catch(e){}
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  return()=>{live=false};
}

// ---------- Sikte ----------
let lastAim=-1,lastIdle=null;
function sightLoop(t){
  requestAnimationFrame(sightLoop);
  const dt=Math.min(.05,((t-lastT)/1000)||0);lastT=t;
  if(!G||!LY)return;
  const sg=$('#sight'),bm=$('#beam'),pv=$('#pivot');if(!sg||!bm)return;
  const on=mode==='aim'&&!G.over;
  sg.style.display=bm.style.display=pv.style.display=on?'':'none';
  if(!on){document.querySelectorAll('.tube.aim').forEach(e=>e.classList.remove('aim'));lastAim=-1;return}
  sightPh+=dt*2*Math.PI/(G.cfg.aim||3); // pendeln svänger hela tiden, men gäller bara när du kan skjuta
  // pendel: stång från taket (pivot) med siktet längst ner; vinkeln svänger sinusformat
  const L=LY,py=3,len=L.beltY-py,x0=tubeX(0),x1=tubeX(L.T-1),mid=(x0+x1)/2,A=(x1-x0)/2+L.p*.3;
  const th=Math.asin(Math.min(.9,A/len))*Math.sin(sightPh);
  const x=mid+len*Math.sin(th),y=py+len*Math.cos(th);
  let bi=0,bd=1e9;for(let i=0;i<L.T;i++){const dd=Math.abs(tubeX(i)-x);if(dd<bd){bd=dd;bi=i}}
  aimTube=bi;
  const idle=!G.busy&&!G.auto;
  if(bi!==lastAim||idle!==lastIdle){
    lastAim=bi;lastIdle=idle;
    for(let i=0;i<L.T;i++)$('#tube'+i)?.classList.toggle('aim',idle&&i===bi);
  }
  sg.style.transform=`translate(${x-20}px,${y-20}px)`;
  sg.style.opacity=bm.style.opacity=idle?'':'.4';
  bm.style.left=(mid-1)+'px';bm.style.top=py+'px';bm.style.height=(len-14)+'px';
  bm.style.transform=`rotate(${-th}rad)`;
}

// ---------- Animation ----------
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function fly(el,pts,dur){
  const d=LY.d;
  let tot=0;const seg=[];
  for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);seg.push(l);tot+=l}
  let acc=0;
  // nedför = ökande fart (som tyngdkraft), uppför = bromsande, sidled = jämnt
  const kf=pts.map((p,i)=>{
    if(i>0)acc+=seg[i-1];
    const nx=pts[i+1],dy=nx?nx.y-p.y:0,dx=nx?Math.abs(nx.x-p.x):0;
    const easing=!nx?'linear':(dy>.5&&dy>dx*.5)?'cubic-bezier(.55,0,1,.85)':(dy<-.5&&-dy>dx*.5)?'cubic-bezier(0,.2,.45,1)':'linear';
    return{transform:`translate(${p.x-d/2}px,${p.y-d/2}px)`,offset:tot?acc/tot:i/(pts.length-1),easing};
  });
  el.classList.add('fly');
  el.style.transition='none';
  const a=el.animate(kf,{duration:dur,easing:'linear',fill:'forwards'});
  const stopFollow=follow(el);
  const gl=el.querySelector('i');
  if(gl)gl.animate([{transform:'rotate(0deg)'},{transform:`rotate(${tot/(d/2)*57.3}deg)`}],{duration:dur,easing:'linear'});
  return a.finished.then(()=>{
    stopFollow();
    const last=pts[pts.length-1];
    el.style.transform=`translate(${last.x-d/2}px,${last.y-d/2}px) scale(1)`;
    el.style.opacity=1;
    void el.offsetWidth;a.cancel();
    el.style.transition='';el.classList.remove('fly');
  });
}
function fromPos(from,orig){
  if(from.t==='tube'){const p=locPos({t:'tube',i:from.i,k:LY.C-1});return p}
  if(from.t==='hand')return locPos({t:'hand',i:from.i,k:0});
  return locPos({t:'bench',i:from.i,k:0});
}
function route(from,dst){
  const L=LY,a=fromPos(from),pts=[{x:a.x,y:a.y}];
  if(from.t==='tube'){
    const xi=tubeX(from.i),xj=dst.t==='tube'?tubeX(dst.i):benchX(dst.i);
    const xs=from.i<=(L.T-1)/2?L.xl:L.xr; // samma sida som logiken: närmaste
    pts.push({x:xi,y:L.railY},{x:xs,y:L.railY},{x:xs,y:L.beltY});
  }else pts.push({x:a.x,y:L.beltY});
  if(dst.t==='tube'){const x=tubeX(dst.i);pts.push({x,y:L.beltY},{x,y:L.y1+d4()})}
  else if(dst.t==='bench'){const x=benchX(dst.i);pts.push({x,y:L.beltY},{x,y:L.benchY})}
  else pts.push({x:L.W/2,y:L.beltY},{x:L.W/2,y:L.beltY+30});
  return pts;
}
const d4=()=>LY.d*.35;
function pathLen(p){let t=0;for(let i=1;i<p.length;i++)t+=Math.hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y);return t}

// Hela raden rullar uppåt ut ur skärmen. Elementen hålls kvar via G.rolling tills de är ute.
async function rollRow(st){
  const rs=G.rolling,tube=$('#tube'+st.tube),dd=LY.d;
  st.ids.forEach(id=>rs.add(id));
  await sleep(240/FX()); // låt kulan som kom in landa och den utknuffade hinna iväg
  const myEls=[],stops=[];
  await Promise.all(st.ids.map((id,k)=>{
    const el=els.get(id);if(!el)return null;myEls.push([id,el]);
    const p=locPos({t:'tube',i:st.tube,k});
    const x=p.x-dd/2,y=p.y-dd/2,q=st.ids.length-1-k; // översta kulan först
    el.style.transition='none';el.style.zIndex=55;stops.push(follow(el));
    return el.animate([
      {transform:`translate(${x}px,${y}px) rotate(0deg)`},
      {transform:`translate(${x}px,${-dd*2}px) rotate(-${540+k*40}deg)`}
    ],{duration:600/FX(),delay:q*60/FX(),easing:'cubic-bezier(.5,0,.9,.6)',fill:'both'}).finished;
  }));
  stops.forEach(f=>f());
  tube?.classList.remove('flash');
  myEls.forEach(([id,el])=>{el.remove();if(els.get(id)===el)els.delete(id);rs.delete(id)});
}

const FX=()=>G&&G.auto?2.6:1; // autopilot kör allt snabbare
function badge(n){
  const b=$('#chainBadge');
  if(n<2){b.classList.remove('on');return}
  const w=(t('words').find(x=>n>=x[0])||[])[1]||'';
  const hue=(200+n*14)%360;
  b.innerHTML=`${t('chainN')} ×${n}${w?`<small>${w}</small>`:''}`;
  b.style.color=`hsl(${hue} 100% 88%)`;
  b.style.textShadow=`0 0 ${10+n*2}px hsl(${hue} 100% 60%),0 2px 0 #0008`;
  b.classList.remove('on');void b.offsetWidth;b.classList.add('on');
  b.style.fontSize=(18+Math.min(n,12)*1.8)+'px';
}

async function play(src,auto,force){
  if(G.busy||G.over)return;
  ensureAudio();
  const r=shoot(G.state,src,G.cfg,force);
  if(!auto)G.undo.push({state:G.state,cleared:G.cleared,moves:G.moves});
  G.busy=true;G.moves++;updHud();
  renderHints();
  render(r.lifted,new Set([r.m.id]));
  let hopN=0,done=false,pend=null;const rolls=[];chainN=0;
  for(const st of r.steps){
    const el=els.get(st.m?.id);
    if(st.type==='hop'){
      hopN++;
      const dst={t:'tube',i:st.to};
      const pts=route(st.from,dst);
      const speed=Math.min(1.0*(1+.14*hopN),2.6);
      const dur=Math.max(230,Math.min(760,pathLen(pts)/speed))/FX();
      el.style.zIndex=60;
      await fly(el,pts,dur);
      note(hopN-1);
      pend=st.ej?st.ej.id:null;
      render(st.after,pend!==null?new Set([pend]):new Set());
      chainN=hopN;badge(hopN);
      {const ex=tubeX(st.to),ey=LY.y1+4,cc=COLORS[st.m.c];
       burst(ex,ey,cc.b,6+Math.min(hopN*2,18),110+hopN*12,2.3);ring(ex,ey,cc.a,24+hopN*2);
       if(hopN>=3)shake(Math.min(1.5+hopN*.7,8));
       setHeat(hopN);vib(8)}
      $('#tube'+st.to).classList.add('hit');setTimeout(()=>$('#tube'+st.to)?.classList.remove('hit'),260);
      await sleep((st.ej?0:90)/FX());
      el.style.zIndex='';
    }else if(st.type==='clear'){
      // raden rullar ut parallellt – kedjan väntar inte
      $('#tube'+st.tube).classList.add('flash');
      chime();
      G.cleared++;updHud();
      {const cx=tubeX(st.tube),cy=(LY.y0+LY.y1)/2,cc=COLORS[st.color];
       ring(cx,cy,'#fff',LY.d*2.4);ring(cx,cy,cc.a,LY.d*3.6);
       confetti(cx,cy,[cc.a,cc.b,'#fff'],38,300,260);
       shake(7+Math.min(hopN,6));vib([18,30,30])}
      rolls.push(rollRow(st));
      render(st.after,pend!==null?new Set([pend]):new Set());
    }else if(st.type==='park'){
      el.style.zIndex=60;
      if(st.miss!==undefined){ // fel rör: kulan studsar mot ingången och går till bänken
        const L=LY,a0=fromPos(st.from),x=tubeX(st.miss),bx=benchX(st.slot),ey=L.y1+d4();
        await fly(el,[{x:a0.x,y:a0.y},{x:a0.x,y:L.beltY},{x,y:L.beltY},{x,y:ey}],Math.max(260,Math.min(620,(Math.abs(x-a0.x)+(a0.y-ey))/1.3)));
        const tb=$('#tube'+st.miss);tb.classList.add('bump');setTimeout(()=>tb?.classList.remove('bump'),300);
        note(0,.08,'square',.12);
        await fly(el,[{x,y:ey},{x,y:L.beltY},{x:bx,y:L.beltY},{x:bx,y:L.benchY}],Math.max(300,Math.min(700,(Math.abs(x-bx)+L.benchY-ey)/1.4)));
      }else{
        const pts=route(st.from,{t:'bench',i:st.slot});
        await fly(el,pts,Math.max(260,Math.min(800,pathLen(pts)/1.6))/FX());
        note(0,.05,'sine',.15);
      }
      render(st.after,new Set());
      el.style.zIndex='';
      await sleep(80);
    }else if(st.type==='roll'){
      el.style.zIndex=60;
      render(st.after,new Set([st.m.id]));
      note(hopN,.06,'sine',.12);
      await sleep(140/FX());
    }else if(st.type==='bounce'){
      el.style.zIndex=60;
      {const L=LY,a0=fromPos(st.from),x=tubeX(st.miss),ey=L.y1+d4();
       const out=[{x:a0.x,y:a0.y},{x:a0.x,y:L.beltY},{x,y:L.beltY},{x,y:ey}];
       await fly(el,out,Math.max(260,Math.min(620,(Math.abs(x-a0.x)+(a0.y-ey))/1.3)));
       const tb=$('#tube'+st.miss);tb.classList.add('bump');setTimeout(()=>tb?.classList.remove('bump'),300);
       note(0,.08,'square',.12);
       await fly(el,out.slice().reverse(),380);}
      render(st.after,new Set());el.style.zIndex='';
    }else if(st.type==='overflow'){
      const pts=route(st.from,{t:'x'});
      await fly(el,pts,500);
      el.classList.add('pop');await sleep(300);
      render(st.after,new Set());
      done=true;
    }
  }
  if(isWin(r.final))await Promise.all(rolls);
  G.state=r.final;
  best=Math.max(best,hopN);G.bestChain=Math.max(G.bestChain,hopN);
  setTimeout(()=>{badge(0);setHeat(0)},900);
  G.busy=false;
  render(G.state);
  updHud();
  saveGame();
  if(r.lost){return finish(false,t('lostFull'))}
  if(isWin(G.state)){return finish(true)}
  if(!hasMove(G.state,G.cfg)){return finish(false,t('noMoves'))}
  renderHints();
  if(!auto){checkSolvable();maybeAuto()}
}

// inget rör innehåller mer än en färg
function tubesPure(s){return s.tubes.every(t=>t.every(m=>m.c===t[0].c))}
function remainingColors(s){
  const c=new Set();
  [...s.tubes,...s.hand].forEach(l=>l.forEach(m=>c.add(m.c)));s.bench.forEach(m=>c.add(m.c));return c;
}
async function maybeAuto(){
  if(G.over||G.auto||!tubesPure(G.state))return;
  const path=findPath(G.state,G.cfg,5000);
  if(!path||!path.length)return;
  G.auto=true;renderHints();updHud();
  say('Autopilot');
  for(const mv of path){
    await sleep(110);
    if(G.over)break;
    await play(mv,true);
  }
  G.auto=false;updHud();
}
function say(t){
  const b=$('#chainBadge');b.textContent=t;b.style.fontSize='24px';b.classList.remove('on');void b.offsetWidth;b.classList.add('on');
}

let hintTO=0;
function clearHint(){clearTimeout(hintTO);document.querySelectorAll('.hinted,.tube.hint').forEach(e=>e.classList.remove('hinted','hint'))}
const fkey=s=>stateKey(s)+'#'+s.hand.map(l=>l.map(m=>m.c).join('')).join('/')+'#'+s.bench.map(m=>m.c).join('');
function hint(){
  if(G.busy||G.over||G.auto)return;
  clearHint();G.hintMv=null;
  let rest=null;
  if(G.hintPlan&&G.hintPlan.k===fkey(G.state)&&G.hintPlan.rest.length)rest=G.hintPlan.rest; // spelaren följde förra tipset
  if(!rest){
    try{rest=findPath(G.state,G.cfg,30000)}catch(e){}
    if(!rest)try{rest=findPath(G.state,G.cfg,250000)}catch(e){}
  }
  if(!rest||!rest.length){G.hintPlan=null;say(t('noPath'));return}
  const mv=rest[0],s=G.state;G.hintMv=mv;
  const m=mv.t==='hand'?s.hand[mv.i][0]:s.bench[mv.i];
  const r=shoot(s,mv,G.cfg),hop=r.steps.find(x=>x.type==='hop');
  G.hintPlan={k:fkey(r.final),rest:rest.slice(1)};
  els.get(m.id)?.classList.add('hinted');
  if(hop)$('#tube'+hop.to)?.classList.add('hint');else say(t('toBench'));
  hintTO=setTimeout(clearHint,4000);
}
function fire(t,idx,el){
  if(G.busy||G.over||G.auto)return;
  clearHint();
  if(t==='hand'&&!G.state.hand[idx]?.length)return;
  if(mode==='aim'){play({t,i:idx},false,aimTube);return}
  if(t==='bench'&&pickDest(G.state.tubes,G.state.bench[idx].c,-1,G.cfg.rule)<0){
    if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}return;
  }
  play({t,i:idx});
}
function onMarble(e){
  e.preventDefault();
  const [t,i]=e.currentTarget.dataset.loc.split(':');
  if(t==='hand'||t==='bench')fire(t,+i,e.currentTarget);
}

// ---------- HUD / flöde ----------
function updHud(){
  $('#lvl').textContent=(G.custom?t('custom'):t('level')+G.level+(G.level<=NLEV?'/'+NLEV:''))+(G.verified?'':' ⚠');$('#lvl').title=G.verified?'':t('unproven');
  $('#sets').textContent=`${G.cleared}/${G.total}`;
  $('#moves').textContent=G.moves;
  $('#best').textContent=G.bestChain||0;
  $('#undo').disabled=G.busy||G.auto||!G.undo.length;
  $('#hint').disabled=G.busy||G.auto||G.over;
}
function stuckInfo(){
  const s=G.state,names=new Set();
  [...s.bench,...s.hand.map(l=>l[0]).filter(Boolean)].forEach(m=>{if(pickDest(s.tubes,m.c,-1,G.cfg.rule)<0)names.add(t('colors')[m.c])});
  return [...names].join(', ');
}
function showWarn(text,over){
  const w=$('#warn');w.innerHTML=`<span>${text}</span><button id="wu" class="pri">${t('undo')}</button>${over?`<button id="wr">${t('restart')}</button>`:''}`;w.hidden=false;
  $('#wu').onclick=undo;
  if(over)$('#wr').onclick=()=>startLevel(G.level,G.seed,G.custom?G.cfg:null);
}
const hideWarn=()=>{const w=$('#warn');if(w)w.hidden=true};
let chkTO=0;
function checkSolvable(){
  clearTimeout(chkTO);
  if(!G||G.over||G.auto)return;
  chkTO=setTimeout(()=>{
    if(!G||G.over||G.busy||G.auto)return;
    const p=findPath(G.state,G.cfg,60000);
    if(p===null)showWarn(t('unsolv'),false);else hideWarn();
  },60);
}
function finish(win,why){
  G.over=true;renderHints();updHud();
  if(!win){ // brädet ska vara kvar och synligt, så man ser var det gick fel
    const st=stuckInfo();
    showWarn(`<b>${why}.</b>${st?` ${t('noRoom')}${st}.`:''}`,true);
    return;
  }
  const o=$('#overlay');o.hidden=false;
  lsSet(SKEY,G.custom?{v:1}:{v:1,pending:{level:G.level+1}});
  if(win){chime();setTimeout(chime,300);vib([30,40,30,40,60]);
    const cols=COLORS.map(c=>c.a);
    for(let k=0;k<6;k++)setTimeout(()=>{for(let i=0;i<22&&P.length<460;i++)P.push({x:R()*fxW,y:-10,vx:(R()-.5)*80,vy:R()*60,g:160,drag:.4,life:2+R()*1.2,t:0,s:3+R()*3,rect:1,rot:R()*6,vr:(R()-.5)*10,col:cols[(R()*cols.length)|0]});fxKick()},k*260);
  }
  o.innerHTML=`<div class="card"><h2>${t('done')}</h2>
    <p>${t('doneTxt',G.moves,G.bestChain)}</p>
    <div class="row"><button id="nx" class="pri">${G.custom?t('newLvl'):t('next')}</button><button id="rs">${t('restart')}</button></div></div>`;
  $('#rs').onclick=()=>startLevel(G.level,G.seed,G.custom?G.cfg:null);
  $('#nx').onclick=()=>G.custom?startLevel(0,undefined,G.cfg):startLevel(G.level+1);
}
function undo(){
  if(G.busy||G.auto||!G.undo.length)return;
  const u=G.undo.pop();
  G.state=u.state;G.cleared=u.cleared;G.moves=u.moves;G.over=false;$('#overlay').hidden=true;hideWarn();
  render(G.state);renderHints();updHud();checkSolvable();saveGame();
}
function startLevel(n,seed,custom){
  const cfg=custom||cfgFor(n);
  const gen=generate(cfg,seed??Math.floor(Math.random()*1e6));
  G={level:n,custom:!!custom,cfg,seed:gen.seed,verified:gen.verified,state:gen.state,start:gen.state,undo:[],cleared:0,
     total:cfg.T+cfg.h,moves:0,busy:false,auto:false,over:false,bestChain:0,rolling:new Set()};
  hideWarn();byId=new Map();
  [...gen.state.tubes,...gen.state.hand].forEach(l=>l.forEach(m=>byId.set(m.id,m)));
  buildBoard();render(G.state);renderHints();updHud();saveGame();
}
// fortsätt där man var: återställ sparad bana (eller starta väntande nivå)
function resumeGame(sv){
  if(sv.pending&&sv.pending.level>0){startLevel(sv.pending.level);return}
  const cfg=sv.cfg,s=sv.state;
  const ok=cfg&&s&&Array.isArray(s.tubes)&&s.tubes.length===cfg.T&&Array.isArray(s.hand)&&s.hand.length===3&&Array.isArray(s.bench)&&sv.start&&Array.isArray(sv.start.tubes);
  if(!ok){startLevel(1);return}
  G={level:sv.level,custom:!!sv.custom,cfg,seed:sv.seed,verified:sv.verified!==false,state:s,start:sv.start,undo:Array.isArray(sv.undo)?sv.undo:[],
     cleared:sv.cleared|0,total:sv.total|0,moves:sv.moves|0,busy:false,auto:false,over:false,bestChain:sv.bestChain|0,rolling:new Set()};
  hideWarn();byId=new Map();
  [...sv.start.tubes,...sv.start.hand].forEach(l=>l.forEach(m=>byId.set(m.id,m)));
  buildBoard();render(G.state);renderHints();updHud();
  if(isWin(G.state)){startLevel(G.custom?0:G.level+1,undefined,G.custom?G.cfg:null);return}
  if(!hasMove(G.state,G.cfg))finish(false,t('noMoves'));
  else{checkSolvable();maybeAuto()}
}

$('#undo').onclick=undo;
$('#hint').onclick=hint;
$('#restart').onclick=()=>{if(!G.busy&&!G.auto)startLevel(G.level,G.seed,G.custom?G.cfg:null)};
$('#newl').onclick=()=>{if(!G.busy&&!G.auto)startLevel(G.level,undefined,G.custom?G.cfg:null)};
$('#snd').onclick=()=>{muted=!muted;$('#snd').textContent=muted?'🔇':'🔊';ensureAudio();savePrefs()};
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(G&&!G.busy){buildBoard();render(G.state);renderHints()}},150)});
// Egen bana: rör, längd, färger (färger alltid minst rör+1)
const sT=$('#sT'),sC=$('#sC'),sK=$('#sK');
function syncCustom(){
  if(+sK.value<+sT.value+1)sK.value=+sT.value+1;
  sK.min=+sT.value+1;
  $('#vT').textContent=sT.value;$('#vC').textContent=sC.value;$('#vK').textContent=sK.value;$('#vA').textContent=$('#sA').value;
}
[sT,sC,sK,$('#sA')].forEach(e=>e.addEventListener('input',syncCustom));syncCustom();
$('#playCustom').onclick=()=>{
  if(G.busy||G.auto)return;
  const T=+sT.value,C=+sC.value,K=Math.max(+sK.value,T+1);
  startLevel(0,undefined,{T,C,K,h:Math.max(T+1,K-T),B:5,rule:'back',aim:5.2-.7*(+$('#sA').value)});
  window.scrollTo({top:0,behavior:'smooth'});
};
function setMode(m){
  mode=m;savePrefs();$('#mAim').classList.toggle('on',m==='aim');$('#mAuto').classList.toggle('on',m==='auto');
  if(G){renderHints()}
}
$('#mAim').onclick=()=>{if(!G.busy&&!G.auto)setMode('aim')};
$('#mAuto').onclick=()=>{if(!G.busy&&!G.auto)setMode('auto')};
// 3D-lutningen trycker ner brädets överdel (~90 px tomrum). Lyft brädet så mycket och krymp scenen lika mycket.
function fitStage(){
  if(!LY)return;
  const H=LY.H,a=13*Math.PI/180,vis=H*Math.cos(a)*900/(900+H*Math.sin(a));
  board.style.setProperty('--lift',(H-vis).toFixed(1));
  $('#stage').style.height=tilt?Math.ceil(vis)+'px':'';
}
function setTilt(v){tilt=v;savePrefs();fitStage();board.classList.toggle('tilt',v);$('#m3d').classList.toggle('on',v)}
$('#m3d').onclick=()=>setTilt(!tilt);
$('#mLang').onclick=()=>{lang=lang==='sv'?'en':'sv';try{localStorage.setItem('kk-lang',lang)}catch(e){}
  applyLang();$('#overlay').hidden=true;updHud();if(G&&G.state)render(G.state);if(G&&!G.over)checkSolvable();else if(G&&G.over)hideWarn()};
applyLang();
{const pf=lsGet(PKEY)||{};muted=!!pf.muted;$('#snd').textContent=muted?'🔇':'🔊';
 setTilt(pf.tilt!==false);setMode(pf.mode==='auto'?'auto':'aim');}
{const sv=lsGet(SKEY);if(sv&&sv.v===1)resumeGame(sv);else startLevel(1)}
requestAnimationFrame(sightLoop);
