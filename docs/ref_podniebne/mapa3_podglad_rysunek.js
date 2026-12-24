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
 ctx.fillStyle="#A793E0";for(const[x,y,r]of[[-15,-97,6],[-1,-102,8],[15,-104,9],[31,-99,7]])circ(x,y,r);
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
// klebek wloczki jako kopula: pasma nitek w kilku kierunkach; C=[cien,srodek,jasny,najjasniejszy]
const wlocz=(x,y,rx,ry,br,C)=>{ctx.save();const ks=()=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,PI,2*PI);ctx.ellipse(x,y,rx,br,0,0,PI);ctx.closePath()};
 ks();ctx.fillStyle=C[1];ctx.fill();ks();ctx.clip();
 const pas=(cx,cy,a,n,w,len,b,c,cl)=>{ctx.save();ctx.translate(x+cx*rx,y+cy*ry);ctx.rotate(a);for(let k=0;k<n;k++){const o=(k-(n-1)/2)*w;for(const[q,l,d]of[[C[0],w*1.08,.7],[c,w*.78,0],[cl,w*.26,-w*.17]]){ctx.strokeStyle=q;ctx.lineWidth=l;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-len,o+b+d);ctx.quadraticCurveTo(0,o-b+d,len,o+b+d);ctx.stroke()}}ctx.restore()};
 pas(0,-.1,.12,12,rx*.12,rx*1.3,rx*.2,C[1],C[2]);
 pas(.45,-.45,1.02,6,rx*.115,rx*.85,rx*.16,C[1],C[2]);
 pas(-.42,-.42,-.86,7,rx*.115,rx*.8,rx*.17,C[2],C[3]);
 pas(.06,-.72,.2,4,rx*.11,rx*.62,rx*.13,C[2],C[3]);
 const g=ctx.createLinearGradient(x-rx,0,x+rx,0);g.addColorStop(0,"rgba(255,250,236,.22)");g.addColorStop(.5,"rgba(255,255,255,0)");g.addColorStop(1,"rgba(130,60,96,.3)");ctx.fillStyle=g;ctx.fillRect(x-rx,y-ry,2*rx,ry+br+2);ctx.restore()};
const mur=(x,y,rx,ry,h)=>{ctx.save();ctx.beginPath();ctx.moveTo(x-rx,y-h);ctx.lineTo(x-rx,y);ctx.ellipse(x,y,rx,ry,0,PI,0,true);ctx.lineTo(x+rx,y-h);ctx.closePath();const g=ctx.createLinearGradient(x-rx,0,x+rx,0);g.addColorStop(0,"#FFFAF0");g.addColorStop(.55,"#F6EBDA");g.addColorStop(.85,"#DFCDBE");g.addColorStop(1,"#C9B3B2");ctx.fillStyle=g;ctx.fill();ctx.clip();
 // pojedyncze kamienie w murze
 for(const[a,b,w]of[[-.78,.2,.2],[-.5,.62,.24],[-.86,.8,.16],[.5,.2,.22],[.78,.5,.18],[.56,.82,.24],[-.3,.12,.2]]){const X=x+a*rx,Y=y+ry*Math.sqrt(1-a*a)*.9-(1-b)*h;ctx.fillStyle="rgba(165,135,140,.34)";rr(X-w*rx/2,Y-2.4,w*rx,5,2);ctx.fill();ctx.fillStyle="#FFF9EF";rr(X-w*rx/2,Y-3.2,w*rx-.6,4.4,2);ctx.fill()}
 ctx.fillStyle="rgba(110,70,120,.26)";ctx.beginPath();ctx.ellipse(x,y-h+2,rx,ry+5,0,0,2*PI);ctx.fill();ctx.restore()};
