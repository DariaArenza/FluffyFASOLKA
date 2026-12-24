// wizualizacja (poza repo): dane mapy 3 + ozdoby na silniku td/
(()=>{
const svg=(d)=>{const a=document.createElementNS('http://www.w3.org/2000/svg','path');a.setAttribute('d',d);const n=a.getTotalLength(),o=[];for(let i=5;i<=n;i+=5){const p=a.getPointAtLength(i);o.push([p.x,p.y])}return o};
const A=skyPath([[30,445],[320,445,""],[470,445,"+"],[584,445,""],["loop",44,42,1,""],[755,445,""],[755,385,""],[755,275,"-"],[755,230,""]]);
for(const [x,y] of svg("M755 230 C755 118 655 122 634 168 C616 207 582 202 574 164 C552 60 408 60 386 164 C378 202 344 207 326 168 C305 122 200 118 200 206")) A.push([x,y,""]);
for(let i=1;i<=14;i++){const u=i/14;A.push([200-7*Math.sin(2*Math.PI*u)*Math.sin(Math.PI*u),206+64*u,"b"])}
for(const [x,y] of svg("M200 270 Q200 304 236 304 L494 304")) A.push([x,y,""]);
const PI=Math.PI;
// loczek: kula welny ze slimakiem; C=[cien,srodek,jasny,linia]
const lok=(x,y,r,C,d=1,a0=0)=>{ctx.fillStyle=C[0];circ(x+r*.07,y+r*.1,r);ctx.fillStyle=C[1];circ(x-r*.04,y-r*.05,r*.93);ctx.fillStyle=C[2];circ(x-r*.16,y-r*.2,r*.68);
 ctx.strokeStyle=C[3];ctx.lineWidth=Math.max(.9,r*.13);ctx.lineCap="round";ctx.beginPath();for(let i=0;i<=40;i++){const u=i/40,a=a0+d*u*PI*3.3,q=r*(.1+.62*u);ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}ctx.stroke()};
const W={gora:["#EBC6AE","#FFF0DC","#FFFAF0","#F3CBAE"],sr:["#E09A86","#FBC9A8","#FFE0C6","#EBA488"],dol:["#B981B4","#E3AFC8","#F3CBD8","#C98DB8"]};
const kw=(x,y,r,c)=>{for(let i=0;i<5;i++){const a=i*1.2566-1.57;ctx.fillStyle=c||"#fff";circ(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.5)}ctx.fillStyle="#F2B84B";circ(x,y,r*.34)};
const rog=(x,y,r,m)=>{ctx.save();ctx.translate(x,y);ctx.scale(m,1);for(const [c,dx,k] of [["#B08BA8",1.2,1],["#F4E3CB",0,1],["#FFF8EA",-.7,.45]]){ctx.strokeStyle=c;ctx.lineCap="round";for(let i=0;i<34;i++){const u=i/34,a=-2.5+u*7.2,q=r*(1-.78*u);ctx.lineWidth=r*.52*(1-.62*u)*k;ctx.beginPath();ctx.moveTo(Math.cos(a)*q+dx,Math.sin(a)*q+dx);const a2=a+.24,q2=r*(1-.78*(u+.03));ctx.lineTo(Math.cos(a2)*q2+dx,Math.sin(a2)*q2+dx);ctx.stroke()}}
 ctx.strokeStyle="#D9BFA8";ctx.lineWidth=.8;for(let i=2;i<15;i+=2){const u=i/34,a=-2.5+u*7.2,q=r*(1-.78*u),h=r*.2;ctx.beginPath();ctx.moveTo(Math.cos(a)*(q-h),Math.sin(a)*(q-h));ctx.lineTo(Math.cos(a)*(q+h),Math.sin(a)*(q+h));ctx.stroke()}ctx.restore()};
const buzia=(s,spi,wian)=>{ctx.save();ctx.scale(s,s);
 for(const m of[-1,1]){ctx.fillStyle="#C99A9E";ell(m*19,1,9,4.2,m*.45);ctx.fillStyle="#F8C4BE";ell(m*18.5,.4,6.4,2.6,m*.45)}
 ctx.fillStyle="#D9B3A8";ell(.8,3.4,14.4,16.4);ctx.fillStyle="#FFF1DF";ell(0,2,14,16);ctx.fillStyle="#FFFAF1";ell(-2.4,-1,9.6,11);ctx.fillStyle="#FBDDD0";ell(0,11,8.4,5.8);
 ctx.fillStyle="rgba(244,150,150,.5)";ell(-9,7,3.2,2.1);ell(9,7,3.2,2.1);
 ctx.strokeStyle="#6B4668";ctx.lineCap="round";ctx.lineWidth=1.5;
 for(const m of[-1,1]){if(spi){ctx.beginPath();ctx.arc(m*6.4,1.6,3.3,.25,PI-.25);ctx.stroke();ctx.lineWidth=1;for(const q of[.5,1.57,2.6]){ctx.beginPath();ctx.moveTo(m*6.4+Math.cos(q)*3.3,1.6+Math.sin(q)*3.3);ctx.lineTo(m*6.4+Math.cos(q)*5,1.6+Math.sin(q)*5);ctx.stroke()}ctx.lineWidth=1.5}else{ctx.fillStyle="#5A3A5E";ell(m*6.2,1.6,2.3,3);ctx.fillStyle="#fff";circ(m*6.2-.7,.5,.95)}}
 ctx.fillStyle="#D98A92";ell(0,9.2,2.6,1.7);ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(-1.9,11.4,1.9,.2,PI-.3);ctx.stroke();ctx.beginPath();ctx.arc(1.9,11.4,1.9,.3,PI-.2);ctx.stroke();
 for(const [x,y,r,d] of[[-6,-13,6,1],[6,-13,6,-1],[0,-17,6.6,1]])lok(x,y,r,W.gora,d,x);
 rog(-16,-8,8.6,-1);rog(16,-8,8.6,1);
 if(wian)for(const [x,y,r,c] of[[-11,-15.5,3.2,"#fff"],[-5.6,-19,3.6,"#F7A98C"],[0,-20.6,3.9,"#fff"],[5.8,-19,3.6,"#F7A98C"],[11,-15.5,3.2,"#fff"]])kw(x,y,r*1.15,c);
 ctx.restore()};
const klab=(x,y,s,T)=>{const C=T||["#B9A6E2","#DDD2F7","#F3EDFF"];ctx.fillStyle=C[0];for(const[a,b,r]of[[-15,0,9],[0,-5,13],[15,-1,10],[25,3,6],[-24,3,6]])circ(x+a*s,y+(b+2)*s,r*s);ctx.fillStyle=C[1];for(const[a,b,r]of[[-15,0,8.4],[0,-5,12.2],[15,-1,9.2],[25,3,5.4],[-24,3,5.4]])circ(x+a*s,y+b*s,r*s);ctx.fillStyle=C[2];for(const[a,b,r]of[[-17,-3,5],[-3,-9,7.8],[13,-4,5.4]])circ(x+a*s,y+b*s,r*s)};
SKY_DECO.owca=()=>{ // spiaca olbrzymka, ~150 x 118
 ctx.fillStyle="rgba(58,40,130,.25)";ell(10,2,84,17);
 // ogonek i kopytka
 lok(74,-26,13,W.sr,1);
 const R=[];
 R.push([-34,-66,18,1],[-10,-80,20,1],[18,-82,21,1],[44,-68,19,1],[62,-46,17,2],
  [-52,-46,17,2],[-24,-54,20,1],[6,-60,22,1],[34,-52,20,2],
  [56,-24,18,3],[-46,-22,17,3],[-14,-32,20,2],[18,-34,21,2],[40,-18,18,3],[66,-12,12,3],[14,-12,17,3],[-20,-10,16,3]);
 for(const [x,y,r,k] of R){ctx.fillStyle=[W.gora,W.sr,W.dol][k-1][0];circ(x+1,y+3,r+1.5)}
 R.forEach(([x,y,r,k],i)=>lok(x,y,r,[W.gora,W.sr,W.dol][k-1],i%2?1:-1,i*1.7));
 // laczka na grzbiecie
 ctx.fillStyle="#6DB79B";for(const[x,y,r]of[[-14,-95,8],[0,-99,10],[16,-101,11],[32,-96,9],[42,-89,6]])circ(x,y,r);
 ctx.fillStyle="#97D6B7";for(const[x,y,r]of[[-15,-97,6],[-1,-102,8],[15,-104,9],[31,-99,7]])circ(x,y,r);
 for(const [x,h,c,a] of[[-8,24,"#F7B48F",-.16],[6,33,"#FFF3E2",-.04],[20,38,"#F7B48F",.05],[33,26,"#FFF3E2",.2]]){dmIn(x,-102,1,a,()=>{ctx.strokeStyle="#4F9680";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(0,-h+8);ctx.stroke();ctx.fillStyle="#5FAE93";ell(4,-h*.35,5.5,1.9,-.7);
   ctx.fillStyle=c==="#F7B48F"?"#E08F74":"#E3CDB8";ell(0,-h+3,6.4,8);ctx.fillStyle=c;ell(-2.6,-h+3,4,7.6,-.12);ell(2.8,-h+3.4,3.4,7,.14);ctx.fillStyle="rgba(255,255,255,.45)";ell(-3,-h+1.4,1.5,4.6,-.1)})}
 for(const[x,y,r]of[[-16,-101,4],[14,-104,4.2],[27,-101,3.6],[41,-92,3.6],[-3,-103,3.2]])kw(x,y,r);
 // przednie nozki pod glowa
 for(const x of[-66,-40]){ctx.fillStyle="#D9B3A8";ell(x+1,-2,13,6.4);ctx.fillStyle="#FFF1DF";ell(x,-3.4,12.4,5.8);ctx.fillStyle="#A9749A";ell(x-9,-3,4.4,4.6)}
 ctx.save();ctx.translate(-52,-29);ctx.rotate(-.1);buzia(1.42,1,1);ctx.restore();
 // oblok pod owca
 klab(66,1,.9);klab(20,5,.75);klab(-88,4,.55);
};
const mala=(W1,spi,stoi)=>()=>{ctx.fillStyle="rgba(58,40,130,.25)";ell(4,1,25,6);if(stoi)for(const x of[-10,-3,8,14]){ctx.fillStyle="#C79AA0";rr(x-2.3,-10,4.8,11,2);ctx.fill();ctx.fillStyle="#8C6088";rr(x-2.3,-2,4.8,3.4,1.4);ctx.fill()}
 ctx.save();ctx.translate(0,stoi?-6:0);const R=[[-12,-18,9],[2,-23,10.5],[15,-17,9],[-11,-7,8],[4,-10,10],[17,-7,8]];for(const[x,y,r]of R){ctx.fillStyle=W1[0];circ(x+.6,y+1.8,r+1)}R.forEach(([x,y,r],i)=>lok(x,y,r,W1,i%2?1:-1,i*2));ctx.translate(-14,-14);buzia(.72,spi,0);kw(5,-15,3.4,"#fff");kw(0,-17.5,3,"#F7A98C");ctx.restore()};
SKY_DECO.owA=mala(W.sr,0,1);SKY_DECO.owB=mala(W.dol,1,0);SKY_DECO.owC=mala(W.gora,0,1);
SKY_DECO.kleb=()=>klab(0,0,1);SKY_DECO.klebC=()=>klab(0,0,1,["#6F5DB6","#8E7AD2","#A896E2"]);
SKY_DECO.chata=()=>{ // altanka pasterska z dachem z obloku
 ctx.fillStyle="#BFAEB2";ell(1,0,56,17);ctx.fillStyle="#F6EEDF";ell(0,-3,55,16.5);ctx.fillStyle="#DFD1BC";ell(0,-6,46,13.5);ctx.fillStyle="#FFFAF0";ell(0,-9,45,13);
 const slup=(x,y,h)=>{ctx.fillStyle="#BFAEB2";rr(x-3.4,y-h,8,h,2);ctx.fill();ctx.fillStyle="#FFFAF0";rr(x-3.8,y-h,5,h,2);ctx.fill();ctx.fillStyle="#DFD1BC";ell(x,y,6.4,2.6)};
 slup(-24,-16,56);slup(24,-16,56);
 // lawka i poduszki
 ctx.fillStyle="#B96C68";rr(-23,-27,46,5,2);ctx.fill();ctx.fillStyle="#E08F74";rr(-23,-30,46,5,2);ctx.fill();ctx.fillStyle="#F7B48F";ell(-10,-33,9,4.4);ctx.fillStyle="#FFE8D3";ell(9,-33,9,4.4);
 // kosz welny
 lok(8,-15,5,W.sr);lok(15,-16,5.4,W.gora,-1);lok(12,-20,4.6,W.dol);ctx.fillStyle="#B9835F";rr(1,-13,21,11,4);ctx.fill();ctx.fillStyle="#D9A67C";rr(1,-13,14,10,4);ctx.fill();ctx.fillStyle="#F0C79B";rr(0,-14.5,23,3.4,1.7);ctx.fill();
 slup(-41,-5,68);slup(41,-5,68);
 // laska pasterska oparta o slup
 for(const[c,w]of[["#8A5F55",4],["#D9A67C",2.2]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-33,-3);ctx.lineTo(-30,-50);ctx.arc(-24.5,-50,5.5,PI,PI*2.35);ctx.stroke()}
 // dach
 ctx.fillStyle="#E08F74";ell(0,-70,54,13);ctx.fillStyle="#F7B48F";ell(0,-73,54,12.5);
 for(let i=-4;i<=4;i++){ctx.fillStyle=i%2?"#FFE8D3":"#F7B48F";ell(i*11.6,-66+Math.sqrt(1-(i/4.7)**2)*7,6.4,7)}
 const D=[[-44,-80,14],[44,-80,14],[-24,-86,18],[24,-87,18],[0,-86,20],[-14,-104,16],[14,-105,16],[0,-120,13]];
 for(const[x,y,r]of D){ctx.fillStyle="#CDBDEB";circ(x+1.4,y+3,r)}for(const[x,y,r]of D){ctx.fillStyle="#EFE8FF";circ(x,y,r)}for(const[x,y,r]of D){ctx.fillStyle="#FFFFFF";circ(x-r*.2,y-r*.24,r*.66)}
 ctx.fillStyle="#E08F74";circ(.6,-135,5);ctx.fillStyle="#F2B84B";circ(0,-136,4.4);
};
SKY_DECO.jagnie=()=>{ // oczko i jagnie
 ctx.fillStyle="#9C88C8";ell(2,3,43,14);for(let i=0;i<16;i++){const a=i/16*6.283;ctx.fillStyle=i%2?"#CFC3EE":"#E9E1FB";ell(Math.cos(a)*38,Math.sin(a)*11.5,8.4,4.8)}
 ctx.fillStyle="#A47FC4";ell(0,0,33,9.4);const G=ctx.createLinearGradient(-30,0,30,0);G.addColorStop(0,"#C3AAF0");G.addColorStop(.5,"#F6BFC4");G.addColorStop(1,"#FFD9B0");ctx.fillStyle=G;ell(0,1.2,31.5,8);
 ctx.fillStyle="rgba(255,255,255,.75)";for(const[a,b,r]of[[-14,3,3],[-9,2,3.8],[-4,3.2,3]])ell(a,b,r*1.3,r*.62);ctx.strokeStyle="#FFF6EA";ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(16,3,8,2.3,0,0,6.283);ctx.stroke();
 for(const[a,b,q]of[[5,5,1.6],[24,0,1.4],[-23,0,1.5]]){ctx.fillStyle="#fff";ctx.beginPath();for(let k=0;k<8;k++){const an=k*.785,z=k%2?q*.35:q*1.7;ctx.lineTo(a+Math.cos(an)*z,b+Math.sin(an)*z)}ctx.fill()}
 ctx.save();ctx.translate(12,-10);ctx.scale(.92,.92);mala(W.gora,0,1)();ctx.restore();kw(-36,5,3.8);kw(-30,9,3,"#F7A98C");kw(37,6,3.6);kw(41,0,2.8,"#F7A98C");
};

// ---------- wersja 2: laki, strumyk, wiecej scen, druga rodzina barw (mieta) ----------
const ST=TP_ST.hala=JSON.parse(JSON.stringify(TP_ST.lawenda));
Object.assign(ST,{near:["#C3E6D3","#AEDCC4"],road:"#79B79E",bed:["#A3D6BE","#8CC8AE"],
 fol:[["#5F5AAE","#6C68BB","#7D79C9","#9390D8"],["#3F8C86","#51A096","#69B4A6","#8BCBB9"],["#66B498","#80C8AA","#A0DABD","#C6EFD6"]],
 leaf:["#4F9F8C","#6CB79E","#92D1B4","#377C78"],stem:["#4F9680","#7DBB9C","#367668"]});
const falista=(L,k,c)=>{ctx.fillStyle=c;for(const[x,y,q]of L){circ(x,y,q*k);const n=Math.max(12,Math.round(q/3.2));for(let i=0;i<n;i++){const a=i/n*6.283;circ(x+Math.cos(a)*q*k*.95,y+Math.sin(a)*q*k*.95,q*.09+2.6)}}};
const LAKI=[
 [[40,196,84],[104,196,62],[150,160,44],[180,110,30],[0,130,80]],            // altanka -> lewy garb
 [[900,150,72],[950,110,70],[846,170,44],[960,190,50],[806,196,26]],          // zagroda -> prawy garb
 [[890,500,92],[960,440,80],[810,490,52],[950,360,48],[900,340,36]],          // sen owcy -> prawy dolny zakret
 [[24,342,42],[70,356,30],[0,370,40]],                                        // wodopoj
 [[618,248,44],[570,232,24],[664,240,24]],                                    // oczko w dolinie drogi
 [[236,386,40],[272,396,26],[196,398,24]],                                    // srodek dolny
 [[300,520,46],[366,524,40],[430,530,30],[244,530,32]],                       // dolny brzeg: drzemka
 [[620,524,40],[566,530,34],[676,528,32]],                                    // dolny brzeg: grzybki
 [[232,34,42],[186,44,30],[276,40,26]],[[740,52,46],[790,40,34],[694,40,26]], // gora: drzewko i tecza
 [[20,520,60],[80,530,46],[140,536,30]]];
const g0=tpGround;tpGround=function(){g0();if(TD.L.id!=="m3")return;ctx.save();tpRim(0,0);ctx.clip();
 // oblok: wielkie, blade zawijasy na lawendzie
 ctx.lineCap="round";for(const[x,y,r,d]of[[262,268,20,1],[455,240,24,-1],[395,372,20,1],[528,362,16,-1],[520,40,22,1],[850,300,24,-1],[210,470,0,1],[520,510,18,1]]){ctx.strokeStyle="rgba(236,228,255,.5)";ctx.lineWidth=5;ctx.beginPath();for(let i=0;i<=40;i++){const u=i/40,a=d*u*7.6,q=r*(.12+.88*u);ctx.lineTo(x+Math.cos(a)*q*1.25,y+Math.sin(a)*q*.8)}ctx.stroke()}
 for(const[k,c]of[[1.12,"#B9DFD0"],[1,"#A9DAC3"],[.74,"#BCE6D0"]])for(const L of LAKI)falista(L,k,c);
 // strumyk z rozlewiska kaskady do brzegu
 const st=(w,c,o)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(146,266+o);ctx.bezierCurveTo(100,262+o,96,300+o,56,298+o);ctx.bezierCurveTo(20,296+o,10,316+o,-90,312+o);ctx.stroke()};
 st(31,"#7FBFA6",1);st(25,"#2F9FA8",0);st(21,"#55C4C4",1.5);st(9,"#86DDD6",2.5);
 // jasne smugi pradu, jak wstazki
 for(const[o,a,b]of[[-5,.12,.3],[4,.3,.48],[-3,.5,.62],[6,.02,.16]]){ctx.strokeStyle="#D3F7EF";ctx.lineWidth=1.8;ctx.beginPath();const B=(u,p)=>{const v=1-u;return v*v*v*p[0]+3*v*v*u*p[1]+3*v*u*u*p[2]+u*u*u*p[3]};const L=[];for(let i=0;i<=20;i++){const u=i/20;L.push(u<.6?[B(u/.6,[146,100,96,56]),B(u/.6,[266,262,300,298])]:[B((u-.6)/.4,[56,20,10,-90]),B((u-.6)/.4,[298,296,316,312])])}for(let i=0;i<=20;i++)if(i/20>=a&&i/20<=b+.05)ctx.lineTo(L[i][0],L[i][1]+o);ctx.stroke()}
 ctx.restore();
 ctx.save();tpRim(0,0);ctx.clip();for(const[x,y,w,h]of[[122,248,6,4],[104,280,7,5],[90,266,5,3.4],[64,315,7,4.6],[40,283,7,4.6],[22,316,5,3.4],[52,281,4,3]])dmPebble(x,y,w,h);ctx.restore()};
const TK=[["#F29A8E","#FBC0B4"],["#F9BE93","#FDDBBE"],["#F6DD94","#FDF0C4"],["#93D6B6","#C6EFD9"],["#83BDF0","#BFDFFA"],["#AD99E6","#D6C9F7"]];
const k0=tpKaskada;tpKaskada=function(S){if(TD.L.id!=="m3")return k0(S);
 const run=S.filter(q=>q.k==="b"&&q.y>TP.kask[0]&&q.y<TP.kask[1]),n=run.length-1,[,,px,py]=TP.kask,W=25,bw=2*W/6;
 ctx.fillStyle="#7FBFA6";ell(px,py,35,23);ell(px+16,py+6,27,20);
 ctx.fillStyle="#2F9FA8";ell(px,py,28,17);ell(px+18,py+6,24,14);ctx.fillStyle="#55C4C4";ell(px,py+2,26,14.5);ell(px+18,py+7,22,12);
 // barwy teczy rozplywaja sie w rozlewisku
 ctx.save();ctx.beginPath();ctx.ellipse(px,py+2,26,14.5,0,0,6.283);ctx.ellipse(px+18,py+7,22,12,0,0,6.283);ctx.clip();TK.forEach(([a,b],i)=>{ctx.strokeStyle=b;ctx.globalAlpha=.8;ctx.lineWidth=2.6;ctx.beginPath();ctx.ellipse(px+22,py+4,46-i*6.4,22-i*3,0,1.7,4.5);ctx.stroke()});ctx.restore();
 // wstegi: poziomy wody jasne, scianki stopni w pelnej barwie
 const at=i=>run[Math.max(0,Math.min(n,Math.round(i)))];
 TK.forEach(([c,l],b)=>{ctx.fillStyle=l;ctx.beginPath();for(let i=0;i<=n;i++)ctx.lineTo(run[i].x-W+b*bw-.3,run[i].y);for(let i=n;i>=0;i--)ctx.lineTo(run[i].x-W+(b+1)*bw+.3,run[i].y);ctx.fill()});
 for(const[u,h]of TP_STOP){const q=at(n*u);TK.forEach(([c,l],b)=>{const x=q.x-W+b*bw,d=3*Math.sin((b+.5)/6*PI);ctx.fillStyle=c;rr(x-.2,q.y+d-1,bw+.4,h+3,1.5);ctx.fill();ctx.fillStyle=l;rr(x+1.4,q.y+d+1,2.2,h*(.55+.3*(b%2)),1);ctx.fill()});
  ozLinia("#FFFFFF",2,()=>{ctx.moveTo(q.x-W+1,q.y);ctx.quadraticCurveTo(q.x,q.y+5,q.x+W-1,q.y)});
  for(const[c,d]of[["#DCD3F6",2],["#FFFFFF",0]]){ctx.fillStyle=c;for(const[a,b,r]of[[-21,0,3.4],[-14,1.8,4.4],[-7,2.8,3.4],[0,3.2,4.6],[7,2.8,3.6],[14,1.8,4.4],[21,0,3.4]])circ(q.x+a,q.y+h+b+d,r*.86)}
  // zamiast skalek: obloczki po bokach
  for(const m of[-1,1])klab(q.x+m*(W+6),q.y+h*.7,.42,["#B9A6E2","#E6DDFB","#FFFFFF"])}
 for(const[a,b,q]of[[-29,2,5],[-22,12,4],[-14,-13,4]]){dmPebble(px+a,py+b,q,q*.78)}
 for(const[x,y,q,f]of[[px-10,py+1,6.4,1],[px+3,py+10,4.8,0]]){ctx.fillStyle="#3F9A86";ell(x,y+1,q,q*.62);ctx.fillStyle="#7CC6A2";ell(x,y,q*.9,q*.55);if(f)kw(x+1,y-2,3.2)}
 tpProg({x:run[0].x,y:run[0].y-3,ang:PI/2},TP_KOST.woda);tpProg({x:run[n].x,y:run[n].y+6,ang:PI/2},TP_KOST.woda)};
tpKaskadaDyn=()=>{};
// kladka nad strumykiem
SKY_DECO.kladka=()=>{ctx.fillStyle="rgba(24,84,92,.28)";ell(5,3,14,22);for(let i=0;i<9;i++){const y=-21+i*5,b=-5*Math.sin((i+.5)/9*PI);ctx.fillStyle="#A9786A";rr(-13,y+b+1.6,26,5,1.6);ctx.fill();ctx.fillStyle=i%2?"#F0C79B":"#F8D8B4";rr(-13,y+b,26,4.4,1.6);ctx.fill()}
 for(const m of[-1,1]){for(const[c,w,d]of[["#BFAEB2",3.4,1],["#FFFAF0",2.4,0]])ozLinia(c,w,()=>{ctx.moveTo(m*13+d,-31);ctx.quadraticCurveTo(m*13+d,-40,m*13+d,-24);ctx.moveTo(m*13+d,-30);ctx.quadraticCurveTo(m*14+d,-18,m*13+d,9)});for(const y of[-21,20]){ctx.fillStyle="#BFAEB2";rr(m*13-1.6,y-12,4.6,14,2);ctx.fill();ctx.fillStyle="#FFFAF0";rr(m*13-2.2,y-12,3.6,14,1.8);ctx.fill()}}};
DM_SH.kladka=.01;
const grz=(x,y,s,C)=>{ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle="rgba(24,84,92,.2)";ell(4,1,15,4);ctx.fillStyle="#DDC6B8";rr(-5,-26,11,27,5);ctx.fill();ctx.fillStyle="#FFF6E8";rr(-5.4,-26,7.6,26.6,3.8);ctx.fill();ctx.fillStyle=C[3];ell(0,-26,17,5.4);ctx.fillStyle="#FFF1E2";ell(0,-26.8,13,3.4);
 const P=[[-14,-32,7.6],[14,-32,7.6],[-7,-38,10],[7,-38,10],[0,-34,11]];for(const[a,b,r]of P){ctx.fillStyle=C[0];circ(a+.6,b+1.6,r)}for(const[a,b,r]of P){ctx.fillStyle=C[1];circ(a,b,r)}for(const[a,b,r]of P){ctx.fillStyle=C[2];circ(a-r*.2,b-r*.26,r*.6)}
 ctx.fillStyle="#fff";for(const[a,b,r]of[[-9,-37,2.6],[3,-42,3],[10,-34,2.2],[-2,-32,2]])ell(a,b,r,r*.85);ctx.restore()};
const BRZ=["#E08F74","#F7B48F","#FDD0B0","#C9786A"],BLE=["#6FA6DE","#94C4F2","#BFDEFA","#5A8CC8"];
SKY_DECO.grzybki=()=>{grz(-20,-3,.78,BLE);grz(20,-2,.66,BRZ);grz(1,1,1.25,BRZ);kw(-32,3,3.2);kw(33,3,3,"#94C4F2");kw(12,6,2.8)};
SKY_DECO.grzybM=()=>{grz(-7,0,.8,BLE);grz(9,2,.55,BRZ);kw(-19,3,2.8,"#F7B48F")};
SKY_DECO.tecza=()=>{ctx.lineCap="butt";["#F29A8E","#F9BE93","#FBE3A6","#A9DDBF","#93C6F2","#B9A6EC"].forEach((c,i)=>{ctx.strokeStyle=c;ctx.lineWidth=5.4;ctx.beginPath();ctx.ellipse(0,0,50-i*5,52-i*5,0,PI,2*PI);ctx.stroke()});ctx.strokeStyle="rgba(255,255,255,.45)";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,51,53,0,PI*1.06,PI*1.55);ctx.stroke();const B=["#CDBDEB","#F1EAFF","#FFFFFF"];klab(-37,0,.78,B);klab(38,1,.88,B)};
SKY_DECO.drzewko=()=>{ctx.fillStyle="#84658F";ctx.beginPath();ctx.moveTo(-6,1);ctx.quadraticCurveTo(-2,-14,-5,-36);ctx.lineTo(6,-36);ctx.quadraticCurveTo(3,-14,8,1);ctx.fill();ctx.fillStyle="#A586AE";ctx.beginPath();ctx.moveTo(-6,1);ctx.quadraticCurveTo(-2,-14,-5,-36);ctx.lineTo(0,-36);ctx.quadraticCurveTo(-1,-14,0,1);ctx.fill();
 [[-19,-44,14],[19,-43,14],[0,-42,15],[-12,-60,15],[13,-60,15],[0,-74,13]].forEach(([x,y,r],i)=>lok(x,y,r,["#4FA08F","#7CC6AB","#A6DFC3","#5CAE98"],i%2?1:-1,i*2));for(const[x,y,c]of[[-22,-50,"#fff"],[8,-68,"#F7B48F"],[22,-40,"#fff"],[-6,-54,"#F7B48F"],[-2,-36,"#fff"],[16,-56,"#fff"]])kw(x,y,3.3,c)};
