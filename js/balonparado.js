/* Estrella del Balón · balón parado: penaltis, córners, faltas y centros.
   Penalti a favor: decides si lo tiras tú o se lo dejas al lanzador. Si lo tiras, eliges lado, altura y potencia.
   Influyen tus Penaltis, Tiro, Potencia, Confianza y Concentración, si el penalti te lo han hecho a ti,
   la presión del partido y el portero rival. Quitarle el penalti al lanzador sin ser capitán o líder molesta en el vestuario. */

/* ---------- jugadas de balón parado (se suman al mazo de jugadas) ---------- */
var SITC_SP_TAKE=[
 {t:'Córner a favor: lo sacas tú.',v:'DFC',anim:'corner',z:[92,8],o:[
  {n:'Centro cerrado al primer palo',sk:['bpa','cen'],ok:['pos','sal'],rk:1,ef:'att'},
  {n:'Rosca al segundo palo, a tu rematador',sk:['efe','cen'],ok:['sal','cab'],rk:2,ef:'att'},
  {n:'En corto para combinar',sk:['pas','dec'],ok:['ant','mar'],vs:'MC',rk:0,ef:'att'}]},
 {t:'Falta lateral: la botas tú al área.',v:'DFC',anim:'cross',z:[76,16],o:[
  {n:'Centro tenso a media altura',sk:['bpa','cen'],ok:['pos','ant'],rk:1,ef:'att'},
  {n:'Con rosca buscando el remate',sk:['efe','bpa'],ok:['sal','cab'],rk:2,ef:'att'},
  {n:'Sacar rápido en corto',sk:['pas','vis'],ok:['ant','mar'],vs:'MC',rk:0,ef:'att'}]},
 {t:'Falta directa a 25 metros.',v:'POR',anim:'fk',z:[72,50],o:[
  {n:'Rosca por encima de la barrera',sk:['efe','bpa'],ok:['ref','sal'],rk:2,ef:'att',shot:1},
  {n:'Chut potente al palo del portero',sk:['pot','tir'],ok:['ref','pos'],rk:1,ef:'att',shot:1},
  {n:'Pase al compañero que entra',sk:['pas','vis'],ok:['ant','pos'],vs:'MCD',rk:0,ef:'att'}]}
];
var SITC_SP_AREA=[
 {t:'Córner a favor: atacas el área.',v:'DFC',anim:'corner',z:[90,46],o:[
  {n:'Cabezazo en el primer palo',sk:['cab','des'],ok:['sal','mar'],rk:1,ef:'att',shot:1},
  {n:'Desmarque al segundo palo y volea',sk:['des','pot'],ok:['mar','pos'],rk:2,ef:'att',shot:1},
  {n:'Bloquear al marcador para un compañero',sk:['fue','pos'],ok:['fue','mar'],rk:0,ef:'att'}]},
 {t:'Centro desde la banda al corazón del área.',v:'DFC',anim:'cross',z:[86,44],o:[
  {n:'Anticiparte al central y rematar',sk:['des','cab'],ok:['ant','sal'],rk:1,ef:'att',shot:1},
  {n:'Controlar con el pecho y chutar',sk:['ctl','pot'],ok:['ent','pos'],rk:2,ef:'att',shot:1},
  {n:'Dejarla de cabeza para el que llega',sk:['cab','vis'],ok:['sal','mar'],rk:0,ef:'att'}]}
];
function spPools(key){var t=['MC','MP','EXT','INT','LAT'].indexOf(key)>=0,a=['DC','DFC','MCD','MC'].indexOf(key)>=0;return (t?SITC_SP_TAKE:[]).concat(a?SITC_SP_AREA:[]);}