const okno=(x,y,r)=>{ctx.fillStyle="#B98A84";circ(x+.8,y+1.2,r+2.6);ctx.fillStyle="#FFFAF0";circ(x,y,r+2.4);ctx.fillStyle="#6D86CC";circ(x,y,r);ctx.fillStyle="#FFE3A3";circ(x,y+.6,r*.86);ctx.fillStyle="#FFF3CF";circ(x-r*.25,y-r*.2,r*.45);ctx.fillStyle="#FFFAF0";ctx.fillRect(x-.8,y-r,1.6,2*r);ctx.fillRect(x-r,y-.8,2*r,1.6)};
const KOR=["#C96F66","#EC9A80","#F8BC9C","#FFDCC2"],LIL=["#8E6FB8","#B79BDD","#D2BFF0","#EADFFB"];
const brzeg=(x,y,rx,br,n,r,C)=>{for(let i=0;i<=n;i++){const a=PI-PI*i/n,X=x+Math.cos(a)*rx,Y=y+Math.sin(a)*br;ctx.fillStyle="#CDB4B4";circ(X+.5,Y+1.6,r);ctx.fillStyle=i%2?C:"#FFFAF0";circ(X,Y,r);ctx.fillStyle="rgba(255,255,255,.55)";circ(X-r*.28,Y-r*.3,r*.42)}};
SKY_DECO.chata=()=>{ // Domek z welny
 // podest: dwa stopnie
 for(const[a,b,rx,ry]of[["#BFAEB2",3,63,17],["#EFE3D2",0,62,16.4],["#CBB9B4",-2.6,54,14],["#FFFAF0",-5.4,53.4,13.4]]){ctx.fillStyle=a;ell(2,b,rx,ry)}
 // przybudowka z tylu po prawej
 mur(38,-12,18,5.5,30);okno(42,-25,4.6);wlocz(38,-42,24,24,7,LIL);brzeg(38,-41,23.4,7,9,3,"#B79BDD");ctx.fillStyle="#FFFAF0";circ(38,-67,4.4);ctx.fillStyle="#E6DDFB";circ(39,-66,2.6);
 // komin
 ctx.fillStyle="#CBB3B0";rr(-32,-122,13,44,2);ctx.fill();ctx.fillStyle="#FFF6E8";rr(-32,-122,8.4,44,2);ctx.fill();for(const y of[-112,-103,-95]){ctx.fillStyle="#DCC8BC";ctx.fillRect(-31,y,6,1.4)}ctx.fillStyle="#C96F66";rr(-34.4,-126,18,6,2.4);ctx.fill();ctx.fillStyle="#F8BC9C";rr(-34.4,-126,12,4.4,2);ctx.fill();
 klab(-28,-134,.42,["#CDBDEB","#F1EAFF","#FFFFFF"]);klab(-17,-146,.27,["#CDBDEB","#F1EAFF","#FFFFFF"]);
 // sciany
 mur(-8,-10,37,10.5,46);
 // drzwi: zaokraglone, z desek, na progu
 ctx.fillStyle="#CBB9B4";ell(-7,3,17,5);ctx.fillStyle="#FFFAF0";ell(-8,1.4,16.4,4.6);
 const dr=(w,h,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-8-w,0);ctx.lineTo(-8-w,-h+w);ctx.arc(-8,-h+w,w,PI,0);ctx.lineTo(-8+w,0);ctx.ellipse(-8,0,w,1.8,0,0,PI);ctx.fill()};
 dr(14,40,"#B98A84");dr(13.4,39.4,"#FFFAF0");dr(10.4,36,"#7D4C6C");dr(9.6,35.4,"#B96C78");ctx.fillStyle="#D08A8C";rr(-17,-26,4.6,26,1);ctx.fill();rr(-10.6,-34,4.4,35,1);ctx.fill();rr(-4.4,-31,3.6,31,1);ctx.fill();
 ctx.fillStyle="#FFFAF0";circ(-8,-25,4.6);ctx.fillStyle="#FFE3A3";circ(-8,-25,3.4);ctx.fillStyle="#F2B84B";circ(-1.6,-14,1.5);
 // okna i skrzynki z kwiatami
 okno(-32,-30,5.4);okno(17,-30,5.4);for(const x of[-32,17]){ctx.fillStyle="#A65F64";rr(x-8,-21,16.6,5,2);ctx.fill();ctx.fillStyle="#D98A7C";rr(x-8,-21.6,15,4,2);ctx.fill();kw(x-5,-23,2.8,"#94C4F2");kw(x,-24,3,"#fff");kw(x+5,-23,2.8,"#94C4F2")}
 // druty wbite w klebek (za kopula)
 for(const[x0,y0,x1,y1,c,d]of[[10,-88,38,-132,"#94C4F2","#5F94D0"],[-4,-92,8,-142,"#FBE0A0","#E3AE55"]]){ozLinia("#C7A9A6",4.4,()=>{ctx.moveTo(x0+1,y0+1);ctx.lineTo(x1+1,y1+1)});ozLinia("#FFF6E8",3,()=>{ctx.moveTo(x0,y0);ctx.lineTo(x1,y1)});ctx.fillStyle=d;circ(x1+.7,y1+.8,5);ctx.fillStyle=c;circ(x1,y1,4.6);ctx.fillStyle="rgba(255,255,255,.6)";circ(x1-1.4,y1-1.6,1.6)}
 // dach: wielki klebek z dzierganym brzegiem
 wlocz(-8,-57,49,53,13,KOR);brzeg(-8,-55,48,13,17,3.9,"#F8BC9C");
 // luzna nitka i klebki przy progu
 for(const[c,w,o]of[["#C96F66",3.2,.8],["#F8BC9C",2,0]])ozLinia(c,w,()=>{ctx.moveTo(-54+o,-54);ctx.bezierCurveTo(-60+o,-34,-46+o,-22,-52+o,-6+o);ctx.bezierCurveTo(-56,3+o,-46,7+o,-38,3+o)});
 const kl=(x,y,r,C)=>{ctx.fillStyle="rgba(58,40,130,.25)";ell(x+2,y+r*.9,r*1.1,r*.35);ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=C[1];ctx.fill();ctx.clip();for(const[a,n,o]of[[.5,7,0],[-.8,4,-.35]]){ctx.save();ctx.translate(x,y);ctx.rotate(a);for(let k=0;k<n;k++){const v=(k-(n-1)/2)*r*.3+o*r;ozLinia(C[0],r*.3,()=>{ctx.moveTo(-r,v+2);ctx.quadraticCurveTo(0,v-2,r,v+2)});ozLinia(o?C[3]:C[2],r*.19,()=>{ctx.moveTo(-r,v+2);ctx.quadraticCurveTo(0,v-2,r,v+2)})}ctx.restore()}ctx.restore()};
 kl(-34,0,8.4,KOR);kl(34,1,7.4,["#5F94D0","#94C4F2","#BFDEFA","#E1F0FD"]);kl(45,4,5.4,LIL);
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
const falista=(L,k,c)=>{ctx.fillStyle=c;for(const[x,y,q]of L){circ(x,y,q*k);const n=Math.max(12,Math.round(q/3.2));for(let i=0;i<n;i++){const a=i/n*6.283;circ(x+Math.cos(a)*q*k*.95,y+Math.sin(a)*q*k*.95,q*.09+2.6)}}};
const LAKI=[
 [[40,196,84],[104,196,62],[150,160,44],[180,110,30],[0,130,80]],            // altanka -> lewy garb
 [[900,150,72],[950,110,70],[846,170,44],[960,190,50],[806,196,26]],          // zagroda -> prawy garb
 [[890,500,92],[960,440,80],[810,490,52],[950,360,48],[900,340,36]],          // sen owcy -> prawy dolny zakret
 [[24,342,42],[70,356,30],[0,370,40]],                                        // wodopoj
 [[618,248,44],[570,232,24],[664,240,24]],                                    // oczko w dolinie drogi
 [[240,392,36],[266,398,24],[210,398,24]],                                    // srodek dolny
 [[300,520,46],[366,524,40],[430,530,30],[244,530,32]],                       // dolny brzeg: drzemka
 [[620,524,40],[566,530,34],[676,528,32]],                                    // dolny brzeg: grzybki
 [[232,34,42],[186,44,30],[276,40,26]],[[740,52,46],[790,40,34],[694,40,26]], // gora: drzewko i tecza
 [[20,520,60],[80,530,46],[140,536,30]]];
