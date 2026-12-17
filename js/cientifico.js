/* Estrella del Balón · El Científico (Dr. Víctor Kovač) y controles antidopaje aleatorios.
   - Personaje con relación propia (0-100), retrato SVG semirrealista e interacciones aleatorias (máximo 2 por temporada).
   - Ofrece 3 pastillas/compuestos adaptados a tu valoración y división: a mayor mejora, mayor riesgo de positivo.
   - Tanto la mejora como la ventana de detección duran X partidos.
   - Controles antidopaje aleatorios por temporada (puede haber temporadas con 0 controles y otras con varios). */

var SCI_NAME='Dr. Víctor Kovač';

function sciState(){
 if(typeof S==='undefined'||!S)return null;
 if(!S.sci)S.sci={met:0,rel:35,season:S.season||1,yrCalls:0,camp:null,offer:null,active:null,tests:0,pos:0,cdTalk:0,cdMask:0,hist:[]};
 if(S.sci.season!==S.season){
  S.sci.season=S.season;
  S.sci.yrCalls=0;
  /* campaña antidopaje oculta de la temporada: ~32% sin controles, ~46% normal, ~22% intensa */
  var r=Math.random();
  S.sci.camp=r<0.32?0:r<0.78?1:2;
 }
 if(S.sci.camp==null){var r0=Math.random();S.sci.camp=r0<0.32?0:r0<0.78?1:2;}
 if(!S.sci.hist)S.sci.hist=[];
 return S.sci;
}

