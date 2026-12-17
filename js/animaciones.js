/* Estrella del Balón · catálogo ampliado de animaciones 2,5D (perspectiva real) y 2D tácticas.
   Bloque A (2,5D): 1v1 (mano a mano: vaselina, regate al portero, cruzado), fk25 (falta con barrera saltando),
                    longshot (trallazo/volea desde la frontal), gksave (paradón a la escuadra como portero).
   Bloque B (2D):   counter (contraataque 3v2), wallpass (pared 1-2), dribble (bicicleta/caño),
                    cross2 (centro al segundo palo + remate), goalline (salvada bajo palos), longpass (cambio de orientación). */

/* ---------- motor compartido de estadio 2,5D en perspectiva real ---------- */
function makeCam25(W,H,camY,camZ,fl,cyFrac){
 var cx=W/2,cy=H*(cyFrac||0.50);
 return function proj(wx,wy,wz){
  var dz=Math.max(0.65,camZ-wz),sc=fl/dz;
  return {x:cx+wx*sc,y:cy-(wy-camY)*sc,s:sc};
 };
}
function drawStadium25(g,W,H,proj,kit,opp,t,celebrate){
 var horY=proj(0,0,-8).y;
 var sky=g.createLinearGradient(0,0,0,horY);
 sky.addColorStop(0,'#050a14');sky.addColorStop(0.6,'#0c1a32');sky.addColorStop(1,'#142a4c');
 g.fillStyle=sky;g.fillRect(0,0,W,horY+4);
 /* focos de estadio */
 [86,554].forEach(function(fx){
  var fl=g.createRadialGradient(fx,18,2,fx,18,96);
  fl.addColorStop(0,'rgba(255,250,232,0.92)');fl.addColorStop(0.32,'rgba(160,206,255,0.22)');fl.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=fl;g.fillRect(fx-96,0,192,116);
 });
 /* público bokeh con ola al celebrar */
 var cols=['#f5c542','#ffffff',kit.a,opp.a,'#5aa9ff','#27354f'];
 for(var ci=0;ci<150;ci++){
  var cx=((ci*67)%640),cy=18+((ci*31)%Math.max(24,horY-38));
  var jmp=celebrate?Math.abs(Math.sin(t*12+ci))*4.5:0;
  g.fillStyle=cols[ci%6];g.globalAlpha=0.48;
  g.beginPath();g.arc(cx,Math.min(horY-16,cy-jmp),3.1,0,Math.PI*2);g.fill();
 }
 g.globalAlpha=1;
 /* valla LED animada */
 g.fillStyle='#091324';g.fillRect(0,horY-14,W,16);
 g.fillStyle='#2bd47d';g.fillRect(0,horY-14,W,2);g.fillRect(0,horY,W,2);
 var off=(t*28)%180;
 g.font='700 11px "Barlow Condensed",Arial,sans-serif';g.fillStyle='rgba(245,197,66,0.82)';g.textAlign='center';
 for(var lx=-180+off;lx<W+180;lx+=180)g.fillText('★ ESTRELLA DEL BALÓN  ·  TRIBANDA PRO',lx,horY-3);
 /* césped en bandas de perspectiva */
 for(var zi=-6;zi<24;zi+=2.0){
  var p0=proj(0,0,zi),p1=proj(0,0,zi+2.0);
  if(p1.y<0||p0.y>H)continue;
  g.fillStyle=(Math.round(zi/2.0)&1)?'#1c7440':'#166135';
  g.fillRect(0,p0.y,W,Math.max(1,p1.y-p0.y+1));
 }
 /* líneas de gol y áreas */
 g.strokeStyle='rgba(244,249,255,0.84)';g.lineWidth=2.4;
 var glL=proj(-22,0,0),glR=proj(22,0,0);
 g.beginPath();g.moveTo(glL.x,glL.y);g.lineTo(glR.x,glR.y);g.stroke();
 [[9.16,5.5],[20.16,16.5]].forEach(function(bx){
  var bBL=proj(-bx[0],0,0),bFL=proj(-bx[0],0,bx[1]),bFR=proj(bx[0],0,bx[1]),bBR=proj(bx[0],0,0);
  g.beginPath();g.moveTo(bBL.x,bBL.y);g.lineTo(bFL.x,bFL.y);g.lineTo(bFR.x,bFR.y);g.lineTo(bBR.x,bBR.y);g.stroke();
 });
 var sp=proj(0,0,11);
 g.fillStyle='#ffffff';g.beginPath();g.ellipse(sp.x,sp.y,Math.max(4,0.14*sp.s),Math.max(1.8,0.05*sp.s),0,0,Math.PI*2);g.fill();
}
function drawGoal25(g,proj,rip,impX,impY){
 var GW=3.66,GH=2.44;
 var pBL=proj(-GW,0,0),pTL=proj(-GW,GH,0),pTR=proj(GW,GH,0),pBR=proj(GW,0,0);
 var nBL=proj(-GW,0,-2.0),nTL=proj(-GW,GH,-1.6),nTR=proj(GW,GH,-1.6),nBR=proj(GW,0,-2.0);
 g.fillStyle='rgba(8,16,30,0.22)';
 g.beginPath();g.moveTo(nBL.x,nBL.y);g.lineTo(nTL.x,nTL.y);g.lineTo(nTR.x,nTR.y);g.lineTo(nBR.x,nBR.y);g.closePath();g.fill();
 g.strokeStyle='rgba(235,245,255,0.34)';g.lineWidth=1.05;
 for(var nx=-GW;nx<=GW+0.01;nx+=0.46){
  var bnd=(rip||0)*Math.exp(-Math.pow((nx-(impX||0))*0.7,2));
  var topN=proj(nx,GH,-1.6-bnd),botN=proj(nx,0,-2.0-bnd),topF=proj(nx,GH,0);
  g.beginPath();g.moveTo(topF.x,topF.y);g.lineTo(topN.x,topN.y);g.lineTo(botN.x,botN.y);g.stroke();
 }
 for(var ny=0;ny<=GH+0.01;ny+=0.36){
  var bndY=(rip||0)*Math.exp(-Math.pow((ny-(impY||1.2))*0.9,2));
  var zN=-2.0+(ny/GH)*0.4-bndY;
  var lN=proj(-GW,ny,zN),rN=proj(GW,ny,zN),lF=proj(-GW,ny,0),rF=proj(GW,ny,0);
  g.beginPath();g.moveTo(lF.x,lF.y);g.lineTo(lN.x,lN.y);g.lineTo(rN.x,rN.y);g.lineTo(rF.x,rF.y);g.stroke();
 }
 g.strokeStyle='#ffffff';g.lineWidth=Math.max(4,0.16*pTL.s);g.lineJoin='round';
 g.beginPath();g.moveTo(pBL.x,pBL.y);g.lineTo(pTL.x,pTL.y);g.lineTo(pTR.x,pTR.y);g.lineTo(pBR.x,pBR.y);g.stroke();
}
function drawTag25(g,x,y,txt,gold,H){
 g.font='700 10.5px "Barlow",Arial,sans-serif';g.textAlign='center';
 var w=g.measureText(txt).width+12,yy=Math.min((H||420)-20,y);
 g.fillStyle='rgba(7,13,24,0.82)';g.beginPath();g.roundRect(x-w/2,yy,w,16,4.5);g.fill();
 g.strokeStyle=gold?'rgba(245,197,66,0.75)':'rgba(255,255,255,0.22)';g.lineWidth=1;g.stroke();
 g.fillStyle=gold?'#f5c542':'#e8edf7';g.fillText(txt,x,yy+11.5);
}
function drawPlayer25Back(g,proj,wx,wy,wz,kit,L,opts,H){
 opts=opts||{};
 var p=proj(wx,wy,wz),gd=proj(wx,0,wz),ks=p.s/112;
 var stride=opts.run?Math.sin((opts.t||0)*18)*9*ks:0,kickS=opts.kick||0;
 g.save();g.translate(p.x,p.y);
 g.fillStyle='rgba(0,0,0,0.36)';g.beginPath();g.ellipse(0,gd.y-p.y+2,26*ks,6.5*ks,0,0,Math.PI*2);g.fill();
 g.strokeStyle=kit.a;g.lineWidth=11.5*ks;g.lineCap='round';
 g.beginPath();g.moveTo(-10*ks,-34*ks);g.lineTo(-13*ks,(-2+stride)*ks);g.moveTo(10*ks,-34*ks);g.lineTo((14+kickS*26)*ks,(-2-stride-kickS*22)*ks);g.stroke();
 g.fillStyle=opts.boot||'#ff5a1f';
 g.beginPath();g.ellipse(-13*ks,stride*ks,8*ks,4.5*ks,0,0,Math.PI*2);g.ellipse((14+kickS*26)*ks,(-2-stride-kickS*22)*ks,8.5*ks,4.5*ks,0,0,Math.PI*2);g.fill();
 g.fillStyle=kit.b;g.beginPath();g.roundRect(-21*ks,-64*ks,42*ks,32*ks,6*ks);g.fill();
 g.save();g.beginPath();g.roundRect(-24*ks,-126*ks,48*ks,66*ks,12*ks);g.clip();
 g.fillStyle=kit.a;g.fillRect(-28*ks,-130*ks,56*ks,74*ks);
 if(kit.st){g.fillStyle=kit.b;for(var sx=-24;sx<28;sx+=13)g.fillRect(sx*ks,-130*ks,6.5*ks,74*ks);}
 g.restore();
 g.strokeStyle=kit.a;g.lineWidth=11.5*ks;
 g.beginPath();g.moveTo(-22*ks,-114*ks);g.lineTo(-36*ks,-84*ks);g.moveTo(22*ks,-114*ks);g.lineTo((36+kickS*8)*ks,(-86-kickS*14)*ks);g.stroke();
 g.font='800 '+Math.max(11,Math.round(30*ks))+'px "Barlow Condensed",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';
 g.lineWidth=Math.max(2,4.2*ks);g.strokeStyle='rgba(0,0,0,0.78)';g.strokeText(String(opts.num||L.num||10),0,-93*ks);
 g.fillStyle='#ffffff';g.fillText(String(opts.num||L.num||10),0,-93*ks);
 g.fillStyle=(L&&L.skin)||'#e6b48c';g.beginPath();g.arc(0,-143*ks,15*ks,0,Math.PI*2);g.fill();
 g.fillStyle=(L&&L.hairc)||'#2b1d14';g.beginPath();g.arc(0,-147*ks,15.5*ks,Math.PI*0.85,Math.PI*2.15);g.fill();
 g.restore();
 if(opts.label)drawTag25(g,gd.x,gd.y+6,'#'+(opts.num||L.num||10)+' '+opts.label,!!opts.me,H);
}
function drawPlayer25Front(g,proj,wx,wy,wz,kit,opts,H){
 opts=opts||{};
 var p=proj(wx,wy,wz),gd=proj(wx,0,wz),gs=p.s/38;
 g.save();g.translate(p.x,p.y);
 g.fillStyle='rgba(0,0,0,0.34)';g.beginPath();g.ellipse(0,gd.y-p.y+2,22*gs,5.5*gs,0,0,Math.PI*2);g.fill();
 if(opts.rot)g.rotate(opts.rot);
 g.strokeStyle=opts.gk?'#141926':kit.a;g.lineWidth=7.5*gs;g.lineCap='round';
 var st=opts.run?Math.sin((opts.t||0)*16)*6*gs:0;
 g.beginPath();g.moveTo(-6.5*gs,-24*gs);g.lineTo(-9*gs,st);g.moveTo(6.5*gs,-24*gs);g.lineTo(9*gs,-st);g.stroke();
 g.fillStyle=opts.gk?'#141926':kit.b;g.beginPath();g.roundRect(-13*gs,-36*gs,26*gs,16*gs,4*gs);g.fill();
 g.save();g.beginPath();g.roundRect(-14*gs,-62*gs,28*gs,32*gs,7*gs);g.clip();
 var jCol=opts.gk?'#f5c542':kit.a;
 g.fillStyle=jCol;g.fillRect(-16*gs,-64*gs,32*gs,36*gs);
 if(!opts.gk&&kit.st){g.fillStyle=kit.b;for(var sx=-14;sx<16;sx+=8)g.fillRect(sx*gs,-64*gs,4*gs,36*gs);}
 g.restore();
 g.strokeStyle='rgba(10,16,30,0.38)';g.lineWidth=Math.max(1,1.3*gs);
 g.beginPath();g.roundRect(-14*gs,-62*gs,28*gs,32*gs,7*gs);g.stroke();
 var arm=opts.armUp||0;
 g.strokeStyle=jCol;g.lineWidth=7*gs;
 g.beginPath();g.moveTo(-12*gs,-56*gs);g.lineTo((-22-16*arm)*gs,(-40-34*arm)*gs);g.moveTo(12*gs,-56*gs);g.lineTo((22+16*arm)*gs,(-40-34*arm)*gs);g.stroke();
 if(opts.gk){
  g.fillStyle='#f8fafc';
  g.beginPath();g.arc((-22-16*arm)*gs,(-40-34*arm)*gs,5.2*gs,0,Math.PI*2);g.arc((22+16*arm)*gs,(-40-34*arm)*gs,5.2*gs,0,Math.PI*2);g.fill();
 }
 if(opts.num!=null){
  var lightJ=!opts.gk&&!kit.st&&/^#([e-f][0-9a-f]){3}/i.test(jCol);
  g.font='800 '+Math.max(10,Math.round(15*gs))+'px "Barlow Condensed",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';
  if(lightJ){g.fillStyle='#101828';g.fillText(String(opts.num),0,-46*gs);}
  else{g.lineWidth=2.8;g.strokeStyle='rgba(0,0,0,0.82)';g.strokeText(String(opts.num),0,-46*gs);g.fillStyle='#ffffff';g.fillText(String(opts.num),0,-46*gs);}
 }
 g.fillStyle=opts.skin||'#e0b48a';g.beginPath();g.arc(0,-73*gs,9.2*gs,0,Math.PI*2);g.fill();
 g.fillStyle=opts.hairc||'#231914';g.beginPath();g.arc(0,-76*gs,9.4*gs,Math.PI,Math.PI*2);g.fill();
 g.restore();
 if(opts.label)drawTag25(g,gd.x,gd.y+5,'#'+(opts.num||1)+' '+opts.label,!!opts.gold,H);
}
function drawBall25(g,proj,evalFn,t,tTrailStart,tTrailEnd,trailCol){
 var b3=evalFn(t),bp=proj(b3[0],b3[1],b3[2]),bgd=proj(b3[0],0,b3[2]);
 var br=Math.max(4.2,0.125*bp.s);
 if(t>tTrailStart&&t<tTrailEnd){
  g.save();g.lineCap='round';
  for(var k=11;k>=1;k--){
   var pA=evalFn(Math.max(tTrailStart,t-k*0.02)),pB=evalFn(Math.max(tTrailStart,t-(k-1)*0.02));
   var sA=proj(pA[0],pA[1],pA[2]),sB=proj(pB[0],pB[1],pB[2]),al=1-k/12;
   g.strokeStyle=trailCol||'rgba(245,197,66,'+(al*0.62).toFixed(2)+')';g.globalAlpha=al*0.72;
   g.lineWidth=Math.max(1.5,al*br*1.35);
   g.beginPath();g.moveTo(sA.x,sA.y);g.lineTo(sB.x,sB.y);g.stroke();
  }
  g.restore();
 }
 var shR=Math.max(3.8,0.16*bgd.s);
 var shGr=g.createRadialGradient(bgd.x,bgd.y,1,bgd.x,bgd.y,shR*1.4);
 shGr.addColorStop(0,'rgba(0,0,0,'+Math.max(0.1,0.52-b3[1]*0.11)+')');shGr.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=shGr;g.beginPath();g.ellipse(bgd.x,bgd.y,shR*1.4,shR*0.5,0,0,Math.PI*2);g.fill();
 var bGrad=g.createRadialGradient(bp.x-br*0.3,bp.y-br*0.3,1,bp.x,bp.y,br);
 bGrad.addColorStop(0,'#ffffff');bGrad.addColorStop(0.75,'#e2eaf5');bGrad.addColorStop(1,'#8897b0');
 g.fillStyle=bGrad;g.beginPath();g.arc(bp.x,bp.y,br,0,Math.PI*2);g.fill();
 g.strokeStyle='#141b2c';g.lineWidth=1.2;g.stroke();
 g.fillStyle='#141b2c';g.beginPath();g.arc(bp.x,bp.y,br*0.32,0,Math.PI*2);g.fill();
}