const g0=tpGround;tpGround=function(){g0();if(TD.L.id!=="m3")return;ctx.save();tpRim(0,0);ctx.clip();
 // oblok: wielkie, blade zawijasy na lawendzie
 ctx.lineCap="round";for(const[x,y,r,d]of[[395,372,20,1],[520,40,22,1],[850,300,24,-1]]){ctx.strokeStyle="rgba(236,228,255,.5)";ctx.lineWidth=5;ctx.beginPath();for(let i=0;i<=40;i++){const u=i/40,a=d*u*7.6,q=r*(.12+.88*u);ctx.lineTo(x+Math.cos(a)*q*1.25,y+Math.sin(a)*q*.8)}ctx.stroke()}
 for(const[k,c]of[[1,"#B3A2E4"]])for(const L of LAKI)falista(L,k,c);
 // strumyk z rozlewiska kaskady do brzegu
 const st=(w,c,o)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(146,266+o);ctx.bezierCurveTo(100,262+o,96,300+o,56,298+o);ctx.bezierCurveTo(20,296+o,10,316+o,-90,312+o);ctx.stroke()};
 st(31,"#907DCF",1);st(25,"#3C95CC",0);st(21,"#69C6EA",1.5);st(9,"#A2E1F5",2.5);
 // jasne smugi pradu, jak wstazki
 for(const[o,a,b]of[[-5,.12,.3],[4,.3,.48],[-3,.5,.62],[6,.02,.16]]){ctx.strokeStyle="#E2F8FF";ctx.lineWidth=1.8;ctx.beginPath();const B=(u,p)=>{const v=1-u;return v*v*v*p[0]+3*v*v*u*p[1]+3*v*u*u*p[2]+u*u*u*p[3]};const L=[];for(let i=0;i<=20;i++){const u=i/20;L.push(u<.6?[B(u/.6,[146,100,96,56]),B(u/.6,[266,262,300,298])]:[B((u-.6)/.4,[56,20,10,-90]),B((u-.6)/.4,[298,296,316,312])])}for(let i=0;i<=20;i++)if(i/20>=a&&i/20<=b+.05)ctx.lineTo(L[i][0],L[i][1]+o);ctx.stroke()}
 ctx.restore();
 ctx.save();tpRim(0,0);ctx.clip();for(const[x,y,w,h]of[[122,248,6,4],[104,280,7,5],[90,266,5,3.4],[64,315,7,4.6],[40,283,7,4.6],[22,316,5,3.4],[52,281,4,3]])dmPebble(x,y,w,h);ctx.restore()};
