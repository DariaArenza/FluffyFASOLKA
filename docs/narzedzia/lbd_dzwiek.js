// Koszt dźwięku w Little Bean Defense: ile procent rdzenia zajmuje muzyka i walka, ile źródeł gra naraz, szczyt (musi być < 1) i trzaski.
// Użycie: node docs/narzedzia/lbd_dzwiek.js (liczy ok. 10 s)
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0;});
await p.goto(process.argv[2]||'file://'+require('path').join(__dirname,'../../td/index.html'));
const R=await p.evaluate(async()=>{const out=[];
 async function go(name,{sfx,mus=true,conv=true,D=10,song=2,boss}){
  const sr=44100,C=new OfflineAudioContext(2,sr*D,sr);musOff=!mus;sfxOff=ambOff=wiaOff=false;let on=0,ev=[],nodes=0;
  const count=(m)=>(...a)=>{const o=C[m](...a);nodes++;const s=o.start.bind(o),q=o.stop.bind(o);let t0;o.start=(t,...r)=>{t0=t||0;ev.push([t0,1]);if(m==='createBufferSource'&&o.buffer&&!o.loop)ev.push([t0+o.buffer.duration,-1]);s(t,...r)};o.stop=(t)=>{ev.push([t,-1]);q(t)};return o};
  AC=new Proxy(C,{get:(t,k)=>{if(k==='currentTime')return window.NOW||0;if(k==='state')return 'running';if(k==='createOscillator'||k==='createBufferSource')return count(k);if(k==='createConvolver'&&!conv)return ()=>C.createGain();const v=t[k];return typeof v==='function'?v.bind(t):v}});
  window.NOW=0;lbdAudioGraph();MUS.next=0;MUS.st=0;MUS.e=0;MUS.boss=false;MUS.song=song;MUS.mix=Object.assign({},MUS_MIX[2]);for(const k in sfxLast)delete sfxLast[k];sfxHeat=sfxHeatT=0;if(typeof sfxEnd!=='undefined')sfxEnd=[];
  let t0=performance.now();for(let t=0;t<D-1;t+=1/30){window.NOW=t;if(mus)musTick(2,!!boss,song);if(sfx)sfx()}
  const js=performance.now()-t0;t0=performance.now();const B=await C.startRendering();const ms=performance.now()-t0;
  ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let c=0,m=0;for(const e of ev){c+=e[1];m=Math.max(m,c)}
  // drugi raz przez filtr górnoprzepustowy 7 kHz
  const H=new OfflineAudioContext(1,B.length,sr),s=H.createBufferSource();s.buffer=B;let l=s;for(let i=0;i<4;i++){const f=H.createBiquadFilter();f.type='highpass';f.frequency.value=7000;l.connect(f);l=f}l.connect(H.destination);s.start();
  const h=(await H.startRendering()).getChannelData(0),x=B.getChannelData(0);let hp=0,pk=0,e2=0;for(let i=0;i<h.length;i++){hp=Math.max(hp,Math.abs(h[i]));pk=Math.max(pk,Math.abs(x[i]));e2+=x[i]*x[i]}
  out.push(`${name}: rdzeń ${(ms/D/10).toFixed(1)}%, js ${js.toFixed(0)} ms, naraz ${m} źródeł, wszystkich ${nodes}, szczyt ${pk.toFixed(2)}, RMS ${Math.sqrt(e2/x.length).toFixed(3)}, trzask(>7kHz) ${(20*Math.log10(hp/pk)).toFixed(0)} dB`);}
 const ids=['kr','st','pod','ray','slam','ice','x_lat','x_chm','x_kpt','x_isk','coin','x_zuk','x_por'],busy=()=>{for(const i of ids)if(Math.random()<.35)tdSfx(i)};
 await go('cisza',{mus:false});await go('cisza bez pogłosu',{mus:false,conv:false});
 for(const s of [0,1,2,3])await go('muzyka '+s,{song:s});
 await go('muzyka bez pogłosu',{conv:false});await go('walka',{sfx:busy});await go('walka bez pogłosu',{sfx:busy,conv:false});
 return out});console.log(R.join('\n'));await b.close()})();