/* ---------- retrato SVG del Dr. Víctor Kovač e ilustraciones de pastillas ---------- */
function sciPortraitSVG(size,relVal){
 size=size||112;
 var r=relVal==null?45:relVal;
 var u='sc'+(typeof AVN!=='undefined'?(++AVN):Math.floor(Math.random()*99999));
 var mouth=r>=65?'M88 122 Q100 128 112 122':r<30?'M90 125 Q100 121 110 125':'M89 123 Q100 125 111 123';
 return '<svg class="sci-port" viewBox="0 0 200 220" width="'+size+'" height="'+Math.round(size*1.1)+'" role="img" aria-label="Retrato de '+SCI_NAME+'">'+
  '<defs>'+
  '<radialGradient id="'+u+'bg" cx="50%" cy="35%" r="70%"><stop offset="0%" stop-color="#193447"/><stop offset="62%" stop-color="#0d1b2c"/><stop offset="100%" stop-color="#070e18"/></radialGradient>'+
  '<linearGradient id="'+u+'sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ebd0bc"/><stop offset="100%" stop-color="#c99e82"/></linearGradient>'+
  '<linearGradient id="'+u+'ct" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f1f5f9"/><stop offset="100%" stop-color="#cbd5e1"/></linearGradient>'+
  '<linearGradient id="'+u+'gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity=".42"/><stop offset="100%" stop-color="#2bd47d" stop-opacity=".18"/></linearGradient>'+
  '</defs>'+
  '<rect width="200" height="220" rx="18" fill="url(#'+u+'bg)"/>'+
  /* fondo de laboratorio: tubos de ensayo tenues y destello */
  '<g opacity=".36"><rect x="16" y="34" width="10" height="44" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4"/><rect x="18" y="54" width="6" height="22" rx="3" fill="#2bd47d"/>'+
  '<rect x="32" y="42" width="10" height="36" rx="5" fill="#0f172a" stroke="#a855f7" stroke-width="1.4"/><rect x="34" y="58" width="6" height="18" rx="3" fill="#a855f7"/>'+
  '<circle cx="170" cy="46" r="14" fill="none" stroke="#38bdf8" stroke-width="1.3"/><circle cx="170" cy="46" r="4" fill="#38bdf8"/><line x1="158" y1="54" x2="146" y2="62" stroke="#38bdf8" stroke-width="1.2"/></g>'+
  /* hombros, jersey negro y bata de laboratorio */
  '<path d="M26 220 Q34 166 72 156 L128 156 Q166 166 174 220 Z" fill="url(#'+u+'ct)"/>'+
  '<path d="M76 156 L100 218 L124 156 Z" fill="#0f172a"/>'+
  '<path d="M70 156 L84 196 L96 176 L80 154 Z M130 156 L116 196 L104 176 L120 154 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'+
  /* bolsillo bata con ampolla esmeralda */
  '<rect x="128" y="188" width="24" height="24" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>'+
  '<rect x="135" y="178" width="6" height="14" rx="3" fill="#2bd47d" stroke="#0f172a" stroke-width="1"/>'+
  /* cuello */
  '<path d="M84 134 L84 162 Q100 170 116 162 L116 134 Z" fill="url(#'+u+'sk)"/>'+
  '<path d="M84 138 Q100 148 116 138 L116 146 Q100 155 84 146 Z" fill="rgba(0,0,0,.18)"/>'+
  /* orejas y rostro esculpido */
  '<ellipse cx="62" cy="98" rx="7" ry="12" fill="#d9ad90"/><ellipse cx="138" cy="98" rx="7" ry="12" fill="#d9ad90"/>'+
  '<path d="M65 76 Q65 44 100 44 Q135 44 135 76 L133 110 Q131 138 100 144 Q69 138 67 110 Z" fill="url(#'+u+'sk)"/>'+
  /* barba canosa corta */
  '<path d="M68 108 Q71 136 100 144 Q129 136 132 108 Q125 124 100 128 Q75 124 68 108 Z" fill="#475569" opacity=".32"/>'+
  /* pelo gris plateado peinado atrás */
  '<path d="M62 84 Q60 40 100 34 Q140 40 138 84 Q133 62 120 55 Q100 50 80 55 Q67 62 62 84 Z" fill="#475569"/>'+
  '<path d="M70 50 Q100 38 130 50 Q116 44 100 44 Q84 44 70 50 Z" fill="#94a3b8" opacity=".65"/>'+
  /* cejas y ojos */
  '<path d="M74 82 Q84 78 93 82" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/>'+
  '<path d="M107 82 Q116 78 126 82" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/>'+
  '<ellipse cx="84" cy="92" rx="6.5" ry="4" fill="#f8fafc"/><circle cx="84.5" cy="92" r="2.7" fill="#1e293b"/><circle cx="85.5" cy="91" r="1" fill="#fff"/>'+
  '<ellipse cx="116" cy="92" rx="6.5" ry="4" fill="#f8fafc"/><circle cx="115.5" cy="92" r="2.7" fill="#1e293b"/><circle cx="116.5" cy="91" r="1" fill="#fff"/>'+
  /* gafas de laboratorio con brillo cian */
  '<rect x="70" y="84" width="27" height="17" rx="5" fill="url(#'+u+'gl)" stroke="#94a3b8" stroke-width="1.8"/>'+
  '<rect x="103" y="84" width="27" height="17" rx="5" fill="url(#'+u+'gl)" stroke="#94a3b8" stroke-width="1.8"/>'+
  '<line x1="97" y1="91" x2="103" y2="91" stroke="#94a3b8" stroke-width="1.8"/>'+
  '<line x1="74" y1="88" x2="82" y2="88" stroke="#ffffff" stroke-width="1.4" opacity=".6" stroke-linecap="round"/>'+
  '<line x1="107" y1="88" x2="115" y2="88" stroke="#ffffff" stroke-width="1.4" opacity=".6" stroke-linecap="round"/>'+
  /* nariz y boca */
  '<path d="M100 94 L97 111 Q100 114 103 111" fill="none" stroke="#a67c63" stroke-width="1.8" stroke-linecap="round"/>'+
  '<path d="'+mouth+'" fill="none" stroke="#7c4f3d" stroke-width="2.4" stroke-linecap="round"/>'+
  '</svg>';
}