const TK=[["#3E98CF","#7FD0EE"],["#58B4E0","#A2E1F5"],["#4AA6D8","#86D4F0"],["#6CC4E8","#B8EAF8"],["#4AA6D8","#8AD6F1"],["#58B4E0","#9ADDF4"],["#3A92CA","#78CBEC"]];
const k0=tpKaskada;tpKaskada=function(S){if(TD.L.id!=="m3")return k0(S);
 const run=S.filter(q=>q.k==="b"&&q.y>TP.kask[0]&&q.y<TP.kask[1]),n=run.length-1,[,,px,py]=TP.kask,W=25,bw=2*W/7;
 ctx.fillStyle="#907DCF";ell(px,py,35,23);ell(px+16,py+6,27,20);
 ctx.fillStyle="#3C95CC";ell(px,py,28,17);ell(px+18,py+6,24,14);ctx.fillStyle="#69C6EA";ell(px,py+2,26,14.5);ell(px+18,py+7,22,12);
 // ujscie: woda z ostatniego stopnia skreca w lewo do rozlewiska i dalej w strumyk
 const uj=(c,e)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(196+e,232);ctx.lineTo(px-8,py-16-e);ctx.lineTo(px-10,py+16+e);ctx.quadraticCurveTo(186,py+22+e,206+e,py+8);ctx.closePath();ctx.fill()};
 uj("#3C95CC",0);uj("#69C6EA",-2);
 ctx.fillStyle="#A2E1F5";ctx.beginPath();ctx.moveTo(182,py-4);ctx.bezierCurveTo(162,py+9,150,py+11,118,py+7);ctx.bezierCurveTo(146,py+2,160,py-1,178,py-13);ctx.fill();
 for(const[a,b,c,d]of[[172,-10,140,-7],[176,9,150,13],[150,2,122,2]])ozLinia("#E2F8FF",1.8,()=>{ctx.moveTo(a,py+b);ctx.quadraticCurveTo((a+c)/2,(py+(b+d)/2)+3,c,py+d)});
 // wstegi: poziomy wody jasne, scianki stopni w pelnej barwie
 const at=i=>run[Math.max(0,Math.min(n,Math.round(i)))];
 TK.forEach(([c,l],b)=>{ctx.fillStyle=l;ctx.beginPath();for(let i=0;i<=n;i++)ctx.lineTo(run[i].x-W+b*bw-.3,run[i].y);for(let i=n;i>=0;i--)ctx.lineTo(run[i].x-W+(b+1)*bw+.3,run[i].y);ctx.fill()});
 for(const[u,h]of TP_STOP){const q=at(n*u);TK.forEach(([c,l],b)=>{const x=q.x-W+b*bw,d=3*Math.sin((b+.5)/7*PI);ctx.fillStyle=c;rr(x-.2,q.y+d-1,bw+.4,h+3,1.5);ctx.fill();ctx.fillStyle=l;rr(x+1.4,q.y+d+1,2.2,h*(.55+.3*(b%2)),1);ctx.fill()});
  ozLinia("#FFFFFF",2,()=>{ctx.moveTo(q.x-W+1,q.y);ctx.quadraticCurveTo(q.x,q.y+5,q.x+W-1,q.y)});
  for(const[c,d]of[["#C9EAF8",2],["#FFFFFF",0]]){ctx.fillStyle=c;for(const[a,b,r]of[[-21,0,3.4],[-14,1.8,4.4],[-7,2.8,3.4],[0,3.2,4.6],[7,2.8,3.6],[14,1.8,4.4],[21,0,3.4]])circ(q.x+a,q.y+h+b+d,r*.86)}
  // zamiast skalek: obloczki po bokach
  for(const m of[-1,1])klab(q.x+m*(W+6),q.y+h*.7,.42,["#B9A6E2","#E6DDFB","#FFFFFF"])}
 for(const[a,b,q]of[[-29,2,5],[-22,12,4],[-14,-13,4]]){dmPebble(px+a,py+b,q,q*.78)}
 for(const[x,y,q,f]of[[px-10,py+1,6.4,1],[px+3,py+10,4.8,0]]){ctx.fillStyle="#6A5CB8";ell(x,y+1,q,q*.62);ctx.fillStyle="#9A8ADB";ell(x,y,q*.9,q*.55);if(f)kw(x+1,y-2,3.2)}
 tpProg({x:run[0].x,y:run[0].y-3,ang:PI/2},TP_KOST.woda);tpProg({x:run[n].x,y:run[n].y+6,ang:PI/2},TP_KOST.woda)};
tpKaskadaDyn=()=>{};
// kladka nad strumykiem
SKY_DECO.kladka=()=>{ctx.fillStyle="rgba(58,40,130,.28)";ell(5,3,14,22);for(let i=0;i<9;i++){const y=-21+i*5,b=-5*Math.sin((i+.5)/9*PI);ctx.fillStyle="#A9786A";rr(-13,y+b+1.6,26,5,1.6);ctx.fill();ctx.fillStyle=i%2?"#F0C79B":"#F8D8B4";rr(-13,y+b,26,4.4,1.6);ctx.fill()}
 for(const m of[-1,1]){for(const[c,w,d]of[["#BFAEB2",3.4,1],["#FFFAF0",2.4,0]])ozLinia(c,w,()=>{ctx.moveTo(m*13+d,-31);ctx.quadraticCurveTo(m*13+d,-40,m*13+d,-24);ctx.moveTo(m*13+d,-30);ctx.quadraticCurveTo(m*14+d,-18,m*13+d,9)});for(const y of[-21,20]){ctx.fillStyle="#BFAEB2";rr(m*13-1.6,y-12,4.6,14,2);ctx.fill();ctx.fillStyle="#FFFAF0";rr(m*13-2.2,y-12,3.6,14,1.8);ctx.fill()}}};
DM_SH.kladka=.01;
const grz=(x,y,s,C)=>{ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle="rgba(58,40,130,.2)";ell(4,1,15,4);ctx.fillStyle="#DDC6B8";rr(-5,-26,11,27,5);ctx.fill();ctx.fillStyle="#FFF6E8";rr(-5.4,-26,7.6,26.6,3.8);ctx.fill();ctx.fillStyle=C[3];ell(0,-26,17,5.4);ctx.fillStyle="#FFF1E2";ell(0,-26.8,13,3.4);
 const P=[[-14,-32,7.6],[14,-32,7.6],[-7,-38,10],[7,-38,10],[0,-34,11]];for(const[a,b,r]of P){ctx.fillStyle=C[0];circ(a+.6,b+1.6,r)}for(const[a,b,r]of P){ctx.fillStyle=C[1];circ(a,b,r)}for(const[a,b,r]of P){ctx.fillStyle=C[2];circ(a-r*.2,b-r*.26,r*.6)}
 ctx.fillStyle="#fff";for(const[a,b,r]of[[-9,-37,2.6],[3,-42,3],[10,-34,2.2],[-2,-32,2]])ell(a,b,r,r*.85);ctx.restore()};