SKY_DECO.dzwonki=()=>{for(const[x,h,a]of[[-9,20,-.22],[-3,27,-.06],[4,24,.1],[10,17,.28]])dmIn(x,0,1,a,()=>{ctx.strokeStyle="#4F9680";ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.stroke();for(let i=0;i<4;i++){const q=5-i*.8,y=-h*.42-i*h*.17,m=i%2?1:-1;ctx.fillStyle="#6FA6DE";ell(m*2.4+.4,y+.7,q*.72,q*.7);ctx.fillStyle="#A6D0F6";ell(m*2.4,y,q*.6,q*.6)}});for(const a of[-2.6,-2,-1.1,-.5])tpLeaf(a,13,3.2,"#4F9F8C","#7DC4A8",0)};
SKY_DECO.owD=mala(W.sr,1,0);SKY_DECO.owE=mala(W.dol,0,1);SKY_DECO.owR=()=>{ctx.scale(-1,1);mala(W.gora,1,0)()};
Object.assign(DM_SH,{grzybki:.01,grzybM:.01,tecza:.01,drzewko:20,dzwonki:9,owD:.01,owE:.01,owR:.01});
Object.assign(DM_SH,{owca:.01,owA:.01,owB:.01,owC:.01,kleb:14,klebC:16,chata:44,jagnie:.01});
const TP3={rim:[[-70,330],[-70,200],[-20,92],[10,40],[56,16],[150,14],[290,4],[430,10],[580,6],[720,16],[830,8],[930,16],[986,40],[1012,100],[1032,210],[1026,330],[1010,400],[1014,470],[966,530],[840,538],[690,532],[540,542],[400,536],[240,546],[100,542],[-70,552]],
 kask:[203,272,146,262],zycie:[["motyl",690,226,16,9,0],["motyl",300,110,18,9,2]],kryte:[0,100,960,505],w:42,
 bed:[[[0,30,84],[60,10,62],[130,0,40],[-4,120,74],[40,180,50]],[[968,30,84],[900,10,60],[840,10,36],[980,130,66],[950,190,46]],[[-10,510,60],[70,535,50],[160,545,40],[250,550,34]],[[985,520,96],[900,530,80],[815,535,64],[740,548,40]],[[610,262,34]]],
 big:[
  // 1. altanka pasterska
  ["krz",0,60,1.6,0],["krz",60,36,1.3,0],["krz",0,130,1.4,0],["krz",120,30,.9,1],["krz",16,176,1.1,1],["chata",86,196,1.04],["krz",12,214,1,2],["ozPiwonie",40,220,.95,0],["krz",176,112,.7,2],["grzybM",166,132,.8],["dzwonki",150,206,.95],["kleb",124,214,.55],
  // gora: drzewko nad lewym garbem, tecza nad prawym
  ["krz",196,42,.7,1],["drzewko",232,72,.9],["owD",274,80,.72],["dzwonki",206,72,.75],
  ["krz",700,42,.65,2],["tecza",744,84,.98],["krz",806,40,.85,1],["dzwonki",690,92,.7],
  // 2. zagroda
  ["krz",958,50,1.7,0],["krz",896,30,1.2,0],["krz",966,120,1.4,0],["krz",842,72,.7,1],["owC",926,120,1.05],["owA",862,126,1.12],["owB",900,174,1.15],["ozPlotek",886,196,1,5],["krz",958,212,.95,2],["ozPiwonie",820,204,.9,1],["dzwonki",944,222,.8],
  // 3. spiaca olbrzymka; drzewko za nia
  ["krz",966,330,1.2,0],["drzewko",916,352,1.08],["krz",962,392,1.5,0],["krz",884,360,.75,1],["krz",962,460,1.5,1],["owca",866,506,1.08],["ozPiwonie",944,530,1.15,1],["krz",782,536,.8,2],["dzwonki",770,520,.8],
  // 4. wodopoj przy strumyku
  ["kladka",42,302,.9],["krz",2,350,.8,1],["owE",58,358,.92],["dzwonki",18,374,.85],["grzybM",96,336,.8],
  // 5. srodek: jagnie w dolinie drogi, para na dole
  ["jagnie",614,260,.92],["krz",574,240,.5,2],["dzwonki",660,256,.7],
  ["krz",206,392,.65,1],["owD",240,400,.95],["ozPiwonie",272,404,.62,1],
  // dolny brzeg: drzemka przy plotku i grzybki
  ["krz",4,520,1.3,0],["krz",58,534,1,1],["ozPiwonie",112,536,1,0],["krz",160,538,.6,2],
  ["krz",244,520,.75,1],["owR",282,524,1],["owB",362,526,.92],["ozPlotek",322,538,.9,5],["krz",410,536,.7,2],["dzwonki",438,532,.8],
  ["krz",566,532,.75,1],["grzybki",614,530,.92],["krz",668,536,.7,2],["ozPiwonie",706,538,.7,0],
  ["ozLatarnia",84,400,.92],["ozLatarnia",84,500,.92],["ozLatarnia",452,276,.8],
 ],
 small:[[446,44,9,1],[506,404,7,1],[474,520,7,1],[808,340,9,1],[318,262,7,1]],stones:[[214,512,.8]]};
window.M3=Object.assign({},TD_LEVELS[0],{id:"m3",name:"Obłoczna hala",A,gate:[30,445],base:[494,304],mouse:[540,308],boss:"boss",
 pads:[[480,158],[688,232],[276,226],[626,84],[334,84],[416,250],[330,374],[450,374],skyLoopHole([584,445],[1,0],44,42,1),[826,262],[140,374]],
 sky:{top:1,deco:[],tp:TP3,styl:"hala",pal:{},isles:[],small:[]}});
TD_LEVELS[0]=M3;
})();