/* ---------- penaltis ---------- */
var PEN_DIR=[['izq','Izquierda'],['cen','Centro'],['der','Derecha']],PEN_H=[['abajo','Abajo'],['media','Media altura'],['arriba','Arriba']],PEN_W=[['suave','Suave'],['media','Media'],['fuerte','Fuerte']];
function penSkill(){return (skv('pnl')*2+skv('tir')+skv('pot')+skv('cfz')+skv('con'))/6;}
function penDesignated(){return (typeof isCaptain==='function'&&isCaptain())||skv('lid')>=65||(S.penTaker===(S.pl[S.me].c))||(S.penGoals||0)>=4;}
/* añade (a veces) un penalti a favor durante tus minutos */
function addPenDec(M,O,T){
 if(S.pos==='POR'||M.mins<=0)return;
 var P=POSD[S.pos],p=0.11*(M.mins/90)*(P.line==='DEL'?1.3:P.line==='MED'?1:0.7);if(Math.random()>=p)return;
 var gk=O.xi.filter(function(id){return S.pl[id].p==='POR';})[0];if(gk==null)gk=O.xi[0];
 var mates=T.xi.filter(function(id){return id!==S.me&&S.pl[id].p!=='POR';});if(!mates.length)return;
 var tk=mates.slice().sort(function(a,b){var x=S.pl[a],y=S.pl[b];return (pskill(y,'fin')+pskill(y,'tir'))-(pskill(x,'fin')+pskill(x,'tir'));})[0];
 var fouled=Math.random()<(P.line==='DEL'?0.6:P.line==='MED'?0.4:0.25),st=90-M.mins,mn=st+5+Math.floor(Math.random()*Math.max(1,M.mins-10));
 var me=penDesignated(),tn=S.pl[tk].n;
 M.decs.push({min:mn,spec:'pen',fouled:fouled?1:0,taker:tk,sit:(fouled?'¡Te derriban en el área! Penalti a favor.':'Penalti a favor: derriban a un compañero en el área.')+(me?' Eres el lanzador del equipo.':' El lanzador habitual es '+tn+'.'),main:gk,done:-1,anim:'pen',z:[88,50],
  opts:[{n:'Lanzarlo tú',pk:'me',sk:['pnl','tir'],ok:['ref','uno'],rk:1,ef:'att',shot:1,op:gk,min:mn,fm:0},
        {n:'Dejárselo a '+tn,pk:'mate',sk:['lid','dec'],ok:['ref','uno'],rk:0,ef:'att',op:gk,min:mn,fm:0}]});
}
function randAim(){return {d:pick(['izq','der','izq','der','cen']),h:pick(['abajo','media','media','arriba']),w:pick(['media','fuerte','media','suave'])};}
function penResolve(M,d,oi,aim){
 var o=d.opts[oi],side=mySide(M),gk=S.pl[o.op]||S.pl[d.main],gref=(pskill(gk,'ref')+pskill(gk,'uno'))/2;
 d.done=oi;d.anim='pen';
 if(o.pk==='mate'){var tk=S.pl[d.taker],sk=(pskill(tk,'fin')+pskill(tk,'tir'))/2,ok=Math.random()<clamp(0.64+(sk-gref)/150,0.5,0.88);
  d.aim=randAim();d.gkDir=ok?pick(['izq','der','cen'].filter(function(x){return x!==d.aim.d;})):d.aim.d;d.pout=ok?'gol':pick(['parada','parada','fuera']);d.ok=ok;
  if(ok){M.ev.push({min:d.min,side:side,sc:tk.i,as:-1,pen:1,shown:1});d.res='Gol de '+tk.n+' de penalti.';}
  else d.res=d.pout==='fuera'?tk.n+' manda el penalti fuera.':gk.n+' le para el penalti a '+tk.n+'.';
  if(d.fouled)rel('team',1);M.dr+=0.1;
  M.ev.sort(function(x,y){return x.min-y.min;});return;}
 aim=aim||randAim();d.aim=aim;
 var skl=penSkill(),press=(d.dec?0.03:0)+(M.imp>=1.6?0.02:0);
 var miss=clamp(0.03+(60-skl)/450+(aim.h==='arriba'?0.08:aim.h==='media'?0.02:0)+(aim.w==='fuerte'?0.05:aim.w==='suave'?-0.01:0)+(aim.d==='cen'?-0.01:0)+press-(d.fouled?0.015:0)-(S.moral-50)/1000,0.01,0.4);
 /* el portero: se queda en el centro a veces y adivina mejor si es bueno */
 var stay=Math.random()<0.18,gdir=stay?'cen':pick(['izq','der']);
 var read=clamp(0.33+(gref-skl)/300,0.22,0.5);if(!stay&&aim.d!=='cen'&&Math.random()<read)gdir=aim.d;
 var out;
 if(Math.random()<miss)out='fuera';
 else if(gdir===aim.d){var sv={abajo:0.62,media:0.5,arriba:0.18}[aim.h]+{suave:0.22,media:0,fuerte:-0.22}[aim.w]+(gref-penSkill())/220;
  if(aim.d==='cen')sv=aim.w==='suave'?0.85:aim.w==='media'?0.6:0.4;out=Math.random()<clamp(sv,0.05,0.92)?'parada':'gol';}
 else out='gol';
 d.gkDir=gdir;d.pout=out;d.ok=out==='gol';
 var where={izq:'a la izquierda',cen:'al centro',der:'a la derecha'}[aim.d]+', '+{abajo:'raso',media:'a media altura',arriba:'arriba'}[aim.h];
 if(out==='gol'){M.ev.push({min:d.min,side:side,sc:S.me,as:-1,pen:1,mine:1,shown:1});M.mg++;S.penGoals=(S.penGoals||0)+1;M.dr+=0.5;moral(2);
  d.res='¡Gol! Marcas el penalti '+where+(gdir!==aim.d?' y '+gk.n+' se tira al otro lado.':', imposible para '+gk.n+'.');}
 else{M.dr-=0.6;moral(-3);d.res=out==='fuera'?'Fallas el penalti: el balón se va '+(aim.h==='arriba'?'por encima del larguero.':'fuera, junto al palo.'):gk.n+' te para el penalti: adivina el lado.';}
 if(!penDesignated()&&!d.fouled){rel('team',out==='gol'?-1:-3);if(out!=='gol')rel('coach',-1);}
 if(out==='gol'&&(S.penGoals||0)>=3&&S.penTaker!==S.pl[S.me].c&&!nat(M)){S.penTaker=S.pl[S.me].c;logm('El míster te nombra lanzador de penaltis del equipo.');}
 M.ev.sort(function(x,y){return x.min-y.min;});
}
function nat(M){return !!(M&&M.desc&&M.desc.nat);}
/* ventana para elegir el disparo */
function penAimHTML(){
 var P=UI.pen,M=S.match;if(!P||!M)return '';var d=nextDec(M);if(!d)return '';var gk=S.pl[d.main];
 var grp=function(k,list,lbl){return '<p style="margin:10px 0 6px"><b>'+lbl+'</b></p><div class="chips">'+list.map(function(x){var on=P[k]===x[0];return '<button class="chip'+(on?' on':'')+'" data-a="penset" data-k="'+k+'" data-id="'+x[0]+'" aria-pressed="'+on+'">'+x[1]+'</button>';}).join(' ')+'</div>';};
 return '<div class="modal" role="dialog" aria-modal="true" aria-label="Lanzar el penalti"><div class="card pop">'+
  '<span class="badge">PENALTI · MINUTO '+d.min+"'</span><h2 style='margin:6px 0'>Elige tu disparo</h2>"+
  '<p class="small mut">Bajo los palos: <b>'+esc(gk.n)+'</b> (reflejos '+pskill(gk,'ref')+', mano a mano '+pskill(gk,'uno')+'). Tu golpeo: penaltis '+Math.round(skv('pnl'))+', tiro '+Math.round(skv('tir'))+', potencia '+Math.round(skv('pot'))+', confianza '+Math.round(skv('cfz'))+(d.fouled?' · te lo han hecho a ti: vas con confianza':'')+'.</p>'+
  grp('d',PEN_DIR,'Lado')+grp('h',PEN_H,'Altura')+grp('w',PEN_W,'Potencia')+
  '<p class="small mut">Arriba y fuerte es casi imparable si va entre los palos, pero es más fácil fallar. Raso y suave es seguro, pero si el portero adivina el lado, lo para.</p>'+
  '<div class="btns" style="margin-top:10px"><button class="go'+(P.d&&P.h&&P.w?'':' dis')+'" data-a="penshoot">Chutar</button><button class="go alt" data-a="pencancel">Volver</button></div></div></div>';
}
function penSet(k,v){if(!UI.pen)return;UI.pen[k]=v;render();}
function penShoot(){var P=UI.pen,M=S.match;if(!P||!M)return;if(!(P.d&&P.h&&P.w)){toast('Elige lado, altura y potencia.',1);return;}var d=nextDec(M);if(!d)return;d.aim={d:P.d,h:P.h,w:P.w};UI.pen=null;choose(P.oi);}
function penCancel(){UI.pen=null;render();}