const BRZ=["#E08F74","#F7B48F","#FDD0B0","#C9786A"],BLE=["#6FA6DE","#94C4F2","#BFDEFA","#5A8CC8"];
SKY_DECO.grzybki=()=>{grz(-20,-3,.78,BLE);grz(20,-2,.66,BRZ);grz(1,1,1.25,BRZ);kw(-32,3,3.2);kw(33,3,3,"#94C4F2");kw(12,6,2.8)};
SKY_DECO.grzybM=()=>{grz(-7,0,.8,BLE);grz(9,2,.55,BRZ);kw(-19,3,2.8,"#F7B48F")};
SKY_DECO.drzewko=()=>{ctx.fillStyle="#84658F";ctx.beginPath();ctx.moveTo(-6,1);ctx.quadraticCurveTo(-2,-14,-5,-36);ctx.lineTo(6,-36);ctx.quadraticCurveTo(3,-14,8,1);ctx.fill();ctx.fillStyle="#A586AE";ctx.beginPath();ctx.moveTo(-6,1);ctx.quadraticCurveTo(-2,-14,-5,-36);ctx.lineTo(0,-36);ctx.quadraticCurveTo(-1,-14,0,1);ctx.fill();
 [[-19,-44,14],[19,-43,14],[0,-42,15],[-12,-60,15],[13,-60,15],[0,-74,13]].forEach(([x,y,r],i)=>lok(x,y,r,["#6C9FD8","#9CC8F3","#C6E2FB","#7DB0E4"],i%2?1:-1,i*2));for(const[x,y,c]of[[-22,-50,"#fff"],[8,-68,"#F7B48F"],[22,-40,"#fff"],[-6,-54,"#F7B48F"],[-2,-36,"#fff"],[16,-56,"#fff"]])kw(x,y,3.3,c)};
SKY_DECO.dzwonki=()=>{for(const[x,h,a]of[[-9,20,-.22],[-3,27,-.06],[4,24,.1],[10,17,.28]])dmIn(x,0,1,a,()=>{ctx.strokeStyle="#6C62B4";ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.stroke();for(let i=0;i<4;i++){const q=5-i*.8,y=-h*.42-i*h*.17,m=i%2?1:-1;ctx.fillStyle="#6FA6DE";ell(m*2.4+.4,y+.7,q*.72,q*.7);ctx.fillStyle="#A6D0F6";ell(m*2.4,y,q*.6,q*.6)}});for(const a of[-2.6,-2,-1.1,-.5])tpLeaf(a,13,3.2,"#6C5FB8","#988ADA",0)};
SKY_DECO.owD=mala(W.sr,1,0);SKY_DECO.owE=mala(W.dol,0,1);SKY_DECO.owR=()=>{ctx.scale(-1,1);mala(W.gora,1,0)()};
Object.assign(DM_SH,{grzybki:.01,grzybM:.01,drzewko:20,dzwonki:9,owD:.01,owE:.01,owR:.01});

