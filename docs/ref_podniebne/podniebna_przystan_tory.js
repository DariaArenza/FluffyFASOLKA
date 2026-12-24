// Trzy tory Podniebnej przystani – szkic poza grą
TP_ST.przyst = Object.assign({}, TP_ST.mieta, {
  near:["#A9D98F","#9DD083"], g:"#A6D88E", gL:"222,244,178", gD:"70,150,104", rim:"#D9F3B4", bed:["#86C47A","#6FB26B"], sh:"rgba(30,84,70,.27)", road:"#7DBB72",
  edge:["#4F9A66","#6DB377"],
  pal:{sky1:"#6DB8F2",sky2:"#8CCBF7",sky3:"#B4DFFB",pad:"#A594E4",padD:"#7263BC",padIn:"#C9BEF5"}, cl:["#A5D3F6","#C4E3FA","#E0F1FD","#FFFFFF"] });
const PZ_D = { fuga:"#8C5C58", d:"#A87060", c:["#DDB08C","#E8BF9C","#D3A27E","#E3B793"] };
const kon = (P, dy) => { const n=P.length; ctx.beginPath(); P.forEach(([a,b],i)=>{ const [c,d]=P[(i+1)%n],[e,f]=P[(i+n-1)%n]; if(!i)ctx.moveTo((e+a)/2,(f+b)/2+dy); ctx.quadraticCurveTo(a,b+dy,(a+c)/2,(b+d)/2+dy); }); ctx.closePath(); };
function pzZatoka(P) {
  ctx.save(); kon(P,0); ctx.lineWidth=9; ctx.strokeStyle=TS.edge[1]; ctx.lineJoin="round"; ctx.stroke(); ctx.lineWidth=4; ctx.strokeStyle=TS.rim; ctx.stroke();
  ctx.clip(); ctx.fillStyle=TS.earth[0]; ctx.fillRect(-100,-100,1200,800);
  const w=(dy,c)=>{ctx.fillStyle=c;kon(P,dy);ctx.fill();};
  // ściana dalszego brzegu, potem niebo
  ctx.fillStyle=TS.edge[0]; ctx.fillRect(-100,-100,1200,800);
  w(6,TS.earth[2]); w(13,TS.earth[1]); w(20,TS.earth[0]); w(26,"#7FC2F4");
  kon(P,26); ctx.clip();
  const xs=P.map(p=>p[0]), ys=P.map(p=>p[1]), x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  for (const [c,q,dy,s] of [["#A5D3F6",25,12,0],["#C9E6FB",20,20,1],["#EAF6FE",14,28,2]]) { ctx.fillStyle=c; let k=0; for(let y=y0+30+dy;y<y1+30;y+=52) for(let x=x0-10+((k++%2)*30)+s*13;x<x1+20;x+=62) circ(x+7*Math.sin(x+y),y+6*Math.cos(x*1.3),q*(0.8+0.35*Math.sin(x*0.7+y))),circ(x+q,y+5,q*0.7); }
  ctx.restore();
}
// pomost z desek w poprzek kierunku m, od x do x+m*l
function pzPomost(x, y, m, l) {
  const a=Math.min(x,x+m*l), h=46;
  for (const q of [a+7,a+l-7]) { ctx.fillStyle="#7A4F55"; rr(q-4,y+h/2-2,8,26,3); ctx.fill(); ctx.fillStyle="#A87060"; rr(q-4,y+h/2-2,3.2,26,2); ctx.fill(); }
  ctx.fillStyle="#8C5C58"; rr(a,y-h/2+6,l,h+2,3); ctx.fill(); ctx.fillStyle=PZ_D.d; rr(a,y-h/2,l,h+3,3); ctx.fill();
  const n=Math.round(l/9); for(let i=0;i<n;i++){ctx.fillStyle=PZ_D.c[(i*3)%4]; rr(a+i*l/n+.6,y-h/2+1,l/n-1.4,h-1,1.6); ctx.fill();}
  for (const sy of [-1,1]) { const px=x+m*(l-4); dmIn(px,y+sy*(h/2-1),1,0,()=>ozWalec(2,4,1.8,14,"#C99474","#8C5C58","#F0CDA8")); }
}
// prom: łódka z pokładem i żaglem wydętym wiatrem, m – kierunek
function pzProm(x, y, m, duzy) {
  dmIn(x,y,duzy||1,0,()=>{ ctx.fillStyle="rgba(60,90,160,.25)"; ell(4,30,46,9); ctx.scale(m,1);
    for (const [c,d] of [["#7A4F55",4],["#A87060",0]]) { ctx.fillStyle=c; ctx.beginPath(); ctx.moveTo(-42,2+d); ctx.lineTo(46,0+d); ctx.bezierCurveTo(40,20+d,24,24+d,6,24+d); ctx.lineTo(-22,24+d); ctx.bezierCurveTo(-36,22+d,-40,14+d,-42,2+d); ctx.fill(); }
    ozLinia("#E8BF9C",3,()=>{ctx.moveTo(-39,9);ctx.quadraticCurveTo(4,16,41,8);}); ozLinia("#FFF6EA",2,()=>{ctx.moveTo(-34,17);ctx.quadraticCurveTo(0,22,31,16);});
    ctx.fillStyle="#C99474"; ell(2,0,44,12); ctx.fillStyle="#E8BF9C"; ell(2,-1,39,9.4);
    ozLinia("#8C5C58",4,()=>{ctx.moveTo(-6,0);ctx.lineTo(-6,-66);}); ozLinia("#C99474",1.6,()=>{ctx.moveTo(-7,0);ctx.lineTo(-7,-66);});
    const z=(c,k)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-4,-62);ctx.bezierCurveTo(30*k,-58,38*k,-34,24*k,-18);ctx.quadraticCurveTo(8*k,-22,-4,-20);ctx.fill();};
    z("#DDEBFB",1); z("#FFFFFF",0.8); ctx.save(); ctx.beginPath();ctx.moveTo(-4,-62);ctx.bezierCurveTo(30,-58,38,-34,24,-18);ctx.quadraticCurveTo(8,-22,-4,-20);ctx.clip(); ctx.fillStyle="#6FA6EC"; ctx.fillRect(-6,-54,50,7); ctx.fillRect(-6,-39,50,7); ctx.restore();
    dmPoly([[-6,-68],[-22,-63],[-6,-58]],"#F4825F");
  });
}
const pzStwor=(t,x,y,m)=>tdEnemy({t,x,y,off:0,ph:x,dir:m,hp:1,max:1,k:"",slow:0,hit:0});
const PZ={
 // A: zatoka od dołu, jeden kurs
 A:{ n:"A. Zatoka: jeden kurs promem przez chmury", gate:[46,112], base:[128,262], mouse:[72,300],
  P:[[46,112],[380,112,""],[600,112,"+"],[828,112,""],[828,262,""],[660,262,""],[660,405,""],[300,405,""],[300,262,""],[158,262,""]], R:58,
  zat:[[[400,262],[480,240],[565,262],[585,340],[572,430],[590,520],[620,640],[340,640],[372,520],[388,430],[378,340]]],
  prom:[{x0:578,x1:383,y:405,m:-1,at:.5}],
  pads:[[250,186],[400,186],[545,186],[700,186],[744,336],[892,190],[800,332],[720,430],[225,336],[232,424],[348,322]] },
 // B: zatoka od góry, dwa kursy w przeciwne strony
 B:{ n:"B. Dwa kursy: prom płynie tam i z powrotem", gate:[46,128], base:[812,440], mouse:[872,470],
  P:[[46,128],[180,128,""],[330,128,"+"],[806,128,""],[806,285,""],[166,285,""],[166,440,""],[440,440,""],[620,440,"+"],[782,440,""]], R:74,
  zat:[[[380,-120],[600,-120],[588,40],[572,130],[592,220],[578,320],[540,364],[480,374],[425,362],[388,320],[376,220],[396,130]]],
  prom:[{x0:392,x1:574,y:128,m:1,at:.35},{x0:584,x1:384,y:285,m:-1,at:.5}],
  pads:[[96,206],[230,206],[325,206],[650,206],[735,206],[888,206],[96,362],[260,362],[352,362],[620,362],[720,362]] },
 // C: laguna w środku, droga dookoła, na końcu rejs przez środek
 C:{ n:"C. Laguna: droga dookoła, na końcu długi rejs przez środek", gate:[46,100], base:[716,268], mouse:[772,290],
  P:[[46,100],[340,100,""],[560,100,"+"],[850,100,""],[850,436,""],[600,436,""],[380,436,"+"],[136,436,""],[136,268,""],[686,268,""]], R:84,
  zat:[[[290,195],[400,176],[500,186],[590,200],[618,268],[590,345],[490,356],[390,362],[290,340],[262,268]]],
  prom:[{x0:276,x1:606,y:268,m:1,at:.52}],
  pads:[[206,176],[250,176],[640,176],[770,176],[770,350],[650,356],[215,352],[60,340],[916,268],[330,500],[620,500]] }
};
PZ.C.pads=[[214,184],[650,176],[772,180],[330,506],[772,362],[648,362],[214,352],[62,350],[916,268],[500,506],[680,506]];
function pzMapa(k){ const D=PZ[k], tp={rim:TP_M1.rim,kryte:[0,100,960,505],w:42,zycie:[],bed:[],laki:[],big:[],small:[],stones:[]};
  
  const o=Object.assign({},TD_LEVELS[0],{id:"pz"+k,name:D.n,A:skyPath(D.P,D.R),B:undefined,fork:undefined,gate:D.gate,base:D.base,mouse:D.mouse,pads:D.pads,sky:{top:1,deco:[],tp,styl:"przyst",pal:{},isles:[],small:[]}});
  return o; }
