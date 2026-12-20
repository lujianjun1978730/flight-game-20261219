import {AIRCRAFT,SORTIES,REFITS,FEATS,RANKS} from './data.js';
import {newCareer,startSortie,step,grade} from './engine.js';
import {drawScene} from './render.js';
import {sfx,toggleMute} from './audio.js';
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const panel=document.getElementById('panel'),hud=document.getElementById('hud');
const obj=document.getElementById('obj'),gauges=document.getElementById('gauges'),logEl=document.getElementById('log');
let career=newCareer(),st=null,keys={},paused=false,last=performance.now(),screen='title';
const q=new URLSearchParams(location.search),shot=q.get('shot'),seed=+(q.get('seed')||7);
function stats(){return `<div class="stats">
 <div class="stat"><b>12</b>sorties</div><div class="stat"><b>3</b>storm fronts</div>
 <div class="stat"><b>4</b>aircraft</div><div class="stat"><b>24</b>refits</div><div class="stat"><b>30</b>feats</div></div>`}
function title(){screen='title';hud.classList.add('hidden');panel.style.display='flex';
 panel.innerHTML=`<div class="card"><h1>LANTERN LINE</h1><div class="sub">Night mail over the Nine Bays — fly the rescue post through three storm fronts before Typhoon No. 9.</div>
 ${stats()}<p>Thread the lantern gates, watch fuel and crosswind, drop the mail, land soft.<br>
 W/S pitch · A/D roll · Shift/Ctrl throttle · Space drop · V divert</p>
 <button id="go">Take the first sortie</button><button class="ghost" id="hangar">Hangar &amp; refits</button>
 <div class="small">Career: ${RANKS[Math.min(5,Math.floor(career.sortie/3))]} · ${career.credits} credits · ${career.feats.length}/30 feats</div></div>`;
 document.getElementById('go').onclick=()=>brief();
 document.getElementById('hangar').onclick=()=>hangar();}
function hangar(){screen='hangar';panel.style.display='flex';hud.classList.add('hidden');
 panel.innerHTML=`<div class="card"><h2>Hangar — choose your aircraft</h2><div class="grid">
 ${AIRCRAFT.map((a,i)=>`<div class="pick ${career.aircraft===i?'sel':''}" data-a="${i}"><b>${a.name}</b><br>${a.desc}<br>Fuel ${a.fuel} · Hull ${a.hull}</div>`).join('')}</div>
 <h2>Refits (${career.credits} credits)</h2><div class="grid" style="grid-template-columns:repeat(6,1fr)">
 ${REFITS.map((r,i)=>`<div class="pick ${career.refits.includes(i)?'sel':''}" data-r="${i}"><b>${r.name}</b><br>${r.desc}<br>${career.refits.includes(i)?'Fitted':r.cost+' cr'}</div>`).join('')}</div>
 <button id="back">Back</button><button id="go2">Fly sortie ${career.sortie+1}</button></div>`;
 panel.querySelectorAll('[data-a]').forEach(el=>el.onclick=()=>{career.aircraft=+el.dataset.a;hangar()});
 panel.querySelectorAll('[data-r]').forEach(el=>el.onclick=()=>{const i=+el.dataset.r;
  if(!career.refits.includes(i)&&career.credits>=REFITS[i].cost){career.credits-=REFITS[i].cost;career.refits.push(i)}hangar()});
 document.getElementById('back').onclick=title;document.getElementById('go2').onclick=()=>brief();}
function brief(){screen='brief';const s=SORTIES[career.sortie];panel.style.display='flex';hud.classList.add('hidden');
 panel.innerHTML=`<div class="card"><h2>Sortie ${career.sortie+1} of 12 — ${s.name}</h2>
 <div class="sub">${s.bay} · ${s.job} · reward ${s.reward} credits</div><p>${s.brief}</p>
 <table><tr><th>Lantern gates</th><td>${s.rings}</td><th>Crosswind</th><td>${s.wind} kt</td></tr>
 <tr><th>Storm front</th><td>${['none','approaching','overhead','TYPHOON'][s.storm]}</td><th>Distance</th><td>${s.dist} m</td></tr>
 <tr><th>Aircraft</th><td>${AIRCRAFT[career.aircraft].name}</td><th>Fuel plan</th><td>${AIRCRAFT[career.aircraft].fuel} gal — bingo at 12</td></tr></table>
 <button id="fly">Wheels up</button><button class="ghost" id="hangar2">Hangar</button></div>`;
 document.getElementById('fly').onclick=()=>fly();document.getElementById('hangar2').onclick=hangar;}
