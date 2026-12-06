/* ================= data ================= */
// Images: every picture exists as assets/img/<name>-<width>.webp in the widths listed here.
const IMG = { pp:[480,640], www:[480,960,1600], thor:[287], cars:[480,960,1600], combat:[480,960,1600],
              'cars-transmission':[480,960,1600], 'cars-drivetrain':[480,960,1600] };
const imgSrc = (n,max=960)=>{ const ws=IMG[n]; return `assets/img/${n}-${ws.filter(w=>w<=max).pop()||ws[0]}.webp`; };
const imgSet = n=>IMG[n].map(w=>`assets/img/${n}-${w}.webp ${w}w`).join(', ');

// Projects. Text is kept close to the original project pages.
//   s: spec table · about: paragraphs · video: YouTube id · built: what I made (+ intro line)
//   parts: extra sections {h, p, img, video} · credits: [label, url]
const P = {
  ac:{no:"1-1",t:"Assassin's Creed",tag:"Upcoming title · Ubisoft Singapore",locked:true,
      s:{Role:"Game Design Intern",Studio:"Ubisoft Singapore",Dates:"Nov 2023 – May 2024",Status:"Unannounced"},
      about:["Details about my contributions will be shared once the game is announced."]},
  pp:{no:"2-1",t:"Playtime Punchout!",tag:"Multiplayer brawler with teddy bears",img:"pp",
      s:{Role:"Lead Gameplay Prog. / Designer",Course:"CS3247 Game Dev",Length:"~6 weeks",Engine:"UE4 · Blueprints",Tools:"Blender · GitLab",Award:"Best project, STePS"},
      about:["<b>Playtime Punchout!</b> is a fast-paced multiplayer fighting game that tests your skill and reflexes. Play as a battle-hungry teddy bear and grapple against other teddy bears to reign supreme in the playroom, in a stylish, comic pop-art inspired game.",
             "It won the Best Project award at NUS's 22nd School of Computing Term Project Showcase (STePS)."],
      video:"SkObaHSFRt8",
      intro:"As Lead Gameplay Programmer/Designer I implemented most of the player's functionality:",
      built:["Character selection","Movement","Combat","Super abilities","Player physics","Scripted gameplay sequences"]},
  www:{no:"2-2",t:"Wild Wary West",tag:"Online asymmetric party game of teamwork and betrayal",img:"www",
      play:"https://iamakilahamed.itch.io/wild-wary-west",
      s:{Role:"Lead Gameplay Prog. / Designer",Course:"CS4350 Game Dev Project",Length:"~10 weeks",Engine:"UE4 · BP, C++",Tools:"Blender · Figma · GitLab",Shown:"NUS Open House 2023"},
      about:["<b>Wild Wary West</b> is an asymmetric online party game of teamwork and betrayal, where the fate of the Wild Wary West lies in the hands of the finest sheriffs ever known.",
             "It was showcased at NUS Open House 2023."],
      video:"TR7zaMUg654",
      intro:"As Lead Gameplay Programmer/Designer I implemented most of the player's functionality:",
      built:["Spawning with unique costumes & roles","Movement","Camera","Combat","Object interactions","Camouflage ability","Replication of gameplay mechanics"]},
  thor:{no:"2-3",t:"The Legend of Thor",tag:"2D action platformer",img:"thor",
      play:"https://iamakilahamed.itch.io/the-legend-of-thor",
      s:{Role:"Lead Gameplay Prog. / Designer",Course:"NM3216 Game Design",Length:"~6 weeks",Engine:"GameMaker · GML",Tools:"GitHub"},
      about:["<b>The Legend of Thor</b> is a single-player platformer. Play as Thor, the hammer-wielding Norse God of Thunder, deemed unworthy and banished from Asgard to Earth because of Loki, the God of Mischief. Fight the swarms of enemies Loki sends on Thor's journey home, growing the strength and abilities he needs to prove himself worthy."],
      video:"mxkAJP6BSKY",
      intro:"As Lead Gameplay Programmer/Designer my work included:",
      built:["Player movement & combat","3 enemy types & behaviours","4 bosses & behaviours","Interactables","Interactive cutscenes","Dialogue"]},
  cars:{no:"3-1",t:"Project: Cars",tag:"Physically modelled vehicle controller",img:"cars",
      s:{Role:"Solo",Type:"Personal R&D",Engine:"UE4 · BP, C++",Plugin:"MMT"},
      about:["After playing Forza Horizon 4, I was intrigued by how its cars handle. I wanted to learn how such a responsive vehicle controller, one that feels like driving a real car, is built. I started with behind-the-scenes videos on Forza's development and the fundamental physics of a working car.",
             "It turned into an obsession: understanding how each component of a real car works, then turning it into a virtual component in Unreal Engine. To make it visually captivating, I used Lego, inspired by Forza Horizon 4's Lego Speed Champions expansion."],
      built:["Suspension","Slip angles","Physics substepping","Automatic / manual gears","FWD · RWD · AWD","Chase & cockpit cameras"],
      parts:[
        {h:"Suspension",video:"RaBrEv-4kbI"},
        {h:"Slip angles & transient longitudinal forces",p:"With the clutch engaged, the car no longer slides down a slope, laterally or longitudinally.",video:"MHc4z4Pjbgo"},
        {h:"Physics substepping",p:"Smooth controls need the physics calculated at a high frequency, so I enabled physics substepping. The default pawn's tick still wasn't enough, so the car uses an <a href=\"https://github.com/BoredEngineer/MMT_Plugin\" target=\"_blank\" rel=\"noopener\">MMT Pawn</a>, which has a tick event called on every substep."},
        {h:"Transmission modes",p:"The transmission can be set to <b>automatic</b> or <b>manual</b> to suit the player's preference.",img:"cars-transmission",alt:"Blueprint graph for automatic and manual transmission"},
        {h:"Drivetrain assembly",p:"This code updates the physics of the wheels and lets the drivetrain be configured as <b>front-wheel drive</b>, <b>rear-wheel drive</b> or <b>all-wheel drive</b>. The example shows a rear-wheel-drive setup.",img:"cars-drivetrain",alt:"Code that updates wheel physics for a rear-wheel-drive car"},
        {h:"Camera system",p:"Two views. <b>Chase view:</b> third person, with camera lag and rotation lag capped at a maximum distance behind the car. <b>Cockpit view:</b> first person through the driver's eyes, with no lag.",video:"OTBLfBxiJrQ"}],
      credits:[["Lego McLaren Senna model by Stas","https://www.mecabricks.com/en/models/oK2w95g8v9k"],["Machinery Modelling Toolkit (MMT) plugin by BoredEngineer","https://github.com/BoredEngineer/MMT_Plugin"]]},
  combat:{no:"3-2",t:"Project: Combat",tag:"Free-flow melee combat",img:"combat",
      s:{Role:"Solo",Type:"Personal R&D",Engine:"UE4 · Blueprints"},
      about:["Free-flow combat mechanics inspired by the Assassin's Creed series, the Batman: Arkham series and Spider-Man."],
      built:["Free-flow combat","Root motion movement"],
      parts:[{h:"Character movement",p:"Root motion animations make the character's movement more realistic and smooth.",video:"lr8AEJfD6b8"}],
      credits:[["Movement Animset Pro by Kubold","https://www.unrealengine.com/marketplace/en-US/product/movement-animset-pro"]]}
};
const keys = Object.keys(P);
let SCROLL = window.REDUCE_MOTION ? 'auto' : 'smooth';   // updated by setMotion()
const root = document.documentElement;

/* ================= game juice ================= */
// Everything here is feedback for something the visitor just did. Short (≤ ~600ms), never blocks content.
// Reduced motion (CALM) only turns off LARGE or constant movement: full-screen sweeps, things flying across
// the screen, panning. Small feedback at the pointer (click marks, squash, sparks, the sliding cursor) stays,
// a little toned down where it makes sense. CALM is updated live by setMotion() in the Display menu.
let CALM = !!window.REDUCE_MOTION;
const SNAP = 'cubic-bezier(.3,1.65,.5,1)';
root.classList.add('jcur');

