// Szkic mapy 2 (nie jest częścią gry): palety i kształty wysp z biomów Fasolki (ST) i układ wysp (I) – wzór do kroku „wygląd”.
const ST={ // kolory i kształty z biomów Fasolki
 lav:{g:'#8ED36B',gL:'#B6E78E',gD:'#6CBB54',r:'#55519A',rL:'#6662AE',rD:'#48448A',band:'x',bot:'zig'},
 wis:{g:'#AFC06E',gL:'#C9D68E',gD:'#8EA25A',r:'#5E4E8E',rL:'#7363A6',rD:'#524280',band:'s',bot:'zig'},
 grz:{g:'#8FD448',gL:'#C4EE72',gD:'#6DB43C',r:'#7B62C8',rL:'#9A84DC',rD:'#5C47A6',band:'',bot:'round'}};
function draw({up,lo,pads,kind}){
 const cv=document.getElementById('c'),x=cv.getContext('2d');x.scale(2,2);x.lineCap='round';x.lineJoin='round';
 const gr=x.createLinearGradient(0,0,0,540);gr.addColorStop(0,'#B9B4EA');gr.addColorStop(.55,'#F3CBD9');gr.addColorStop(1,'#FFE3C2');x.fillStyle=gr;x.fillRect(0,0,960,540);
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const E=(c,a,b,rx,ry)=>{c.beginPath();c.ellipse(a,b,rx,ry,0,0,7);c.fill()};
 // wyspy: [styl, lista elips, ściana, głębokość spodu]
 const I=[
  ['lav',[[905,222,72,30],[838,240,46,34]],15,40],
  ['wis',[[768,250,44,30],[770,200,36,60],[762,152,42,30]],14,34],
  ['grz',[[655,98,88,34],[600,112,40,30],[690,84,44,30]],15,46],
  ['lav',[[520,150,70,30],[455,146,44,28],[566,142,34,24]],14,36],
  ['wis',[[390,104,66,52],[392,62,54,48],[352,150,46,28],[424,140,40,30]],14,40],
  ['grz',[[272,162,48,38],[262,206,50,32],[196,214,50,28]],15,40],
  ['lav',[[122,256,48,30],[84,248,34,20]],14,44],
  ['lav',[[775,340,42,30],[828,396,46,36],[836,440,40,42],[790,466,74,28]],14,40],
  ['grz',[[660,410,72,66],[640,372,58,52],[690,462,52,28],[610,464,52,28]],14,34],
  ['wis',[[528,440,44,34],[506,398,40,38],[506,344,38,34]],14,34],
  ['lav',[[428,294,62,30],[370,322,38,28],[470,312,34,22]],14,38],
  ['wis',[[350,392,38,34],[312,428,52,28],[272,440,38,30]],14,38],
  ['lav',[[270,330,34,56]],14,30],
  ['grz',[[128,474,96,34],[160,418,46,30],[60,480,54,28],[128,384,36,22]],14,28],
  ['wis',[[572,300,58,22],[610,292,36,18]],12,40],
  ['grz',[[905,488,40,18]],10,34],['lav',[[40,130,46,18],[70,122,26,14]],10,38]];
 const pst=['wis','grz','lav','grz','wis',0,0,'grz','wis','lav','lav'];
 pads.forEach((p,i)=>{if(pst[i])I.push([pst[i],[[p[0],p[1]+2,33+4*rnd(),19],[p[0]+(i%2?20:-20),p[1]+6,16,11]],9,26])});
 I.sort((a,b)=>Math.max(...a[1].map(e=>e[1]+e[3]))-Math.max(...b[1].map(e=>e[1]+e[3])));
 for(const [k,g,face,dep] of I){const s=ST[k];
  const x0=Math.min(...g.map(e=>e[0]-e[2])),x1=Math.max(...g.map(e=>e[0]+e[2])),w=x1-x0;
  const bot=q=>{let m=-1;for(const e of g){const u=(q-e[0])/e[2];if(Math.abs(u)<1)m=Math.max(m,e[1]+e[3]*Math.sqrt(1-u*u))}return m};
  x.fillStyle=s.r;for(let d=0;d<=face;d++)g.forEach(e=>E(x,e[0],e[1]+d,e[2],e[3]));
  // spód: zębaty (lawenda, wiśnia) albo okrągły (grzyby)
  const n=Math.max(4,Math.round(w/13)),B=[];
  for(let i=0;i<=n;i++){const f=i/n,a=Math.pow(Math.sin(Math.PI*f),.75)*dep,q=Math.min(x1-1,Math.max(x0+1,x0+w*f));B.push([q,bot(q)+face-2+(s.bot=='zig'?a*(i%2?.72+.28*rnd():.42+.2*rnd()):a*.8)])}
  const poly=(m,o,c)=>{x.fillStyle=c;x.beginPath();for(let q=x0+2;q<=B[m][0];q+=2)x.lineTo(q,bot(q));if(s.bot=='zig')for(let i=m;i>=0;i--)x.lineTo(B[i][0]-(i==m&&o?4:0),B[i][1]-o);else{for(let i=m;i>0;i--){const a=B[i],b=B[i-1];x.quadraticCurveTo(a[0],a[1]-o,(a[0]+b[0])/2,(a[1]+b[1])/2-o)}}x.closePath();x.fill()};
  poly(B.length-1,0,s.r);poly(Math.max(1,Math.floor(.3*n)),4,s.rL);
  if(k=='grz'){x.save();x.beginPath();for(let q=x0+w*.62;q<=x1-2;q+=2)x.lineTo(q,bot(q));for(let i=B.length-1;B[i][0]>x0+w*.56;i--)x.lineTo(B[i][0],B[i][1]-3);x.closePath();x.fillStyle=s.rD;x.fill();x.restore();
   if(w>90)for(const [f,c] of [[.12,'#FFB3DE'],[.86,'#A8EEFF']]){const q=x0+w*f,y=bot(q)+face*.9+5;x.fillStyle=c;x.beginPath();x.ellipse(q,y,8,3.4,0,Math.PI,0);x.fill();x.beginPath();x.ellipse(q+1,y+6,5.5,3,0,Math.PI,0);x.fill()}}
  else{x.fillStyle=s.rD;for(let i=0;i<w/30;i++){const q=x0+w*.22+rnd()*(w*.5);if(bot(q+5)<bot(x0+w/2)-14)continue;x.beginPath();x.roundRect(q,bot(q+5)+face+2+rnd()*dep*.15,8+9*rnd(),4.5,2.2);x.fill()}}
  // zdobiony pas z biomu
  if(s.band&&w>85){x.save();x.beginPath();for(let q=x0+7;q<x1-7;q+=2)x.lineTo(q,bot(q)+5);for(let q=x1-7;q>x0+7;q-=2)x.lineTo(q,bot(q)+16);x.closePath();x.fillStyle=s.band=='x'?'#625EAA':'#8070B6';x.fill();x.clip();x.lineWidth=1.1;x.strokeStyle=s.band=='x'?'#8C88D0':'#B3A3DE';
   for(let q=x0-10;q<x1+10;q+=s.band=='x'?9:12){const y=Math.max(bot(q),bot(Math.min(x1-8,Math.max(x0+8,q))));if(s.band=='x'){x.beginPath();x.moveTo(q,y+4);x.lineTo(q+11,y+17);x.moveTo(q+11,y+4);x.lineTo(q,y+17);x.stroke()}else for(const r of [6,4,2])for(const [ox,oy] of [[0,11],[6,16]]){x.beginPath();x.arc(q+ox,y+oy,r,Math.PI,0);x.stroke()}}
   x.restore();if(s.band=='x')for(let q=x0+22;q<x1-14;q+=30){const y=bot(q)+10.5;x.fillStyle='#A9DDF8';x.beginPath();x.moveTo(q,y-4.5);x.lineTo(q+3.4,y);x.lineTo(q,y+4.5);x.lineTo(q-3.4,y);x.fill()}}
  // trawa z falbanką
  x.fillStyle=s.gD;g.forEach(e=>E(x,e[0],e[1]+3,e[2],e[3]));for(let q=x0+6;q<x1-4;q+=8)E(x,q,bot(q)+2.5,4,3+(k=='grz'?1:3*rnd()));
  x.fillStyle=s.g;g.forEach(e=>E(x,e[0],e[1],e[2],e[3]));
  x.save();x.beginPath();g.forEach(e=>{x.moveTo(e[0]+e[2],e[1]);x.ellipse(e[0],e[1],e[2],e[3],0,0,7)});x.clip();x.fillStyle=s.gL;x.globalAlpha=.45;for(const e of g)for(let i=0;i<4;i++)E(x,e[0]+(rnd()*2-1)*e[2],e[1]+(rnd()*2-1)*e[3],9+12*rnd(),3+3*rnd());x.restore();
 }
 // droga
 const path=(P,c,w,dy=0)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();P.forEach(p=>x.lineTo(p[0],p[1]+dy));x.stroke()};
 for(const [c,w,d] of [['#B9A3B8',34,6],['#DCC8B0',34,0],['#FFF6E6',28,0]])for(const P of [up,lo])path(P,c,w,d);
 x.lineCap='butt';
 for(const P of [up,lo])for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!b[2])continue;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);
  if(b[2]=='s'){x.strokeStyle='#CDB99B';x.lineWidth=28;x.setLineDash([2,7]);x.stroke();x.setLineDash([])}else if(l>20||b[2]=='+'){x.strokeStyle=b[2]=='b'?'#7CC8F0':'#A9DDF5';x.lineWidth=28;x.stroke()}}
 // mostki w zawijasach (późniejsza część górą)
 for(const P of [up,lo])for(let i=1;i<P.length;i++)for(let j=i+3;j<P.length;j++){const a=P[i-1],b=P[i],c=P[j-1],d=P[j];const D=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);if(Math.abs(D)<1e-6)continue;const t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/D,u=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/D;if(t<=0||t>=1||u<=0||u>=1)continue;const X=a[0]+t*(b[0]-a[0]),Y=a[1]+t*(b[1]-a[1]),L=Math.hypot(d[0]-c[0],d[1]-c[1]),h=[(d[0]-c[0])/L*21,(d[1]-c[1])/L*21];for(const [cc,w] of [['#B9A3B8',38],['#FFF6E6',28]]){x.strokeStyle=cc;x.lineWidth=w;x.beginPath();x.moveTo(X-h[0],Y-h[1]);x.lineTo(X+h[0],Y+h[1]);x.stroke()}}
 x.lineCap='round';
 // strzałki co ok. 110 px
 for(const P of [up,lo]){let ac=60;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);ac+=l;if(ac>95&&![[390,110],[653,423]].some(c=>Math.hypot(c[0]-(a[0]+b[0])/2,c[1]-(a[1]+b[1])/2)<22)&&b[2]!='s'&&b[2]!='b'&&(P===up||!up.some(q=>q[0]==b[0]&&q[1]==b[1]))){ac=0;x.save();x.translate((a[0]+b[0])/2,(a[1]+b[1])/2);x.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));x.strokeStyle='#9A8CC6';x.lineWidth=2.6;x.beginPath();for(const o of [-6,2]){x.moveTo(o,-5);x.lineTo(o+5,0);x.lineTo(o,5)}x.stroke();x.restore()}}}
 const col={w:'#7C5BC0',g:'#E07F1E',d:'#1F86C4'};
 const ring=(a,b,c)=>{x.fillStyle='#fff';E(x,a,b,20,13);x.strokeStyle=c;x.lineWidth=4;x.beginPath();x.ellipse(a,b,20,13,0,0,7);x.stroke();x.lineWidth=3;x.beginPath();x.moveTo(a-5,b);x.lineTo(a+5,b);x.moveTo(a,b-5);x.lineTo(a,b+5);x.stroke()};
 pads.forEach((p,i)=>ring(p[0],p[1],col[kind[i]]));
 // portal, baza, zwrotnica
 x.fillStyle='#7C6BB5';x.strokeStyle='#FFF6E6';x.lineWidth=6;x.beginPath();x.moveTo(913,228);x.lineTo(913,192);x.arc(932,192,19,Math.PI,0);x.lineTo(951,228);x.closePath();x.fill();x.stroke();
 x.fillStyle='#6CCBF2';x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.moveTo(78,430);x.lineTo(94,456);x.lineTo(78,488);x.lineTo(62,456);x.closePath();x.fill();x.stroke();
 x.fillStyle='#F2AE3D';x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.arc(770,250,20,0,7);x.fill();x.stroke();x.lineWidth=3;x.beginPath();x.moveTo(770,239);x.lineTo(770,261);x.moveTo(765,244);x.lineTo(770,238);x.lineTo(775,244);x.moveTo(765,256);x.lineTo(770,262);x.lineTo(775,256);x.stroke();
 x.textAlign='center';x.textBaseline='middle';
 const pill=(t,a,b,c)=>{x.font='700 12px DejaVu Sans';const w=x.measureText(t).width+20;x.fillStyle='#fff';x.beginPath();x.roundRect(a-w/2,b-11,w,22,11);x.fill();x.fillStyle=c||'#4B3F78';x.fillText(t,a,b+.5)};
 pill('Portal',920,262);pill('Baza',40,512);pill('Zwrotnica',695,250,'#A8650A');pill('GÓRA: krótsza, z wiatrem',590,48,'#B8650F');pill('DÓŁ: dłuższa',700,518,'#1F74A3');
 x.fillStyle='#FFFDF8';x.fillRect(0,540,960,60);x.textAlign='left';x.font='700 12px DejaVu Sans';
 [['w','przy obu drogach'],['g','tylko góra'],['d','tylko dół']].forEach(([k,t],i)=>{const a=[30,190,310][i];x.strokeStyle=col[k];x.lineWidth=3.5;x.beginPath();x.ellipse(a,570,11,7,0,0,7);x.stroke();x.fillStyle='#4B3F78';x.fillText(t,a+18,570.5)});
 [['lav','lawendowa'],['wis','wiśniowa'],['grz','grzybowa']].forEach(([k,t],i)=>{const a=[520,665,800][i];x.fillStyle=ST[k].r;x.beginPath();x.roundRect(a-16,568,32,12,4);x.fill();x.fillStyle=ST[k].g;x.beginPath();x.roundRect(a-18,561,36,10,5);x.fill();x.fillStyle='#4B3F78';x.fillText(t,a+25,570.5)});
}