function pillSVG(tier,size){
 size=size||58;
 var cfgs=[
  {rim:'#38bdf8',bg1:'#10283d',bg2:'#091422',a:'#2bd47d',b:'#38bdf8',glow:'rgba(56,189,248,.28)'},
  {rim:'#a855f7',bg1:'#281744',bg2:'#110a20',a:'#f5c542',b:'#a855f7',glow:'rgba(168,85,247,.30)'},
  {rim:'#ff5252',bg1:'#3f121b',bg2:'#19070c',a:'#ff5252',b:'#f5c542',glow:'rgba(255,82,82,.34)'}
 ][tier]||null;
 if(!cfgs)cfgs={rim:'#38bdf8',bg1:'#10283d',bg2:'#091422',a:'#2bd47d',b:'#38bdf8'};
 var u='pl'+(typeof AVN!=='undefined'?(++AVN):Math.floor(Math.random()*99999));
 var body='';
 if(tier===2){
  /* vial / suero experimental luminoso */
  body='<g transform="rotate(-22 36 36)">'+
   '<rect x="27" y="13" width="18" height="7" rx="2.5" fill="#94a3b8"/>'+
   '<rect x="24" y="19" width="24" height="39" rx="9" fill="#0f172a" stroke="'+cfgs.rim+'" stroke-width="2"/>'+
   '<rect x="27" y="29" width="18" height="26" rx="6" fill="url(#'+u+'p)"/>'+
   '<circle cx="33" cy="37" r="2.2" fill="#fff" opacity=".8"/><circle cx="39" cy="46" r="1.6" fill="#fde047"/>'+
   '<line x1="29" y1="24" x2="29" y2="50" stroke="#fff" stroke-width="1.6" opacity=".4" stroke-linecap="round"/></g>';
 }else{
  /* cápsula farmacéutica de dos mitades con brillo */
  body='<g transform="rotate(-35 36 36)">'+
   '<rect x="16" y="25" width="22" height="22" rx="11" fill="'+cfgs.a+'"/>'+
   '<rect x="34" y="25" width="22" height="22" rx="11" fill="'+cfgs.b+'"/>'+
   '<rect x="27" y="25" width="18" height="22" fill="'+cfgs.b+'" opacity=".01"/>'+
   '<path d="M36 25 L45 25 A11 11 0 0 1 45 47 L36 47 Z" fill="'+cfgs.b+'"/>'+
   '<path d="M36 25 L27 25 A11 11 0 0 0 27 47 L36 47 Z" fill="'+cfgs.a+'"/>'+
   '<rect x="16" y="25" width="40" height="22" rx="11" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.4"/>'+
   '<line x1="23" y1="31" x2="46" y2="31" stroke="#ffffff" stroke-width="2.6" opacity=".48" stroke-linecap="round"/></g>';
 }
 return '<svg class="pill-svg" viewBox="0 0 72 72" width="'+size+'" height="'+size+'" aria-hidden="true">'+
  '<defs><linearGradient id="'+u+'bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+cfgs.bg1+'"/><stop offset="100%" stop-color="'+cfgs.bg2+'"/></linearGradient>'+
  '<linearGradient id="'+u+'p" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+cfgs.b+'"/><stop offset="100%" stop-color="'+cfgs.a+'"/></linearGradient></defs>'+
  '<rect x="2" y="2" width="68" height="68" rx="16" fill="url(#'+u+'bg)" stroke="'+cfgs.rim+'" stroke-width="1.8"/>'+body+'</svg>';
}