// 6. Controller rumble. Only when the controller is the active input. Wrapped in try: it can be
//    called before the gamepad code below has run.
function rumble(strong, weak, ms){
  try{
    if(padIndex===null || inputMode==='kb') return;
    const gp=navigator.getGamepads && navigator.getGamepads()[padIndex], va=gp && gp.vibrationActuator;
    if(va && va.playEffect) va.playEffect('dual-rumble',{duration:ms,strongMagnitude:strong,weakMagnitude:weak}).catch(()=>{});
  }catch(e){}
}

// 2. Click mark + press squash
function clickMark(x,y){
  const m=document.createElement('div'); m.className='cmark'; m.style.left=x+'px'; m.style.top=y+'px';
  m.innerHTML='<b></b><i style="--r:0deg"></i><i style="--r:90deg"></i><i style="--r:180deg"></i><i style="--r:270deg"></i>';
  document.body.appendChild(m); setTimeout(()=>m.remove(),420);
}
const PRESSABLE='button, .cta, .play, .dochead nav a, .reel-frame, footer .mono a, .sechead a.mono, .brand';
let pressed=null;
function pressDown(el){
  pressed=el; el._press && el._press.cancel();
  el._press=el.animate([{transform:'translateY(0) scale(1)'},{transform:'translateY(1px) scale(.95)'}],{duration:70,easing:'ease-out',fill:'forwards',composite:'add'});
}
function pressUp(){
  if(!pressed) return; const el=pressed; pressed=null;
  el._press && el._press.cancel();
  el._press=el.animate([{transform:'translateY(1px) scale(.95)'},{transform:'translateY(-1px) scale(1.025)',offset:.45},{transform:'translateY(0) scale(1)'}],{duration:280,easing:'ease-out',composite:'add'});
}
addEventListener('pointerdown',e=>{
  if(e.button!==0 || !e.target.closest || e.target.closest('input,textarea,#con')) return;
  clickMark(e.clientX,e.clientY);
  const row=e.target.closest('tr.row');
  const el=e.target.closest(PRESSABLE) || (row && row.querySelector('.thumb'));
  if(el) pressDown(el);
},{passive:true});
addEventListener('pointerup',pressUp,{passive:true});
addEventListener('pointercancel',pressUp,{passive:true});
function markAt(el){ if(!el) return; const r=el.getBoundingClientRect(); clickMark(r.left+r.width/2, r.top+r.height/2); }

