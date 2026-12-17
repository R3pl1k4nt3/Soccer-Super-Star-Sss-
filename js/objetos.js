/* Estrella del Balón · objetos de protección y rendimiento, y servicios nuevos.
   Espinilleras y tobilleras bajan el riesgo de lesión; las medias de compresión, el cansancio;
   las plantillas suben aceleración y velocidad; el chaleco GPS da puntos de habilidad extra por partido.
   Se compran en Jugador › Material, tienen cuatro gamas y se gastan con los partidos, como las botas. */
var PROT=[
 {slot:'espin',n:'Espinilleras',d:'Menos riesgo de lesión',fx:'inj',v:[0.12,0.2,0.28,0.36],f:0.22},
 {slot:'tob',n:'Tobilleras',d:'Menos lesiones y algo más de agilidad',fx:'inj',v:[0.06,0.1,0.14,0.18],sk:['agi'],b:[0,1,1,2],f:0.2},
 {slot:'med',n:'Medias de compresión',d:'Te cansas menos en cada partido',fx:'drain',v:[0.06,0.1,0.15,0.2],f:0.16},
 {slot:'pla',n:'Plantillas a medida',d:'Más aceleración y velocidad',sk:['ace','vel'],b:[1,1,2,3],f:0.4},
 {slot:'gps',n:'Chaleco GPS',d:'Más puntos de habilidad por partido',fx:'pts',v:[0.5,1,1.5,2],f:0.6}
];
var PROTSLOTS=PROT.map(function(p){return [p.slot,p.n];});
function extraGear(gk){
 var out=[],kb={b:'leo',m:'kai',p:'fel',e:'tri'},have=(gk?SKG:SKO).map(function(s){return s[0];});
 GAMAS.forEach(function(G,i){PROT.forEach(function(p){var b=byId(BRANDS,kb[G.id]),sk=(p.sk||[]).filter(function(id){return have.indexOf(id)>=0;}),fx={};if(p.fx)fx[p.fx]=p.v[i];
  out.push({id:'x_'+p.slot+'_'+G.id,slot:p.slot,n:p.n+' '+b.n,brand:b.id,gama:G.n,type:p.slot,sk:sk,b:p.b?p.b[i]:0,fx:fx,c:Math.round(G.c*p.f/100)*100,dur:G.dur+6});});});
 return out;
}
/* suma de un efecto de todo lo que llevas puesto */
function gearFx(k){if(!S||!S.gear)return 0;var t=0;Object.keys(S.gear).forEach(function(sl){var g=S.gear[sl];if(g&&g.fx&&g.fx[k])t+=g.fx[k];});return k==='pts'?t:Math.min(0.6,t);}
function gearTxt(g){var p=[];(g.sk||[]).forEach(function(id){if(g.b)p.push((SKNAME[id]||id)+' +'+g.b);});var f=g.fx||{};
 if(f.inj)p.push('lesiones −'+Math.round(f.inj*100)+'%');if(f.drain)p.push('cansancio −'+Math.round(f.drain*100)+'%');if(f.pts)p.push('+'+ds(f.pts)+' puntos por partido');return p.join(' · ');}
/* servicios nuevos (se suman a los de entorno.js) */
if(typeof SHOP!=='undefined')SHOP.push({id:'crio',n:'Crioterapia',d:'+3 de energía semanal por nivel; desde el nivel 2, las lesiones duran una semana menos',c:[70000,200000,500000]},
          {id:'chef',n:'Cocinero personal',d:'+2 de energía y algo de moral cada semana por nivel',c:[50000,150000,380000]});