// ---------- wersja 5: Welniana Dolina – nowe odcinki drogi i wlasne wersje latarni, plotka, kwiatow, krzewow ----------
const KSEN={fuga:"#5A5BB0",d:"#6C6DC2",c:["#8F92DE","#9DA1E8","#8388D4","#979AE3"]};
const gwiazdka=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();for(let k=0;k<10;k++){const a=k*.6283-1.571,q=k%2?r*.48:r;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}ctx.closePath();ctx.fill()};
const ksiezyc=(x,y,r)=>{for(const[c,o]of[["#4F50A2",1.4],["#FFF0C4",0]]){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y+o,r,.75,5.0);ctx.quadraticCurveTo(x-r*.62,y+o-r*.05,x+r*Math.cos(.75),y+o+r*Math.sin(.75));ctx.fill()}ctx.fillStyle="#FFFBEB";ell(x-r*.62,y-r*.1,r*.13,r*.4,.15)};
const d0=tpDzieje;tpDzieje=function(S){d0(S);if(TD.L.id!=="m3")return;
 // 1. senne kafelki: granatowe plytki z ksiezycami i gwiazdkami
 for(const run of skyRuns(S,q=>!q.k&&q.x>412&&q.x<548&&q.y<150)){tpKostka(run,KSEN);tpProg(run[0],KSEN);tpProg(run[run.length-1],KSEN);const n=run.length-1,at=(u,o)=>{const q=run[Math.round(n*u)];return[q.x-Math.sin(q.ang)*o,q.y+Math.cos(q.ang)*o]};
  for(const[u,o,r]of[[.17,2,8],[.5,-1,10],[.83,2,8]])ksiezyc(...at(u,o),r);
  for(const[u,o,r]of[[.09,-11,3],[.3,-10,3.8],[.33,10,3],[.4,12,2.2],[.63,11,3.4],[.68,-9,3.4],[.75,-13,2.2],[.92,-10,3]]){const[x,y]=at(u,o);gwiazdka(x,y+1,r,"#4F50A2");gwiazdka(x,y,r,"#FFE9A8")}}
 // 2. dywanik z wloczki: oczka na drutach w paski, fredzle na koncach
 for(const run of skyRuns(S,q=>!q.k&&Math.abs(q.y-304)<3&&q.x>262&&q.x<402)){const n=run.length-1,a=run[0].x,b=run[n].x,y=304,h=TP.w/2;
  ctx.fillStyle="#A98AB4";rr(a-1,y-h+2,b-a+2,2*h+3,5);ctx.fill();
  for(const[X,m]of[[a,-1],[b,1]])for(let j=0;j<8;j++){const Y=y-h+3+j*5.1;ozLinia("#C98A80",3.4,()=>{ctx.moveTo(X,Y+1);ctx.quadraticCurveTo(X+m*5,Y+2.4,X+m*9,Y+(j%2?.4:2))});ozLinia(j%2?"#FFF6E8":"#F8BC9C",2.4,()=>{ctx.moveTo(X,Y);ctx.quadraticCurveTo(X+m*5,Y+1.4,X+m*9,Y+(j%2?-.6:1))})}
  const PAS=[["#D9BFA8","#FFF6E8"],["#D9BFA8","#FFF6E8"],["#CE7F6E","#F5AE8E"],["#CE7F6E","#F5AE8E"],["#CE7F6E","#F5AE8E"],["#D9BFA8","#FFF6E8"],["#6F9FD6","#A9D2F6"],["#6F9FD6","#A9D2F6"],["#D9BFA8","#FFF6E8"]];
  ctx.save();rr(a,y-h,b-a,2*h,5);ctx.clip();ctx.fillStyle="#E8D3BE";ctx.fillRect(a,y-h,b-a,2*h);
  let r=0;for(let x=a-2;x<b+5;x+=5.6,r++){const[D,C]=PAS[r%9];ctx.fillStyle=D;ctx.fillRect(x-.2,y-h,5.8,2*h);for(let j=0;j<6;j++){const Y=y-h+3.5+j*7;for(const m of[-1,1]){ctx.save();ctx.translate(x+3,Y+m*1.75);ctx.rotate(m*.52);ctx.fillStyle=C;ell(0,0,3.5,1.55);ctx.fillStyle="rgba(255,255,255,.4)";ell(-.4,-.5,2,.5);ctx.restore()}}}
  ctx.restore();
  ctx.strokeStyle="#E59A80";ctx.lineWidth=2.6;rr(a+.6,y-h+.6,b-a-1.2,2*h-1.2,5);ctx.stroke();ctx.strokeStyle="#FFE3CF";ctx.lineWidth=1;ctx.setLineDash([3,2.6]);ctx.stroke();ctx.setLineDash([])}
};
// latarnia na pasterskiej lasce
SKY_DECO.latarnia=()=>{ozWalec(1,8,3.2,4,"#F6EEDF","#DFD1BC","#FFFAF0");
 for(const[c,w,o]of[["#8A5F6E",4.6,.8],["#D9A67C",3.2,0],["#F3CFA4",1.1,-.8]])ozLinia(c,w,()=>{ctx.moveTo(-3+o,-2);ctx.lineTo(-4+o,-44);ctx.arc(3+o,-45,7,PI,PI*2.12)});
 for(let i=0;i<3;i++)ozLinia(i%2?"#FFF6E8":"#EC9A80",2.2,()=>{ctx.moveTo(-6,-20-i*2.4);ctx.lineTo(-1,-21-i*2.4)});kw(-3.4,-25.6,2.4);
 ctx.fillStyle="rgba(255,236,176,.32)";circ(10,-28,14);ozLinia("#C98A5E",1.2,()=>{ctx.moveTo(10,-43);ctx.lineTo(10,-38)});
 ctx.fillStyle="#C96F66";ctx.beginPath();ctx.moveTo(3,-35);ctx.quadraticCurveTo(10,-43,17,-35);ctx.fill();ctx.fillStyle="#F8BC9C";ctx.beginPath();ctx.moveTo(3,-35.4);ctx.quadraticCurveTo(8,-42,12,-38);ctx.lineTo(11,-35.4);ctx.fill();
 ctx.fillStyle="#FFF1C2";circ(10,-28,7.6);ctx.fillStyle="#FFFBEA";for(const[a,b,r]of[[7,-26.6,2.7],[10.6,-28.6,3.5],[13.6,-26.8,2.4]])circ(a,b,r);ctx.strokeStyle="rgba(255,255,255,.9)";ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(10,-28,7.6,2.6,4.2);ctx.stroke();ctx.fillStyle="#C96F66";rr(5.4,-21.6,9.6,3,1.4);ctx.fill();
 ctx.fillStyle="#D99A3E";circ(10.3,-15.8,2.6);ctx.fillStyle="#F2C25A";circ(10,-16.4,2.4)};