// 3. Sparks
function sparks(x,y,n=10,spread=1){
  if(CALM){ n=Math.ceil(n*.6); spread*=.6; }   // fewer, closer sparks with reduced motion
  for(let k=0;k<n;k++){
    const sp=document.createElement('i'), a=Math.random()*Math.PI*2, d=(20+Math.random()*40)*spread, sz=3+Math.random()*4;
    sp.className='spark'; sp.style.cssText=`left:${x}px;top:${y}px;width:${sz}px;height:${sz}px`;
    document.body.appendChild(sp);
    sp.animate([{transform:'translate(-50%,-50%) rotate(0deg)',opacity:1},
                {transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) rotate(${(Math.random()-.5)*400}deg)`,opacity:0}],
               {duration:420+Math.random()*280,easing:'cubic-bezier(.15,.7,.3,1)'}).onfinish=()=>sp.remove();
  }
}
const centre=el=>{ const r=el.getBoundingClientRect(); return [r.left+r.width/2, r.top+r.height/2]; };
// achievement toast: lands with an overshoot, freezes for a beat (hit-stop), then settles; trophy pops and sparks
function achJuice(){
  rumble(.6,.8,90); setTimeout(()=>rumble(.6,.8,90),170);
  // the toast's slide-in with hit-stop is larger motion; with reduced motion it just fades in
  if(!CALM) toastEl.animate([{transform:'translateX(calc(100% + 30px))'},{transform:'translateX(-12px)',offset:.5},{transform:'translateX(-12px)',offset:.64},{transform:'translateX(0)'}],
                  {duration:600,easing:'cubic-bezier(.2,.8,.2,1)'});
  const tr=toastEl.querySelector('.trophy');
  if(tr) tr.animate([{transform:'scale(0) rotate(-40deg)'},{transform:'scale(1.8) rotate(10deg)',offset:.55},{transform:'scale(1) rotate(0)'}],
                    {duration:520,delay:240,fill:'backwards',easing:'ease-out'});
  setTimeout(()=>{
    if(tr) sparks(...centre(tr),12);
    const hud=[achEl,navAch].find(b=>b.offsetParent!==null); if(hud) sparks(...centre(hud.querySelector('b')),8,.7);
  },430);
}
// counter rolls up to the new number
function rollCount(){
  achBtns.forEach(b=>{
    const el=b.querySelector('b'), txt=`${got.size}/${ACH_N}`;
    if(b.offsetParent===null){ el.textContent=txt; return; }
    el.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-7px)',opacity:0}],{duration:120,easing:'ease-in',fill:'forwards'}).onfinish=a=>{
      el.textContent=txt; a.target.cancel();
      el.animate([{transform:'translateY(7px)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:260,easing:SNAP});
    };
  });
}

// 5. Decode: small mono labels flick through characters before settling (never the big headings)
function decode(el){
  if(el._dec) return;
  const final=el.textContent, chars='0123456789#%/<>+*', n=final.length; let f=0;
  el._dec=setInterval(()=>{
    f++; el.textContent=[...final].map((c,i)=> (f>5+i*3 || c===' ') ? c : chars[Math.random()*chars.length|0]).join('');
    if(f>5+n*3){ clearInterval(el._dec); el._dec=0; el.textContent=final; }
  },38);
}
const decIO=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ decode(en.target); decIO.unobserve(en.target); } }),{threshold:1});
document.querySelectorAll('.sechead .num').forEach(n=>decIO.observe(n));
function popNodes(){
  document.querySelectorAll('#track .node').forEach((n,i)=>setTimeout(()=>sparks(...centre(n),5,.55),i*280+170));
}

// 4. Repaint sweep for colour scheme / mode changes
const sweepEl=document.createElement('div'); sweepEl.className='sweep'; sweepEl.setAttribute('aria-hidden','true'); document.body.appendChild(sweepEl);
let repainting=false;
function repaint(apply){
  if(!document.startViewTransition || repainting){ apply(); return; }
  if(CALM){ document.startViewTransition(apply); return; }          // default: a short crossfade
  repainting=true; root.classList.add('sweeping');
  const vt=document.startViewTransition(()=>{ apply(); sweepEl.classList.add('on'); });
  vt.ready.then(()=>{
    const o={duration:640,easing:'cubic-bezier(.55,0,.25,1)'};
    root.animate({clipPath:['inset(0 0 100% 0)','inset(0 0 0 0)']},{...o,pseudoElement:'::view-transition-new(root)'});
    // The line is drawn by animating its transition group from above the screen to below it, and it stays
    // below (fill). CSS only shows the real element during the transition (see .sweep), so nothing flickers.
    root.animate({transform:['translateY(-56px)',`translateY(${innerHeight+56}px)`]},{...o,fill:'forwards',pseudoElement:'::view-transition-group(sweep)'});
  }).catch(()=>{});
  vt.finished.finally(()=>{ sweepEl.classList.remove('on'); root.classList.remove('sweeping'); repainting=false; });
}

/* ================= theme ================= */
const themeBtn = document.getElementById('theme'), mq = matchMedia('(prefers-color-scheme: dark)');
const isDark = ()=> (root.dataset.theme || (mq.matches?'dark':'light')) === 'dark';
const themeMode = ()=> root.dataset.theme || 'system';
const labelTheme = ()=> document.querySelectorAll('#disp [data-m]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===themeMode())));
function setTheme(t){
  if(t===themeMode()) return;
  if(t==='system'){ delete root.dataset.theme; try{localStorage.removeItem('theme')}catch(e){} }
  else { root.dataset.theme=t; try{localStorage.setItem('theme',t)}catch(e){} }
  labelTheme(); unlock('theme');
}
// user-initiated changes get the repaint sweep (only when the colours actually change)
function userTheme(m){
  if(m===themeMode()) return;
  const changes = (m==='system' ? mq.matches : m==='dark') !== isDark();
  rumble(.2,.4,60);
  if(changes) repaint(()=>setTheme(m)); else setTheme(m);
}
const toggleTheme = ()=> userTheme(isDark() ? 'light' : 'dark');   // controller Y: quick flip without the menu
document.querySelectorAll('#disp [data-m]').forEach(b=>b.onclick=()=>userTheme(b.dataset.m));

// Display menu, anchored under the ◐ button
// Motion: System (follow the OS reduce-motion setting) · Full · Reduced. The head script read the saved choice
// before first paint; this keeps it in step when the visitor changes it.
const motionBtns=[...document.querySelectorAll('#disp [data-mo]')], motionNote=document.getElementById('motionNote');
const sysReduceMQ=matchMedia('(prefers-reduced-motion: reduce)');
function applyMotion(){
  const pref=window.MOTION_PREF;
  window.REDUCE_MOTION = pref==='reduced' || (pref==='system' && sysReduceMQ.matches);
  CALM=window.REDUCE_MOTION; SCROLL=CALM?'auto':'smooth';
  root.classList.toggle('calm',CALM);
  motionBtns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mo===pref)));
  motionNote.innerHTML =
    pref==='full'    ? 'Every animation on.' :
    pref==='reduced' ? 'Large and constant motion off. Small feedback stays.' :
    sysReduceMQ.matches ? 'Reduced by your system setting. Choose <i>Full</i> to see every animation.'
                        : 'Following your system setting: every animation on.';
}
function setMotion(m){
  window.MOTION_PREF=m;
  try{ if(m==='system') localStorage.removeItem('motion'); else localStorage.setItem('motion',m); }catch(e){}
  applyMotion();
}
motionBtns.forEach(b=>b.onclick=()=>setMotion(b.dataset.mo));
sysReduceMQ.addEventListener('change',applyMotion);
applyMotion();

const disp=document.getElementById('disp'); let dispOpen=false, dispReturn=null;
function placeDisp(){ const r=themeBtn.getBoundingClientRect(); disp.style.setProperty('--dt',(r.bottom+10)+'px'); disp.style.setProperty('--dr',Math.max(12,document.documentElement.clientWidth-r.right)+'px'); }
function setDisp(on){
  if(on===dispOpen) return; dispOpen=on;
  if(on){ dispReturn=themeBtn; if(typeof setAchPanel==='function') setAchPanel(false); setMenu(false); placeDisp(); }
  disp.classList.toggle('on',on); disp.setAttribute('aria-hidden',String(!on)); themeBtn.setAttribute('aria-expanded',String(on));
  if(on) (disp.querySelector('[aria-pressed=true]')||disp.querySelector('button')).focus({preventScroll:true});
  else if(dispReturn && dispReturn.isConnected && dispReturn.offsetParent!==null) dispReturn.focus({preventScroll:true});
}
themeBtn.onclick = ()=>setDisp(!dispOpen);
addEventListener('resize',()=>{ if(dispOpen) placeDisp(); });
addEventListener('pointerdown',e=>{ if(dispOpen && !e.target.closest('#disp,#theme')) setDisp(false); });
mq.addEventListener('change', labelTheme); labelTheme();

/* ================= mobile menu ================= */
const menuBtn=document.getElementById('menubtn'), headEl=document.querySelector('.dochead');
const setMenu=on=>{headEl.classList.toggle('menu-open',on);menuBtn.setAttribute('aria-expanded',on);menuBtn.lastChild.textContent=on?'Close':'Menu'};
menuBtn.onclick=()=>setMenu(!headEl.classList.contains('menu-open'));
document.querySelectorAll('#mnav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

/* ================= gameplay reel ================= */
const REEL=['pp','www','thor','cars','combat'], RDUR=5200;
const screen=document.getElementById('reelScreen'), dots=document.getElementById('reelDots'), bar=document.getElementById('reelBar');
const rImgs=REEL.map((k,i)=>{const im=new Image(); im.alt=''; im.decoding='async'; im.sizes='(max-width:900px) 100vw, 440px';
  im.dataset.set=imgSet(P[k].img); im.dataset.src=imgSrc(P[k].img); if(i<2) loadImg(im); screen.appendChild(im); return im;});
function loadImg(im){ if(!im.src){ im.srcset=im.dataset.set; im.src=im.dataset.src; } }
const rDots=REEL.map((k,i)=>{const b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Show '+P[k].t);
  b.onclick=e=>{e.stopPropagation(); showReel(i)}; dots.appendChild(b); return b;});
let ri=0, rTimer;
function restart(el,cls){el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);}
function showReel(i){
  ri=(i+REEL.length)%REEL.length;
  loadImg(rImgs[ri]); loadImg(rImgs[(ri+1)%REEL.length]);   // current + next
  rImgs.forEach((im,k)=>{ if(k===ri){ im.style.animation='none'; void im.offsetWidth; im.style.animation=''; im.classList.add('on'); } else im.classList.remove('on'); });
  rDots.forEach((d,k)=>d.classList.toggle('on',k===ri));
  const p=P[REEL[ri]]; document.getElementById('reelNo').textContent=p.no; document.getElementById('reelT').textContent=p.t;
  restart(bar,'run'); clearTimeout(rTimer); rTimer=setTimeout(()=>showReel(ri+1),RDUR);
}
document.getElementById('reel').addEventListener('click',()=>openCase(REEL[ri], document.querySelector('.reel-frame')));
document.getElementById('reel').addEventListener('keydown',e=>{if(e.key==='Enter'){e.stopPropagation();openCase(REEL[ri], document.querySelector('.reel-frame'))}});
showReel(0);

/* ================= project list ================= */
const rows = [...document.querySelectorAll('tr.row')];
let sel = -1, lastPtr = {x:-1,y:-1}, navLockUntil = 0;
function select(i, fromInput){
  sel = (i + rows.length) % rows.length;
  rows.forEach((r,k)=>r.classList.toggle('sel',k===sel));
  placeCursor();
  if(fromInput){ rows[sel].scrollIntoView({block:'center',behavior:SCROLL}); rumble(0,.22,35); }
}
// one shared cursor (highlight + brackets) that slides from row to row with an overshoot
const work=document.getElementById('work'), pBar=document.createElement('i'), pBrk=document.createElement('i');
pBar.className='pcur-bar'; pBrk.className='pcur-brk brk'; pBar.setAttribute('aria-hidden','true'); pBrk.setAttribute('aria-hidden','true');
work.prepend(pBar,pBrk);
let curShown=false;
function placeCursor(snap){
  if(sel<0){ work.classList.remove('pcur-on'); curShown=false; return; }
  const w=work.getBoundingClientRect(), r=rows[sel].getBoundingClientRect(), t=rows[sel].querySelector('.thumb').getBoundingClientRect();
  const first=!curShown, still=first||snap;
  if(still){ pBar.classList.add('pcur-snap'); pBrk.classList.add('pcur-snap'); }
  Object.assign(pBar.style,{left:(r.left-w.left)+'px',top:(r.top-w.top)+'px',width:r.width+'px',height:r.height+'px'});
  Object.assign(pBrk.style,{left:(t.left-w.left)+'px',top:(t.top-w.top)+'px',width:t.width+'px',height:t.height+'px'});
  if(still){ void pBar.offsetWidth; pBar.classList.remove('pcur-snap'); pBrk.classList.remove('pcur-snap'); }
  if(first){
    work.classList.add('pcur-on'); curShown=true;
    pBrk.animate([{transform:'scale(1.14)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:260,easing:SNAP});
  }
}
new ResizeObserver(()=>{ if(curShown) placeCursor(true); }).observe(document.querySelector('table.index'));
// pushing past the first/last project: the cursor bumps against the end, like a menu that can't go further
function bumpCursor(d){
  rumble(.35,0,45);
  if(!curShown) return;
  [pBar,pBrk].forEach(el=>el.animate([{transform:'translateY(0)'},{transform:`translateY(${d*7}px)`,offset:.35},{transform:'translateY(0)'}],{duration:240,easing:'ease-out',composite:'add'}));
}
rows.forEach((r,i)=>{
  // Selecting on hover only when the pointer itself moved. Smooth-scrolling the list slides rows under a
  // still pointer, and browsers report that as hovering, which used to make arrow keys skip projects.
  r.addEventListener('mousemove',e=>{
    if(e.clientX===lastPtr.x && e.clientY===lastPtr.y) return;
    lastPtr={x:e.clientX,y:e.clientY};
    if(performance.now()<navLockUntil || sel===i) return;
    select(i);
  });
  r.addEventListener('click',e=>{ if(e.target.closest('.play')) return; openCase(r.dataset.p, r.querySelector('.thumb')); });
});

/* ================= drawer ================= */
const drbody = document.getElementById('drbody'), drawer=document.getElementById('drawer');
const isOpen = ()=>document.body.classList.contains('open');
/* Interaction rules for the project window:
   - while it is opening or closing (busy), every click, key and controller press is ignored;
   - from the first click until it has fully closed, the page behind is inert: the backdrop catches clicks,
     and Tab/keyboard focus can't reach hidden links. Focus moves into the window and returns afterwards. */
const page=document.getElementById('page');
let busy=false, busyT;
function setBusy(ms){ busy=true; clearTimeout(busyT); busyT=setTimeout(()=>busy=false, ms); }
function setModal(on){
  document.body.classList.toggle('modal',on);
  page.inert=on;
}
function openCase(id, originEl){
  const p = P[id]; if(!p || busy || isOpen()) return false;
  document.getElementById('drno').textContent = `PROJECT ${p.no}`;
  drbody.innerHTML = `
    <div class="dr-shot brk ${p.locked?'locked':''}">${p.locked?'':`<span class="crop"><img src="${imgSrc(p.img,1600)}" srcset="${imgSet(p.img)}" sizes="(max-width:760px) 100vw, 880px" alt="${p.t}"></span>`}</div>
    <h3>${p.t}</h3><p class="tag">${p.tag}</p>
    ${p.play?`<a class="play playbig" href="${p.play}" target="_blank" rel="noopener">Play on itch.io</a>`:''}
    <div class="spec">${Object.entries(p.s).map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
    ${p.about.map(t=>`<p class="txt">${t}</p>`).join('')}
    ${p.video?yt(p.video,p.t+' gameplay video'):''}
    ${p.built?`<h4>What I built</h4>${p.intro?`<p class="txt">${p.intro}</p>`:''}<ul class="abil">${p.built.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
    ${(p.parts||[]).map(x=>`<h4>${x.h}</h4>${x.p?`<p class="txt">${x.p}</p>`:''}${x.img?`<figure class="fig"><img src="${imgSrc(x.img,1600)}" srcset="${imgSet(x.img)}" sizes="(max-width:760px) 100vw, 824px" alt="${x.alt||''}" loading="lazy"></figure>`:''}${x.video?yt(x.video,`${p.t}: ${x.h}`):''}`).join('')}
    ${p.credits?`<h4>Credits</h4><ul class="crd">${p.credits.map(([l,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${l} ↗</a></li>`).join('')}</ul>`:''}`;
  drawer.setAttribute('aria-hidden','false'); drawer.scrollTop = 0;
  lastOrigin = originEl || null;
  if(location.hash!=='#p/'+id) history.replaceState(null,'','#p/'+id);
  lockPage(true); setModal(true); rumble(.45,.6,90); decode(document.getElementById('drno'));
  if(!window.REDUCE_MOTION){ setBusy(OPEN_MS); playOpen(p, originEl); }
  else document.body.classList.add('open');
  setTimeout(()=>document.getElementById('drclose').focus({preventScroll:true}), window.REDUCE_MOTION ? 0 : OPEN_MS);
  if(!viewed.has(id)){ viewed.add(id); try{localStorage.setItem('viewed',JSON.stringify([...viewed]))}catch(e){} if(achOpen) renderAch(); }
  if(viewed.size===keys.length) unlock('all');
  return true;
}
function closeCase(){
  if(!isOpen() || busy) return;
  const done=()=>{
    setModal(false); lockPage(false);
    // hand focus back to where the visitor came from, without scrolling the page
    if(lastOrigin){ const row=lastOrigin.closest('tr.row,.reel'); if(row) row.focus({preventScroll:true}); }
  };
  document.body.classList.remove('open','bp-stagger'); drawer.setAttribute('aria-hidden','true'); rumble(0,.3,50);
  if(/^#p\//.test(location.hash)) history.replaceState(null,'',location.pathname+location.search);
  drbody.querySelectorAll('.yt.on').forEach(b=>b.replaceChildren());   // stop any playing video
  if(!window.REDUCE_MOTION){ setBusy(CLOSE_MS); playClose(); setTimeout(done, CLOSE_MS); }
  else done();
}
const OPEN_MS=560, CLOSE_MS=360;   // how long input is held off while the window opens / closes
// Freeze the page behind an open project so the wheel/touch only scrolls the project window.
// The scrollbar's width is padded back in so the page doesn't jump sideways.
function lockPage(on){
  const de=document.documentElement;
  if(on){ const sb=innerWidth-de.clientWidth; de.style.paddingRight = sb ? sb+'px' : ''; de.classList.add('locked'); }
  else { de.classList.remove('locked'); de.style.paddingRight=''; }
}
document.getElementById('drclose').onclick = closeCase;
document.getElementById('scrim').onclick = closeCase;
let viewed; try{ viewed=new Set(JSON.parse(localStorage.getItem('viewed')||'[]').filter(k=>P[k])); }catch(e){ viewed=new Set(); }
let lastOrigin = null;

/* ================= blueprint transition =================
   Open:  the selected thumbnail's corner brackets fly to the window's corners (a label counts the size up),
          red lines draft the frame clockwise, then the window appears inside it. The first project opened in a
          visit is "printed" by a plotter scan line; later ones simply rise in, to keep browsing quick.
   Close: the brackets collapse back onto the thumbnail. */
const bp=document.getElementById('bp'), bpLbl=document.getElementById('bpLbl'), bpScan=document.getElementById('bpScan');
const bks=['tl','tr','bl','br'].map(c=>bp.querySelector('.bk.'+c));
const lns=[...bp.querySelectorAll('.ln')];

const BK=18, PAD=6;
function originRect(el){
  if(el){ const r=el.getBoundingClientRect(); if(r.width && r.bottom>0 && r.top<innerHeight) return {x:r.left-PAD,y:r.top-PAD,w:r.width+PAD*2,h:r.height+PAD*2}; }
  return {x:innerWidth/2-50,y:innerHeight/2-32,w:100,h:64};      // no visible source (console, off-screen): start from the centre
}
function targetRect(){
  const r=drawer.getBoundingClientRect();
  // brackets sit just outside the window, like on the thumbnails; on phones (full screen) just inside the edge
  const full = r.width>=innerWidth-2;
  return full ? {x:8,y:8,w:innerWidth-16,h:innerHeight-16} : {x:r.left-PAD,y:r.top-PAD,w:r.width+PAD*2,h:r.height+PAD*2};
}
const winRect=()=>{ const r=drawer.getBoundingClientRect(); return {x:r.left,y:r.top,w:r.width,h:r.height}; };
const corners=r=>[[r.x,r.y],[r.x+r.w-BK,r.y],[r.x,r.y+r.h-BK],[r.x+r.w-BK,r.y+r.h-BK]];
const tr=([x,y])=>`translate(${x}px,${y}px)`;
let bpAnims=[], bpTimers=[];
function bpReset(){ bpAnims.forEach(a=>a.cancel()); bpAnims=[]; bpTimers.forEach(clearTimeout); bpTimers=[]; }
const later=(ms,fn)=>bpTimers.push(setTimeout(fn,ms));
const anim=(el,kf,opt)=>{ const a=el.animate(kf,{fill:'forwards',...opt}); bpAnims.push(a); return a; };

function playOpen(p, originEl){
  bpReset(); bp.classList.add('on'); bp.style.opacity=1;
  const o=originRect(originEl), t=targetRect(), oc=corners(o), tc=corners(t);
  const TRAVEL=380, ease='cubic-bezier(.2,.8,.2,1)';
  // 1. brackets fly from the thumbnail to the panel corners
  bks.forEach((b,i)=>anim(b,[{transform:tr(oc[i])},{transform:tr(tc[i])}],{duration:TRAVEL,easing:ease}));
  // dimension label rides the top-left bracket and counts up to the panel size
  anim(bpLbl,[{transform:tr([o.x,o.y-24])},{transform:tr([t.x+24,t.y+16])}],{duration:TRAVEL,easing:ease});
  const t0=performance.now(), fr0=winRect();
  (function count(){ const k=Math.min(1,(performance.now()-t0)/TRAVEL), e=1-Math.pow(1-k,3);
    bpLbl.textContent=`Project ${p.no} · ${Math.round(o.w+(fr0.w-o.w)*e)} × ${Math.round(o.h+(fr0.h-o.h)*e)}`;
    if(k<1 && bp.classList.contains('on')) requestAnimationFrame(count); })();
  // 2. frame lines draft clockwise from the corners
  const [lt,lr,lb,ll]=lns; const fr = winRect().w>=innerWidth-2 ? t : winRect();
  Object.assign(lt.style,{left:fr.x+'px',top:fr.y+'px',width:fr.w+'px',transformOrigin:'left'});
  Object.assign(lr.style,{left:(fr.x+fr.w-1.5)+'px',top:fr.y+'px',height:fr.h+'px',transformOrigin:'top'});
  Object.assign(lb.style,{left:fr.x+'px',top:(fr.y+fr.h-1.5)+'px',width:fr.w+'px',transformOrigin:'right'});
  Object.assign(ll.style,{left:fr.x+'px',top:fr.y+'px',height:fr.h+'px',transformOrigin:'bottom'});
  [lt,lb].forEach(l=>anim(l,[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:260,delay:TRAVEL-90,easing:'cubic-bezier(.5,0,.2,1)'}));
  [lr,ll].forEach(l=>anim(l,[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:260,delay:TRAVEL-90,easing:'cubic-bezier(.5,0,.2,1)'}));
  // 3. the panel appears inside the finished frame
  const OPEN_AT=TRAVEL+140;
  let first=true; try{ first=!sessionStorage.getItem('bpScanned'); sessionStorage.setItem('bpScanned','1'); }catch(e){}
  if(first){
    later(OPEN_AT,()=>{
      document.body.classList.add('open');
      const SCAN=560;
      anim(drawer,[{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'}],{duration:SCAN,easing:'cubic-bezier(.45,0,.4,1)'}).onfinish=a=>{};
      const w=winRect();
      Object.assign(bpScan.style,{left:(w.x-10)+'px',width:(w.w+20)+'px',top:w.y+'px'});
      anim(bpScan,[{transform:'translateY(0)',opacity:1},{transform:`translateY(${w.h}px)`,opacity:1,offset:.96},{transform:`translateY(${w.h}px)`,opacity:0}],{duration:SCAN,easing:'cubic-bezier(.45,0,.4,1)'});
      later(SCAN+40,()=>{ drawer.getAnimations().forEach(a=>{ if(a.effect && a.effect.getKeyframes()[0].clipPath!==undefined) a.cancel(); }); });
    });
    later(OPEN_AT+420,()=>fadeBp(260));
  } else {
    later(OPEN_AT,()=>{
      [drawer.querySelector('.dr-top'),...drbody.children].forEach((el,k)=>el.style.setProperty('--k',k));
      document.body.classList.add('open','bp-stagger');
    });
    later(OPEN_AT+180,()=>fadeBp(260));
    later(OPEN_AT+900,()=>document.body.classList.remove('bp-stagger'));
  }
}
function fadeBp(ms){ anim(bp,[{opacity:1},{opacity:0}],{duration:ms}).onfinish=()=>{ bp.classList.remove('on'); bpReset(); }; }
function playClose(){
  bpReset(); bp.classList.add('on'); bp.style.opacity=1;
  const t=targetRect(), o=originRect(lastOrigin), tc=corners(t), oc=corners(o);
  bks.forEach((b,i)=>anim(b,[{transform:tr(tc[i])},{transform:tr(oc[i])}],{duration:300,easing:'cubic-bezier(.5,0,.75,0)'}));
  anim(bpLbl,[{opacity:0},{opacity:0}],{duration:10});
  lns.forEach(l=>anim(l,[{opacity:1},{opacity:0}],{duration:160}));
  later(300,()=>fadeBp(160));
}

/* ================= toast ================= */
// One toast at a time. Each has its own duration; the timer pauses while hovered or focused,
// × dismisses it, and a toast with an action (achievements) opens that action on click.
const toastEl=document.getElementById('toast'); const tq=[];
let tBusy=false, tTimer=null, tLeft=0, tStart=0, tAct=null, tHover=false;
const NOTICE_MS=3000, ACH_MS=5500;
function toast(html,o={}){ tq.push({html, ms:o.ms||NOTICE_MS, act:o.act||null, ach:!!o.ach}); if(!tBusy) nextToast(); }
function nextToast(){
  if(!tq.length){ tBusy=false; return; }
  tBusy=true; const t=tq.shift(); tAct=t.act; tLeft=t.ms;
  toastEl.style.setProperty('--t', t.ms+'ms');
  toastEl.innerHTML = t.html + '<button class="tx" type="button" aria-label="Dismiss">×</button><i class="tbar"></i>';
  toastEl.classList.toggle('act', !!tAct);
  toastEl.classList.remove('paused'); toastEl.classList.add('on');
  if(t.ach) achJuice();
  if(tHover || toastEl.contains(document.activeElement)) pauseToast(); else runToast();
}
function runToast(){ tStart=performance.now(); clearTimeout(tTimer); tTimer=setTimeout(hideToast, tLeft); }
function pauseToast(){
  if(!tBusy || toastEl.classList.contains('paused')) return;
  clearTimeout(tTimer); tLeft=Math.max(1200, tLeft-(performance.now()-tStart)); toastEl.classList.add('paused');
}
function resumeToast(){
  if(!toastEl.classList.contains('paused') || tHover || toastEl.contains(document.activeElement)) return;
  toastEl.classList.remove('paused'); runToast();
}
function hideToast(){
  if(!toastEl.classList.contains('on')) return;
  clearTimeout(tTimer); toastEl.classList.remove('on','paused');
  if(toastEl.contains(document.activeElement)) document.activeElement.blur();
  setTimeout(nextToast, 380);
}
toastEl.addEventListener('mouseenter',()=>{ tHover=true; pauseToast(); });
toastEl.addEventListener('mouseleave',()=>{ tHover=false; resumeToast(); });
toastEl.addEventListener('focusin',pauseToast);
toastEl.addEventListener('focusout',()=>setTimeout(resumeToast,0));
toastEl.addEventListener('click',e=>{
  if(e.target.closest('.tx')){ hideToast(); return; }
  if(tAct){ const a=tAct; tHover=false; hideToast(); a(); }
});

/* ================= achievements ================= */
// Listed easiest first. h = hint shown while locked; th = hint on touch devices without a controller.
const ACH={
  all:    {t:'Completionist',   d:'Viewed every project',       h:'Open every project'},
  resume: {t:'Hired?',          d:'Downloaded the résumé',      h:'Grab the résumé'},
  theme:  {t:'Day/Night cycle', d:'Switched between light and dark', h:'Open the <i>◐</i> display menu and change the mode'},
  art:    {t:'Art pass',        d:'Tried every colour scheme',  h:'Try each colour scheme in the <i>◐</i> display menu'},
  debug:  {t:'Debug mode',      d:'Turned on the debug view',   h:'Press <i>D</i>, or the <i>DBG</i> button up top', th:'Tap the <i>DBG</i> button up top'},
  console:{t:'Found the console',d:'Opened the dev console',    h:'Press <i>`</i> or <i>~</i>',                     th:'Needs a keyboard'},
  pad:    {t:'Player 2',        d:'Connected a controller',     h:'Plug in an Xbox or PlayStation controller'}
};
const ACH_N=Object.keys(ACH).length;
let got, achT;
try{ got=new Set(JSON.parse(localStorage.getItem('ach')||'[]').filter(k=>ACH[k])); }catch(e){ got=new Set(); }
try{ achT=JSON.parse(localStorage.getItem('achT')||'{}')||{}; }catch(e){ achT={}; }
const saveAch=()=>{ try{ localStorage.setItem('ach',JSON.stringify([...got])); localStorage.setItem('achT',JSON.stringify(achT)); }catch(e){} };
const achEl=document.getElementById('ach'), navAch=document.getElementById('navach'), achBtns=[achEl,navAch];
const achP=document.getElementById('achp'), achList=document.getElementById('achList'), achReset=document.getElementById('achReset');
let achOpen=false, achReturn=null, armT=null;
const fmtDate=t=>new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});

function drawAch(){ achBtns.forEach(b=>b.querySelector('b').textContent=`${got.size}/${ACH_N}`); }
function renderAch(){
  const touch = matchMedia('(hover:none)').matches && !document.body.classList.contains('pad');
  document.getElementById('achCnt').textContent=`${got.size}/${ACH_N} unlocked`;
  document.getElementById('achMeter').style.width=(got.size/ACH_N*100)+'%';
  achList.innerHTML=Object.entries(ACH).map(([k,a])=>{
    const g=got.has(k), hint=(touch && a.th) || a.h;
    const progOf = (n,of,what)=>`<span class="bar"><i style="width:${n/of*100}%"></i></span><em>${n}/${of} ${what}</em>`;
    const prog = g ? '' : k==='all' ? progOf(viewed.size,keys.length,'projects') : k==='art' ? progOf(palSeen.size,PALS.length,'schemes') : '';
    const when = g ? `<em>Unlocked${achT[k] ? ' · '+fmtDate(achT[k]) : ''}</em>` : '';
    return `<li class="${g?'got':''}"><span class="ic" aria-hidden="true">${g?'🏆':'🔒'}</span>`+
           `<div><b>${a.t}</b><small>${g ? a.d : 'Hint · '+hint}</small>${when}${prog}</div></li>`;
  }).join('');
}
function setAchPanel(on){
  if(on===achOpen) return;
  achOpen=on; disarmReset();
  if(on){ achReturn=document.activeElement; renderAch(); setMenu(false); setDisp(false); }
  achP.classList.toggle('on',on); achP.setAttribute('aria-hidden',String(!on));
  achBtns.forEach(b=>b.setAttribute('aria-expanded',String(on)));
  if(on) document.getElementById('achx').focus({preventScroll:true});
  else if(achReturn && achReturn.isConnected && achReturn.offsetParent!==null) achReturn.focus({preventScroll:true});
}
achBtns.forEach(b=>b.addEventListener('click',()=>setAchPanel(!achOpen)));
document.getElementById('achx').onclick=()=>setAchPanel(false);
// click anywhere else closes it (the toast and the trophy buttons handle themselves)
addEventListener('pointerdown',e=>{ if(achOpen && !e.target.closest('#achp,#ach,#navach,#toast')) setAchPanel(false); });

// reset asks for a second click, like a "hold to confirm" in a game menu
function disarmReset(){ clearTimeout(armT); achReset.classList.remove('arm'); achReset.textContent='Reset progress'; }
achReset.onclick=()=>{
  if(!achReset.classList.contains('arm')){
    achReset.classList.add('arm'); achReset.textContent='Click again to reset'; armT=setTimeout(disarmReset,3000); return;
  }
  disarmReset(); resetAch();
};
function resetAch(){
  got.clear(); achT={}; viewed.clear(); palSeen=new Set([root.dataset.pal||'graphite']);
  try{ localStorage.removeItem('ach'); localStorage.removeItem('achT'); localStorage.removeItem('viewed'); localStorage.setItem('palSeen',JSON.stringify([...palSeen])); }catch(e){}
  drawAch(); if(achOpen) renderAch();
}

function unlock(k){
  if(got.has(k)||!ACH[k]) return;
  got.add(k); achT[k]=Date.now(); saveAch(); rollCount();
  if(achOpen) renderAch();
  achBtns.forEach(b=>{ b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  toast(`<span class="trophy">🏆</span><div><span class="k">Achievement unlocked · ${got.size}/${ACH_N}</span><b>${ACH[k].t}</b><small>${ACH[k].d}</small><span class="go">View all →</span></div>`,
        {ms:ACH_MS, act:()=>setAchPanel(true), ach:true});
}
drawAch();
document.querySelectorAll('a[href$="Resume.pdf"]').forEach(a=>a.addEventListener('click',()=>unlock('resume')));

/* ================= input prompts (keyboard / Xbox / PlayStation) ================= */
const PROMPTS={
  kb:{nav:'<kbd>↑↓</kbd>',open:'<kbd>Enter</kbd>',back:'<kbd>Esc</kbd>',extra:'<span class="pr"><kbd>D</kbd> debug</span><span class="pr"><kbd>`</kbd> console</span>'},
  xbox:{nav:'<b class="gb dp">✚</b>',open:'<b class="gb xa">A</b>',back:'<b class="gb xb">B</b>',
        extra:'<span class="pr"><b class="gb sh">LB</b><b class="gb sh">RB</b> section</span><span class="pr"><b class="gb xy">Y</b> theme</span>'},
  ps:{nav:'<b class="gb dp">✚</b>',open:'<b class="gb px">✕</b>',back:'<b class="gb po">○</b>',
        extra:'<span class="pr"><b class="gb sh">L1</b><b class="gb sh">R1</b> section</span><span class="pr"><b class="gb pt">△</b> theme</span>'}
};
let inputMode='', padKind='xbox';
function setMode(m){
  if(m===inputMode) return; inputMode=m; const g=PROMPTS[m];
  document.getElementById('prompts').innerHTML=g.extra;   // list controls live in the list's own hint line
  document.getElementById('hint').innerHTML=`${g.nav} to select · ${g.open} to open · ${g.back} to close · or just click`;
  document.getElementById('closeKey').innerHTML=g.back;
}
setMode('kb');

/* ================= shared actions ================= */
function navigate(d){
  if(busy || achOpen || dispOpen) return;
  if(isOpen()){ drawer.scrollBy({top:d*140,behavior:SCROLL}); return; }
  navLockUntil = performance.now() + 700;          // ignore pointer hover while the list scrolls
  const headH = headEl.getBoundingClientRect().bottom;
  const visible = r=>{ const b=r.getBoundingClientRect(); return b.bottom>headH && b.top<innerHeight; };
  // if the selected project has been scrolled away, start from what's on screen instead of jumping back
  if(sel<0 || !visible(rows[sel])){
    const onScreen = rows.map((r,i)=>visible(r)?i:-1).filter(i=>i>=0);
    if(onScreen.length){ select(d>0 ? onScreen[0] : onScreen[onScreen.length-1], true); return; }
    select(d>0?0:rows.length-1, true); return;
  }
  if(sel+d<0 || sel+d>=rows.length){ bumpCursor(d); return; }   // stop at the ends instead of wrapping around
  select(sel+d, true);
}
function confirmAction(){ if(busy || achOpen || dispOpen || isOpen()) return; if(sel<0) select(0,true); else { markAt(rows[sel].querySelector('.thumb')); openCase(rows[sel].dataset.p, rows[sel].querySelector('.thumb')); } }
function back(){ if(dispOpen){ setDisp(false); return; } if(achOpen){ setAchPanel(false); return; } if(busy) return; if(document.body.classList.contains('con-open')) toggleCon(false); else if(isOpen()) closeCase(); else setMenu(false); }
const SECTIONS=['top','work','rev','skills','contact'];
function jumpSection(d){
  if(busy || isOpen()) return;
  const tops=SECTIONS.map(id=>id==='top'?0:document.getElementById(id).getBoundingClientRect().top+scrollY-60);
  let cur=0; tops.forEach((t,i)=>{ if(scrollY>=t-5) cur=i; });
  const nxt=Math.max(0,Math.min(SECTIONS.length-1,cur+d));
  rumble(nxt===cur?.35:0, nxt===cur?0:.25, 40);
  scrollTo({top:tops[nxt],behavior:SCROLL});
}

/* ================= keyboard ================= */
addEventListener('keydown',e=>{
  if(e.key==='`'||e.key==='~'){e.preventDefault();toggleCon();return}
  if(document.body.classList.contains('con-open')){ if(e.key==='Escape') toggleCon(false); return }
  if(e.target.matches && e.target.matches('input')) return;
  if(dispOpen){ if(e.key==='Escape') setDisp(false); return }
  if(achOpen){ if(e.key==='Escape') setAchPanel(false); return }   // arrows scroll the panel, nothing else fires
  if(['ArrowUp','ArrowDown','Enter','Escape'].includes(e.key)) setMode('kb');
  if(e.key==='Escape'){back();return}
  if((e.key==='d'||e.key==='D') && !e.ctrlKey && !e.metaKey && !e.altKey){setDebug(!debugOn);return}
  if(e.key==='ArrowDown'||e.key==='j'){e.preventDefault();navigate(1)}
  else if(e.key==='ArrowUp'||e.key==='k'){e.preventDefault();navigate(-1)}
  // Enter opens the selected project when focus is on the page or on a project row
  // (closing a project hands focus back to its row, so the row has to count too)
  else if(e.key==='Enter' && (e.target===document.body || e.target.matches('tr.row'))){e.preventDefault();confirmAction()}
});

/* ================= gamepad ================= */
let padIndex=null, padTimer=null; const prevBtn={}, held={}, nextRep={};
const kindOf=id=>/054c|playstation|dualsense|dualshock/i.test(id||'')?'ps':'xbox';
addEventListener('gamepadconnected',e=>{
  padIndex=e.gamepad.index; padKind=kindOf(e.gamepad.id);
  document.body.classList.add('pad'); setMode(padKind); rumble(.5,.5,140);
  unlock('pad');
  toast(`🎮 Controller connected<small>${padKind==='ps'?'PlayStation':'Xbox'} layout · d-pad to browse projects</small>`);
  // poll on a fixed 60 Hz timer so input never depends on the page's frame rate
  if(!padTimer) padTimer=setInterval(()=>poll(performance.now()),16);
});
addEventListener('gamepaddisconnected',e=>{
  if(e.gamepad.index!==padIndex) return;
  padIndex=null; document.body.classList.remove('pad'); setMode('kb'); toast('Controller disconnected');
});
function poll(t){
  const gp = padIndex!==null && navigator.getGamepads ? navigator.getGamepads()[padIndex] : null;
  if(!gp){ clearInterval(padTimer); padTimer=null; return; }
  const b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);
  const ay=gp.axes[1]||0;
  const dir=(name,on,fn)=>{ if(on){ if(!held[name]){held[name]=t;nextRep[name]=t+380;fn();setMode(padKind)} else if(t>=nextRep[name]){nextRep[name]=t+110;fn()} } else held[name]=0; };
  dir('up',  b(12)||ay<-.55, ()=>navigate(-1));
  dir('down',b(13)||ay> .55, ()=>navigate(1));
  const edge=(i,fn)=>{ const p=b(i); if(p&&!prevBtn[i]){fn();setMode(padKind)} prevBtn[i]=p; };
  edge(0,confirmAction); edge(1,back); edge(3,toggleTheme); edge(4,()=>jumpSection(-1)); edge(5,()=>jumpSection(1)); edge(8,()=>setDebug(!debugOn));
}

/* ================= console ================= */
/* ================= drafting sheet ================= */
// work light follows the pointer
const lamp=document.getElementById('lamp');
if(matchMedia('(hover:hover) and (pointer:fine)').matches){   // mouse/trackpad only; a glow, not movement
  let mx=-999, my=-999, lampRaf=0;
  const paintLamp=()=>{ lampRaf=0; lamp.style.setProperty('--mx',mx+'px'); lamp.style.setProperty('--my',my+'px'); lamp.style.setProperty('--sy',scrollY+'px'); };
  addEventListener('mousemove',e=>{ mx=e.clientX; my=e.clientY; lamp.classList.add('on'); if(!lampRaf) lampRaf=requestAnimationFrame(paintLamp); },{passive:true});
  addEventListener('scroll',()=>{ if(!lampRaf) lampRaf=requestAnimationFrame(paintLamp); },{passive:true});
  document.documentElement.addEventListener('mouseleave',()=>lamp.classList.remove('on'));
}
// zone rails: one letter per 400px band, redrawn when the page height changes
const zones=document.getElementById('zones'); let zonesH=0;
const zoneName=i=> i<26 ? String.fromCharCode(65+i) : 'A'+String.fromCharCode(65+i-26);
function drawZones(){
  zones.style.height='0px'; const h=document.documentElement.scrollHeight; zones.style.height=h+'px';
  if(h===zonesH) return; zonesH=h;
  const n=Math.ceil(h/400), marks=Array.from({length:n},(_,i)=>`<span style="top:${i*400+200}px">${zoneName(i)}</span>`).join('');
  zones.innerHTML=`<div class="rail l">${marks}</div><div class="rail r">${marks}</div>`;
}
new ResizeObserver(drawZones).observe(document.body); drawZones();
{ const d=new Date(); document.getElementById('tbRev').textContent=`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}`; }

/* ================= colour schemes ================= */
const PALS=['graphite','blueprint','ink'];
const schemeBtns=[...document.querySelectorAll('#disp [data-p]')];
let palSeen; try{ palSeen=new Set(JSON.parse(localStorage.getItem('palSeen')||'[]').filter(p=>PALS.includes(p))); }catch(e){ palSeen=new Set(); }
function setPal(p){
  if(!PALS.includes(p)) return false;
  if(p==='graphite') delete root.dataset.pal; else root.dataset.pal=p;
  try{ localStorage.setItem('pal',p); }catch(e){}
  schemeBtns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.p===p)));
  if(!palSeen.has(p)){ palSeen.add(p); try{ localStorage.setItem('palSeen',JSON.stringify([...palSeen])); }catch(e){} if(achOpen) renderAch(); }
  if(palSeen.size===PALS.length) unlock('art');
  return true;
}
function userPal(p){ if(!PALS.includes(p) || p===(root.dataset.pal||'graphite')) return; rumble(.2,.4,60); repaint(()=>setPal(p)); }
schemeBtns.forEach(b=>b.onclick=()=>userPal(b.dataset.p));
setPal(PALS.includes(root.dataset.pal) ? root.dataset.pal : 'graphite');

const log = document.getElementById('log'), cin = document.getElementById('cin');
const out = (t,c='')=>{log.insertAdjacentHTML('beforeend',`<div class="${c}">${t}</div>`);log.scrollTop=log.scrollHeight};
out('AKIL dev console. Type <b>help</b> for commands.','c');
function toggleCon(force){
  const on = force ?? !document.body.classList.contains('con-open');
  document.body.classList.toggle('con-open',on);
  if(on){ cin.focus({preventScroll:true}); unlock('console'); } else cin.blur();
}
const CMDS = {
  help:()=>out('ls              list projects\nopen &lt;id&gt;       open a project (e.g. open cars)\ngoto &lt;section&gt;  work · rev · skills · contact\ntheme &lt;light|dark|system&gt;\nscheme &lt;graphite|blueprint|ink&gt;\ndebug           toggle debug view\nachievements    list achievements\nresume          download résumé\ncontact         email me\nclear           clear console','c'),
  ls:()=>out(keys.map(k=>`${P[k].no}  ${k.padEnd(8)} ${P[k].t}`).join('\n')),
  open:a=>{const k=keys.find(k=>k===a||P[k].no===a); if(k){toggleCon(false);openCase(k);out('opened '+k,'ok')} else out('no project "'+(a||'')+'". try: ls','e')},
  goto:a=>{const el=document.getElementById(a); if(el){toggleCon(false);el.scrollIntoView({behavior:SCROLL})} else out('unknown section','e')},
  resume:()=>{out('opening résumé.pdf','ok');unlock('resume');window.open('attachments/Resume.pdf')},
  contact:()=>{location.href='mailto:akilahamed123@gmail.com'},
  theme:a=>{if(['light','dark','system'].includes(a)){userTheme(a);out(a==='system'?'theme follows system':'theme = '+a,'ok')} else out('usage: theme light|dark|system','e')},
  scheme:a=>{if(PALS.includes(a)){userPal(a);out('scheme = '+a,'ok')} else out('usage: scheme graphite|blueprint|ink','e')},
  debug:()=>{toggleCon(false);setDebug(!debugOn)},
  achievements:()=>{out(Object.entries(ACH).map(([k,a])=>`${got.has(k)?'[x]':'[ ]'} ${a.t.padEnd(18)} ${got.has(k)?a.d:'hint: '+a.h.replace(/<\/?i>/g,'')}`).join('\n'));toggleCon(false);setAchPanel(true)},
  reset:()=>{resetAch();out('achievements reset','ok')},
  clear:()=>{log.innerHTML=''}
};
document.getElementById('conf').onsubmit = e=>{
  e.preventDefault(); const v=cin.value.trim(); cin.value=''; if(!v) return;
  out('&gt; '+v.replace(/</g,'&lt;'),'c');
  const [c,...args]=v.toLowerCase().split(/\s+/);
  (CMDS[c]||(()=>out('unknown command: '+c+'. type help','e')))(...args);
};

/* ================= HUD: section + cursor + nav highlight ================= */
const secEl=document.getElementById('sec'), xy=document.getElementById('xy');
const navLinks=[...document.querySelectorAll('.dochead nav a')];
const io = new IntersectionObserver(es=>es.forEach(en=>{ if(!en.isIntersecting) return;
  secEl.textContent=en.target.dataset.sec;
  navLinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id));
}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('[data-sec]').forEach(s=>io.observe(s));

// sliding nav underline: follows the hovered link, rests on the current section's link
const mnav=document.getElementById('mnav'), navInd=document.createElement('i');
navInd.className='nav-ind'; navInd.setAttribute('aria-hidden','true'); mnav.appendChild(navInd);
let navHover=null;
function placeNavInd(){
  const a=navHover || mnav.querySelector('a.on');
  if(!a || innerWidth<=760){ navInd.classList.remove('on'); return; }
  const cs=getComputedStyle(a), pl=parseFloat(cs.paddingLeft), pr=parseFloat(cs.paddingRight), fresh=!navInd.classList.contains('on');
  if(fresh) navInd.classList.add('pcur-snap');
  navInd.style.left=(a.offsetLeft+pl)+'px'; navInd.style.width=(a.offsetWidth-pl-pr)+'px';
  if(fresh){ void navInd.offsetWidth; navInd.classList.remove('pcur-snap'); }
  navInd.classList.add('on');
}
mnav.querySelectorAll('a').forEach(a=>a.addEventListener('mouseenter',()=>{ navHover=a; placeNavInd(); }));
mnav.addEventListener('mouseleave',()=>{ navHover=null; placeNavInd(); });
{ const mo=new MutationObserver(placeNavInd); mnav.querySelectorAll('a').forEach(l=>mo.observe(l,{attributes:true,attributeFilter:['class']})); }   // links only: the underline's own class changes must not re-trigger it
addEventListener('resize',()=>{ placeNavInd(); if(curShown) placeCursor(true); });
const onScroll=()=>{headEl.classList.toggle('stuck',scrollY>30); if(scrollY<200){navLinks.forEach(a=>a.classList.remove('on'));secEl.textContent='Home'}};
addEventListener('scroll',onScroll,{passive:true}); onScroll();
/* ================= progression track: fill when scrolled into view ================= */
const track=document.getElementById('track');
new IntersectionObserver((es,o)=>es.forEach(en=>{ if(en.isIntersecting){ track.classList.add('go'); popNodes(); o.disconnect(); } }),{threshold:.35}).observe(track);

/* ================= debug view (engine-style debug draw) ================= */
rows.forEach(r=>r.dataset.dbg=`Project[${P[r.dataset.p].no}]`);
document.querySelectorAll('.ms').forEach(m=>m.dataset.dbg=`Milestone[${m.querySelector('.yr').lastChild.textContent}]`);
document.querySelectorAll('.sechead').forEach(h=>h.dataset.dbg=`Heading[${h.querySelector('h2').textContent}]`);
const PAL=['#39d353','#2bc4e8','#f5c518','#ff5fa2','#ff8a3d','#b18cff'];
const colorFor=n=>{ const key=n.split(/[.\[]/)[0]; let h=0; for(const ch of key) h=(h*31+ch.charCodeAt(0))>>>0; return PAL[h%PAL.length]; };
const dbgBtn=document.getElementById('dbgbtn'), dbgLayer=document.getElementById('dbgLayer'), dbgStats=document.getElementById('dbgStats');
let debugOn=false, fps=0, frames=0, fpsT=0;
function setDebug(on){
  debugOn=on; document.body.classList.toggle('debug',on); dbgBtn.setAttribute('aria-pressed',on);
  if(on){ unlock('debug'); fpsT=performance.now(); frames=0; requestAnimationFrame(dbgFrame); }
}
dbgBtn.onclick=()=>setDebug(!debugOn);
function dbgFrame(t){
  if(!debugOn) return;
  frames++; if(t-fpsT>=500){ fps=Math.round(frames*1000/(t-fpsT)); frames=0; fpsT=t; }
  let html='', n=0;
  document.querySelectorAll('[data-dbg]').forEach(el=>{
    const r=el.getBoundingClientRect();
    if(!r.width || !r.height || r.bottom<0 || r.top>innerHeight) return;
    n++; const name=el.dataset.dbg;
    html+=`<div class="dbg-box" style="--c:${colorFor(name)};left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px"><span>${name} ${r.width|0}×${r.height|0}</span></div>`;
  });
  dbgLayer.innerHTML=html;
  dbgStats.textContent=`DEBUG VIEW\nfps       ${fps}\nscroll    ${scrollY|0}\nviewport  ${innerWidth}×${innerHeight}\nselected  ${sel>=0?P[rows[sel].dataset.p].no:'—'}\ninput     ${inputMode}\ntheme     ${isDark()?'dark':'light'}\nobjects   ${n}`;
  requestAnimationFrame(dbgFrame);
}

addEventListener('mousemove',e=>{xy.textContent=`x ${String(e.clientX).padStart(4,'0')} · y ${String(e.clientY+scrollY|0).padStart(4,'0')}`});

/* ================= videos: load YouTube only when asked ================= */
// A thumbnail + play button stands in for each video; the player (youtube-nocookie) loads on click.
function yt(id,title){
  return `<div class="yt brk" data-yt="${id}" data-title="${title.replace(/"/g,'&quot;')}"><button type="button" aria-label="Play video: ${title.replace(/"/g,'&quot;')}">`+
         `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span class="ytp">▶ Play video</span></button></div>`;
}
drbody.addEventListener('click',e=>{
  const box=e.target.closest('.yt'); if(!box || box.classList.contains('on')) return;
  const f=document.createElement('iframe');
  f.src=`https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1&rel=0`;
  f.title=box.dataset.title; f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; f.allowFullscreen=true;
  box.classList.add('on'); box.replaceChildren(f);
});

/* ================= deep links: #p/<id> opens a project ================= */
// Shareable project links, and where the old project pages (ACRed.html etc.) now redirect.
function openFromHash(){
  const m=location.hash.match(/^#p\/([\w-]+)$/);
  if(m && P[m[1]] && !isOpen()) openCase(m[1]);
}
addEventListener('hashchange',openFromHash);
if(/^#p\//.test(location.hash)) setTimeout(openFromHash,250);