/* ---------- animaciones de balón parado en Canvas 2D estilo TV ---------- */
function penAnimSVG(P){return typeof mountAnim2D==='function'?mountAnim2D('pen',P):'';}
function setPieceSVG(P){return typeof mountAnim2D==='function'?mountAnim2D('sp',P):'';}

/* penalti 2.5D con proyección en perspectiva real 3D: cero saltos, balón con física continua, red deformable y dorsales */
function runPen2D(cv,g,W,H,P,kit,opp,L,still,id){
 var a=P.aim||{d:'cen',h:'media',w:'media'},out=P.pout||'gol',gd=P.gkDir||'cen';
 /* proyección perspectiva desde detrás del lanzador (cámara en x=0, y=1.85m, z=16m mirando a portería en z=0) */
 var camY=1.88,camZ=16.2,fl=580,cx=W/2,cy=H*0.50;
 function proj(wx,wy,wz){
  var dz=Math.max(0.6,camZ-wz),sc=fl/dz;
  return {x:cx+wx*sc,y:cy-(wy-camY)*sc,s:sc};
 }
 var GW=3.66,GH=2.44;
 var tx={izq:-2.75,cen:0,der:2.75}[a.d],ty={abajo:0.32,media:1.25,arriba:2.12}[a.h],tz=-0.45;
 if(out==='fuera'){if(a.h==='arriba')ty=3.25;else tx=a.d==='der'?4.45:a.d==='izq'?-4.45:tx+4.1;tz=-2.4;}
 var kdx={izq:-2.45,cen:0,der:2.45}[gd],krot={izq:-1.22,cen:0,der:1.22}[gd];
 if(out==='parada'){tx=kdx*0.86;ty=Math.min(1.65,ty);tz=0.25;}
 var dur=a.w==='fuerte'?0.42:a.w==='suave'?0.76:0.56,tKick=0.92,tEnd=tKick+dur,total=tEnd+1.2;
 var lbl={gol:'¡GOOOL!',parada:'¡PARADÓN!',fuera:'¡FUERA!'}[out],lblCol={gol:'#f5c542',parada:'#5aa9ff',fuera:'#ff6b6b'}[out];
 var meName=typeof a2dShortName==='function'?a2dShortName(P.meName||(typeof S!=='undefined'&&S&&S.name),'Tú'):'Tú';
 var gkName=typeof a2dShortName==='function'?a2dShortName(P.opp,'Portero'):'Portero';
 var crowd=[];for(var ci=0;ci<150;ci++)crowd.push([((ci*67)%640),20+((ci*31)%62),['#f5c542','#ffffff',kit.a,opp.a,'#5aa9ff','#27354f'][ci%6]]);

 /* física continua del balón en coordenadas reales (metros): carrera -> vuelo con parábola -> caída/rebote suave */
 function evalBall3D(t){
  if(t<=tKick)return [0,0.12,11];
  if(t<=tEnd){
   var u=(t-tKick)/dur,e=1-Math.pow(1-u,1.25);
   var curve=(a.d==='izq'?-0.28:a.d==='der'?0.28:0)*Math.sin(u*Math.PI);
   var lift=(a.h==='abajo'?0.12:0.35)*Math.sin(u*Math.PI);
   return [tx*e+curve,0.12+(ty-0.12)*e+lift,11+(tz-11)*e];
  }
  var dt=t-tEnd;
  if(out==='gol'){
   var u2=Math.min(1,dt/0.52),e2=1-Math.pow(1-u2,2);
   var by=Math.max(0.12,ty*(1-u2*u2));
   return [tx*(1-0.06*e2),by,tz+(-1.8-tz)*e2];
  }
  if(out==='parada'){
   var u3=Math.min(1,dt/0.75);
   return [tx+(kdx>=0?2.6:-2.6)*u3,Math.max(0.12,ty*(1-u3)+Math.sin(u3*Math.PI)*0.9),tz+3.8*u3];
  }
  var u4=Math.min(1,dt/0.6);
  return [tx*1.12,Math.max(0.12,ty-u4*0.8),tz-3.5*u4];
 }
 var t0=performance.now();
 function drawFrame(t){
  g.clearRect(0,0,W,H);
  var horY=proj(0,0,-8).y;
  /* cielo nocturno + focos de estadio + grada */
  var sky=g.createLinearGradient(0,0,0,horY);sky.addColorStop(0,'#050a14');sky.addColorStop(1,'#11213d');
  g.fillStyle=sky;g.fillRect(0,0,W,horY+4);
  [90,550].forEach(function(fx){
   var fl=g.createRadialGradient(fx,18,2,fx,18,95);fl.addColorStop(0,'rgba(255,250,232,0.9)');fl.addColorStop(0.32,'rgba(165,208,255,0.22)');fl.addColorStop(1,'rgba(0,0,0,0)');
   g.fillStyle=fl;g.fillRect(fx-95,0,190,115);
  });
  crowd.forEach(function(c){
   var jmp=out==='gol'&&t>tEnd?Math.abs(Math.sin(t*12+c[0]))*4:0;
   g.fillStyle=c[2];g.globalAlpha=0.48;g.beginPath();g.arc(c[0],Math.min(horY-16,c[1]-jmp),3.2,0,Math.PI*2);g.fill();
  });
  g.globalAlpha=1;
  /* valla LED en perspectiva */
  g.fillStyle='#091324';g.fillRect(0,horY-14,W,16);
  g.fillStyle='#2bd47d';g.fillRect(0,horY-14,W,2);g.fillRect(0,horY,W,2);
  g.font='700 11px "Barlow Condensed",Arial,sans-serif';g.fillStyle='rgba(245,197,66,0.82)';g.textAlign='center';
  for(var lx=70;lx<W;lx+=170)g.fillText('★ ESTRELLA DEL BALÓN  ·  TRIBANDA PRO',lx,horY-3);

  /* césped en perspectiva real por bandas z */
  for(var zi=-6;zi<15;zi+=1.8){
   var p0=proj(0,0,zi),p1=proj(0,0,zi+1.8);
   g.fillStyle=(Math.round(zi/1.8)&1)?'#1c7440':'#166135';
   g.fillRect(0,p0.y,W,Math.max(1,p1.y-p0.y+1));
  }
  /* líneas de gol, área pequeña y punto de penalti proyectados */
  g.strokeStyle='rgba(244,249,255,0.86)';g.lineWidth=2.6;
  var glL=proj(-18,0,0),glR=proj(18,0,0);
  g.beginPath();g.moveTo(glL.x,glL.y);g.lineTo(glR.x,glR.y);g.stroke();
  var b6FL=proj(-9.16,0,5.5),b6FR=proj(9.16,0,5.5),b6BL=proj(-9.16,0,0),b6BR=proj(9.16,0,0);
  g.beginPath();g.moveTo(b6BL.x,b6BL.y);g.lineTo(b6FL.x,b6FL.y);g.lineTo(b6FR.x,b6FR.y);g.lineTo(b6BR.x,b6BR.y);g.stroke();
  var sp=proj(0,0,11);
  g.fillStyle='#ffffff';g.beginPath();g.ellipse(sp.x,sp.y,9,3.4,0,0,Math.PI*2);g.fill();

  /* portería 3D proyectada con red trasera deformable */
  var rip=out==='gol'&&t>=tEnd?Math.sin((t-tEnd)*22)*Math.exp(-(t-tEnd)*3.8)*0.45:0;
  var pBL=proj(-GW,0,0),pTL=proj(-GW,GH,0),pTR=proj(GW,GH,0),pBR=proj(GW,0,0);
  var nBL=proj(-GW,0,-2.0),nTL=proj(-GW,GH,-1.6),nTR=proj(GW,GH,-1.6),nBR=proj(GW,0,-2.0);
  g.fillStyle='rgba(8,16,30,0.22)';
  g.beginPath();g.moveTo(nBL.x,nBL.y);g.lineTo(nTL.x,nTL.y);g.lineTo(nTR.x,nTR.y);g.lineTo(nBR.x,nBR.y);g.closePath();g.fill();
  g.strokeStyle='rgba(235,245,255,0.34)';g.lineWidth=1.1;
  for(var nx=-GW;nx<=GW+0.01;nx+=0.45){
   var bnd=rip*Math.exp(-Math.pow((nx-tx)*0.7,2));
   var topN=proj(nx,GH,-1.6-bnd),botN=proj(nx,0,-2.0-bnd),topF=proj(nx,GH,0);
   g.beginPath();g.moveTo(topF.x,topF.y);g.lineTo(topN.x,topN.y);g.lineTo(botN.x,botN.y);g.stroke();
  }
  for(var ny=0;ny<=GH+0.01;ny+=0.35){
   var bndY=rip*Math.exp(-Math.pow((ny-ty)*0.9,2));
   var zN=-2.0+(ny/GH)*0.4-bndY;
   var lN=proj(-GW,ny,zN),rN=proj(GW,ny,zN),lF=proj(-GW,ny,0),rF=proj(GW,ny,0);
   g.beginPath();g.moveTo(lF.x,lF.y);g.lineTo(lN.x,lN.y);g.lineTo(rN.x,rN.y);g.lineTo(rF.x,rF.y);g.stroke();
  }
  g.strokeStyle='#ffffff';g.lineWidth=6.5;g.lineJoin='round';
  g.beginPath();g.moveTo(pBL.x,pBL.y);g.lineTo(pTL.x,pTL.y);g.lineTo(pTR.x,pTR.y);g.lineTo(pBR.x,pBR.y);g.stroke();

  /* portero en z=0.25m con estirada real y dorsal #1 */
  var dv=t>tKick-0.05?Math.min(1,(t-tKick+0.05)/0.44):0,de=1-Math.pow(1-dv,2.4);
  var gkPos=proj(kdx*de,Math.sin(dv*Math.PI)*(gd==='cen'?0.05:0.42),0.25),gkGrd=proj(kdx*de,0,0.25),gs=gkPos.s/36;
  g.save();g.translate(gkPos.x,gkPos.y);
  g.fillStyle='rgba(0,0,0,0.34)';g.beginPath();g.ellipse(0,gkGrd.y-gkPos.y+2,24*gs,5.5*gs,0,0,Math.PI*2);g.fill();
  g.rotate(krot*de);
  g.strokeStyle='#141926';g.lineWidth=8*gs;g.lineCap='round';
  g.beginPath();g.moveTo(-7*gs,-24*gs);g.lineTo(-10*gs,0);g.moveTo(7*gs,-24*gs);g.lineTo(10*gs,0);g.stroke();
  g.fillStyle='#f5c542';g.beginPath();g.roundRect(-14*gs,-60*gs,28*gs,38*gs,8*gs);g.fill();
  var armEx=gd==='cen'?0.15:1;
  g.strokeStyle='#f5c542';g.lineWidth=7.5*gs;
  g.beginPath();g.moveTo(-12*gs,-54*gs);g.lineTo((-24-16*de*armEx)*gs,(-64-18*de*armEx)*gs);g.moveTo(12*gs,-54*gs);g.lineTo((24+16*de*armEx)*gs,(-64-18*de*armEx)*gs);g.stroke();
  g.fillStyle='#f8fafc';
  g.beginPath();g.arc((-24-16*de*armEx)*gs,(-64-18*de*armEx)*gs,5.5*gs,0,Math.PI*2);g.arc((24+16*de*armEx)*gs,(-64-18*de*armEx)*gs,5.5*gs,0,Math.PI*2);g.fill();
  g.fillStyle='#e0b48a';g.beginPath();g.arc(0,-72*gs,9.5*gs,0,Math.PI*2);g.fill();
  g.fillStyle='#231914';g.beginPath();g.arc(0,-74*gs,9.5*gs,Math.PI,Math.PI*2);g.fill();
  g.restore();
  /* etiqueta del portero */
  g.font='700 10.5px "Barlow",Arial,sans-serif';g.textAlign='center';
  var gkw=g.measureText('#1 '+gkName).width+10;
  g.fillStyle='rgba(7,13,24,0.78)';g.beginPath();g.roundRect(gkGrd.x-gkw/2,gkGrd.y+6,gkw,15,4);g.fill();
  g.fillStyle='#f5c542';g.fillText('#1 '+gkName,gkGrd.x,gkGrd.y+16.5);

  /* balón + sombra proyectada + estela analítica */
  var b3=evalBall3D(t),bp=proj(b3[0],b3[1],b3[2]),bgd=proj(b3[0],0,b3[2]);
  var br=Math.max(4.5,0.125*bp.s);
  if(t>tKick&&t<tEnd+0.25){
   g.save();g.lineCap='round';
   for(var k=11;k>=1;k--){
    var pA=evalBall3D(Math.max(tKick,t-k*0.022)),pB=evalBall3D(Math.max(tKick,t-(k-1)*0.022));
    var sA=proj(pA[0],pA[1],pA[2]),sB=proj(pB[0],pB[1],pB[2]),al=1-k/12;
    g.strokeStyle='rgba(245,197,66,'+(al*0.6).toFixed(2)+')';g.lineWidth=Math.max(1.5,al*br*1.4);
    g.beginPath();g.moveTo(sA.x,sA.y);g.lineTo(sB.x,sB.y);g.stroke();
   }
   g.restore();
  }
  var shR=Math.max(4,0.16*bgd.s);
  var shGr=g.createRadialGradient(bgd.x,bgd.y,1,bgd.x,bgd.y,shR*1.4);
  shGr.addColorStop(0,'rgba(0,0,0,'+Math.max(0.1,0.52-b3[1]*0.12)+')');shGr.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=shGr;g.beginPath();g.ellipse(bgd.x,bgd.y,shR*1.4,shR*0.5,0,0,Math.PI*2);g.fill();
  var bGrad=g.createRadialGradient(bp.x-br*0.3,bp.y-br*0.3,1,bp.x,bp.y,br);
  bGrad.addColorStop(0,'#ffffff');bGrad.addColorStop(0.75,'#e2eaf5');bGrad.addColorStop(1,'#8897b0');
  g.fillStyle=bGrad;g.beginPath();g.arc(bp.x,bp.y,br,0,Math.PI*2);g.fill();
  g.strokeStyle='#141b2c';g.lineWidth=1.3;g.stroke();
  g.fillStyle='#141b2c';g.beginPath();g.arc(bp.x,bp.y,br*0.32,0,Math.PI*2);g.fill();

  /* lanzador proyectado en el punto exacto (x,0,z) con golpeo alineado al balón */
  var ru=Math.min(1,Math.max(0,(t-0.06)/(tKick-0.06))),re=ru<0.5?2*ru*ru:1-Math.pow(-2*ru+2,2)/2;
  var kwx=-1.15+(-0.32+1.15)*re,kwz=13.4+(11.22-13.4)*re;
  var kp=proj(kwx,0,kwz),ks=kp.s/112;
  var stride=ru<1?Math.sin(t*18)*9*ks:0;
  var kickU=t>tKick-0.14?Math.min(1,(t-tKick+0.14)/0.28):0,kickS=Math.sin(kickU*Math.PI*0.75);
  g.save();g.translate(kp.x,kp.y);
  g.fillStyle='rgba(0,0,0,0.36)';g.beginPath();g.ellipse(0,2,28*ks,7*ks,0,0,Math.PI*2);g.fill();
  /* piernas con medias y botas */
  g.strokeStyle=kit.a;g.lineWidth=12*ks;g.lineCap='round';
  g.beginPath();g.moveTo(-10*ks,-34*ks);g.lineTo(-13*ks,(-2+stride)*ks);g.moveTo(10*ks,-34*ks);g.lineTo((14+kickS*26)*ks,(-2-stride-kickS*20)*ks);g.stroke();
  g.fillStyle=typeof bootColor==='function'?bootColor():'#ff5a1f';
  g.beginPath();g.ellipse(-13*ks,stride*ks,8*ks,4.5*ks,0,0,Math.PI*2);g.ellipse((14+kickS*26)*ks,(-2-stride-kickS*20)*ks,8.5*ks,4.5*ks,0,0,Math.PI*2);g.fill();
  /* pantalón */
  g.fillStyle=kit.b;g.beginPath();g.roundRect(-22*ks,-64*ks,44*ks,32*ks,6*ks);g.fill();
  /* camiseta con rayas + dorsal nítido */
  g.save();g.beginPath();g.roundRect(-25*ks,-128*ks,50*ks,68*ks,13*ks);g.clip();
  g.fillStyle=kit.a;g.fillRect(-28*ks,-132*ks,56*ks,76*ks);
  if(kit.st){g.fillStyle=kit.b;for(var sx=-24;sx<28;sx+=13)g.fillRect(sx*ks,-132*ks,6.5*ks,76*ks);}
  g.restore();
  g.strokeStyle=kit.a;g.lineWidth=12*ks;
  g.beginPath();g.moveTo(-23*ks,-116*ks);g.lineTo(-37*ks,-84*ks);g.moveTo(23*ks,-116*ks);g.lineTo((37+kickS*8)*ks,(-86-kickS*14)*ks);g.stroke();
  g.font='800 '+Math.round(31*ks)+'px "Barlow Condensed",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.lineWidth=4.5*ks;g.strokeStyle='rgba(0,0,0,0.72)';g.strokeText(String(L.num||10),0,-95*ks);
  g.fillStyle='#ffffff';g.fillText(String(L.num||10),0,-95*ks);
  /* cabeza */
  g.fillStyle=L.skin||'#e6b48c';g.beginPath();g.arc(0,-145*ks,15.5*ks,0,Math.PI*2);g.fill();
  g.fillStyle=L.hairc||'#2b1d14';g.beginPath();g.arc(0,-149*ks,16*ks,Math.PI*0.85,Math.PI*2.15);g.fill();
  g.restore();
  /* etiqueta del lanzador */
  g.font='700 11.5px "Barlow",Arial,sans-serif';g.textAlign='center';
  var meLbl='#'+(L.num||10)+' '+meName,mlw=g.measureText(meLbl).width+14;
  g.fillStyle='rgba(7,13,24,0.84)';g.beginPath();g.roundRect(kp.x-mlw/2,Math.min(H-22,kp.y+8),mlw,17,5);g.fill();
  g.strokeStyle='rgba(245,197,66,0.75)';g.lineWidth=1;g.stroke();
  g.fillStyle='#f5c542';g.fillText(meLbl,kp.x,Math.min(H-10,kp.y+20));

  if(t>=tEnd)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd)/0.34);
 }
 if(still){drawFrame(total);return;}
 function step(now){var t=(now-t0)/1000;drawFrame(Math.min(t,total));if(t<total&&cv.isConnected)ANIM2D_RAF[id]=requestAnimationFrame(step);}
 ANIM2D_RAF[id]=requestAnimationFrame(step);
}

