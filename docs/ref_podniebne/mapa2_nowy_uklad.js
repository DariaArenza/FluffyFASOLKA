const {chromium}=require('playwright'),fs=require('fs');const R='/home/user/FluffyFASOLKA/td/js/',S=process.argv[2];
let m=fs.readFileSync(R+'24d_niebo_mapa2.js','utf8');
const rep=(a,b,n)=>{const i=m.indexOf(a),j=m.indexOf(b,i);if(i<0||j<0)throw a;m=m.slice(0,i)+n+m.slice(j)};
rep('  const start = [','    // wyspa z listy',`  const start=[[930,275],[800,275,""]],end=[[130,275,""],[130,385,"b"],[130,465,""],[88,465,""]],
`);
rep('    A: skyPath([','    gate:',`    A: skyPath([...start,[800,145,"s"],[650,145,""],[490,145,"+"],[385,145,""],["loop",36,40,-1,""],[240,145,""],[240,275,"s"],...end]),
    B: skyPath([...start,[800,465,"s"],[690,465,""],["loop",38,42,-1,""],[240,465,""],[240,275,"s"],...end]),
    fork:{at:[800,275],names:["droga górą","droga dołem"]},
`);
m=m.replace('gate: [930, 215]','gate: [930, 275]').replace('base: [66, 470]','base: [66, 465]').replace('mouse: [24, 474]','mouse: [24, 469]');
rep('    pads: [','    sky: {',`    pads:[[870,205],[925,352],[185,205],[305,300],[735,300],[612,238],[428,238],skyLoopHole([385,145],[-1,0],36,40,-1),[420,398],[540,398],skyLoopHole([690,465],[-1,0],38,42,-1)],
`);
rep('      isles: [','      deco: [',`      isles:[
 isle([[895,275,75,27],[800,277,48,27],[850,277,60,24]]),
 isle([[700,143,92,29],[780,146,50,25],[620,146,50,24]]),
 isle([[385,143,90,29],[344,92,60,66],[480,146,50,24],[280,146,62,26]]),
 Object.assign(isle([[185,276,80,27],[130,274,50,25]]),{pale:1}),
 isle([[690,463,110,29],[650,400,68,76],[790,464,62,27],[600,464,50,24],[890,458,74,29]]),
 isle([[360,463,120,28],[260,464,58,26],[450,464,56,24]]),
 isle([[90,468,104,30],[134,425,36,38]]),
 isle([[520,318,74,25]]),
],
`);
rep('      deco: [','    },\n',`      deco:[
 {t:"dmPampas",x:884,y:254,s:.6},{t:"dmPampas",x:955,y:262,s:.6},
 {t:"dmGiant",x:516,y:314,s:1.18,dyn:1,z:1},{t:"dmBush",x:560,y:318,s:.7},{t:"dmBush",x:480,y:320,s:.55},
 {t:"dmTree",x:704,y:124,s:1.05,dyn:1},{t:"dmBush",x:738,y:126,s:.7},{t:"dmBush",x:672,y:125,s:.55},
 {t:"dmTree",x:330,y:446,s:.85,dyn:1},{t:"dmBush",x:358,y:447,s:.6},
 {t:"dmGazebo",x:880,y:452,s:.84},{t:"dmBush",x:832,y:450,s:.7},{t:"dmBush",x:930,y:452,s:.7},
 {t:"dmGold",x:128,y:496,s:.7,L:1},
 ],
`);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1240}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**/24d_niebo_mapa2.js*',r=>r.fulfill({body:m,contentType:'text/javascript; charset=utf-8'}));
await p.route('**/28n_niebo_tlo2.js*',r=>{let t=fs.readFileSync(R+'28n_niebo_tlo2.js','utf8');t=t.replace(/^  gdIsle\(.*$/gm,'').replace(/^    skyCurl2.*$/gm,'').replace(/for \(const \[x, y, s, a\] of .*$/m,'');r.fulfill({body:t,contentType:'text/javascript; charset=utf-8'})});
await p.goto('file:///home/user/FluffyFASOLKA/td/index.html?mapa2');await p.waitForTimeout(300);
console.log(await p.evaluate(()=>{resize=()=>{};S=2;VW=960;VH=620;GW=1920;OX=160;cv.width=1920;cv.height=1240;dpr=1;cv.style.width='1920px';cv.style.height='1240px';tdStart(1);return JSON.stringify([TD.L.A,TD.L.B].map(a=>a.length))}));
await p.waitForTimeout(6000);await p.screenshot({path:S+'/pr.png'});await b.close()})()