/* ==================== BLOQUE A · NUEVAS ESCENAS 2,5D ==================== */
/* 1. MANO A MANO (1 vs 1): vaselina ('chip'), regate al portero ('round') o disparo cruzado ('low') */
function run1v1_25(cv,g,W,H,P,kit,opp,L,still,id){
 var ok=P.ok!==0&&P.ok!==false,goal=P.gk==='g'||(ok&&P.shot!==0);
 var st=P.style||(/vaselina|picar|globo/i.test(P.n||'')?'chip':/regat/i.test(P.n||'')?'round':'low');
 var proj=makeCam25(W,H,2.05,19.5,580,0.48);
 var meName=a2dShortName(P.meName||(typeof S!=='undefined'&&S&&S.name),'Tú');
 var gkName=a2dShortName(P.opp,'Portero');
 var tAct=0.95,tEnd=st==='round'?1.85:1.72,total=tEnd+1.1;
 var tx=goal?(st==='chip'?0.35:st==='round'?-1.1:2.45):(st==='chip'?0.4:2.1);
 var ty=goal?(st==='chip'?1.35:0.45):1.15;
 function evalMe(t){
  if(st==='round'){
   var u=a2dEaseIO(Math.min(1,t/1.38));
   var wx=u<0.55?lerp(-0.3,-0.15,u/0.55):lerp(-0.15,-2.35,(u-0.55)/0.45);
   var wz=lerp(16.2,7.2,u);
   return {x:wx,z:wz,run:t<1.45,kick:t>1.25&&t<1.55?Math.sin((t-1.25)/0.3*Math.PI):0};
  }
  var u2=a2dEaseIO(Math.min(1,t/tAct));
  return {x:lerp(-0.8,-0.25,u2),z:lerp(16.6,11.6,u2),run:t<tAct,kick:t>tAct-0.12&&t<tAct+0.25?Math.sin((t-tAct+0.12)/0.37*Math.PI):0};
 }
 function evalBall(t){
  var m=evalMe(t);
  if(st==='round'){
   if(t<1.32)return [m.x+0.12,0.12,m.z-0.65];
   if(t<=tEnd){var u=a2dEaseOut((t-1.32)/(tEnd-1.32));return [lerp(m.x+0.12,goal?-0.8:3.9,u),0.12,lerp(m.z-0.65,-0.5,u)];}
   var d=a2dEaseOut(Math.min(1,(t-tEnd)/0.4));return [lerp(-0.8,-0.8,d),0.12,lerp(-0.5,-1.7,d)];
  }
  if(t<=tAct)return [m.x+0.18,0.12,m.z-0.65];
  if(t<=tEnd){
   var u=a2dEaseOut((t-tAct)/(tEnd-tAct));
   var peak=st==='chip'?2.75:0.25,tz=goal?-0.5:6.4;
   var by=st==='chip'?0.12+(ty-0.12)*u+Math.sin(u*Math.PI)*peak:0.12+(ty-0.12)*u+Math.sin(u*Math.PI)*0.22;
   return [lerp(0.0,tx,u),by,lerp(10.95,tz,u)];
  }
  var u3=Math.min(1,(t-tEnd)/0.5);
  if(goal)return [tx,Math.max(0.12,ty*(1-u3*u3)),lerp(-0.5,-1.75,a2dEaseOut(u3))];
  return [tx+(tx>0?2.6:-2.6)*u3,Math.max(0.12,ty*(1-u3)+Math.sin(u3*Math.PI)*0.7),6.4+2.8*u3];
 }
 var lbl=goal?(st==='chip'?'¡QUÉ VASELINA!':st==='round'?'¡REGATE AL PORTERO!':'¡GOOOL EN EL MANO A MANO!'):'¡PARADÓN DEL PORTERO!';
 var lblCol=goal?'#f5c542':'#5aa9ff',t0=performance.now();
 function drawFrame(t){
  g.clearRect(0,0,W,H);
  drawStadium25(g,W,H,proj,kit,opp,t,goal&&t>=tEnd);
  var rip=goal&&t>=tEnd?Math.sin((t-tEnd)*22)*Math.exp(-(t-tEnd)*3.8)*0.45:0;
  drawGoal25(g,proj,rip,tx,ty);
  /* portero sale a achicar y se lanza */
  var gkZ=lerp(1.0,7.2,a2dEaseOut(Math.min(1,t/0.9)));
  var dv=t>tAct-0.05?Math.min(1,(t-tAct+0.05)/0.5):0;
  var gkX=st==='round'?lerp(0,1.25,dv):lerp(0,goal&&st==='chip'?0:(tx>0?1.8:-1.8),dv);
  var gkRot=st==='chip'?0:(tx>=0?1.15:-1.15)*dv;
  drawPlayer25Front(g,proj,gkX,Math.sin(dv*Math.PI)*0.25,gkZ,opp,{gk:true,num:1,label:gkName,rot:gkRot,armUp:0.5+dv*0.5,run:t<0.85,t:t},H);
  var m=evalMe(t);
  drawBall25(g,proj,evalBall,t,st==='round'?1.32:tAct,tEnd+0.25,goal?'#f5c542':'#5aa9ff');
  drawPlayer25Back(g,proj,m.x,0,m.z,kit,L,{me:1,num:L.num||10,label:meName,run:m.run,kick:m.kick,t:t},H);
  if(t>=tEnd-0.05)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.05)/0.35);
 }
 if(still){drawFrame(total);return;}
 function step(now){var t=(now-t0)/1000;drawFrame(Math.min(t,total));if(t<total&&cv.isConnected)ANIM2D_RAF[id]=requestAnimationFrame(step);}
 ANIM2D_RAF[id]=requestAnimationFrame(step);
}

