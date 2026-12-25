// Szkice Nocnego Smoka (A, B, C) do wyboru użytkowniczki. Gra tego nie ładuje; po wyborze przenieść jeden do 33c (SKY_EN.smo) i usunąć ten plik.
const K={d:"#3F348E",m:"#6657C8",j:"#8C7DE6",b:"#E9E1FF",bl:"#B8A9F2",r:"#FFDF9E",rd:"#EDBB6C"};
const zr=f=>f===2?"#FF7FB0":f===1?"#FFC46B":"#FFE9A0";
// gładka rura: P(u) – środek, R(u) – promień
function rura(c,P,R,n=36){const g=[],d=[];for(let i=0;i<=n;i++){const u=i/n,[x,y]=P(u),[a,b]=P(Math.min(1,u+.01)),[e,h]=P(Math.max(0,u-.01)),l=Math.hypot(a-e,b-h)||1,nx=-(b-h)/l,ny=(a-e)/l,r=R(u);g.push([x-nx*r,y-ny*r]);d.unshift([x+nx*r,y+ny*r])}
nsPath(c,()=>{g.concat(d).forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))});circ(...P(1),R(1))}
function buzia(x,y,k,a,f,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(k,k);
 const gl=()=>{ctx.moveTo(-13,0);ctx.bezierCurveTo(-13,-11,-5,-15,2,-15);ctx.bezierCurveTo(9,-15,13,-10,14,-5);ctx.bezierCurveTo(18.6,-5,21,-1.6,20.4,2.6);ctx.bezierCurveTo(19.6,8.6,12,11,3,11);ctx.bezierCurveTo(-8,11,-13,7,-13,0)};
 // róg z tyłu i z przodu
 for(const [dx,c] of [[6,K.rd],[0,K.r]])nsPath(c,()=>{ctx.moveTo(-6+dx,-11);ctx.quadraticCurveTo(-9+dx,-17,-15+dx,-20);ctx.quadraticCurveTo(-14.6+dx,-23,-11+dx,-22.4);ctx.quadraticCurveTo(-3+dx,-20,1+dx,-12)});
 ctx.save();ctx.translate(0,1.6);nsPath(K.d,gl);ctx.restore();nsPath(K.m,gl);
 ctx.save();ctx.beginPath();gl();ctx.clip();skyEl(K.b,13,9,11,6.4,-.12);skyEl(K.j,-3,-11,6,2.4,-.35);ctx.restore();
 skyEl(K.d,17.2,-1.4,1.1,.8);
 // uszko
 nsPath(K.d,()=>{ctx.moveTo(-6,-5);ctx.quadraticCurveTo(-14,-11,-20,-8);ctx.quadraticCurveTo(-18,0,-8,2)});nsPath(K.bl,()=>{ctx.moveTo(-8,-3.6);ctx.quadraticCurveTo(-13,-8,-17.6,-6.6);ctx.quadraticCurveTo(-15.6,-1.4,-8.6,0)});
 ctx.lineCap="round";
 if(o.spi){ctx.strokeStyle=SKY_EN_INK;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(6,-3.4,4,.3,2.8);ctx.stroke()}
 else{if(f)skyEl(zr(f),6,-3,4.9,5.6);skyEl(SKY_EN_INK,6,-3,4,4.7);skyEl("#fff",7.3,-4.9,1.6,1.7);skyEl("#fff",4.7,-1,.8,.8);
 ctx.strokeStyle=K.d;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(1.4,-10.6-.4*f);ctx.lineTo(9.6,-8.6+.6*f);ctx.stroke()}
 skyEl("#FF9CC0",.6,4.6,3,1.8);
 ctx.strokeStyle=SKY_EN_INK;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(18,4);ctx.quadraticCurveTo(13,7.6,7.6,4.6);ctx.stroke();skyEnPoly("#fff",[12.6,6,15.2,5.8,14.2,9]);
 ctx.restore()}
function skrz(x,y,k,a,cc,cm){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(k,k);
 nsPath(cc,()=>{ctx.moveTo(6,3);ctx.quadraticCurveTo(5,-12,-6,-22);ctx.quadraticCurveTo(-16,-24,-27,-17);ctx.quadraticCurveTo(-20,-14,-20,-6);ctx.quadraticCurveTo(-13,-8,-10.6,1);ctx.quadraticCurveTo(-5,-1,-3,5);ctx.quadraticCurveTo(3,8,6,3)});
 for(const p of [[[-6.6,-18],[-15,-20],[-22,-16.4],[-18,-13],[-17.6,-8.4]],[[-4.4,-17],[-9,-12],[-15.4,-7.4],[-11,-7],[-9,-2]],[[-2,-14.6],[-4,-8],[-7.6,-1.6],[-3,-1.4],[.6,2]]])nsPath(cm,()=>{ctx.moveTo(...p[0]);ctx.quadraticCurveTo(...p[1],...p[2]);ctx.quadraticCurveTo(...p[3],...p[4])});
 ctx.restore()}