// plotek z kolkow oplecionych wloczka, z pomponami; v = [przesla, barwa]
const NIC=[["#C96F66","#F5AE8E"],["#C9AE9A","#FFF6E8"],["#5F94D0","#A9D2F6"],["#8E6FB8","#CDB9EF"]];
const pompon=(x,y,r,C)=>{ctx.fillStyle=C[0];circ(x+.5,y+.9,r*1.02);const n=Math.round(10+r);for(const[k,c]of[[1,C[0]],[.86,C[1]],[.6,C[2]],[.32,C[3]]]){ctx.strokeStyle=c;ctx.lineWidth=r*.3;ctx.lineCap="round";for(let i=0;i<n;i++){const a=i/n*6.283+k*3;ctx.beginPath();ctx.moveTo(x-r*.1*(1-k),y-r*.2*(1-k));ctx.lineTo(x-r*.16*(1-k)+Math.cos(a)*r*k,y-r*.25*(1-k)+Math.sin(a)*r*k*.96);ctx.stroke()}}};
const POM={k:["#D8BFAE","#F6E6D4","#FFF6EA","#FFFFFF"],b:["#D07C68","#F0A080","#FAC5A6","#FFE6D2"],n:["#5F94D0","#8FC0F0","#BFDEFA","#EAF5FF"],l:["#8E6FB8","#B79BDD","#D2BFF0","#F0E8FD"]};
SKY_DECO.plotW=(v)=>{const n=v%10,u=v>9,W=26,x0=-n*W/2;ctx.fillStyle="rgba(58,40,130,.24)";rr(x0-2,-1,n*W+10,5.5,2.5);ctx.fill();
 for(let k=0;k<4;k++){const C=NIC[u?[2,1,3,1][k]:[0,1,2,1][k]];for(let i=0;i<n;i++)for(const[c,w,o]of[[C[0],4,.8],[C[1],2.8,0]])ozLinia(c,w,()=>{const y=-4.6-k*4.1+o,m=(i+k)%2?1:-1;ctx.moveTo(x0+i*W,y);ctx.bezierCurveTo(x0+(i+.3)*W,y+m*2.2,x0+(i+.7)*W,y-m*2.2,x0+(i+1)*W,y)})}
 for(let i=0;i<=n;i++){const x=x0+i*W,h=[25,22,27,23,26,22][i%6];ctx.fillStyle="#9A6E70";rr(x-2.6,-h,6.8,h+2,2.6);ctx.fill();ctx.fillStyle="#E3B58C";rr(x-3.2,-h,6,h+1.6,2.6);ctx.fill();ctx.fillStyle="#F8DBB4";rr(x-2.6,-h+1,2.2,h-1,1);ctx.fill();const C=NIC[u?2+i%2:i%3];for(let k=0;k<4;k++){ozLinia(C[0],2.6,()=>{ctx.moveTo(x-3.4,-8-k*2.5);ctx.lineTo(x+3.6,-8.8-k*2.5)});ozLinia(C[1],1.7,()=>{ctx.moveTo(x-3.4,-8.4-k*2.5);ctx.lineTo(x+3.2,-9.2-k*2.5)})}pompon(x,-h-2.4,4.6,[POM.k,u?POM.n:POM.b,u?POM.l:POM.n][i%3])}};
// kwiaty-pompony zamiast piwonii
SKY_DECO.pomp=(v)=>{ctx.fillStyle="rgba(58,40,130,.24)";ell(4,3,24,6);const L=v===1?["k","n","k"]:v===2?["n","k","b"]:["b","k","b"];
 for(const[a,l]of[[-3.05,24],[-2.6,20],[-.5,21],[-.08,25],[.5,14],[2.6,14]])dmIn(0,-3,1,a,()=>{tpLeaf(0,l,5.6,"#6A5CB8","#8E7FD2",0)});
 for(const[x,y]of[[-13,-13],[1,-23],[14,-12]])ozLinia("#6A5CB8",2,()=>{ctx.moveTo(0,0);ctx.quadraticCurveTo(x*.3,y*.6,x,y)});
 pompon(1,-23,9.4,POM[L[1]]);pompon(-13,-11,8.4,POM[L[0]]);pompon(14,-10,8.8,POM[L[2]])};
// krzew z loczkow i krzew z jagodkami (lawendowe, jak ziemia)
SKY_DECO.krzL=(v)=>{ctx.fillStyle="rgba(58,40,130,.26)";ell(5,3,36,8.5);const A=["#5F55AE","#7A6DC6","#9385D8","#675BB6"],B=["#7164BE","#9184D6","#AFA2E8","#7C6FC8"],C=["#8878D0","#A99CE6","#C9BEF5","#9384D8"];const R=[[-22,-8,12,A],[22,-7,12,A],[-10,-20,14,B],[10,-19,14,B],[0,-29,10,C],[-14,-6,10,B],[14,-5,10,B],[0,-9,13,C]];for(const[x,y,r]of R){ctx.fillStyle="#564DA2";circ(x+.8,y+2,r+1)}R.forEach(([x,y,r,c],i)=>lok(x,y,r,c,i%2?1:-1,i*1.9+(v||0)))};
SKY_DECO.krzJ=(v)=>{tpKrz(1,2.1+(v||0));for(const[x,y]of[[-20,-10],[-11,-20],[-3,-12],[6,-23],[13,-13],[22,-8],[1,-4],[-12,-5]]){for(const[a,b]of[[0,0],[4,1.6],[1,4.2]]){ctx.fillStyle="#C9705E";circ(x+a+.4,y+b+.6,2.3);ctx.fillStyle="#F5A685";circ(x+a,y+b,2.1);ctx.fillStyle="#FFE3D0";circ(x+a-.6,y+b-.7,.8)}}};
SKY_DECO.owPas=()=>{ // pasie sie: glowa przy ziemi
 ctx.fillStyle="rgba(58,40,130,.25)";ell(2,1,27,6);for(const x of[-6,1,12,18]){ctx.fillStyle="#C79AA0";rr(x-2.3,-10,4.8,11,2);ctx.fill();ctx.fillStyle="#8C6088";rr(x-2.3,-2,4.8,3.4,1.4);ctx.fill()}
 const R=[[-7,-22,9],[6,-28,10.5],[19,-23,9],[-7,-12,8],[8,-15,10],[21,-12,8]];for(const[x,y,r]of R){ctx.fillStyle=W.dol[0];circ(x+.6,y+1.8,r+1)}R.forEach(([x,y,r],i)=>lok(x,y,r,W.dol,i%2?1:-1,i*2));ctx.save();ctx.translate(-20,-8);ctx.rotate(-.32);buzia(.66,1,0);kw(4,-14,3,"#fff");ctx.restore();for(const[x,h]of[[-37,8],[-34,6],[-6,6]])ozLinia("#7466C2",1.8,()=>{ctx.moveTo(x,3);ctx.quadraticCurveTo(x,-h*.5,x-2,3-h)})};