/* 2. FALTA DIRECTA 2,5D: vista detrás del lanzador, barrera de 4 rivales saltando y rosca a la escuadra */
function runFK25(cv,g,W,H,P,kit,opp,L,still,id){
 var goal=P.gk==='g'||(P.ok&&P.shot);
 var proj=makeCam25(W,H,2.15,24.8,650,0.47);
 var side=(P.min||10)%2?-1:1;
 var meName=a2dShortName(P.meName||(typeof S!=='undefined'&&S&&S.name),'Tú');
 var gkName=a2dShortName(P.opp,'Portero');
 var tKick=0.88,tEnd=1.82,total=tEnd+1.15;
 var tx=goal?side*3.05:P.ok?side*2.9:side*2.2,ty=goal?2.12:P.ok?2.48:1.65,tz=goal?-0.5:0.25;
 function evalBall(t){
  if(t<=tKick)return [0,0.12,20.2];
  if(t<=tEnd){
   var u=(t-tKick)/(tEnd-tKick),e=1-Math.pow(1-u,1.18);
   var curve=-side*1.55*Math.sin(u*Math.PI);
   var lift=2.15*Math.sin(u*Math.PI);
   return [tx*e+curve,0.12+(ty-0.12)*e+lift,20.2+(tz-20.2)*e];
  }
  var u2=Math.min(1,(t-tEnd)/0.5);
  if(goal)return [tx*(1-0.05*u2),Math.max(0.12,ty*(1-u2*u2)),lerp(tz,-1.8,a2dEaseOut(u2))];
  return [tx+side*2.8*u2,Math.max(0.12,ty+Math.sin(u2*Math.PI)*1.1-u2*1.4),tz+3.8*u2];
 }
 var lbl=goal?'¡GOLAZO DE FALTA!':P.ok?'¡AL LARGUERO!':'¡PARADÓN!';
 var lblCol=goal?'#f5c542':P.ok?'#ffb547':'#5aa9ff',t0=performance.now();
 function drawFrame(t){
  g.clearRect(0,0,W,H);
  drawStadium25(g,W,H,proj,kit,opp,t,goal&&t>=tEnd);
  var rip=goal&&t>=tEnd?Math.sin((t-tEnd)*22)*Math.exp(-(t-tEnd)*3.8)*0.48:0;
  drawGoal25(g,proj,rip,tx,ty);
  /* portero colocado al palo contrario y estirándose */
  var dv=t>tKick+0.35?Math.min(1,(t-tKick-0.35)/0.55):0;
  var gkX=-side*0.9+side*(goal?2.5:2.9)*a2dEaseOut(dv);
  drawPlayer25Front(g,proj,gkX,Math.sin(dv*Math.PI)*0.45,0.35,opp,{gk:true,num:1,label:gkName,rot:side*1.2*dv,armUp:0.2+dv*0.85,t:t},H);
  /* barrera de 4 jugadores con dorsales que saltan juntos al golpeo */
  var jmp=t>tKick+0.05&&t<tKick+0.68?Math.sin((t-tKick-0.05)/0.63*Math.PI)*0.55:0;
  [-1.05,-0.35,0.35,1.05].forEach(function(wx,wi){
   drawPlayer25Front(g,proj,wx+side*0.45,jmp,11.8,opp,{num:[3,4,6,8][wi],armUp:0.1,t:t},H);
  });
  drawBall25(g,proj,evalBall,t,tKick,tEnd+0.25,goal?'#f5c542':'#ffb547');
  var ru=a2dEaseIO(Math.min(1,t/tKick));
  var kickS=t>tKick-0.14&&t<tKick+0.28?Math.sin((t-tKick+0.14)/0.42*Math.PI):0;
  drawPlayer25Back(g,proj,lerp(-1.4,-0.35,ru),0,lerp(22.6,20.45,ru),kit,L,{me:1,num:L.num||10,label:meName,run:t<tKick,kick:kickS,t:t},H);
  if(t>=tEnd-0.05)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.05)/0.35);
 }
 if(still){drawFrame(total);return;}
 function step(now){var t=(now-t0)/1000;drawFrame(Math.min(t,total));if(t<total&&cv.isConnected)ANIM2D_RAF[id]=requestAnimationFrame(step);}
 ANIM2D_RAF[id]=requestAnimationFrame(step);
}