const kula=(x,y,r,f,q)=>{ctx.fillStyle=zr(f);ctx.globalAlpha=.25+.3*q;circ(x,y,r+2.4+2*q);ctx.globalAlpha=1;circ(x,y,r);ctx.fillStyle="rgba(214,140,60,.22)";circ(x+.36*r,y-.2*r,.22*r);circ(x-.2*r,y+.36*r,.28*r);skyEl("#fff",x-.36*r,y-.46*r,.3*r,.18*r,-.6)};
const SZ={
 // A: długi, falujący smok bez skrzydeł, z grzywą z obłoczków, goni księżyc
 A(t,f,q){const w=2.4*t,P=u=>{const q=Math.min(1,Math.max(0,(u-.45)/.55)),z=q*q*(3-2*q);return[-40+57*u,(8+7*Math.sin(u*7.4-w))*(1-z)-9*z]},R=u=>2+8*Math.min(1,Math.pow(u*1.5,.8));
  const st=(u,c,dx)=>{const[x,y]=P(u);skyEl(c,x+dx,y+R(u)+1,3.6,5,.5);skyEl(c,x+dx+2.4,y+R(u)+4.6,4.4,2.6)};st(.42,K.d,4);st(.8,K.d,4);
  for(let i=0;i<7;i++){const[x,y]=P(.12+.1*i);skyEnPuff(x-1,y-R(.12+.1*i),3+.28*i,K.bl,K.j)}
  rura(K.d,u=>{const[x,y]=P(u);return[x,y+1.6]},R);rura(K.m,P,R);
  rura(K.b,u=>{const[x,y]=P(u);return[x+.4,y+.52*R(u)]},u=>.4*R(u));
  st(.36,K.m,0);st(.74,K.m,0);
  const[a,b]=P(0);skyEnPuff(a-3,b-1,5,K.bl,K.j);ctx.fillStyle=zr(f);tdStar(a-7,b-3,5.4);
  for(const[x,y,r]of[[8,-6,6],[7,-15,6.6],[12,-23,6.4]])skyEnPuff(x,y,r,K.bl,K.j);
  buzia(22,-13,.92,-.06,f);kula(43,2+1.5*Math.sin(w),5.6,f,q)},
 // B: pulchny: głowa i tułów to jeden kształt, na ogonie latarenka-księżyc
 B(t,f,q){const fl=Math.sin(3.4*t);
  skyEl(K.d,-10,18,6.4,3.8);skyEl(K.d,13,18,6,3.6);
  for(const[x,y,a]of[[-25,-6.6,-.5],[-18.4,-13,-.6],[9,-28,.1],[2.4,-27.6,-.12]]){ctx.save();ctx.translate(x,y);ctx.rotate(a);nsPath(K.r,()=>{ctx.moveTo(-4.4,4);ctx.quadraticCurveTo(-2,-2,-1.6,-4.4);ctx.quadraticCurveTo(0,-6.4,1.6,-4.4);ctx.quadraticCurveTo(2.4,-1,4.4,4)});ctx.restore()}
  const c=()=>{ctx.moveTo(33,-1);ctx.bezierCurveTo(33,-8,28,-9.6,24,-10);ctx.bezierCurveTo(22,-22,12,-27,2,-26);ctx.bezierCurveTo(-13,-24.6,-15,-9,-26,-5);ctx.bezierCurveTo(-32,-3,-36,-7,-37,-13);ctx.quadraticCurveTo(-39,-15,-41,-13);ctx.bezierCurveTo(-44,6,-28,17,-4,17.4);ctx.bezierCurveTo(16,18,33,14,33,-1)};
  ctx.save();ctx.translate(0,1.8);nsPath(K.d,c);ctx.restore();nsPath(K.m,c);ctx.save();ctx.beginPath();c();ctx.clip();skyEl(K.b,12,14,26,10.4,-.1);ctx.strokeStyle="#CDBFF7";ctx.lineWidth=1.2;ctx.lineCap="round";ctx.beginPath();for(const x of[-6,0,6])ctx.moveTo(x,9),ctx.quadraticCurveTo(x-2.4,13,x-.4,17);ctx.stroke();skyEl(K.j,4,-21,7.4,2.8,-.1);ctx.restore();
  kula(-39,-19,6,f,q);skrz(-8,-9,.9,-.05+.2*fl,K.d,"#7A6BDC");
  if(f)skyEl(zr(f),15.6,-6.6,5.2,6);skyEl(SKY_EN_INK,15.6,-6.6,4.3,5);skyEl("#fff",17,-8.6,1.7,1.8);skyEl("#fff",14.2,-4.4,.8,.8);
  ctx.strokeStyle=K.d;ctx.lineWidth=2.1;ctx.beginPath();ctx.moveTo(10.4,-15-.4*f);ctx.lineTo(19.6,-13+.6*f);ctx.stroke();
  skyEl(K.d,29,-4.6,1.2,.9);skyEl("#FF9CC0",9.4,1.6,3.4,2);ctx.strokeStyle=SKY_EN_INK;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(30,1.6);ctx.quadraticCurveTo(24,6,17,2.4);ctx.stroke();skyEnPoly("#fff",[24,4,27,3.2,26,7]);
  for(const x of[-5,15]){skyEl(K.d,x,18.6,6.8,4);skyEl(K.m,x,17.4,6.6,3.7);for(let i=0;i<3;i++)skyEl(K.b,x+1.6+2*i,18.8-.4*i,1,.9)}},
 // C: smoczek leży na sierpie księżyca i na nim leci
 C(t,f,q){const od=Math.sin(2*t);ctx.save();ctx.rotate(.04*od);ctx.fillStyle=zr(f);
  if(q){ctx.globalAlpha=.35*q;circ(0,0,29);ctx.globalAlpha=1}
  const s=(c,dy)=>nsPath(c,()=>{ctx.moveTo(-28,-13+dy);ctx.bezierCurveTo(-29,9+dy,-14,21+dy,1,21+dy);ctx.bezierCurveTo(17,21+dy,30,9+dy,28,-14+dy);ctx.bezierCurveTo(21,0+dy,11,4+dy,0,4+dy);ctx.bezierCurveTo(-11,4+dy,-22,0+dy,-28,-13+dy)});
  s(f?K.d:"#E3A94E",1.8);s(zr(f),0);ctx.fillStyle="rgba(214,140,60,.25)";for(const[x,y,r]of[[-14,9,2.6],[2,14,3.2],[15,9,2]])circ(x,y,r);
  // ogon zwisa za sierpem
  const P=u=>[-36+26*Math.pow(u,1.5)-7*Math.sin(3.14*u)*(1-u),9-13*u+13*Math.sin(3.14*u)*(1-.55*u)+1.5*od*(1-u)],R=u=>1.8+5*u;rura(K.d,u=>{const[x,y]=P(u);return[x-.8,y+1.4]},R);rura(K.m,P,R);const[a,b]=P(0);ctx.fillStyle=zr(f);tdStar(a,b-2,6.6);ctx.fillStyle="#fff";tdStar(a-.4,b-2.4,2.8);
  
  const c=()=>{ctx.moveTo(-21,-4);ctx.bezierCurveTo(-22,-17,-10,-20,0,-18);ctx.bezierCurveTo(8,-17,14,-17,20,-14);ctx.bezierCurveTo(24,-4,18,5,2,5.6);ctx.bezierCurveTo(-13,6,-20,3,-21,-4)};
  ctx.save();ctx.translate(0,1.6);nsPath(K.d,c);ctx.restore();nsPath(K.m,c);ctx.save();ctx.beginPath();c();ctx.clip();skyEl(K.b,8,5,14,5,-.1);ctx.restore();
  skrz(-3,-10,.86,-.1+.12*od,K.d,"#7A6BDC");
  skyEl(K.d,-12,-1.4,8.4,7.4);skyEl("#7061D2",-12,-2.4,8.2,7.2);skyEl(K.d,-6,5.6,6,3.4);skyEl("#7061D2",-6,4.6,5.8,3.1);
  skyEl(K.d,13,6.4,4.2,7,-.15);skyEl("#7061D2",13,5.4,4,6.8,-.15);for(let i=0;i<3;i++)skyEl(K.b,11.6+2.2*i,11-.4*i,1,1.1);
  buzia(18,-18,1,.02*od,f);ctx.restore()}
};
