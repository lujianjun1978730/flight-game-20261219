let ctx=null,muted=false;
export function beep(f=660,d=.12,type='sine',g=.05){if(muted)return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
 const o=ctx.createOscillator(),v=ctx.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(g,ctx.currentTime);
 v.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+d);o.connect(v).connect(ctx.destination);o.start();o.stop(ctx.currentTime+d);}catch(e){}}
export function toggleMute(){muted=!muted;return muted}
export const sfx={gate:()=>{beep(880,.12);setTimeout(()=>beep(1320,.15),90)},miss:()=>beep(220,.2,'triangle'),
 drop:()=>beep(520,.25,'sine',.07),thunder:()=>beep(70,.5,'sawtooth',.09),win:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.22),i*130)),
 lose:()=>[392,330,262].forEach((f,i)=>setTimeout(()=>beep(f,.3,'triangle'),i*180))};