/* ---------- catálogo de pastillas adaptado a tu valoración, división y confianza ---------- */
function sciDivInfo(){
 var c=typeof myClub==='function'&&S&&S.pl&&S.pl[S.me]?myClub():null;
 var lg=c&&typeof lgOf==='function'?lgOf(c.id):null;
 return {tier:lg?lg.t:3,lgN:lg?lg.n:'tu división',ov:typeof overall==='function'&&S?overall():60,wage:S&&S.contract?S.contract.wage:4000};
}
function sciBuildOffer(){
 var sc=sciState(),info=sciDivInfo(),div=info.tier,ov=info.ov;
 var relF=(sc.rel-35)/100; /* -0.35 a +0.65: mayor confianza = menos riesgo y mejor precio */
 var divLvl=clamp(5-div,1,4); /* 1 en 4ª div, 4 en 1ª div */
 var ovF=clamp((ov-45)/45,0,1);
 /* precio proporcional a tu nivel/división y sueldo para que siempre sea una decisión real */
 var baseCost=Math.max(4000,Math.round((info.wage*(0.65+divLvl*0.25)+divLvl*2500)*(1-relF*0.18)/500)*500);
 var riskDiv=(divLvl-1)*0.035; /* controles más sofisticados en 1ª división */
 var riskRel=clamp(relF*0.10,-0.04,0.08);
 var pills=[
  {
   id:'micro',tier:0,n:'Microdosis Bio-Pure',
   sub:'Estimulante ligero de rápida eliminación',
   skB:Math.round(3+ovF*1.5+(divLvl>=3?1:0)),
   duelB:Math.round((0.035+ovF*0.015)*1000)/1000,
   drainF:0.16,rateB:0.15,
   dur:3+(Math.random()<0.45?1:0),
   risk:clamp(Math.round((0.12+riskDiv-riskRel)*100)/100,0.06,0.24),
   cost:baseCost
  },
  {
   id:'apex',tier:1,n:'Compuesto Apex-9',
   sub:'Potenciador neuromuscular de alto rendimiento',
   skB:Math.round(6+ovF*2+(divLvl>=3?1:0)),
   duelB:Math.round((0.075+ovF*0.02)*1000)/1000,
   drainF:0.30,rateB:0.38,
   dur:4+(Math.random()<0.5?1:0),
   risk:clamp(Math.round((0.32+riskDiv-riskRel)*100)/100,0.20,0.48),
   cost:Math.round(baseCost*2.1/500)*500
  },
  {
   id:'vx',tier:2,n:'Suero Experimental VX',
   sub:'Fórmula clandestina de élite · subidón extremo',
   skB:Math.round(10+ovF*2.5+(divLvl>=4?1:0)),
   duelB:Math.round((0.125+ovF*0.025)*1000)/1000,
   drainF:0.46,rateB:0.72,
   dur:5+(Math.random()<0.5?1:0),
   risk:clamp(Math.round((0.56+riskDiv-riskRel)*100)/100,0.42,0.76),
   cost:Math.round(baseCost*3.8/500)*500
  }
 ];
 return {exp:(S.wk||0)+2,divN:info.lgN,ov:Math.round(ov),pills:pills};
}

/* ---------- efectos activos en el jugador ---------- */
function sciActive(){var sc=sciState();return sc&&sc.active&&sc.active.left>0?sc.active:null;}
function sciSkillBonus(){var a=sciActive();return a?a.skB:0;}
function sciDuelBonus(){var a=sciActive();return a?a.duelB:0;}
function sciDrainFactor(){var a=sciActive();return a?a.drainF:0;}
function sciRateBonus(){var a=sciActive();return a?a.rateB:0;}

/* ---------- encuentros aleatorios (máx. 2 por temporada) ---------- */
function sciWeekly(){
 var sc=sciState();if(!sc||S.retired||S.pre)return;
 if(sc.offer&&(S.wk||0)>=sc.offer.exp){
  sc.offer=null;
  logm(SCI_NAME+' retira su propuesta al no recibir respuesta.');
 }
 if(sc.offer||sc.yrCalls>=2||(S.ban||0)>0||(S.injured||0)>0||S.age<17)return;
 /* probabilidad aleatoria por semana: ~1-2 encuentros al año, nunca más de 2 */
 var p=sc.met?0.068:0.055;
 if(S.slot>=3&&Math.random()<p){
  sc.met=1;sc.yrCalls++;
  sc.offer=sciBuildOffer();
  var m=sc.yrCalls===1&&sc.hist.length===0?
   SCI_NAME+' te contacta en secreto para ofrecerte suplementos de rendimiento. Mira en Vida › Científico.':
   SCI_NAME+' vuelve a escribirte con un lote nuevo adaptado a tu nivel. Mira en Vida › Científico.';
  logm(m);
  if(typeof toast==='function'&&!batch)toast('Mensaje privado del '+SCI_NAME+' (Vida › Científico)');
 }
}

