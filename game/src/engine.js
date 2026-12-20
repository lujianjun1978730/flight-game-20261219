// Flight model: pitch/roll/throttle, stall, gusts, lightning, per-surface damage.
import {AIRCRAFT,SORTIES} from './data.js';
export function rng(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
export function newCareer(){return{credits:300,sortie:0,aircraft:0,refits:[],feats:[],score:0,log:['Lantern Line office: twelve sorties on the board.'],done:false}}
export function startSortie(career,seed=7){
 const s=SORTIES[career.sortie],a=AIRCRAFT[career.aircraft],r=rng(seed+career.sortie*131);
 const gates=[];for(let i=0;i<s.rings;i++)gates.push({d:(i+1)*(s.dist/(s.rings+1)),x:(r()-.5)*1.1,y:.35+r()*.45,hit:false,missed:false});
 return{sortie:s,aircraft:a,gates,dist:0,x:0,y:.55,pitch:0,roll:0,throttle:.62,speed:110,alt:420,
  fuel:a.fuel+(career.refits.includes(0)?18:0),hull:a.hull+(career.refits.includes(1)?20:0),
  dmg:{wing:0,engine:0,hull:0,tail:0},wind:s.wind*(career.refits.includes(7)?.5:1),gust:0,time:0,
  dropped:false,landed:false,crashed:false,finished:false,diverted:false,score:0,events:[],flash:0,seed};}
export function step(st,keys,dt,career){
 if(st.finished||st.crashed)return st;st.time+=dt;const a=st.aircraft;
 if(keys.ArrowUp||keys.KeyW)st.pitch=Math.min(1,st.pitch+dt*1.6);
 if(keys.ArrowDown||keys.KeyS)st.pitch=Math.max(-1,st.pitch-dt*1.6);
 if(keys.ArrowLeft||keys.KeyA)st.roll=Math.max(-1,st.roll-dt*2.2*a.agility);
 if(keys.ArrowRight||keys.KeyD)st.roll=Math.min(1,st.roll+dt*2.2*a.agility);
 if(keys.ShiftLeft)st.throttle=Math.min(1,st.throttle+dt*.5);
 if(keys.ControlLeft)st.throttle=Math.max(0,st.throttle-dt*.5);
 st.pitch*=Math.pow(.35,dt);st.roll*=Math.pow(.5,dt);
 const stall=st.speed<62;
 st.speed+=((46+st.throttle*118*a.speed)-st.speed)*dt*.55-(stall?8*dt:0);
 st.alt+=st.pitch*st.speed*dt*.55-(stall?46*dt:0);
 st.y=Math.max(.06,Math.min(.94,st.alt/900));
 // gusts: storm fronts shove the plane off line
 st.gust=Math.sin(st.time*.7+st.seed)*st.wind*.006*(1+st.sortie.storm*.5);
 st.x+= (st.roll*.55+st.gust)*dt; st.x=Math.max(-1.25,Math.min(1.25,st.x));
 st.dist+=st.speed*dt*.62;
 st.fuel-=dt*(.55+st.throttle*1.15)*(career.refits.includes(11)?.82:1);
 if(st.fuel<=0){st.fuel=0;st.throttle=0;if(!st.events.includes('bingo')){st.events.push('bingo');st.log='BINGO FUEL — divert or deadstick it home.'}}
 // lightning in storm fronts damages one surface
 if(st.sortie.storm>=2&&Math.random()<dt*.05){const parts=['wing','engine','hull','tail'];const p=parts[Math.floor(Math.random()*4)];
  const dmg=career.refits.includes(8)?4:9;st.dmg[p]+=dmg;st.hull-=dmg;st.flash=1;st.log=`Lightning strike — ${p} damaged.`;}
 st.flash=Math.max(0,st.flash-dt*3);
 for(const g of st.gates){if(!g.hit&&!g.missed&&st.dist>=g.d){
   const dx=Math.abs(st.x-g.x),dy=Math.abs(st.y-g.y);
   if(dx<.30&&dy<.24){g.hit=true;st.score+=100;st.log='Gate clean. The lantern line holds.'}
   else{g.missed=true;st.score+=10;st.log='Gate missed — the wind took that one.'}}}
 if(st.alt<=8){ // water/ground contact
   const soft=st.speed<105&&Math.abs(st.pitch)<.35;
   if(soft&&st.dist>st.sortie.dist*.82){st.landed=true;st.finished=true;st.log='Soft arrival. Mail delivered.'}
   else if(!soft){st.crashed=true;st.hull=0;st.log='Hard arrival. The bay keeps the mail tonight.'}
   else st.alt=10;}
 if(st.dist>=st.sortie.dist&&!st.finished){st.finished=true;st.landed=st.hull>0;st.log='Sortie complete — over the home pier.'}
 if(st.hull<=0)st.crashed=true;
 return st;}
export function grade(st){
 const gates=st.gates.filter(g=>g.hit).length;
 const total=st.score+gates*40+Math.round(st.fuel)*3+Math.round(st.hull)*2+(st.landed?250:0)-(st.crashed?400:0);
 const letter=st.crashed?'F':total>1500?'S':total>1150?'A':total>850?'B':total>550?'C':'D';
 return{gates,total,letter,credits:st.crashed?40:st.sortie.reward+Math.round(total/8)};}