function pzRys(k, cv, s){ // cv 960x540 * s
  const L=pzMapa(k); TD_LEVELS.push(L); tdStart(TD_LEVELS.length-1); CALM=1; T=1;
  const main=ctx, D=PZ[k]; ctx=cv.getContext("2d"); ctx.save(); ctx.scale(s,s);
  const g=ctx.createLinearGradient(0,0,0,540); g.addColorStop(0,"#6DB8F2"); g.addColorStop(1,"#B4DFFB"); ctx.fillStyle=g; ctx.fillRect(0,0,960,540);
  skyTopStatic();
  for(const z of D.zat)pzZatoka(z); for(const p of D.prom){ pzPomost(p.x0-p.m*14,p.y,p.m,44); pzPomost(p.x1+p.m*14,p.y,-p.m,44);}
  for(const p of D.prom){ const X=u=>p.x0+(p.x1-p.x0)*u, a=X(0)+p.m*36,b=X(1)-p.m*36;
    ctx.setLineDash([7,7]); ozLinia("rgba(255,255,255,.95)",3,()=>{ctx.moveTo(a,p.y+6);ctx.lineTo(b,p.y+6);}); ctx.setLineDash([]);
    ["bal","zaj","lat"].slice(0,3).forEach((t,i)=>pzStwor(t,p.x0-p.m*(2+i*25),p.y,p.m));
    const x=X(p.at)+p.m*2; pzProm(x,p.y+2,p.m,Math.abs(p.x1-p.x0)>250?1.15:.86); }
  buBrama(...D.gate); buBaza(...D.base,3); tdGuard();
  ctx.restore(); ctx=main;
  // kontrola: odległości kręgów od drogi i zatok, długość
  const S=skyRoad(), c=document.createElement("canvas").getContext("2d"), z=ctx; let out=[];
  D.pads.forEach(([x,y])=>{ const d=Math.min(...S.map(q=>Math.hypot(q.x-x,q.y-y))); ctx=c; const w=D.zat.some(P=>{kon(P,0); return [0,1,2,3,4,5,6,7].some(i=>c.isPointInPath(x+24*Math.cos(i*.785),y+19*Math.sin(i*.785)))}); ctx=z; if(d<46||d>95||w)out.push([x,y,Math.round(d),w]); });
  return {k,dl:Math.round(S[S.length-1].d),prom:D.prom.reduce((a,p)=>a+Math.abs(p.x1-p.x0),0),pads:D.pads.length,out};
}
