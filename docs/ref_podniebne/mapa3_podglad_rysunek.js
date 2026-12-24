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
 ctx.fillStyle="#8B78CC";for(const[x,y,r]of[[-14,-95,8],[0,-99,10],[16,-101,11],[32,-96,9],[42,-89,6]])circ(x,y,r);
 ctx.fillStyle="#A28FDE";for(const[x,y,r]of[[-15,-97,6],[-1,-102,8],[15,-104,9],[31,-99,7]])circ(x,y,r);
 for(const [x,h,c,a] of[[-8,24,"#F7B48F",-.16],[6,33,"#FFF3E2",-.04],[20,38,"#F7B48F",.05],[33,26,"#FFF3E2",.2]]){dmIn(x,-102,1,a,()=>{ctx.strokeStyle="#6C62B4";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(0,-h+8);ctx.stroke();ctx.fillStyle="#7E6DCB";ell(4,-h*.35,5.5,1.9,-.7);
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
 ctx.fillStyle="#5597DD";ell(0,0,33,9.4);ctx.fillStyle="#7DBBF2";ell(0,1.2,31.5,8);ctx.strokeStyle="#D8EEFF";ctx.lineWidth=1.1;for(const[x,y,q]of[[-8,2,8],[14,3,5]]){ctx.beginPath();ctx.ellipse(x,y,q,q*.28,0,0,6.283);ctx.stroke()}
 ctx.save();ctx.translate(12,-10);ctx.scale(.92,.92);mala(W.gora,0,1)();ctx.restore();kw(-36,5,3.8);kw(-30,9,3,"#F7A98C");kw(37,6,3.6);kw(41,0,2.8,"#F7A98C");
};
Object.assign(DM_SH,{owca:.01,owA:.01,owB:.01,owC:.01,kleb:14,klebC:16,chata:44,jagnie:.01});
const TP3={rim:[[-70,330],[-70,200],[-20,92],[10,40],[56,16],[150,14],[290,4],[430,10],[580,6],[720,16],[830,8],[930,16],[986,40],[1012,100],[1032,210],[1026,330],[1010,400],[1014,470],[966,530],[840,538],[690,532],[540,542],[400,536],[240,546],[100,542],[-70,552]],
 kask:[203,272,146,262],zycie:[["motyl",690,226,16,9,0],["motyl",300,110,18,9,2]],kryte:[0,100,960,505],w:42,
 bed:[[[0,30,84],[60,10,62],[130,0,40],[-4,120,74],[40,180,50]],[[968,30,84],[900,10,60],[840,10,36],[980,130,66],[950,190,46]],[[-10,510,60],[70,535,50],[160,545,40],[250,550,34]],[[985,520,96],[900,530,80],[815,535,64],[740,548,40]],[[610,262,34]]],
 big:[
  ["krz",0,60,1.6,0],["krz",62,36,1.3,0],["krz",124,24,.85,1],["krz",0,130,1.4,1],["klebC",150,50,.8],["chata",84,196,1.02],["krz",10,204,1,2],["kleb",132,204,.62],["ozPiwonie",36,212,.95,0],
  ["krz",958,50,1.7,0],["krz",896,30,1.2,0],["krz",840,24,.8,1],["krz",966,120,1.4,0],["owC",930,112,1],["owA",868,120,1.1],["owB",902,168,1.12],["ozPlotek",888,190,1,5],["krz",958,206,.9,2],["ozPiwonie",826,194,.85,1],
  ["krz",966,400,1.5,0],["krz",958,460,1.6,0],["krz",806,470,.8,1],["owca",864,506,1.02],["ozPiwonie",940,528,1.15,1],["krz",770,534,.7,2],["krz",716,538,.5,2],
  ["krz",4,520,1.3,0],["krz",58,534,1,1],["ozPiwonie",112,536,1,0],["krz",164,538,.6,2],["krz",236,540,.95,1],["krz",270,543,.55,2],
  ["jagnie",616,262,.9],
  ["ozLatarnia",84,400,.92],["ozLatarnia",84,500,.92],["ozLatarnia",452,276,.8],
 ],
 small:[[432,40,11,1],[700,60,9,-1],[250,384,9,1],[420,518,11,1],[560,516,9,-1],[820,330,9,1],[290,262,5,1]],stones:[[350,512,.9],[140,330,.8]]};
window.M3=Object.assign({},TD_LEVELS[0],{id:"m3",name:"Obłoczna hala",A,gate:[30,445],base:[494,304],mouse:[540,308],boss:"boss",
 pads:[[480,158],[688,232],[276,226],[626,84],[334,84],[416,250],[330,374],[450,374],skyLoopHole([584,445],[1,0],44,42,1),[826,262],[140,374]],
 sky:{top:1,deco:[],tp:TP3,styl:"lawenda",pal:{},isles:[],small:[]}});
TD_LEVELS[0]=M3;
})();