function sciTake(i){
 var sc=sciState();if(!sc||!sc.offer)return;
 var p=sc.offer.pills[i];if(!p)return;
 if(S.money<p.cost){toast('Te faltan '+fmt(p.cost-S.money)+'.',1);return;}
 S.money-=p.cost;
 sc.active={id:p.id,n:p.n,tier:p.tier,skB:p.skB,duelB:p.duelB,drainF:p.drainF,rateB:p.rateB,left:p.dur,trace:p.dur,max:p.dur,risk:p.risk,masked:0};
 sc.rel=clamp(sc.rel+[5,9,13][p.tier],0,100);
 sc.offer=null;
 var msg='Tomas '+p.n+' (+'+p.skB+' hab., '+p.dur+' partidos). El rastro durará '+p.dur+' partidos.';
 sc.hist.unshift({t:'T'+S.season+' · '+MONTHS[slotMonth(Math.min(S.slot,S.cal.length-1))].slice(0,3),m:msg,k:'use'});
 if(sc.hist.length>12)sc.hist.length=12;
 logm(msg);toast('Compuesto activo: '+p.n+' ('+p.dur+' partidos)');
 save();render();
}
function sciDecline(hard){
 var sc=sciState();if(!sc||!sc.offer)return;
 sc.offer=null;
 if(hard){sc.rel=clamp(sc.rel-14,0,100);moral(2);logm('Rechazas tajantemente al '+SCI_NAME+'. La relación se enfría.');toast('Le cierras la puerta al '+SCI_NAME);}
 else{sc.rel=clamp(sc.rel+1,0,100);logm('Declinas esta vez la oferta del '+SCI_NAME+', pero mantienes el contacto.');toast('Oferta rechazada con discreción');}
 save();render();
}
function sciTalk(){
 var sc=sciState();if(!sc)return;
 if((S.wk||0)<(sc.cdTalk||0)){toast('Disponible en '+((sc.cdTalk||0)-(S.wk||0))+' semana(s).',1);return;}
 if(S.acts<=0){toast('Ya has usado tus 2 acciones de esta semana.',1);return;}
 S.acts--;sc.cdTalk=(S.wk||0)+6;
 sc.rel=clamp(sc.rel+6,0,100);S.energy=Math.min(100,S.energy+3);
 var m='Charla discreta con '+SCI_NAME+': +6 confianza y +3 energía.';
 logm(m);toast(m);save();render();
}
function sciMask(){
 var sc=sciState(),a=sciActive();if(!sc||!a)return;
 if(a.masked){toast('Ya has aplicado el protocolo de limpieza en este ciclo.',1);return;}
 var cost=Math.max(8000,Math.round((S.contract.wage*1.4+8000)/1000)*1000);
 if(S.money<cost){toast('Te faltan '+fmt(cost-S.money)+'.',1);return;}
 S.money-=cost;a.masked=1;a.risk=Math.max(0.03,Math.round(a.risk*0.65*100)/100);
 sc.rel=clamp(sc.rel+5,0,100);
 var m=SCI_NAME+' aplica un protocolo de limpieza: riesgo de detección reducido al '+Math.round(a.risk*100)+'%.';
 sc.hist.unshift({t:'T'+S.season+' · '+MONTHS[slotMonth(Math.min(S.slot,S.cal.length-1))].slice(0,3),m:m,k:'ok'});
 logm(m);toast(m);save();render();
}