/* 3. TRALLAZO LEJANO / VOLEA / PARADÓN PORTERO EN 2,5D */
function runLongShot25(cv,g,W,H,P,kit,opp,L,still,id){
 var isGK=P.anim==='gksave',ok=P.ok!==0&&P.ok!==false,goal=!isGK&&(P.gk==='g'||(ok&&P.shot));
 var proj=makeCam25(W,H,2.05,22.8,610,0.48);
 var side=(P.min||7)%2?-1:1;
 var meName=a2dShortName(P.meName||(typeof S!=='undefined'&&S&&S.name),'Tú');
 var oppName=a2dShortName(P.opp,isGK?'Delantero':'Central'),oppNum=P.oppNum||(isGK?9:4);
 var tKick=0.78,tEnd=1.56,total=tEnd+1.15;
 var tx=side*2.95,ty=goal||isGK?2.05:1.55,tz=goal?-0.5:0.35;
 function evalBall(t){
  if(t<=tKick){var u0=a2dEaseIO(t/tKick);return [lerp(side*-1.6,0,u0),0.12,lerp(20.4,18.2,u0)];}
  if(t<=tEnd){
   var u=(t-tKick)/(tEnd-tKick),e=1-Math.pow(1-u,1.15);
   var curve=-side*1.05*Math.sin(u*Math.PI),lift=1.15*Math.sin(u*Math.PI);
   return [tx*e+curve,0.12+(ty-0.12)*e+lift,18.2+(tz-18.2)*e];
  }
  var u2=Math.min(1,(t-tEnd)/0.5);
  if(goal)return [tx*(1-0.06*u2),Math.max(0.12,ty*(1-u2*u2)),lerp(tz,-1.8,a2dEaseOut(u2))];
  return [tx+side*3.2*u2,Math.max(0.12,ty+Math.sin(u2*Math.PI)*0.8-u2*1.2),tz+4.2*u2];
 }
 var lbl=isGK?(ok?'¡PARADÓN A LA ESCUADRA!':'¡GOL IMPARABLE!'):(goal?'¡MISIL A LA ESCUADRA!':'¡DESVÍA EL PORTERO!');
 var lblCol=isGK?(ok?'#2bd47d':'#ff6b6b'):(goal?'#f5c542':'#5aa9ff'),t0=performance.now();
 function drawFrame(t){
  g.clearRect(0,0,W,H);
  drawStadium25(g,W,H,proj,kit,opp,t,(goal||(isGK&&ok))&&t>=tEnd);
  var rip=goal&&t>=tEnd?Math.sin((t-tEnd)*24)*Math.exp(-(t-tEnd)*3.8)*0.5:0;
  drawGoal25(g,proj,rip,tx,ty);
  /* portero volando */
  var dv=t>tKick+0.2?Math.min(1,(t-tKick-0.2)/0.52):0;
  var gkX=side*(goal?2.1:2.85)*a2dEaseOut(dv);
  drawPlayer25Front(g,proj,gkX,Math.sin(dv*Math.PI)*0.55,0.35,isGK?kit:opp,{gk:true,num:1,label:isGK?meName:'Portero',gold:isGK,rot:side*1.28*dv,armUp:0.25+dv*0.8,t:t},H);
  /* defensa saliendo a taponar */
  if(!isGK){
   var du=a2dEaseOut(Math.min(1,t/1.0));
   drawPlayer25Front(g,proj,lerp(side*2.6,side*1.1,du),0,lerp(13.5,15.4,du),opp,{num:oppNum,label:oppName,run:t<0.95,t:t},H);
  }
  drawBall25(g,proj,evalBall,t,tKick,tEnd+0.25,goal?'#f5c542':'#ff6b6b');
  var ru=a2dEaseIO(Math.min(1,t/tKick));
  var kickS=t>tKick-0.14&&t<tKick+0.28?Math.sin((t-tKick+0.14)/0.42*Math.PI):0;
  drawPlayer25Back(g,proj,lerp(side*-1.8,-0.25,ru),0,lerp(20.7,18.45,ru),isGK?opp:kit,isGK?{skin:'#dfb08a',hairc:'#231914',num:oppNum}:L,{me:!isGK,num:isGK?oppNum:(L.num||10),label:isGK?oppName:meName,run:t<tKick,kick:kickS,t:t},H);
  if(t>=tEnd-0.05)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.05)/0.35);
 }
 if(still){drawFrame(total);return;}
 function step(now){var t=(now-t0)/1000;drawFrame(Math.min(t,total));if(t<total&&cv.isConnected)ANIM2D_RAF[id]=requestAnimationFrame(step);}
 ANIM2D_RAF[id]=requestAnimationFrame(step);
}

