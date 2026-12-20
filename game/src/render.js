// Pseudo-3D bay scenery: gradient sky by storm level, layered islands, lantern
// gates rushing toward the camera, a drawn mailplane, cockpit vignette.
export function drawScene(ctx,st,t){
 const W=1280,H=800,storm=st?st.sortie.storm:0,night=st&&st.sortie.name.includes('Night');
 const sky=ctx.createLinearGradient(0,0,0,H);
 if(night){sky.addColorStop(0,'#060d1f');sky.addColorStop(.55,'#10264a');sky.addColorStop(1,'#274b73')}
 else if(storm>=2){sky.addColorStop(0,'#2b3548');sky.addColorStop(.55,'#5a6a80');sky.addColorStop(1,'#93a5b5')}
 else{sky.addColorStop(0,'#2e6db4');sky.addColorStop(.5,'#7db8dd');sky.addColorStop(.78,'#f6c97b');sky.addColorStop(1,'#f2a65a')}
 ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
 // sun / moon
 ctx.fillStyle=night?'#e8eef7':storm>=2?'rgba(255,243,196,.25)':'#fff3c4';ctx.beginPath();ctx.arc(night?1080:1060,night?110:150,night?34:52,0,7);ctx.fill();
 if(!night){ctx.fillStyle='rgba(255,220,150,.35)';ctx.beginPath();ctx.arc(1060,150,92,0,7);ctx.fill()}
 // clouds
 ctx.fillStyle=storm>=2?'rgba(40,50,66,.85)':'rgba(255,255,255,.8)';
 for(let i=0;i<14;i++){const cx=((i*173+t*(6+storm*9))%1500)-110,cy=50+(i*53)%210,s=26+(i%4)*13;
  ctx.beginPath();ctx.ellipse(cx,cy,s*1.7,s*.5,0,0,7);ctx.ellipse(cx+s*.7,cy+8,s*1.2,s*.42,0,0,7);ctx.fill()}
 const horizon=520-(st?st.pitch*36:0);
 // sea
 const sea=ctx.createLinearGradient(0,horizon,0,H);
 sea.addColorStop(0,night?'#0d2c4d':storm>=2?'#33506b':'#2b7fa8');sea.addColorStop(1,night?'#06182e':'#14486e');
 ctx.fillStyle=sea;ctx.fillRect(0,horizon,W,H-horizon);
 ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;
 for(let i=0;i<26;i++){const y=horizon+8+i*i*.42;if(y>H)break;const off=(t*40+i*67)%180;
  ctx.beginPath();ctx.moveTo(off-90,y);ctx.lineTo(off+40,y);ctx.moveTo(off+420,y);ctx.lineTo(off+560,y);ctx.moveTo(off+880,y);ctx.lineTo(off+1010,y);ctx.stroke()}
 // islands (parallax karst peaks)
 const layers=[{c:night?'#12283f':'#5b7d94',base:horizon+6,h:150,sp:11},{c:night?'#0b1e33':'#3d6379',base:horizon+34,h:210,sp:23}];
 for(const L of layers){ctx.fillStyle=L.c;for(let i=0;i<7;i++){const x=((i*311-(t*L.sp)%311)+1400)%1400-60;
   ctx.beginPath();ctx.moveTo(x-130,L.base);ctx.quadraticCurveTo(x-40,L.base-L.h,x,L.base-L.h-30);
   ctx.quadraticCurveTo(x+55,L.base-L.h*.7,x+130,L.base);ctx.closePath();ctx.fill()}}
 if(!st)return;
 // lantern gates ahead
 const next=st.gates.filter(g=>!g.hit&&!g.missed);
 for(const g of next.slice(0,4)){const dz=g.d-st.dist;if(dz<0)continue;
  const scale=Math.max(.12,1-dz/700),gx=640+(g.x-st.x)*620*scale,gy=horizon-(g.y-.45)*430*scale,R=118*scale;
  ctx.strokeStyle=g===next[0]?'#ffd98a':'rgba(255,217,138,.55)';ctx.lineWidth=Math.max(3,13*scale);
  ctx.beginPath();ctx.arc(gx,gy,R,0,7);ctx.stroke();
  ctx.fillStyle='#ffdf8e';for(let k=0;k<8;k++){const a=k/8*Math.PI*2+t*.6;
   ctx.beginPath();ctx.arc(gx+Math.cos(a)*R,gy+Math.sin(a)*R,Math.max(2,7*scale),0,7);ctx.fill()}}
 // home pier marker
 const remain=st.sortie.dist-st.dist;
 if(remain<500){const s=1-remain/500;ctx.fillStyle='#ffd98a';ctx.font=`bold ${16+s*22}px Georgia`;
  ctx.textAlign='center';ctx.fillText('▼ HOME PIER ▼',640,horizon-140-s*60)}
 drawPlane(ctx,st,t);
 if(st.flash>0){ctx.fillStyle=`rgba(255,255,240,${st.flash*.75})`;ctx.fillRect(0,0,W,H)}
 if(storm>=1){ctx.strokeStyle='rgba(220,235,255,.5)';ctx.lineWidth=2;
  for(let i=0;i<70;i++){const x=(i*97+t*900)%W,y=(i*61+t*1400)%H;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-14,y+34);ctx.stroke()}}
 // cockpit vignette + compass strip
 const vg=ctx.createRadialGradient(640,400,330,640,400,760);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(4,10,18,.55)');
 ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='rgba(8,18,30,.65)';ctx.fillRect(490,10,300,30);ctx.fillStyle='#ffd98a';ctx.font='15px monospace';ctx.textAlign='center';
 const hdg=Math.round((st.x*40+360)%360);ctx.fillText(`HDG ${String(hdg).padStart(3,'0')}°  WIND ${st.wind}kt ${st.gust>=0?'→':'←'}`,640,31);
}
function drawPlane(ctx,st,t){
 const x=640+st.x*180,y=560-(st.y-.5)*260+Math.sin(t*2.1)*5;
 ctx.save();ctx.translate(x,y);ctx.rotate(st.roll*.5);
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,120,150,20,0,0,7);ctx.fill();
 // wings
 ctx.fillStyle=st.aircraft.color;ctx.beginPath();ctx.moveTo(-215,18);ctx.quadraticCurveTo(0,-16,215,18);
 ctx.quadraticCurveTo(0,42,-215,18);ctx.fill();
 ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(-215,14,430,7);
 // fuselage
 const body=ctx.createLinearGradient(0,-46,0,60);body.addColorStop(0,'#fdf6e3');body.addColorStop(1,'#c8b28a');
 ctx.fillStyle=body;ctx.beginPath();ctx.ellipse(0,6,38,60,0,0,7);ctx.fill();
 // tail
 ctx.fillStyle=st.aircraft.color;ctx.beginPath();ctx.moveTo(-58,58);ctx.lineTo(0,34);ctx.lineTo(58,58);ctx.lineTo(0,72);ctx.closePath();ctx.fill();
 // vertical tail fin
 ctx.fillStyle=st.aircraft.color;ctx.beginPath();ctx.moveTo(-7,-38);ctx.quadraticCurveTo(0,-86,10,-40);ctx.closePath();ctx.fill();
 // cockpit + pilot scarf
 ctx.fillStyle='#274b73';ctx.beginPath();ctx.ellipse(0,-22,27,24,0,0,7);ctx.fill();
 ctx.fillStyle='#f2c79b';ctx.beginPath();ctx.arc(0,-26,13,0,7);ctx.fill();
 ctx.fillStyle='#b03a2e';ctx.beginPath();ctx.ellipse(0,-12,15,7,0,0,7);ctx.fill();
 // propeller blur
 ctx.strokeStyle='rgba(240,240,240,.55)';ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(0,58,64,13,0,0,7);ctx.stroke();
 // lanterns on wingtips
 for(const sx of[-212,212]){ctx.fillStyle='#ffdf8e';ctx.beginPath();ctx.arc(sx,16,10,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,200,90,.35)';ctx.beginPath();ctx.arc(sx,16,24,0,7);ctx.fill()}
 // mail sack
 if(!st.dropped){ctx.fillStyle='#8a6b42';ctx.beginPath();ctx.ellipse(38,44,17,21,.4,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='bold 13px Georgia';ctx.textAlign='center';ctx.fillText('✉',38,49)}
 ctx.restore();
}