Object.assign(DM_SH,{latarnia:9,plotW:.01,pomp:.01,krzL:.01,krzJ:.01,owPas:.01});
Object.assign(DM_SH,{owca:.01,owA:.01,owB:.01,owC:.01,kleb:14,klebC:16,chata:44,jagnie:.01});
const TP3={rim:[[-70,330],[-70,200],[-20,92],[10,40],[56,16],[150,14],[290,4],[430,10],[580,6],[720,16],[830,8],[930,16],[986,40],[1012,100],[1032,210],[1026,330],[1010,400],[1014,470],[966,530],[840,538],[690,532],[540,542],[400,536],[240,546],[100,542],[-70,552]],
 kask:[203,272,146,262],zycie:[["motyl",690,226,16,9,0],["motyl",300,110,18,9,2]],kryte:[0,100,960,505],w:42,
 bed:[[[0,30,84],[60,10,62],[130,0,40],[-4,120,74],[40,180,50]],[[968,30,84],[900,10,60],[840,10,36],[980,130,66],[950,190,46]],[[-10,510,60],[70,535,50],[160,545,40],[250,550,34]],[[985,520,96],[900,530,80],[815,535,64],[740,548,40]],[[610,262,34]]],
 big:[
  ["krz",0,60,1.6,0],["krz",60,36,1.3,0],["krz",0,130,1.4,0],["krzL",124,32,.9,0],["krz",16,176,1.1,1],["chata",90,198,1.06],["krzL",2,216,.72,1],["pomp",24,224,.95,0],["dzwonki",158,212,.8],
  ["krzL",196,46,.62,2],["drzewko",232,72,.9],["owD",274,80,.72],["dzwonki",206,72,.75],
  ["krz",806,38,1,1],["krzJ",752,46,.72,1],["dzwonki",716,50,.8],
  ["krz",958,50,1.7,0],["krz",896,30,1.2,0],["krz",966,120,1.4,0],["owC",926,120,1.05],["owA",862,126,1.12],["owB",900,174,1.15],["plotW",886,196,1,5],["krzL",958,212,.8,1],["pomp",820,204,.88,1],
  ["krz",966,330,1.2,0],["drzewko",916,352,1.08],["krz",962,392,1.5,0],["krzJ",884,360,.75,0],["krz",962,460,1.5,1],["owca",866,506,1.08],["pomp",942,532,1.12,2],["krzL",776,536,.66,2],["dzwonki",806,526,.75],
  ["kladka",42,302,.9],["krz",2,350,.8,1],["owPas",56,354,.92],["dzwonki",18,374,.85],["grzybM",102,336,.8],
  ["jagnie",614,260,.92],["dzwonki",660,256,.7],
  ["owD",240,400,.95],
  ["krz",4,520,1.3,0],["krzJ",58,534,1,2],["pomp",112,537,1,0],["krzL",160,539,.6,0],
  ["krz",244,520,.75,1],["owR",282,524,1],["owB",362,526,.92],["plotW",322,538,.9,15],["krzL",412,537,.66,1],
  ["krzJ",566,532,.75,3],["grzybki",614,530,.92],["krzL",668,537,.66,2],
  ["latarnia",82,400,.98],["latarnia",82,500,.98],["latarnia",441,276,.8],
 ],
 small:[[446,44,9,1],[770,76,9,-1],[506,404,7,1],[474,520,9,1],[808,340,9,1],[318,262,7,1]],stones:[[214,512,.8]]};
window.M3=Object.assign({},TD_LEVELS[0],{id:"m3",name:"Wełniana Dolina",A,gate:[30,445],base:[494,304],mouse:[540,308],boss:"boss",
 pads:[[480,158],[688,232],[276,226],[626,84],[334,84],[416,250],[330,374],[450,374],skyLoopHole([584,445],[1,0],44,42,1),[826,262],[140,374]],
 sky:{top:1,deco:[],tp:TP3,styl:"hala",pal:{},isles:[],small:[]}});
TD_LEVELS[0]=M3;
})();