/* ---------- controles antidopaje aleatorios tras partido jugado ---------- */
function sciAfterMatch(M,rep){
 var sc=sciState();if(!sc||!rep||rep.mins<=0)return;
 var a=sciActive(),div=sciDivInfo().tier;
 /* probabilidad de control aleatorio: 0 en temporadas sin campaña (camp===0) */
 var testP=0;
 if(sc.camp>0){
  var base=div===1?(sc.camp===2?0.14:0.06):div===2?(sc.camp===2?0.10:0.04):(sc.camp===2?0.06:0.02);
  testP=base+(M.imp>=1.5?0.07:0)+(a&&rep.r>=8.8?0.05:0);
 }
 var tested=testP>0&&Math.random()<testP;
 if(tested){
  sc.tests++;
  var tag='T'+S.season+' · '+MONTHS[slotMonth(Math.min(S.slot,S.cal.length-1))].slice(0,3);
  if(!a){
   var m0='Control antidopaje aleatorio tras el partido: resultado NEGATIVO (limpio).';
   rel('press',1);sc.hist.unshift({t:tag,m:m0,k:'ok'});logm(m0);
   if(typeof UI!=='undefined'&&!batch)S.popQ=(S.popQ||[]).concat([{k:'dope',st:'clean',title:'Control antidopaje superado',txt:'Te toca control aleatorio al acabar el partido. Das negativo sin problemas (+1 prensa).'}]);
  }else if(Math.random()<a.risk){
   /* ¡POSITIVO! Sanción realista-jugable: 6 a 14 partidos según gravedad y reincidencia */
   sc.pos++;
   var ban=clamp(6+a.tier*3+Math.min(4,(sc.pos-1)*3),6,14);
   var fine=Math.min(S.money,Math.round(Math.max(12000,S.contract.wage*(2.5+a.tier*1.8))/1000)*1000);
   S.money=Math.max(0,S.money-fine);
   S.ban=(S.ban||0)+ban;
   rel('press',-(16+a.tier*4));rel('fans',-(12+a.tier*3));rel('board',-14);rel('coach',-10);moral(-16);
   sc.rel=clamp(sc.rel-8,0,100);
   /* riesgo de rescisión de un patrocinador */
   var lostSp=null;
   if(S.spons&&S.spons.length&&Math.random()<(0.35+a.tier*0.20)){
    var si=Math.floor(Math.random()*S.spons.length),sp=S.spons[si],b=byId(BRANDS,sp.id);
    S.spons.splice(si,1);lostSp=b?b.n:'una marca';
   }
   var pillN=a.n;
   sc.active=null;
   var mBad='¡POSITIVO en control antidopaje ('+pillN+')! Sanción de '+ban+' partidos, multa de '+fmt(fine)+(lostSp?' y '+lostSp+' rescinde tu contrato':'')+'.';
   sc.hist.unshift({t:tag,m:mBad,k:'bad'});
   logm(mBad);
   if(typeof newsAdd==='function')newsAdd('¡ESCÁNDALO! '+S.name+' da positivo en un control antidopaje ('+ban+' partidos de sanción)','yo');
   if(typeof moment==='function')moment('black','Positivo en control antidopaje ('+ban+' partidos de sanción).',{big:1});
   if(typeof UI!=='undefined'&&!batch)S.popQ=(S.popQ||[]).concat([{k:'dope',st:'pos',title:'¡POSITIVO EN ANTIDOPAJE!',pill:pillN,ban:ban,fine:fine,lostSp:lostSp,txt:'El laboratorio detecta restos de '+pillN+' en tu muestra.'}]);
   if(sc.hist.length>12)sc.hist.length=12;
   return;
  }else{
   var mLuck='Control antidopaje tras el partido: ¡te libras por los pelos! El test no detecta '+a.n+'.';
   sc.hist.unshift({t:tag,m:mLuck,k:'warn'});logm(mLuck);
   if(typeof UI!=='undefined'&&!batch)S.popQ=(S.popQ||[]).concat([{k:'dope',st:'lucky',title:'Control antidopaje: ¡librado!',txt:'Te convocan a un control sorpresa tras el partido, pero la muestra pasa limpia. Respiras aliviado.'}]);
  }
  if(sc.hist.length>12)sc.hist.length=12;
 }
 /* reducir duración y rastro en 1 partido */
 if(sc.active){
  sc.active.left--;sc.active.trace--;
  if(sc.active.left<=0){
   var endN=sc.active.n;sc.active=null;
   logm('Termina el efecto y desaparece el rastro de '+endN+'.');
  }
 }
}