/* ==================== BLOQUE B · COREOGRAFÍAS 2D AVANZADAS ==================== */
function runChoreo2D(cv,g,W,H,P,kit,opp,L,still,id,kind){
 var ok=P.ok!==0&&P.ok!==false,goal=P.gk==='g'||P.gk==='a'||(ok&&P.shot&&/Gol/.test(P.res||''));
 var meName=a2dShortName(P.meName||(typeof S!=='undefined'&&S&&S.name),'Tú');
 var oppName=a2dShortName(P.opp,'Central'),oppNum=P.oppNum||4;
 var mateName=a2dShortName(P.with,'Compañero'),mateNum=P.withNum||9;
 var gx=W-18,gy=H/2,t0=performance.now();

 /* 1. CONTRAATAQUE 3 vs 2 */
 if(kind==='counter'){
  var tPass=0.95,tShot=1.65,tEnd=2.18,total=tEnd+1.0;
  function evBall(t){
   if(t<tPass){var u=a2dEaseIO(t/tPass);return [lerp(130,360,u),lerp(gy,gy-10,u),0];}
   if(t<tShot){
    var u2=a2dEaseIO((t-tPass)/(tShot-tPass));
    if(!ok){var pt0=qBez([360,gy-10],[410,gy+20],[435,gy+16],u2);return [pt0[0],pt0[1],6*Math.sin(u2*Math.PI)];}
    var pt1=qBez([360,gy-10],[435,gy-55],[510,gy-68],u2);return [pt1[0],pt1[1],14*Math.sin(u2*Math.PI)];
   }
   var u3=a2dEaseOut(Math.min(1,(t-tShot)/(tEnd-tShot)));
   if(!ok)return [lerp(435,280,u3),lerp(gy+16,gy+40,u3),16*Math.sin(u3*Math.PI)];
   if(goal){var pt2=qBez([510,gy-68],[568,gy-36],[gx+6,gy+12],u3);return [pt2[0],pt2[1],16*Math.sin(u3*Math.PI)];}
   return [lerp(510,gx-20,u3),lerp(gy-68,gy-26,u3),10*Math.sin(u3*Math.PI)];
  }
  var lbl=goal?'¡CONTRA LETAL!':ok?'¡CONTRAATAQUE!':'CONTRA CORTADA',lblCol=goal?'#f5c542':ok?'#3ddc84':'#ff6b6b';
  var draw=function(t){
   g.clearRect(0,0,W,H);a2dPitch(g,W,H,false);
   var u1=a2dEaseIO(Math.min(1,t/1.5)),u2=a2dEaseIO(Math.min(1,t/tShot));
   var b=evBall(t),trail=[];if(t>tPass&&t<tEnd+0.2)for(var k=11;k>=0;k--)trail.push(evBall(Math.max(tPass,t-k*0.022)));
   a2dPlayer(g,W-28,gy+(t>tShot&&goal?18*Math.min(1,(t-tShot)/0.5):0),Math.PI,{a:'#f5c542',b:'#111',st:0},{num:1,label:'Portero',t:t});
   a2dPlayer(g,lerp(340,460,u1),lerp(gy-36,gy-14,u1),Math.PI,opp,{num:oppNum,label:oppName,run:u1<0.98,t:t});
   a2dPlayer(g,lerp(355,445,u1),lerp(gy+46,gy+26,u1),Math.PI,opp,{num:5,run:u1<0.98,t:t});
   a2dPlayer(g,lerp(185,510,u2),lerp(gy-92,gy-68,u2),0.3,kit,{num:mateNum,label:mateName,run:u2<0.98,t:t});
   a2dPlayer(g,lerp(190,485,u2),lerp(gy+92,gy+62,u2),-0.25,kit,{num:7,run:u2<0.98,t:t});
   a2dPlayer(g,lerp(114,352,Math.min(1,t/tPass)),lerp(gy,gy-10,Math.min(1,t/tPass)),0,kit,{me:1,num:L.num||10,label:meName,run:t<tPass+0.2,t:t});
   a2dBall(g,b[0],b[1],b[2],trail,goal?'#f5c542':'#3ddc84');
   if(t>=tEnd-0.06)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.06)/0.34);
  };
  return startLoop2D(cv,id,still,total,t0,draw);
 }

 /* 2. PARED (1-2) ENTRE LÍNEAS */
 if(kind==='wallpass'){
  var t1=0.65,t2=1.28,tEnd=1.95,total=tEnd+1.0;
  function evBall(t){
   if(t<t1){var u=a2dEaseIO(t/t1);return [lerp(240,365,u),lerp(gy+42,gy-26,u),0];}
   if(t<t2){var u2=a2dEaseIO((t-t1)/(t2-t1));return ok?[lerp(365,485,u2),lerp(gy-26,gy+28,u2),6*Math.sin(u2*Math.PI)]:[lerp(365,425,u2),lerp(gy-26,gy+6,u2),0];}
   var u3=a2dEaseOut(Math.min(1,(t-t2)/(tEnd-t2)));
   if(!ok)return [lerp(425,280,u3),lerp(gy+6,gy-12,u3),12*Math.sin(u3*Math.PI)];
   if(goal){var pt=qBez([485,gy+28],[550,gy+6],[gx+6,gy-12],u3);return [pt[0],pt[1],18*Math.sin(u3*Math.PI)];}
   return [lerp(485,548,u3),lerp(gy+28,gy+16,u3),0];
  }
  var lbl=goal?'¡PARED Y GOLAZO!':ok?'¡PARED PERFECTA!':'PASE CORTADO',lblCol=goal?'#f5c542':ok?'#3ddc84':'#ff6b6b';
  var draw=function(t){
   g.clearRect(0,0,W,H);a2dPitch(g,W,H,false);
   /* triángulo táctico de la pared */
   g.save();g.setLineDash([5,5]);g.strokeStyle='rgba(43,212,125,0.32)';g.lineWidth=2;
   g.beginPath();g.moveTo(240,gy+42);g.lineTo(365,gy-26);g.lineTo(485,gy+28);g.stroke();g.restore();
   var b=evBall(t),trail=[];if(t>0.1&&t<tEnd+0.2)for(var k=11;k>=0;k--)trail.push(evBall(Math.max(0,t-k*0.02)));
   var meU=a2dEaseIO(Math.min(1,Math.max(0,(t-0.3)/1.0)));
   a2dPlayer(g,W-28,gy-(goal&&t>t2?20*Math.min(1,(t-t2)/0.5):0),Math.PI,{a:'#f5c542',b:'#111',st:0},{num:1,label:'Portero',t:t});
   a2dPlayer(g,lerp(335,418,meU),lerp(gy+36,gy+12,meU),Math.PI,opp,{num:oppNum,label:oppName,run:meU<0.95,t:t});
   a2dPlayer(g,445,gy-54,Math.PI,opp,{num:5,t:t});
   a2dPlayer(g,368,gy-32,Math.PI*0.35,kit,{num:mateNum,label:mateName,t:t});
   a2dPlayer(g,lerp(228,478,meU),lerp(gy+42,gy+28,meU),0,kit,{me:1,num:L.num||10,label:meName,run:meU<0.98,t:t});
   a2dBall(g,b[0],b[1],b[2],trail,goal?'#f5c542':'#2bd47d');
   if(t>=tEnd-0.06)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.06)/0.34);
  };
  return startLoop2D(cv,id,still,total,t0,draw);
 }

 /* 3. REGATE / BICICLETA / CAÑO 1 vs 1 */
 if(kind==='dribble'){
  var tFeint=0.85,tEnd=1.95,total=tEnd+1.0;
  function evMe(t){
   var u=a2dEaseIO(Math.min(1,t/1.55));
   var wx=lerp(235,480,u);
   var wy=gy+Math.sin(u*Math.PI*2)*(ok?-44:12);
   return {x:wx,y:wy,run:u<0.98};
  }
  function evBall(t){
   var m=evMe(t);
   if(!ok&&t>tFeint){var u=a2dEaseOut(Math.min(1,(t-tFeint)/0.8));return [lerp(370,240,u),lerp(gy,gy+24,u),6*Math.sin(u*Math.PI)];}
   if(goal&&t>1.42){var u2=a2dEaseOut(Math.min(1,(t-1.42)/(tEnd-1.42)));var pt=qBez([468,gy-16],[540,gy-32],[gx+6,gy+12],u2);return [pt[0],pt[1],18*Math.sin(u2*Math.PI)];}
   return [m.x+16,m.y,0];
  }
  var lbl=goal?'¡REGATE Y GOLAZO!':ok?'¡QUÉ REGATE!':'ENTRADA DEL RIVAL',lblCol=goal?'#f5c542':ok?'#3ddc84':'#ff6b6b';
  var draw=function(t){
   g.clearRect(0,0,W,H);a2dPitch(g,W,H,false);
   var m=evMe(t),b=evBall(t),trail=[];
   if(t>tFeint&&t<tEnd+0.2)for(var k=11;k>=0;k--)trail.push(evBall(Math.max(tFeint,t-k*0.02)));
   /* onda de finta cuando rompe al defensa */
   if(ok&&t>tFeint&&t<tFeint+0.55){
    var rp=(t-tFeint)/0.55;
    g.save();g.strokeStyle='rgba(43,212,125,'+(1-rp)*0.85+')';g.lineWidth=3.5;
    g.beginPath();g.arc(365,gy-18,12+rp*38,0,Math.PI*2);g.stroke();g.restore();
   }
   var rvX=ok&&t>tFeint?lerp(372,340,a2dEaseOut(Math.min(1,(t-tFeint)/0.5))):lerp(405,372,Math.min(1,t/tFeint));
   var rvY=ok&&t>tFeint?lerp(gy,gy+34,a2dEaseOut(Math.min(1,(t-tFeint)/0.5))):gy;
   a2dPlayer(g,W-28,gy+(goal&&t>1.42?20*Math.min(1,(t-1.42)/0.5):0),Math.PI,{a:'#f5c542',b:'#111',st:0},{num:1,label:'Portero',t:t});
   a2dPlayer(g,rvX,rvY,Math.atan2(m.y-rvY,m.x-rvX),opp,{num:oppNum,label:oppName,run:t<tFeint,t:t});
   a2dPlayer(g,m.x,m.y,0,kit,{me:1,num:L.num||10,label:meName,run:m.run,t:t});
   a2dBall(g,b[0],b[1],b[2],trail,goal?'#f5c542':'#2bd47d');
   if(t>=tEnd-0.06)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.06)/0.34);
  };
  return startLoop2D(cv,id,still,total,t0,draw);
 }

 /* 4. CENTRO AL SEGUNDO PALO + CABEZAZO / VOLEA */
 if(kind==='cross2'){
  var tCross=0.65,tHit=1.42,tEnd=1.92,total=tEnd+1.0,wY0=H-44,wY1=H-52;
  function evBall(t){
   if(t<tCross){var u=a2dEaseIO(t/tCross);return [lerp(420,554,u),lerp(wY0,wY1,u),0];}
   if(t<tHit){var u2=a2dEaseIO((t-tCross)/(tHit-tCross)),pt=qBez([554,wY1],[582,gy],[516,gy-52],u2);return [pt[0],pt[1],Math.sin(u2*Math.PI)*48];}
   var u3=a2dEaseOut(Math.min(1,(t-tHit)/(tEnd-tHit)));
   if(goal){var pt2=qBez([516,gy-52],[568,gy-24],[gx+6,gy+16],u3);return [pt2[0],pt2[1],14*Math.sin(u3*Math.PI)];}
   if(ok)return [lerp(516,gx+6,u3),lerp(gy-52,gy+56,u3),20*Math.sin(u3*Math.PI)];
   return [lerp(516,330,u3),lerp(gy-52,gy-18,u3),28*Math.sin(u3*Math.PI)];
  }
  var lbl=goal?'¡REMATE AL SEGUNDO PALO!':ok?'¡CASI GOL!':'DESPEJA LA DEFENSA',lblCol=goal?'#f5c542':ok?'#5aa9ff':'#ff6b6b';
  var draw=function(t){
   g.clearRect(0,0,W,H);a2dPitch(g,W,H,true);
   var b=evBall(t),trail=[];if(t>tCross&&t<tEnd+0.2)for(var k=12;k>=0;k--)trail.push(evBall(Math.max(tCross,t-k*0.022)));
   var uRun=a2dEaseIO(Math.min(1,t/tHit)),wU=a2dEaseIO(Math.min(1,t/tCross));
   g.save();g.setLineDash([6,6]);g.strokeStyle='rgba(255,255,255,0.26)';g.lineWidth=2;
   g.beginPath();g.moveTo(554,wY1);g.quadraticCurveTo(582,gy,516,gy-52);g.stroke();g.restore();
   a2dPlayer(g,W-30,gy-(t>tCross?14*Math.min(1,(t-tCross)/0.7):0)+(goal&&t>tHit?26*Math.min(1,(t-tHit)/0.45):0),Math.PI,{a:'#f5c542',b:'#111',st:0},{num:1,label:'Portero',t:t});
   a2dPlayer(g,lerp(475,512,uRun),lerp(gy-20,gy-30,uRun),Math.PI,opp,{num:oppNum,label:oppName,run:uRun<0.98,t:t});
   a2dPlayer(g,520,gy+28,Math.PI,opp,{num:5,t:t});
   a2dPlayer(g,lerp(408,548,wU),lerp(wY0,wY1,wU),-Math.PI*0.45,kit,{num:mateNum,label:mateName,run:wU<0.98,t:t});
   a2dPlayer(g,lerp(418,512,uRun),lerp(gy-82,gy-54,uRun),0.3,kit,{me:1,num:L.num||10,label:meName,run:uRun<0.98,t:t});
   a2dBall(g,b[0],b[1],b[2],trail,goal?'#f5c542':'#ffffff');
   if(t>=tEnd-0.06)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.06)/0.34);
  };
  return startLoop2D(cv,id,still,total,t0,draw);
 }

 /* 5. SALVADA BAJO PALOS / CORTE HEROICO */
 if(kind==='goalline'){
  var tShot=0.72,tSave=1.35,tEnd=1.95,total=tEnd+1.0;
  function evBall(t){
   if(t<tShot){var u=a2dEaseIO(t/tShot);return [lerp(245,155,u),lerp(gy-34,gy-18,u),0];}
   if(t<tSave){var u2=a2dEaseIO((t-tShot)/(tSave-tShot));return [lerp(155,24,u2),lerp(gy-18,gy+6,u2),8*Math.sin(u2*Math.PI)];}
   var u3=a2dEaseOut(Math.min(1,(t-tSave)/(tEnd-tSave)));
   if(ok){var pt=qBez([24,gy+6],[130,gy-50],[255,gy-78],u3);return [pt[0],pt[1],32*Math.sin(u3*Math.PI)];}
   return [lerp(24,10,u3),gy+6,0];
  }
  var lbl=ok?'¡SALVADA BAJO PALOS!':'GOL DEL RIVAL',lblCol=ok?'#2bd47d':'#ff6b6b';
  var draw=function(t){
   g.clearRect(0,0,W,H);a2dPitch(g,W,H,false);
   var b=evBall(t),trail=[];if(t>tShot&&t<tEnd+0.2)for(var k=11;k>=0;k--)trail.push(evBall(Math.max(tShot,t-k*0.02)));
   var meU=a2dEaseOut(Math.min(1,t/tSave)),rvU=a2dEaseIO(Math.min(1,t/tShot));
   if(ok&&t>=tSave&&t<tSave+0.55){
    var rp=(t-tSave)/0.55;
    g.save();g.strokeStyle='rgba(43,212,125,'+(1-rp)*0.9+')';g.lineWidth=4;
    g.beginPath();g.arc(24,gy+6,10+rp*40,0,Math.PI*2);g.stroke();g.restore();
   }
   a2dPlayer(g,92,gy-36,0.4,{a:'#f5c542',b:'#111',st:0},{num:1,label:'Portero',t:t});
   a2dPlayer(g,lerp(260,162,rvU),lerp(gy-34,gy-18,rvU),Math.PI,opp,{num:oppNum,label:oppName,run:rvU<0.98,t:t});
   a2dPlayer(g,lerp(168,ok?28:56,meU),lerp(gy+64,gy+8,meU),Math.PI*1.15,kit,{me:1,num:L.num||10,label:meName,run:meU<0.98,t:t});
   a2dBall(g,b[0],b[1],b[2],trail,ok?'#2bd47d':'#ff6b6b');
   if(t>=tEnd-0.06)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.06)/0.34);
  };
  return startLoop2D(cv,id,still,total,t0,draw);
 }

 /* 6. CAMBIO DE ORIENTACIÓN / PASE LARGO DE 45 METROS */
 var tKick=0.55,tEnd=1.78,total=tEnd+1.0;
 function evBall(t){
  if(t<tKick)return [165,H-56,0];
  var u=a2dEaseIO(Math.min(1,(t-tKick)/(tEnd-tKick)));
  var dst=ok?[485,56]:[365,126];
  var pt=qBez([165,H-56],[335,gy+26],dst,u);
  return [pt[0],pt[1],Math.sin(u*Math.PI)*54];
 }
 var lbl=ok?'¡CAMBIO DE ORIENTACIÓN!':'INTERCEPTADO',lblCol=ok?'#3ddc84':'#ff6b6b';
 var draw=function(t){
  g.clearRect(0,0,W,H);a2dPitch(g,W,H,false);
  var b=evBall(t),trail=[];if(t>tKick&&t<tEnd+0.2)for(var k=13;k>=0;k--)trail.push(evBall(Math.max(tKick,t-k*0.022)));
  var u=a2dEaseIO(Math.min(1,t/tEnd));
  g.save();g.setLineDash([6,6]);g.strokeStyle='rgba(43,212,125,0.3)';g.lineWidth=2;
  g.beginPath();g.moveTo(165,H-56);g.quadraticCurveTo(335,gy+26,485,56);g.stroke();g.restore();
  a2dPlayer(g,315,gy+16,Math.PI,opp,{num:6,t:t});
  a2dPlayer(g,lerp(395,ok?448:368,u),lerp(88,ok?86:124,u),Math.PI,opp,{num:oppNum,label:oppName,run:u<0.95,t:t});
  a2dPlayer(g,lerp(355,485,u),lerp(72,56,u),0,kit,{num:mateNum,label:mateName,run:u<0.98,t:t});
  a2dPlayer(g,lerp(142,162,Math.min(1,t/tKick)),H-56,-0.55,kit,{me:1,num:L.num||10,label:meName,run:t<tKick,t:t});
  a2dBall(g,b[0],b[1],b[2],trail,ok?'#2bd47d':'#ff6b6b');
  if(t>=tEnd-0.06)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.06)/0.34);
 };
 return startLoop2D(cv,id,still,total,t0,draw);
}

function startLoop2D(cv,id,still,total,t0,drawFn){
 if(still){drawFn(total);return;}
 function step(now){
  var t=(now-t0)/1000;
  drawFn(Math.min(t,total));
  if(t<total&&cv.isConnected)ANIM2D_RAF[id]=requestAnimationFrame(step);
 }
 ANIM2D_RAF[id]=requestAnimationFrame(step);
}