function fly(preset){screen='fly';panel.style.display='none';hud.classList.remove('hidden');
 st=startSortie(career,seed);st.log=st.sortie.brief;
 if(preset==='mid'){for(let i=0;i<190;i++){const g=st.gates.find(g=>!g.hit&&!g.missed);
   keys={};if(g){if(st.x<g.x-.05)keys.KeyD=1;if(st.x>g.x+.05)keys.KeyA=1;
    if(st.y<g.y-.04)keys.KeyW=1;if(st.y>g.y+.04)keys.KeyS=1}keys.ShiftLeft=1;step(st,keys,1/30,career)}keys={};
  st.log='Gate clean. The lantern line holds.';}
 if(preset==='storm'){career.sortie=8;st=startSortie(career,seed);st.dist=620;st.flash=.4;
  st.dmg={wing:12,engine:6,hull:18,tail:4};st.hull-=40;st.log='Lightning strike — hull damaged. Front Two is overhead.';}
}
function debrief(){screen='debrief';const g=grade(st);hud.classList.add('hidden');panel.style.display='flex';
 if(!st.crashed){career.credits+=g.credits;career.score+=g.total}
 const feat=FEATS[Math.min(29,career.sortie*2+(g.letter==='S'?1:0))];
 if(!career.feats.includes(feat))career.feats.push(feat);
 const lastOne=career.sortie>=11;
 panel.innerHTML=`<div class="card"><h1 style="font-size:42px">${st.crashed?'THE BAY KEEPS THE MAIL':lastOne?'TYPHOON POST DELIVERED':'SORTIE COMPLETE'}</h1>
 <div class="sub">Flight-recorder debrief — Sortie ${career.sortie+1}: ${st.sortie.name}</div>
 <table><tr><th>Grade</th><td><b style="font-size:26px;color:#ffd98a">${g.letter}</b></td><th>Score</th><td>${g.total}</td></tr>
 <tr><th>Gates</th><td>${g.gates}/${st.gates.length}</td><th>Time</th><td>${st.time.toFixed(0)}s</td></tr>
 <tr><th>Fuel left</th><td>${st.fuel.toFixed(0)} gal</td><th>Hull</th><td>${Math.max(0,Math.round(st.hull))}</td></tr>
 <tr><th>Damage</th><td colspan="3">wing ${st.dmg.wing} · engine ${st.dmg.engine} · hull ${st.dmg.hull} · tail ${st.dmg.tail}</td></tr>
 <tr><th>Credits earned</th><td>${st.crashed?0:g.credits}</td><th>Feat</th><td>★ ${feat}</td></tr></table>
 <div class="small">Career score ${career.score} · ${career.credits} credits · rank ${RANKS[Math.min(5,Math.floor(career.sortie/3))]} · feats ${career.feats.length}/30</div>
 ${lastOne?'<button id="again">New career</button>':'<button id="next">Next sortie</button><button class="ghost" id="hangar3">Hangar &amp; refits</button>'}</div>`;
 if(st.crashed)sfx.lose();else sfx.win();
 const nx=document.getElementById('next');if(nx)nx.onclick=()=>{career.sortie++;brief()};
 const ag=document.getElementById('again');if(ag)ag.onclick=()=>{career=newCareer();title()};
 const h3=document.getElementById('hangar3');if(h3)h3.onclick=()=>{career.sortie++;hangar()};}
addEventListener('keydown',e=>{keys[e.code]=true;
 if(e.code==='Space'&&st&&screen==='fly'&&!st.dropped){st.dropped=true;st.score+=150;sfx.drop();st.log='Mail away — sack falling true.';e.preventDefault()}
 if(e.code==='KeyV'&&st&&screen==='fly'){st.diverted=true;st.finished=true;st.landed=true;st.log='Diverted wisely. Live to fly the next front.'}
 if(e.code==='KeyP')paused=!paused;if(e.code==='KeyM')toggleMute();});
addEventListener('keyup',e=>keys[e.code]=false);
function hudUpdate(){if(!st)return;const s=st.sortie;
 obj.innerHTML=`<b>Sortie ${career.sortie+1}/12 — ${s.name}</b><br>${s.job} · ${s.bay}<br>Gates ${st.gates.filter(g=>g.hit).length}/${s.rings} · ${(Math.max(0,s.dist-st.dist)).toFixed(0)} m to pier`;
 const fp=Math.max(0,st.fuel/140*100),hp=Math.max(0,st.hull/160*100);
 gauges.innerHTML=`ALT ${Math.max(0,Math.round(st.alt))} ft<br>SPD ${Math.round(st.speed)} kt ${st.speed<62?'<span style="color:#ff9a8a">STALL</span>':''}<br>
 FUEL ${st.fuel.toFixed(0)}<div class="bar"><i style="width:${fp}%;background:${st.fuel<14?'#e06c5a':'#e8b34b'}"></i></div>
 HULL ${Math.max(0,Math.round(st.hull))}<div class="bar"><i style="width:${hp}%;background:#7fd48a"></i></div>
 <span class="small">wing ${st.dmg.wing} eng ${st.dmg.engine} tail ${st.dmg.tail}</span>`;
 logEl.textContent='“'+(st.log||'')+'”';}
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;
 if(screen==='fly'&&st&&!paused){const before=st.gates.filter(g=>g.hit).length;
  step(st,keys,dt,career);
  if(st.gates.filter(g=>g.hit).length>before)sfx.gate();
  hudUpdate();drawScene(ctx,st,t);
  if(st.finished||st.crashed)debrief();}
 else drawScene(ctx,screen==='fly'?st:null,t);
 requestAnimationFrame(loop)}
if(shot==='title')title();
else if(shot==='hangar'){career.credits=900;career.refits=[0,1,7,8];hangar()}
else if(shot==='fly')fly('mid');
else if(shot==='storm')fly('storm');
else if(shot==='debrief'){career.sortie=3;st=startSortie(career,seed);
 st.gates.forEach((g,i)=>g.hit=i<7);st.fuel=34;st.hull=72;st.time=96;st.score=820;st.landed=true;st.finished=true;debrief()}
else title();
requestAnimationFrame(loop);