/* ---------- vista en Vida › Científico y modal de control antidopaje ---------- */
function sciTrustLbl(v){return v>=80?'Círculo de confianza':v>=60?'Cliente habitual':v>=40?'Contacto discreto':'Relación fría';}
function sciRiskBadge(r){
 var p=Math.round(r*100);
 var cls=p<=20?'good':p<=42?'warn':'bad';
 var lbl=p<=20?'Riesgo bajo':p<=42?'Riesgo medio':'Riesgo alto';
 return '<span class="sci-risk '+cls+'">'+lbl+' · '+p+'%</span>';
}
function lifeScientist(){
 var sc=sciState(),a=sciActive(),h='';
 /* ficha de personaje */
 h+='<div class="card wide sci-card"><div class="sci-head">'+sciPortraitSVG(112,sc.rel)+'<div class="sci-meta">'+
  '<div class="rowb" style="flex-wrap:wrap"><h2 style="margin:0">'+SCI_NAME+'</h2><span class="gpill g-pro">'+sciTrustLbl(sc.rel)+'</span></div>'+
  '<p class="small mut" style="margin:4px 0 8px">Especialista en bio-rendimiento clandestino. Te contacta de forma aleatoria (máximo <b>2 veces por temporada</b>; llevas <b class="num">'+sc.yrCalls+'/2</b> este año). Cuanta más confianza tengáis, más limpias y económicas son sus fórmulas.</p>'+
  '<div class="rowb small"><span>Confianza</span><b class="num">'+(Math.round(sc.rel))+' / 100</b></div>'+
  '<div class="bar big en"><i style="width:'+Math.round(sc.rel)+'%"></i></div>'+
  '<div class="kv" style="margin-top:8px"><div><b class="num">'+sc.yrCalls+' / 2</b><span>Visitas este año</span></div><div><b class="num">'+sc.tests+'</b><span>Controles pasados</span></div><div><b class="num '+(sc.pos?'bad':'good')+'">'+sc.pos+'</b><span>Positivos</span></div></div>'+
  '</div></div></div>';

 /* compuesto activo en el cuerpo */
 if(a){
  var maskCost=Math.max(8000,Math.round((S.contract.wage*1.4+8000)/1000)*1000);
  h+='<div class="card wide hl sci-active"><div class="rowb" style="flex-wrap:wrap"><h3 style="margin:0">Compuesto activo en tu organismo</h3>'+sciRiskBadge(a.risk)+'</div>'+
   '<div class="gcard g-pro" style="margin-top:8px">'+pillSVG(a.tier,64)+'<div class="gcard-b"><div class="rowb"><b>'+esc(a.n)+'</b><span class="num star">'+a.left+' / '+a.max+' partidos</span></div>'+
   '<div class="small good" style="margin-top:3px">+'+a.skB+' a todas tus habilidades · +'+Math.round(a.duelB*100)+'% en duelos · cansancio −'+Math.round(a.drainF*100)+'%</div>'+
   '<div class="small warn" style="margin-top:3px">Rastro detectable durante los próximos <b>'+a.trace+' partido(s)</b> si te toca control antidopaje.</div>'+
   '<div class="bar big"><i style="width:'+Math.round(a.left/a.max*100)+'%"></i></div>'+
   (a.masked?'<div class="small good" style="margin-top:6px">✓ Protocolo de limpieza aplicado.</div>':'<button class="go alt '+(S.money>=maskCost?'':'dis')+'" data-a="scimask" style="margin-top:8px">Protocolo de limpieza (−35% riesgo) · '+fmt(maskCost)+'</button>')+
   '</div></div></div>';
 }

 /* propuesta actual del científico (cuando te visita) */
 if(sc.offer){
  var o=sc.offer,remW=Math.max(1,o.exp-(S.wk||0));
  h+='<div class="card wide" style="border-color:#a855f7;box-shadow:0 0 0 1px rgba(168,85,247,.3),var(--sh)"><div class="rowb" style="flex-wrap:wrap"><h3 style="margin:0">Propuesta privada · '+esc(o.divN)+' (val. '+o.ov+')</h3><span class="small warn">Caduca en '+remW+' sem.</span></div>'+
   '<p class="small mut" style="margin:4px 0 10px">«He preparado tres lotes ajustados a tu nivel físico y a los laboratorios de tu categoría. Elige cuánto quieres arriesgar.»</p>'+
   '<div class="sci-pills">';
  o.pills.forEach(function(p,idx){
   h+='<div class="gcard '+(p.tier===2?'g-eli':p.tier===1?'g-pro':'g-med')+'">'+pillSVG(p.tier,64)+'<div class="gcard-b">'+
    '<div class="rowb"><b>'+esc(p.n)+'</b>'+sciRiskBadge(p.risk)+'</div>'+
    '<div class="small mut">'+esc(p.sub)+'</div>'+
    '<div class="small good" style="margin:4px 0">+'+p.skB+' habilidades · +'+Math.round(p.duelB*100)+'% duelos · cansancio −'+Math.round(p.drainF*100)+'% · dura <b>'+p.dur+' partidos</b></div>'+
    '<button class="go '+(S.money>=p.cost?'':'dis')+'" data-a="scitake" data-i="'+idx+'">Tomar · '+fmt(p.cost)+'</button>'+
    '</div></div>';
  });
  h+='</div><div class="btns" style="margin-top:10px"><button class="go alt" data-a="scino" data-n="0">Ahora no (mantener contacto)</button><button class="go alt" data-a="scino" data-n="1">Rechazar en seco (−confianza, +2 moral)</button></div></div>';
 }else{
  h+='<div class="card"><h3>Sin propuesta activa</h3><p class="small mut" style="margin-top:0">'+(sc.yrCalls>=2?'Ya te ha contactado 2 veces esta temporada. No volverá a escribirte hasta el año que viene.':sc.met?'No tienes mensajes suyos ahora mismo. Volverá a escribirte en algún momento aleatorio de la temporada.':'Todavía no te ha contactado. Cuando lleves unas semanas compitiendo podría escribirte de forma discreta.')+'</p></div>';
 }

 /* interacción de relación fuera de las visitas */
 var cd=Math.max(0,(sc.cdTalk||0)-(S.wk||0));
 h+='<div class="card"><h3>Mantener el contacto</h3><div class="item"><div><b>Charla discreta sobre bio-recuperación</b><p>+6 confianza con '+SCI_NAME+' y +3 de energía. Mejora la pureza y el precio de futuras ofertas.</p><p class="small">'+(cd?'Disponible en '+cd+' semana(s)':S.acts<=0?'Sin acciones esta semana':'Usa 1 acción semanal')+'</p></div>'+
  '<button class="go alt '+(cd||S.acts<=0?'dis':'')+'" data-a="scitalk">Hablar</button></div></div>';

 /* historial de laboratorio y controles */
 h+='<div class="card"><h3>Historial y controles antidopaje</h3>'+(sc.hist.length?sc.hist.map(function(x){
  return '<div class="ev"><b style="min-width:74px;font-size:13px">'+x.t+'</b><span class="'+(x.k==='bad'?'bad':x.k==='warn'?'warn':x.k==='ok'?'good':'')+'">'+esc(x.m)+'</span></div>';
 }).join(''):'<p class="small mut">Sin registros todavía. Los controles antidopaje son completamente aleatorios: puede pasar toda una temporada sin ninguno o tocar varios en el mismo año.</p>')+'</div>';
 return h;
}

function dopePopHTML(P){
 var cls=P.st==='pos'?'pbad':'pgood';
 var ico=P.st==='pos'?'⚠️':P.st==='lucky'?'😅':'✅';
 return '<div class="modal" role="dialog" aria-modal="true" aria-label="'+esc(P.title)+'"><div class="card pop '+cls+'">'+
  '<div class="pophead"><span class="badge'+(P.st==='pos'?' late-b':'')+'">CONTROL ANTIDOPAJE</span></div>'+
  '<div style="font-size:48px;text-align:center;margin:6px 0">'+ico+'</div>'+
  '<h2>'+esc(P.title)+'</h2><p>'+esc(P.txt)+'</p>'+
  (P.st==='pos'?'<div class="kv"><div><b class="num bad">'+P.ban+' part.</b><span>Sanción</span></div><div><b class="num bad">'+fmt(P.fine)+'</b><span>Multa</span></div></div>'+(P.lostSp?'<p class="small bad" style="margin-top:8px">'+esc(P.lostSp)+' rescinde tu contrato de patrocinio por el escándalo.</p>':''):'')+
  '<button class="go block" data-a="popclose" style="margin-top:14px">Entendido</button></div></div>';
}