/* ---------- ilustraciones SVG semirrealistas para Material y Servicios ---------- */
var GEAR_BRAND_PAL={
 tri:{a:'#162135',b:'#38bdf8',c:'#e2e8f0',m:'stripes'},
 arco:{a:'#f97316',b:'#111827',c:'#fde047',m:'arc'},
 fel:{a:'#dc2626',b:'#ffffff',c:'#f5c542',m:'claw'},
 kai:{a:'#1d4ed8',b:'#f8fafc',c:'#fbbf24',m:'wave'},
 nor:{a:'#0f766e',b:'#0f172a',c:'#67e8f9',m:'chev'},
 leo:{a:'#15803d',b:'#fef3c7',c:'#f59e0b',m:'shield'}
};
var GEAR_GAMA_META={
 'Básica':{cls:'g-bas',rim:'#64748b',bg1:'#1e293b',bg2:'#0f172a',glow:'',tier:0},
 'Media':{cls:'g-med',rim:'#38bdf8',bg1:'#172b4d',bg2:'#0c172b',glow:'rgba(56,189,248,.18)',tier:1},
 'Pro':{cls:'g-pro',rim:'#a855f7',bg1:'#271c47',bg2:'#110d24',glow:'rgba(168,85,247,.22)',tier:2},
 'Élite':{cls:'g-eli',rim:'#f5c542',bg1:'#3b2b10',bg2:'#181105',glow:'rgba(245,197,66,.30)',tier:3}
};
function gearMeta(gama){return GEAR_GAMA_META[gama]||GEAR_GAMA_META['Básica'];}
function gearBrandPal(g){
 var p=GEAR_BRAND_PAL[g&&g.brand]||GEAR_BRAND_PAL.tri;
 /* ligero matiz por tipo de bota para que cada modelo se distinga al instante */
 if(g&&g.type==='tiro')return {a:p.a,b:'#ff5a36',c:p.c,m:p.m};
 if(g&&g.type==='ctl')return {a:p.a,b:'#2bd47d',c:p.c,m:p.m};
 if(g&&g.type==='pase')return {a:p.a,b:'#60a5fa',c:p.c,m:p.m};
 if(g&&g.type==='agarre')return {a:p.a,b:'#f5c542',c:p.c,m:p.m};
 return p;
}
function gearMarkSVG(m,col,x,y,sc){
 sc=sc||1;
 var t='transform="translate('+x+' '+y+') scale('+sc+')"';
 if(m==='stripes')return '<g '+t+' fill="'+col+'"><polygon points="-8,6 -4,-6 -1,-6 -5,6"/><polygon points="-2,6 2,-6 5,-6 1,6"/><polygon points="4,6 8,-6 11,-6 7,6"/></g>';
 if(m==='arc')return '<path '+t+' d="M-10,3 Q0,-6 11,-2 Q2,2 -10,5 Z" fill="'+col+'"/>';
 if(m==='claw')return '<g '+t+' stroke="'+col+'" stroke-width="2.1" stroke-linecap="round"><line x1="-6" y1="-5" x2="-2" y2="5"/><line x1="-1" y1="-6" x2="3" y2="5"/><line x1="4" y1="-4" x2="8" y2="4"/></g>';
 if(m==='wave')return '<path '+t+' d="M-9,2 Q-4,-5 0,0 T9,-2" fill="none" stroke="'+col+'" stroke-width="2.6" stroke-linecap="round"/>';
 if(m==='chev')return '<path '+t+' d="M-8,3 L0,-5 L8,3" fill="none" stroke="'+col+'" stroke-width="2.6" stroke-linejoin="round"/>';
 return '<path '+t+' d="M0,-6 L6,-3 L5,3 L0,6 L-5,3 L-6,-3 Z" fill="'+col+'"/>';
}
function gearSVG(g,size){
 size=size||68;
 var u='gi'+(typeof AVN!=='undefined'?(++AVN):Math.floor(Math.random()*99999));
 var gm=gearMeta(g&&g.gama),pal=gearBrandPal(g),slot=(g&&g.slot)||'botas',hi=gm.tier>=3,pro=gm.tier>=2;
 var defs='<defs>'+
  '<linearGradient id="'+u+'bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+gm.bg1+'"/><stop offset="100%" stop-color="'+gm.bg2+'"/></linearGradient>'+
  '<linearGradient id="'+u+'main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+pal.a+'"/><stop offset="100%" stop-color="#0b1220"/></linearGradient>'+
  '<linearGradient id="'+u+'acc" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="'+pal.b+'"/><stop offset="100%" stop-color="'+pal.c+'"/></linearGradient>'+
  '<linearGradient id="'+u+'sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity=".22"/><stop offset="48%" stop-color="#ffffff" stop-opacity="0"/><stop offset="100%" stop-color="'+gm.rim+'" stop-opacity=".14"/></linearGradient>'+
  '</defs>';
 var frame='<rect x="2" y="2" width="92" height="92" rx="18" fill="url(#'+u+'bg)" stroke="'+gm.rim+'" stroke-width="'+(hi?2.5:1.6)+'"/>'+
  '<rect x="2" y="2" width="92" height="92" rx="18" fill="url(#'+u+'sh)"/>'+
  '<ellipse cx="48" cy="79" rx="28" ry="5.5" fill="rgba(0,0,0,.48)"/>';
 if(hi)frame+='<g fill="#fde047" opacity=".75"><circle cx="16" cy="18" r="1.7"/><circle cx="80" cy="22" r="2"/><path d="M77 12l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z"/></g>';
 var art='';
 if(slot==='botas'){
  var studCol=hi?'#f5c542':pro?'#e2e8f0':'#94a3b8';
  art=
   /* cuello elástico Pro/Élite */
   (pro?'<path d="M18,39 Q25,27 36,30 L39,43 L19,44 Z" fill="#0f172a" stroke="'+pal.b+'" stroke-width="1.3"/>':'')+
   /* cuerpo principal de la bota */
   '<path d="M16,42 Q14,56 17,67 L78,67 Q84,65 83,59 Q80,52 67,50 L49,44 L38,37 Q30,45 16,42 Z" fill="url(#'+u+'main)" stroke="rgba(255,255,255,.22)" stroke-width="1.2"/>'+
   /* refuerzo delantero dinámico */
   '<path d="M55,47 Q71,49 82,58 Q83,63 77,66 L54,66 Q61,57 55,47 Z" fill="url(#'+u+'acc)" opacity=".88"/>'+
   /* talón esculpido */
   '<path d="M16,44 Q24,49 26,65 L17,66 Q14,56 16,44 Z" fill="'+pal.b+'" opacity=".75"/>'+
   /* cordones */
   '<g stroke="#f8fafc" stroke-width="1.9" stroke-linecap="round"><line x1="41" y1="41" x2="46" y2="44"/><line x1="46" y1="44" x2="51" y2="46"/><line x1="51" y1="46" x2="56" y2="49"/></g>'+
   /* marca lateral */
   gearMarkSVG(pal.m,pal.c,42,57,1.05)+
   /* suela y tacos */
   '<path d="M16,66 L79,66 Q83,66 82,69 L16,70 Z" fill="'+(hi?'#f5c542':'#cbd5e1')+'"/>'+
   '<g fill="'+studCol+'">'+
   '<polygon points="20,70 24,70 23,77 21,77"/><polygon points="31,70 35,70 34,77 32,77"/>'+
   '<polygon points="56,69 60,69 59,76 57,76"/><polygon points="67,69 71,69 70,76 68,76"/><polygon points="76,68 79,68 78,74 76,74"/></g>';
 }else if(slot==='guantes'){
  art=
   /* muñequera */
   '<rect x="31" y="65" width="34" height="14" rx="5" fill="#0f172a" stroke="'+pal.b+'" stroke-width="1.6"/>'+
   '<rect x="33" y="69" width="24" height="6" rx="3" fill="url(#'+u+'acc)"/>'+
   /* palma y dedos acolchados */
   '<path d="M30,66 L26,46 L18,41 Q15,37 19,34 Q23,32 27,36 L31,42 L31,22 Q31,17 36,17 Q40,17 40,22 L40,36 L42,17 Q42,13 47,13 Q51,13 51,18 L51,36 L54,19 Q54,15 58,15 Q62,15 62,20 L62,38 L65,24 Q65,20 69,21 Q73,22 72,27 L68,53 Q67,63 62,66 Z" fill="url(#'+u+'main)" stroke="#e2e8f0" stroke-width="1.5"/>'+
   /* zona látex grip */
   '<path d="M33,44 Q48,39 63,45 L61,62 Q48,65 34,62 Z" fill="'+pal.b+'" opacity=".86"/>'+
   '<g stroke="rgba(15,23,42,.45)" stroke-width="1.6" stroke-linecap="round"><line x1="38" y1="48" x2="58" y2="48"/><line x1="38" y1="54" x2="57" y2="54"/><line x1="40" y1="59" x2="55" y2="59"/></g>'+
   gearMarkSVG(pal.m,pal.c,48,33,0.85);
 }else if(slot==='ropa'){
  art=
   '<path d="M34,20 L16,30 L12,56 L23,58 L28,40 L29,76 L67,76 L68,40 L73,58 L84,56 L80,30 L62,20 Q48,28 34,20 Z" fill="url(#'+u+'main)" stroke="rgba(255,255,255,.25)" stroke-width="1.4"/>'+
   /* paneles anatómicos de compresión */
   '<path d="M33,34 Q48,42 63,34 L62,68 Q48,72 34,68 Z" fill="none" stroke="'+pal.b+'" stroke-width="1.6" stroke-dasharray="4 3" opacity=".85"/>'+
   '<path d="M34,20 Q48,30 62,20" fill="none" stroke="'+pal.c+'" stroke-width="2.4"/>'+
   '<path d="M29,48 L36,52 L36,69 L29,72 Z M67,48 L60,52 L60,69 L67,72 Z" fill="url(#'+u+'acc)" opacity=".8"/>'+
   gearMarkSVG(pal.m,pal.c,48,46,0.95);
 }else if(slot==='espin'){
  art=
   '<path d="M34,16 Q48,12 62,16 L66,64 Q65,77 48,80 Q31,77 30,64 Z" fill="url(#'+u+'main)" stroke="'+gm.rim+'" stroke-width="1.8"/>'+
   '<path d="M38,22 Q48,19 58,22 L60,60 Q58,70 48,73 Q38,70 36,60 Z" fill="url(#'+u+'acc)" opacity=".28"/>'+
   /* textura fibra de carbono */
   '<g stroke="rgba(255,255,255,.22)" stroke-width="1.2"><line x1="36" y1="30" x2="60" y2="30"/><line x1="35" y1="40" x2="61" y2="40"/><line x1="35" y1="50" x2="61" y2="50"/><line x1="36" y1="60" x2="60" y2="60"/></g>'+
   /* cintas elásticas */
   '<rect x="27" y="26" width="42" height="5" rx="2.5" fill="#0f172a" stroke="'+pal.b+'" stroke-width="1"/>'+
   '<rect x="28" y="61" width="40" height="5" rx="2.5" fill="#0f172a" stroke="'+pal.b+'" stroke-width="1"/>'+
   gearMarkSVG(pal.m,pal.c,48,45,1.0);
 }else if(slot==='tob'){
  art=
   '<path d="M36,16 L58,16 L58,50 L74,58 Q79,63 75,70 L66,74 L34,74 Q26,72 28,60 L34,48 Z" fill="url(#'+u+'main)" stroke="rgba(255,255,255,.28)" stroke-width="1.5"/>'+
   /* abertura talón + correas en 8 */
   '<circle cx="31" cy="64" r="7" fill="'+gm.bg2+'" stroke="'+pal.b+'" stroke-width="1.5"/>'+
   '<path d="M35,34 L63,62 M58,34 L36,56" stroke="url(#'+u+'acc)" stroke-width="6.5" stroke-linecap="round" opacity=".9"/>'+
   '<rect x="35" y="18" width="24" height="6" rx="3" fill="'+pal.b+'"/>'+
   gearMarkSVG(pal.m,pal.c,47,29,0.75);
 }else if(slot==='med'){
  art=
   '<path d="M36,14 L56,14 L56,52 L73,63 Q78,69 72,75 L34,75 Q27,73 29,63 L35,50 Z" fill="url(#'+u+'main)" stroke="rgba(255,255,255,.26)" stroke-width="1.4"/>'+
   '<rect x="36" y="18" width="20" height="5" fill="'+pal.b+'"/><rect x="36" y="26" width="20" height="3" fill="'+pal.c+'"/>'+
   /* bandas de compresión y grip plantar */
   '<g stroke="'+pal.b+'" stroke-width="1.5" opacity=".7"><line x1="36" y1="36" x2="56" y2="36"/><line x1="36" y1="42" x2="56" y2="42"/><line x1="36" y1="48" x2="56" y2="48"/></g>'+
   '<g fill="'+pal.c+'"><rect x="37" y="72" width="5" height="3" rx="1"/><rect x="45" y="72" width="5" height="3" rx="1"/><rect x="53" y="72" width="5" height="3" rx="1"/><rect x="61" y="72" width="5" height="3" rx="1"/></g>';
 }else if(slot==='pla'){
  art=
   '<g transform="rotate(-24 48 48)">'+
   '<path d="M38,14 Q52,10 59,24 Q63,40 57,58 Q56,74 47,82 Q36,84 34,70 Q34,54 32,38 Q30,22 38,14 Z" fill="url(#'+u+'main)" stroke="'+gm.rim+'" stroke-width="1.8"/>'+
   '<ellipse cx="45" cy="68" rx="8" ry="10" fill="url(#'+u+'acc)" opacity=".88"/>'+
   '<ellipse cx="46" cy="29" rx="9" ry="11" fill="'+pal.b+'" opacity=".55"/>'+
   '<g stroke="rgba(255,255,255,.35)" stroke-width="1.2"><line x1="39" y1="24" x2="53" y2="24"/><line x1="38" y1="30" x2="54" y2="30"/><line x1="39" y1="36" x2="53" y2="36"/></g>'+
   gearMarkSVG(pal.m,pal.c,45,49,0.75)+'</g>';
 }else if(slot==='gps'){
  art=
   /* chaleco biométrico GPS */
   '<path d="M31,18 L40,18 L42,30 Q48,34 54,30 L56,18 L65,18 L72,38 L66,64 L30,64 L24,38 Z" fill="#111827" stroke="'+pal.b+'" stroke-width="1.8"/>'+
   '<rect x="30" y="54" width="36" height="8" rx="3" fill="url(#'+u+'acc)" opacity=".85"/>'+
   /* cápsula GPS central con LED activo */
   '<rect x="41" y="34" width="14" height="19" rx="4" fill="#1e293b" stroke="'+gm.rim+'" stroke-width="1.6"/>'+
   '<circle cx="48" cy="40" r="2.6" fill="#2bd47d"/><circle cx="48" cy="40" r="5.5" fill="rgba(43,212,125,.28)"/>'+
   '<path d="M40,26 Q48,20 56,26 M37,22 Q48,14 59,22" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/>';
 }
 return '<svg class="gear-svg '+gm.cls+'" viewBox="0 0 96 96" width="'+size+'" height="'+size+'" aria-hidden="true">'+defs+frame+art+'</svg>';
}
function gearSlotEmptySVG(slot,size){
 return '<div class="gear-empty" style="width:'+(size||64)+'px;height:'+(size||64)+'px" aria-hidden="true">'+gearSVG({slot:slot,brand:'tri',gama:'Básica'},size||64)+'</div>';
}
function serviceSVG(id,lvl,size){
 size=size||58;
 var cols={coach:['#15803d','#2bd47d'],nutri:['#0f766e','#34d399'],physio:['#1d4ed8','#60a5fa'],psico:['#7e22ce','#c084fc'],crio:['#0369a1','#38bdf8'],chef:['#b45309','#f5c542']}[id]||['#334155','#94a3b8'];
 var u='sv'+(typeof AVN!=='undefined'?(++AVN):Math.floor(Math.random()*99999));
 var rim=lvl>=3?'#f5c542':lvl>=1?cols[1]:'#475569';
 var ico='';
 if(id==='coach')ico='<rect x="20" y="16" width="32" height="40" rx="5" fill="#0f172a" stroke="'+cols[1]+'" stroke-width="2"/><rect x="29" y="12" width="14" height="7" rx="3" fill="'+cols[1]+'"/><circle cx="29" cy="30" r="3" fill="#f5c542"/><circle cx="43" cy="44" r="3" fill="#f5c542"/><path d="M29,34 Q38,34 42,40" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 2"/><path d="M42,27 L46,31 M46,27 L42,31" stroke="#ff6b6b" stroke-width="2"/>';
 else if(id==='nutri')ico='<path d="M26,24 L46,24 L44,54 Q36,58 28,54 Z" fill="#0f172a" stroke="'+cols[1]+'" stroke-width="2"/><rect x="24" y="18" width="24" height="6" rx="3" fill="'+cols[1]+'"/><path d="M29,40 Q36,36 43,40 L42,52 Q36,55 30,52 Z" fill="'+cols[1]+'" opacity=".75"/><path d="M36,28 Q42,28 40,35 Q34,35 36,28 Z" fill="#fde047"/>';
 else if(id==='physio')ico='<circle cx="36" cy="36" r="20" fill="#0f172a" stroke="'+cols[1]+'" stroke-width="2"/><rect x="32" y="24" width="8" height="24" rx="2" fill="'+cols[1]+'"/><rect x="24" y="32" width="24" height="8" rx="2" fill="'+cols[1]+'"/>';
 else if(id==='psico')ico='<circle cx="36" cy="36" r="19" fill="#0f172a" stroke="'+cols[1]+'" stroke-width="2"/><path d="M24,36 Q30,24 36,36 T48,36" fill="none" stroke="#f5c542" stroke-width="2.6" stroke-linecap="round"/><circle cx="36" cy="25" r="3" fill="'+cols[1]+'"/><circle cx="36" cy="47" r="3" fill="'+cols[1]+'"/>';
 else if(id==='crio')ico='<rect x="22" y="15" width="28" height="42" rx="10" fill="#0f172a" stroke="'+cols[1]+'" stroke-width="2"/><path d="M36,24 L36,48 M26,30 L46,42 M46,30 L26,42" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round"/><circle cx="36" cy="36" r="4" fill="#e0f2fe"/>';
 else ico='<path d="M20,44 L52,44 Q52,52 36,52 Q20,52 20,44 Z" fill="'+cols[1]+'"/><path d="M22,42 Q22,25 36,25 Q50,25 50,42 Z" fill="#0f172a" stroke="'+cols[1]+'" stroke-width="2"/><circle cx="36" cy="22" r="3" fill="'+cols[1]+'"/><path d="M29,18 Q31,13 29,10 M43,18 Q45,13 43,10" fill="none" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>';
 return '<svg class="srv-svg" viewBox="0 0 72 72" width="'+size+'" height="'+size+'" aria-hidden="true">'+
  '<defs><linearGradient id="'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+cols[0]+'" stop-opacity=".42"/><stop offset="100%" stop-color="#0b1324"/></linearGradient></defs>'+
  '<rect x="2" y="2" width="68" height="68" rx="16" fill="url(#'+u+')" stroke="'+rim+'" stroke-width="'+(lvl>=3?2.4:1.6)+'"/>'+ico+'</svg>';
}