SITC_SP_TAKE.forEach(function(s){s.role='take';});SITC_SP_AREA.forEach(function(s){s.role='area';});
/* córners, faltas laterales y faltas directas con física continua, barrera y dorsales de todos los implicados */
function runSetPiece2D(cv,g,W,H,P,kit,opp,L,still,id){
 var gx=W-18,gy=H/2,j=((P.min||15)%16)-8,fk=P.anim==='fk',take=P.spr==='take'||fk;
 var sx=P.anim==='corner'?W-20:fk?W*0.56:W*0.64,sy=P.anim==='corner'?20:fk?H/2+j*1.6:28;
 var mePos=take?[sx-14,sy]:[W-116,gy-26+j],matePos=[W-102,gy+28-j],defPos=[W-128,gy+j];
 var goal=P.gk==='g'||P.gk==='a'||(P.ok&&P.shot&&/Gol/.test(P.res||''));
 var meName=typeof a2dShortName==='function'?a2dShortName(P.meName||(typeof S!=='undefined'&&S&&S.name),'Tú'):'Tú';
 var oppName=typeof a2dShortName==='function'?a2dShortName(P.opp,'Central'):'Central',oppNum=P.oppNum||4;
 var mateName=typeof a2dShortName==='function'?a2dShortName(P.with,'Rematador'):'Rematador',mateNum=P.withNum||9;

 var tKick=0.45,tMid=1.22,tEnd=fk?1.25:1.68,total=tEnd+1.05;
 var fkTarget=goal?[gx+4,gy-22+j]:P.ok?[gx-2,gy-35]:[gx-26,gy+12];
 var fkCtrl=[(sx+gx)/2,sy+(fkTarget[1]<sy?-64:64)];
 var tgt=take?matePos:mePos;
 function evalBall(t){
  if(t<=tKick)return [sx,sy,0];
  if(fk){
   if(t<=tEnd){var u=a2dEaseOut((t-tKick)/(tEnd-tKick)),pt=qBez([sx,sy],fkCtrl,fkTarget,u);return [pt[0],pt[1],Math.sin(u*Math.PI)*34];}
   var ns=a2dEaseOut(Math.min(1,(t-tEnd)/0.38));
   if(goal)return [lerp(fkTarget[0],gx+10,ns),fkTarget[1],0];
   return [lerp(fkTarget[0],fkTarget[0]-42,ns),lerp(fkTarget[1],fkTarget[1]+26,ns),Math.sin(ns*Math.PI)*12];
  }
  if(t<=tMid){
   var u1=a2dEaseIO((t-tKick)/(tMid-tKick)),dst=goal||P.ok?tgt:defPos;
   var pt1=qBez([sx,sy],[W-68,sy+54],dst,u1);
   return [pt1[0],pt1[1],Math.sin(u1*Math.PI)*42];
  }
  var u2=a2dEaseOut(Math.min(1,(t-tMid)/(tEnd-tMid)));
  if(goal){var pt2=qBez(tgt,[(tgt[0]+gx)/2,(tgt[1]+gy)/2],[gx+6,gy+(take?j*0.6:-14)],u2);return [pt2[0],pt2[1],Math.sin(u2*Math.PI)*14];}
  if(P.ok){var pt3=qBez(tgt,[(tgt[0]+gx)/2,gy-42],[gx+4,gy-54],u2);return [pt3[0],pt3[1],Math.sin(u2*Math.PI)*20];}
  var pt4=qBez(defPos,[W-220,gy+18],[W-320,gy+54],u2);return [pt4[0],pt4[1],Math.sin(u2*Math.PI)*28];
 }
 var lbl=goal?'¡GOOOL!':P.ok?(fk?'¡AL LARGUERO!':'¡REMATE!'):(fk?'¡PARADA!':'¡DESPEJE!');
 var lblCol=goal?'#f5c542':P.ok?'#5aa9ff':'#ff6b6b';
 var t0=performance.now();
 function drawFrame(t){
  g.clearRect(0,0,W,H);a2dPitch(g,W,H,true);
  var b=evalBall(t);
  /* trayectoria prevista punteada */
  g.save();g.setLineDash([6,6]);g.strokeStyle='rgba(245,197,66,0.28)';g.lineWidth=2;
  if(fk){g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(fkCtrl[0],fkCtrl[1],fkTarget[0],fkTarget[1]);g.stroke();}
  else{var d0=goal||P.ok?tgt:defPos;g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(W-68,sy+54,d0[0],d0[1]);g.stroke();}
  g.restore();
  /* estela analítica limpia */
  var trail=[];
  if(t>tKick&&t<tEnd+0.22){for(var k=12;k>=0;k--)trail.push(evalBall(Math.max(tKick,t-k*0.022)));}
  /* barrera en faltas directas con dorsales */
  if(fk){
   var jump=t>tKick&&t<tKick+0.55?Math.sin((t-tKick)/0.55*Math.PI)*4:0;
   [-26,-9,9,26].forEach(function(off,wi){a2dPlayer(g,sx+76,sy+off-jump,Math.PI,opp,{num:[3,4,6,8][wi],t:t});});
  }
  var runU=a2dEaseIO(Math.min(1,Math.max(0,(t-0.1)/0.95)));
  var gkOff=t>tKick+0.2?a2dEaseOut(Math.min(1,(t-tKick-0.2)/0.6))*(fk?(fkTarget[1]>gy?24:-24):(goal?18:-16)):0;
  a2dPlayer(g,W-30,gy+gkOff,Math.PI,{a:'#f5c542',b:'#111',st:0},{num:1,label:'Portero',t:t});
  a2dPlayer(g,defPos[0]-26*(1-runU),defPos[1],Math.PI,opp,{num:oppNum,label:oppName,t:t,run:runU<0.98});
  a2dPlayer(g,W-140,gy-58,Math.PI,opp,{num:5,t:t});
  if(!fk)a2dPlayer(g,matePos[0]-38*(1-runU),matePos[1],0,kit,{num:mateNum,label:mateName,t:t,run:runU<0.98});
  var meX=take?mePos[0]+Math.min(1,t/tKick)*10:mePos[0]-38*(1-runU);
  a2dPlayer(g,meX,mePos[1],Math.atan2(gy-mePos[1],gx-meX),kit,{me:1,num:L.num||10,label:meName,t:t,run:take?t<tKick:runU<0.98});
  if(goal&&t>=tEnd){
   var rp=Math.min(1,(t-tEnd)/0.55);
   g.save();g.strokeStyle='rgba(245,197,66,'+(1-rp)*0.85+')';g.lineWidth=3.5;
   g.beginPath();g.arc(b[0],b[1],10+rp*42,0,Math.PI*2);g.stroke();g.restore();
  }
  a2dBall(g,b[0],b[1],b[2],trail,goal?'#f5c542':'#5aa9ff');
  if(t>=tEnd-0.06)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.06)/0.34);
 }
 if(still){drawFrame(total);return;}
 function step(now){var t=(now-t0)/1000;drawFrame(Math.min(t,total));if(t<total&&cv.isConnected)ANIM2D_RAF[id]=requestAnimationFrame(step);}
 ANIM2D_RAF[id]=requestAnimationFrame(step);
}
