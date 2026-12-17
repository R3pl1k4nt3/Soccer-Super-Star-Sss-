/* Estrella del Balón · Vida Personal mejorada (Viviendas en propiedad/alquiler, Garaje ilustrado, Mascotas y Pareja/Familia).
   Compatible al 100% con partidas guardadas existentes (migra S.home, S.cars y S.fam automáticamente). */

/* ---------- catálogos ampliados ---------- */
var HOUSES=[
 {id:'h0',n:'Piso compartido',w:0,buy:0,maint:0,m:0,en:0,tier:0,d:'Habitación sencilla cerca de la ciudad deportiva.'},
 {id:'h1',n:'Apartamento urbano',w:700,buy:180000,maint:120,m:0.35,en:1,tier:0,d:'Tu primer piso independiente, cómodo y luminoso.'},
 {id:'h2',n:'Ático en el centro',w:3500,buy:780000,maint:480,m:0.7,en:2,tier:1,d:'Terraza panorámica con vistas a toda la ciudad.'},
 {id:'h3',n:'Chalet con gimnasio',w:11000,buy:2400000,maint:1500,m:1.0,en:3,tier:2,d:'Zona privada de entrenamiento y jardín amplio.'},
 {id:'h4',n:'Villa con piscina',w:28000,buy:6200000,maint:3800,m:1.35,en:4,tier:2,d:'Arquitectura minimalista, piscina climatizada y spa.'},
 {id:'h5',n:'Mansión privada',w:60000,buy:15000000,maint:8500,m:1.8,en:5,tier:3,d:'Finca exclusiva con campo propio, cine y seguridad 24h.'}
];
var CARS=[
 {id:'c1',n:'Utilitario',c:16000,f:0,m:1,tier:0,col:'#64748b',d:'Fiable y discreto para ir a entrenar.'},
 {id:'c2',n:'Berlina ejecutiva',c:65000,f:0.006,m:2,tier:1,col:'#1d4ed8',d:'Elegancia y confort en cada desplazamiento.'},
 {id:'c3',n:'SUV de lujo',c:150000,f:0.012,m:2,tier:1,col:'#111827',d:'Presencia imponente y espacio para toda la familia.'},
 {id:'c4',n:'Deportivo',c:320000,f:0.022,m:3,tier:2,col:'#dc2626',d:'Motor V8 y líneas agresivas.'},
 {id:'c5',n:'Superdeportivo',c:1150000,f:0.04,m:4,tier:2,col:'#f5c542',d:'Motor central de fibra de carbono: todas las miradas.'},
 {id:'c6',n:'Hiperdeportivo exclusivo',c:3200000,f:0.075,m:6,tier:3,col:'#06b6d4',d:'Edición limitada numerada de más de 1.200 CV.'}
];
var PETS=[
 /* Perros */
 {id:'dog_beagle',sp:'dog',n:'Beagle',c:2800,m:0.45,f:0.01,tier:2,d:'Alegre, curioso y tricolor: el mejor amigo dentro y fuera de casa.'},
 {id:'dog1',sp:'dog',n:'Golden Retriever',c:2500,m:0.35,f:0.006,tier:1,d:'Cariñoso, noble y el favorito de tus seguidores.'},
 {id:'dog2',sp:'dog',n:'Bulldog Francés',c:3500,m:0.35,f:0.008,tier:1,d:'Compacto, simpático y siempre listo para una foto.'},
 {id:'dog3',sp:'dog',n:'Husky Siberiano',c:4500,m:0.45,f:0.01,tier:2,d:'Enérgico y espectacular: gran compañero de paseo.'},
 {id:'dog4',sp:'dog',n:'Pastor Alemán',c:4000,m:0.4,f:0.008,tier:2,d:'Leal, inteligente y guardián impecable de tu casa.'},
 {id:'dog5',sp:'dog',n:'Border Collie',c:3200,m:0.4,f:0.009,tier:1,d:'Inagotable y listísimo: corre contigo en los entrenos.'},
 /* Gatos */
 {id:'cat1',sp:'cat',n:'Gato Bengalí',c:3000,m:0.35,f:0.007,tier:1,d:'Elegante, exótico y con manto atigrado espectacular.'},
 {id:'cat2',sp:'cat',n:'Gato Siamés',c:2600,m:0.35,f:0.007,tier:1,d:'Ojos azul zafiro, expresivo y muy apegado a ti.'},
 {id:'cat3',sp:'cat',n:'Maine Coon',c:4800,m:0.45,f:0.011,tier:2,d:'Gigante peludo y majestuoso que arrasa en redes.'},
 {id:'cat4',sp:'cat',n:'Gato Persa',c:3600,m:0.4,f:0.008,tier:1,d:'Tranquilo, refinado y rey del sofá tras los partidos.'},
 /* Pájaros */
 {id:'bird4',sp:'bird',n:'Periquito Australiano',c:900,m:0.25,f:0.004,tier:0,d:'Pequeño, cantarín y lleno de color cada mañana.'},
 {id:'bird2',sp:'bird',n:'Cacatúa Blanca',c:4200,m:0.4,f:0.009,tier:2,d:'Simpática y bailona con su cresta amarilla inconfundible.'},
 {id:'bird3',sp:'bird',n:'Loro Gris Yaco',c:5200,m:0.45,f:0.011,tier:2,d:'El más inteligente: imita tus ruedas de prensa.'},
 {id:'bird1',sp:'bird',n:'Guacamayo Exótico',c:6500,m:0.45,f:0.013,tier:3,d:'Plumaje tropical deslumbrante: aprende a cantar tus goles.'}
];
var PET_CMS=[
 {id:'pcm1',n:'Cuenta amateur de mascotas',c:400,g:0.0025,inc:0.005,fans:0.2,pr:0,d:'Sube fotos y vídeos cortos de tus mascotas cada semana.'},
 {id:'pcm2',n:'Gestor Pet-Influencer',c:2500,g:0.006,inc:0.014,fans:0.5,pr:0.1,d:'Reels virales y colaboraciones con marcas de alimentación animal.'},
 {id:'pcm3',n:'Agencia Pet-Star Global',c:9000,g:0.011,inc:0.032,fans:0.9,pr:0.3,d:'Campañas internacionales con tus mascotas como estrellas en redes.'}
];
var PET_NAMES=['Max','Luna','Rocky','Kira','Bruno','Coco','Thor','Nala','Leo','Maya','Simba','Chispa','Toby','Bimba'];
var PARTNER_NAMES=['Sofía','Lucía','Elena','Valentina','Martina','Paula','Clara','Alba','Noa','Camila','Emma','Daniela','Sara','Claudia'];
var PARTNER_JOBS=['Arquitecta','Fisioterapeuta','Periodista','Fotógrafa','Diseñadora','Médica','Abogada','Nutricionista','Empresaria','Profesora'];
var CAR_PAL=['#dc2626','#1d4ed8','#f5c542','#e2e8f0','#111827','#06b6d4','#16a34a','#a855f7'];

/* ---------- ilustraciones SVG: Viviendas, Coches, Mascotas y Pareja ---------- */
function persTierMeta(tier){
 return [{cls:'g-bas',rim:'#64748b',b1:'#1e293b',b2:'#0f172a'},{cls:'g-med',rim:'#38bdf8',b1:'#162c4d',b2:'#0b172b'},{cls:'g-pro',rim:'#a855f7',b1:'#291c49',b2:'#120d24'},{cls:'g-eli',rim:'#f5c542',b1:'#3d2b0e',b2:'#181104'}][tier]||
  {cls:'g-bas',rim:'#64748b',b1:'#1e293b',b2:'#0f172a'};
}
function houseSVG(id,size){
 size=size||72;
 var h=byId(HOUSES,id)||HOUSES[0],tm=persTierMeta(h.tier);
 var u='hs'+(typeof AVN!=='undefined'?(++AVN):Math.floor(Math.random()*99999));
 var sky='<rect x="2" y="2" width="92" height="92" rx="18" fill="url(#'+u+'s)" stroke="'+tm.rim+'" stroke-width="'+(h.tier>=3?2.4:1.6)+'"/>'+
  '<circle cx="76" cy="20" r="6" fill="#fef3c7" opacity=".82"/>'+
  '<rect x="2" y="72" width="92" height="22" rx="0" fill="#154d2d" clip-path="url(#'+u+'c)"/>';
 var bld='';
 if(id==='h0'){
  bld='<rect x="24" y="28" width="48" height="46" rx="3" fill="#475569" stroke="#94a3b8" stroke-width="1.2"/>'+
   '<g fill="#fde68a"><rect x="31" y="36" width="9" height="8" rx="1"/><rect x="44" y="36" width="9" height="8" rx="1"/><rect x="57" y="36" width="8" height="8" rx="1"/>'+
   '<rect x="31" y="50" width="9" height="8" rx="1"/><rect x="57" y="50" width="8" height="8" rx="1"/></g>'+
   '<rect x="44" y="57" width="9" height="17" rx="1" fill="#1e293b"/>';
 }else if(id==='h1'){
  bld='<rect x="20" y="24" width="56" height="50" rx="4" fill="#334155" stroke="#cbd5e1" stroke-width="1.3"/>'+
   '<rect x="20" y="24" width="56" height="6" fill="#38bdf8"/>'+
   '<g fill="#7dd3fc"><rect x="27" y="36" width="16" height="10" rx="1.5"/><rect x="53" y="36" width="16" height="10" rx="1.5"/>'+
   '<rect x="27" y="52" width="16" height="10" rx="1.5"/><rect x="53" y="52" width="16" height="10" rx="1.5"/></g>'+
   '<rect x="25" y="45" width="20" height="2.5" fill="#e2e8f0"/><rect x="51" y="45" width="20" height="2.5" fill="#e2e8f0"/>';
 }else if(id==='h2'){
  bld='<rect x="16" y="30" width="64" height="44" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.4"/>'+
   '<rect x="24" y="20" width="48" height="12" rx="2" fill="#0f172a" stroke="#7dd3fc" stroke-width="1.2"/>'+
   '<rect x="22" y="36" width="52" height="18" rx="2" fill="url(#'+u+'g)"/>'+
   '<line x1="39" y1="36" x2="39" y2="54" stroke="#0f172a" stroke-width="2"/><line x1="57" y1="36" x2="57" y2="54" stroke="#0f172a" stroke-width="2"/>'+
   '<rect x="24" y="58" width="48" height="14" rx="2" fill="#334155"/><circle cx="29" cy="26" r="2.2" fill="#2bd47d"/><circle cx="67" cy="26" r="2.2" fill="#2bd47d"/>';
 }else if(id==='h3'){
  bld='<polygon points="14,46 48,22 82,46" fill="#9a3412" stroke="#fdba74" stroke-width="1.4"/>'+
   '<rect x="20" y="44" width="56" height="30" rx="2" fill="#e2e8f0"/>'+
   '<rect x="50" y="49" width="21" height="21" rx="2" fill="url(#'+u+'g)" stroke="#1e293b" stroke-width="1.4"/>'+
   '<rect x="26" y="52" width="14" height="22" rx="2" fill="#7c2d12"/><circle cx="37" cy="63" r="1.5" fill="#f5c542"/>'+
   '<circle cx="15" cy="65" r="8" fill="#16a34a"/><circle cx="82" cy="66" r="7" fill="#15803d"/>';
 }else if(id==='h4'){
  bld='<rect x="14" y="34" width="68" height="34" rx="3" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>'+
   '<rect x="12" y="31" width="72" height="5" rx="2" fill="#334155"/>'+
   '<rect x="20" y="41" width="26" height="19" rx="2" fill="url(#'+u+'g)"/><rect x="52" y="41" width="24" height="19" rx="2" fill="url(#'+u+'g)"/>'+
   /* piscina iluminada turquesa */
   '<path d="M16 74 L80 74 L86 86 L10 86 Z" fill="#06b6d4" stroke="#67e8f9" stroke-width="1.4"/>'+
   '<line x1="24" y1="80" x2="72" y2="80" stroke="#cffafe" stroke-width="1.5" stroke-dasharray="8 6"/>';
 }else{
  /* mansión privada con alas laterales, fuente y brillo dorado */
  bld='<rect x="10" y="40" width="76" height="34" rx="3" fill="#fef3c7" stroke="#f5c542" stroke-width="1.5"/>'+
   '<rect x="28" y="24" width="40" height="50" rx="3" fill="#fffbeb" stroke="#f5c542" stroke-width="1.6"/>'+
   '<polygon points="24,26 48,12 72,26" fill="#1e293b" stroke="#f5c542" stroke-width="1.4"/>'+
   '<g fill="url(#'+u+'g)"><rect x="34" y="32" width="10" height="12" rx="1.5"/><rect x="52" y="32" width="10" height="12" rx="1.5"/>'+
   '<rect x="15" y="47" width="9" height="12" rx="1.5"/><rect x="72" y="47" width="9" height="12" rx="1.5"/></g>'+
   '<path d="M41 74 L41 55 Q48 49 55 55 L55 74 Z" fill="#78350f" stroke="#f5c542" stroke-width="1.3"/>'+
   '<ellipse cx="48" cy="83" rx="22" ry="5" fill="#38bdf8" stroke="#fde047" stroke-width="1.3"/>';
 }
 return '<svg class="gear-svg '+tm.cls+'" viewBox="0 0 96 96" width="'+size+'" height="'+size+'" aria-hidden="true">'+
  '<defs><clipPath id="'+u+'c"><rect x="2" y="2" width="92" height="92" rx="18"/></clipPath>'+
  '<linearGradient id="'+u+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+tm.b1+'"/><stop offset="100%" stop-color="'+tm.b2+'"/></linearGradient>'+
  '<linearGradient id="'+u+'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde68a"/><stop offset="55%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs>'+
  sky+bld+'</svg>';
}

function carSVG(id,col,size){
 size=size||76;
 var c=byId(CARS,id)||CARS[0],tm=persTierMeta(c.tier),paint=col||c.col||'#dc2626';
 var u='cr'+(typeof AVN!=='undefined'?(++AVN):Math.floor(Math.random()*99999));
 var body='',cab='',wing='';
 if(id==='c1'){
  body='M14 48 L18 35 Q24 27 42 27 L58 27 Q68 28 73 37 L82 40 Q86 42 85 49 L14 49 Z';
  cab='M24 36 L30 29 L55 29 L64 36 Z';
 }else if(id==='c2'){
  body='M10 48 L14 37 L28 34 L38 26 L60 26 L71 35 L84 38 Q88 41 86 49 L10 49 Z';
  cab='M32 35 L40 28 L59 28 L67 35 Z';
 }else if(id==='c3'){
  body='M11 47 L13 28 Q16 23 26 23 L60 23 Q69 24 73 33 L85 36 Q88 39 87 48 L11 48 Z';
  cab='M19 34 L22 26 L58 26 L66 34 Z';
 }else if(id==='c4'){
  body='M10 48 L14 37 L30 34 L42 27 L60 27 L73 36 L86 39 Q89 42 87 49 L10 49 Z';
  cab='M34 35 L44 29 L59 29 L68 35 Z';
  wing='<path d="M12 36 L8 31 L16 33 Z" fill="#0f172a"/>';
 }else if(id==='c5'){
  body='M9 49 L14 37 L32 33 L45 27 L62 28 L76 37 L88 41 Q90 45 87 49 L9 49 Z';
  cab='M36 35 L46 29 L60 30 L69 36 Z';
  wing='<path d="M11 36 L7 30 L17 34 Z" fill="#0f172a" stroke="#f5c542" stroke-width="1"/>';
 }else{
  body='M8 49 L15 36 L34 32 L47 26 L64 28 L79 37 L90 42 Q91 46 88 49 L8 49 Z';
  cab='M38 35 L48 28 L62 30 L71 36 Z';
  wing='<path d="M9 36 L4 26 L18 32 Z" fill="#0f172a" stroke="#fde047" stroke-width="1.3"/>';
 }
 var wr=id==='c3'?10:8.5,wy=id==='c3'?48:49;
 return '<svg class="gear-svg '+tm.cls+'" viewBox="0 0 96 72" width="'+size+'" height="'+Math.round(size*0.75)+'" aria-hidden="true">'+
  '<defs><linearGradient id="'+u+'bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+tm.b1+'"/><stop offset="100%" stop-color="'+tm.b2+'"/></linearGradient>'+
  '<linearGradient id="'+u+'bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+paint+'"/><stop offset="100%" stop-color="#0b1220"/></linearGradient></defs>'+
  '<rect x="2" y="2" width="92" height="68" rx="15" fill="url(#'+u+'bg)" stroke="'+tm.rim+'" stroke-width="'+(c.tier>=3?2.4:1.6)+'"/>'+
  '<ellipse cx="48" cy="57" rx="36" ry="4.5" fill="rgba(0,0,0,.55)"/>'+
  wing+'<path d="'+body+'" fill="url(#'+u+'bd)" stroke="rgba(255,255,255,.32)" stroke-width="1.2"/>'+
  '<path d="'+cab+'" fill="#0f172a" stroke="#7dd3fc" stroke-width="1" opacity=".88"/>'+
  /* faro LED delantero y piloto trasero */
  '<ellipse cx="83" cy="42" rx="3.5" ry="1.8" fill="#fef08a"/><rect x="11" y="40" width="4" height="3" rx="1" fill="#ff5252"/>'+
  /* ruedas con llantas */
  '<g><circle cx="26" cy="'+wy+'" r="'+wr+'" fill="#0b0f19" stroke="#94a3b8" stroke-width="1.4"/><circle cx="26" cy="'+wy+'" r="'+(wr*0.52)+'" fill="#cbd5e1"/><circle cx="26" cy="'+wy+'" r="2" fill="#0f172a"/>'+
  '<circle cx="70" cy="'+wy+'" r="'+wr+'" fill="#0b0f19" stroke="#94a3b8" stroke-width="1.4"/><circle cx="70" cy="'+wy+'" r="'+(wr*0.52)+'" fill="#cbd5e1"/><circle cx="70" cy="'+wy+'" r="2" fill="#0f172a"/></g></svg>';
}

function petSVG(id,size){
 size=size||68;
 var p=byId(PETS,id)||PETS[0],tm=persTierMeta(p.tier);
 var u='pt'+(typeof AVN!=='undefined'?(++AVN):Math.floor(Math.random()*99999));
 var art='';
 if(id==='dog_beagle'){
  /* Beagle tricolor: orejas largas chocolate/caoba, antifaz canela y hocico blanco */
  art='<ellipse cx="19" cy="50" rx="10" ry="18" fill="#5c3317" transform="rotate(14 19 50)"/>'+
   '<ellipse cx="65" cy="50" rx="10" ry="18" fill="#5c3317" transform="rotate(-14 65 50)"/>'+
   '<circle cx="42" cy="43" r="21" fill="#c67d3b"/>'+
   '<path d="M26 30 Q42 18 58 30 Q52 44 42 40 Q32 44 26 30 Z" fill="#1e293b" opacity=".82"/>'+
   '<path d="M38 24 L46 24 L45 48 L39 48 Z" fill="#f8fafc"/>'+
   '<ellipse cx="42" cy="53" rx="14" ry="11" fill="#f8fafc"/>'+
   '<circle cx="33" cy="41" r="3.4" fill="#1e293b"/><circle cx="51" cy="41" r="3.4" fill="#1e293b"/><circle cx="34.2" cy="40" r="1.2" fill="#fff"/><circle cx="52.2" cy="40" r="1.2" fill="#fff"/>'+
   '<ellipse cx="42" cy="49" rx="5.2" ry="3.6" fill="#0f172a"/><path d="M36 56 Q42 61 48 56" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>'+
   '<rect x="27" y="64" width="30" height="6" rx="3" fill="#dc2626"/><circle cx="42" cy="69" r="3.2" fill="#f5c542"/>';
 }else if(id==='dog1'){
  art='<ellipse cx="22" cy="48" rx="9" ry="16" fill="#b45309" transform="rotate(14 22 48)"/>'+
   '<ellipse cx="62" cy="48" rx="9" ry="16" fill="#b45309" transform="rotate(-14 62 48)"/>'+
   '<circle cx="42" cy="44" r="22" fill="#f59e0b"/><ellipse cx="42" cy="52" rx="13" ry="10" fill="#fde68a"/>'+
   '<circle cx="34" cy="40" r="3.2" fill="#1e293b"/><circle cx="50" cy="40" r="3.2" fill="#1e293b"/><circle cx="35" cy="39" r="1.1" fill="#fff"/><circle cx="51" cy="39" r="1.1" fill="#fff"/>'+
   '<ellipse cx="42" cy="48" rx="5.5" ry="3.8" fill="#1e293b"/><path d="M38 56 Q42 63 46 56 Z" fill="#fb7185"/>'+
   '<rect x="27" y="64" width="30" height="6" rx="3" fill="#dc2626"/><circle cx="42" cy="69" r="3.2" fill="#f5c542"/>';
 }else if(id==='dog2'){
  art='<ellipse cx="26" cy="24" rx="8" ry="14" fill="#334155" transform="rotate(-18 26 24)"/><ellipse cx="26" cy="25" rx="4.5" ry="9" fill="#fda4af" transform="rotate(-18 26 25)"/>'+
   '<ellipse cx="58" cy="24" rx="8" ry="14" fill="#334155" transform="rotate(18 58 24)"/><ellipse cx="58" cy="25" rx="4.5" ry="9" fill="#fda4af" transform="rotate(18 58 25)"/>'+
   '<rect x="21" y="28" width="42" height="36" rx="18" fill="#475569"/><ellipse cx="42" cy="51" rx="14" ry="10" fill="#e2e8f0"/>'+
   '<circle cx="33" cy="42" r="3.5" fill="#0f172a"/><circle cx="51" cy="42" r="3.5" fill="#0f172a"/><circle cx="34" cy="41" r="1.2" fill="#fff"/><circle cx="52" cy="41" r="1.2" fill="#fff"/>'+
   '<ellipse cx="42" cy="48" rx="5" ry="3.4" fill="#0f172a"/><path d="M36 55 Q42 59 48 55" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>'+
   '<rect x="28" y="64" width="28" height="6" rx="3" fill="#f5c542"/>';
 }else if(id==='dog3'){
  art='<polygon points="22,36 28,14 38,30" fill="#475569"/><polygon points="62,36 56,14 46,30" fill="#475569"/>'+
   '<circle cx="42" cy="45" r="22" fill="#64748b"/>'+
   '<path d="M24 46 Q32 32 42 40 Q52 32 60 46 Q56 66 42 66 Q28 66 24 46 Z" fill="#f8fafc"/>'+
   '<circle cx="34" cy="43" r="3.4" fill="#38bdf8"/><circle cx="50" cy="43" r="3.4" fill="#38bdf8"/><circle cx="34" cy="43" r="1.6" fill="#0f172a"/><circle cx="50" cy="43" r="1.6" fill="#0f172a"/>'+
   '<ellipse cx="42" cy="52" rx="4.8" ry="3.2" fill="#0f172a"/><path d="M37 58 Q42 62 47 58" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>';
 }else if(id==='dog4'){
  /* Pastor Alemán */
  art='<polygon points="22,38 26,12 38,29" fill="#1e293b"/><polygon points="25,35 28,19 35,30" fill="#d97706"/>'+
   '<polygon points="62,38 58,12 46,29" fill="#1e293b"/><polygon points="59,35 56,19 49,30" fill="#d97706"/>'+
   '<circle cx="42" cy="46" r="21" fill="#b45309"/>'+
   '<path d="M24 38 Q42 22 60 38 Q56 46 42 44 Q28 46 24 38 Z" fill="#1e293b"/>'+
   '<ellipse cx="42" cy="55" rx="11" ry="9" fill="#1e293b"/>'+
   '<circle cx="34" cy="43" r="3.1" fill="#0f172a"/><circle cx="50" cy="43" r="3.1" fill="#0f172a"/><circle cx="35" cy="42" r="1.1" fill="#fff"/><circle cx="51" cy="42" r="1.1" fill="#fff"/>'+
   '<ellipse cx="42" cy="51" rx="4.8" ry="3.4" fill="#090d16"/><path d="M38 58 Q42 62 46 58" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"/>';
 }else if(id==='dog5'){
  /* Border Collie */
  art='<path d="M18 32 Q24 18 36 30 L24 44 Z" fill="#0f172a"/><path d="M66 32 Q60 18 48 30 L60 44 Z" fill="#0f172a"/>'+
   '<circle cx="42" cy="45" r="21" fill="#0f172a"/>'+
   '<path d="M38 25 L46 25 L48 46 Q56 50 54 60 Q42 68 30 60 Q28 50 36 46 Z" fill="#f8fafc"/>'+
   '<circle cx="33" cy="42" r="3.2" fill="#78350f"/><circle cx="51" cy="42" r="3.2" fill="#78350f"/><circle cx="34" cy="41" r="1.2" fill="#fff"/><circle cx="52" cy="41" r="1.2" fill="#fff"/>'+
   '<ellipse cx="42" cy="50" rx="4.6" ry="3.2" fill="#0f172a"/><path d="M37 57 Q42 62 47 57" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>';
 }else if(id==='cat1'){
  art='<polygon points="20,38 24,16 38,28" fill="#d97706"/><polygon points="64,38 60,16 46,28" fill="#d97706"/>'+
   '<polygon points="23,34 26,21 35,28" fill="#fda4af"/><polygon points="61,34 58,21 49,28" fill="#fda4af"/>'+
   '<ellipse cx="42" cy="47" rx="22" ry="19" fill="#f59e0b"/>'+
   '<g stroke="#78350f" stroke-width="2" stroke-linecap="round"><line x1="36" y1="30" x2="38" y2="36"/><line x1="42" y1="29" x2="42" y2="36"/><line x1="48" y1="30" x2="46" y2="36"/></g>'+
   '<ellipse cx="33" cy="45" rx="4.2" ry="3.2" fill="#2bd47d"/><ellipse cx="51" cy="45" rx="4.2" ry="3.2" fill="#2bd47d"/>'+
   '<ellipse cx="33" cy="45" rx="1.4" ry="2.8" fill="#0f172a"/><ellipse cx="51" cy="45" rx="1.4" ry="2.8" fill="#0f172a"/>'+
   '<polygon points="42,50 38,53 46,53" fill="#fb7185"/>'+
   '<g stroke="#fef3c7" stroke-width="1.3"><line x1="16" y1="50" x2="29" y2="52"/><line x1="17" y1="56" x2="29" y2="55"/><line x1="68" y1="50" x2="55" y2="52"/><line x1="67" y1="56" x2="55" y2="55"/></g>';
 }else if(id==='cat2'){
  /* Gato Siamés */
  art='<polygon points="20,37 22,14 37,28" fill="#451a03"/><polygon points="64,37 62,14 47,28" fill="#451a03"/>'+
   '<ellipse cx="42" cy="47" rx="21" ry="19" fill="#fef3c7"/>'+
   '<ellipse cx="42" cy="50" rx="13" ry="10" fill="#5c3317" opacity=".88"/>'+
   '<ellipse cx="34" cy="45" rx="4.2" ry="3" fill="#38bdf8"/><ellipse cx="50" cy="45" rx="4.2" ry="3" fill="#38bdf8"/>'+
   '<circle cx="34" cy="45" r="1.6" fill="#0f172a"/><circle cx="50" cy="45" r="1.6" fill="#0f172a"/>'+
   '<polygon points="42,50 39,53 45,53" fill="#1e293b"/>'+
   '<g stroke="#e2e8f0" stroke-width="1.3"><line x1="16" y1="50" x2="29" y2="52"/><line x1="17" y1="56" x2="29" y2="55"/><line x1="68" y1="50" x2="55" y2="52"/><line x1="67" y1="56" x2="55" y2="55"/></g>';
 }else if(id==='cat3'){
  /* Maine Coon */
  art='<polygon points="18,38 23,12 37,27" fill="#64748b"/><polygon points="66,38 61,12 47,27" fill="#64748b"/>'+
   '<ellipse cx="42" cy="50" rx="25" ry="20" fill="#94a3b8"/>'+
   '<ellipse cx="42" cy="45" rx="20" ry="17" fill="#64748b"/><ellipse cx="42" cy="55" rx="14" ry="9" fill="#e2e8f0"/>'+
   '<ellipse cx="33" cy="43" rx="4.2" ry="3.2" fill="#f5c542"/><ellipse cx="51" cy="43" rx="4.2" ry="3.2" fill="#f5c542"/>'+
   '<ellipse cx="33" cy="43" rx="1.4" ry="2.8" fill="#0f172a"/><ellipse cx="51" cy="43" rx="1.4" ry="2.8" fill="#0f172a"/>'+
   '<polygon points="42,49 38,52 46,52" fill="#fda4af"/>';
 }else if(id==='cat4'){
  /* Gato Persa blanco */
  art='<polygon points="22,38 26,20 38,30" fill="#e2e8f0"/><polygon points="62,38 58,20 46,30" fill="#e2e8f0"/>'+
   '<circle cx="42" cy="48" r="23" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>'+
   '<circle cx="33" cy="45" r="4.2" fill="#f59e0b"/><circle cx="51" cy="45" r="4.2" fill="#f59e0b"/>'+
   '<circle cx="33" cy="45" r="1.8" fill="#0f172a"/><circle cx="51" cy="45" r="1.8" fill="#0f172a"/>'+
   '<polygon points="42,50 39,53 45,53" fill="#fb7185"/>'+
   '<path d="M36 56 Q42 59 48 56" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round"/>';
 }else if(id==='bird2'){
  /* Cacatúa Blanca con cresta amarilla */
  art='<path d="M34 26 Q38 10 50 14 Q45 19 54 20 Q45 24 44 29 Z" fill="#fde047"/>'+
   '<path d="M26 70 Q26 28 44 24 Q60 26 58 50 Q56 68 44 72 Z" fill="#f8fafc"/>'+
   '<circle cx="47" cy="36" r="3" fill="#0f172a"/><circle cx="48" cy="35" r="1" fill="#fff"/>'+
   '<circle cx="42" cy="42" r="4" fill="#fde047" opacity=".45"/>'+
   '<path d="M54 35 Q65 37 61 48 Q55 44 52 42 Z" fill="#334155"/>';
 }else if(id==='bird3'){
  /* Loro Gris Yaco con cola roja */
  art='<polygon points="22,58 34,54 30,74 18,70" fill="#dc2626"/>'+
   '<path d="M28 68 Q28 26 44 22 Q60 24 58 48 Q56 66 44 70 Z" fill="#94a3b8"/>'+
   '<ellipse cx="46" cy="35" rx="9" ry="7" fill="#f8fafc"/><circle cx="48" cy="34" r="2.8" fill="#f5c542"/><circle cx="48" cy="34" r="1.4" fill="#0f172a"/>'+
   '<path d="M54 34 Q66 36 62 47 Q56 43 52 41 Z" fill="#1e293b"/>';
 }else if(id==='bird4'){
  /* Periquito Australiano verde/amarillo */
  art='<path d="M28 68 Q28 30 44 24 Q58 26 58 48 Q56 66 44 70 Z" fill="#22c55e"/>'+
   '<path d="M32 36 Q34 22 46 22 Q56 24 56 36 Z" fill="#fde047"/>'+
   '<circle cx="47" cy="31" r="2.6" fill="#0f172a"/><circle cx="48" cy="30" r="0.9" fill="#fff"/>'+
   '<circle cx="42" cy="36" r="2.6" fill="#38bdf8"/>'+
   '<path d="M54 32 Q62 34 59 41 Q54 39 52 37 Z" fill="#f59e0b"/>';
 }else{
  /* Guacamayo Exótico */
  art='<path d="M26 70 Q26 24 44 20 Q60 22 60 44 Q60 66 48 72 Z" fill="#dc2626"/>'+
   '<path d="M28 52 Q42 46 58 60 L48 72 L28 70 Z" fill="#2563eb"/>'+
   '<path d="M30 46 Q44 42 56 50 L54 57 Q42 50 30 53 Z" fill="#f5c542"/>'+
   '<ellipse cx="46" cy="34" rx="10" ry="8" fill="#f8fafc"/><circle cx="48" cy="33" r="2.8" fill="#0f172a"/><circle cx="49" cy="32" r="1" fill="#fff"/>'+
   '<path d="M54 32 Q66 34 62 46 Q56 42 52 40 Z" fill="#1e293b"/>';
 }
 return '<svg class="gear-svg '+tm.cls+'" viewBox="0 0 84 84" width="'+size+'" height="'+size+'" aria-hidden="true">'+
  '<defs><linearGradient id="'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+tm.b1+'"/><stop offset="100%" stop-color="'+tm.b2+'"/></linearGradient></defs>'+
  '<rect x="2" y="2" width="80" height="80" rx="16" fill="url(#'+u+')" stroke="'+tm.rim+'" stroke-width="1.8"/>'+art+'</svg>';
}

function makePartnerLook(){
 return {
  skin:pick(['#f6d7c3','#e9b896','#d29a6e','#b07448','#8a5531']),
  hairc:pick(['#231710','#4a2c18','#7c4a1d','#c89b4b','#111827','#7f1d1d']),
  eyec:pick(['#3d7cc9','#2d7a4c','#6b4423','#1e293b']),
  top:pick(['#db2777','#7c3aed','#0ea5e9','#10b981','#f59e0b','#ef4444']),
  longH:Math.random()<0.72?1:0
 };
}
function partnerSVG(L,size,relVal){
 size=size||104;L=L||makePartnerLook();var r=relVal==null?70:relVal;
 var u='pr'+(typeof AVN!=='undefined'?(++AVN):Math.floor(Math.random()*99999));
 var smile=r>=60?'M88 122 Q100 131 112 122':r<35?'M90 126 Q100 122 110 126':'M89 123 Q100 126 111 123';
 return '<svg class="sci-port" viewBox="0 0 200 220" width="'+size+'" height="'+Math.round(size*1.1)+'" role="img" aria-label="Retrato de tu pareja">'+
  '<defs><radialGradient id="'+u+'bg" cx="50%" cy="32%" r="72%"><stop offset="0%" stop-color="#3b1d45"/><stop offset="65%" stop-color="#1a1632"/><stop offset="100%" stop-color="#0b0f1e"/></radialGradient>'+
  '<linearGradient id="'+u+'sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+L.skin+'"/><stop offset="100%" stop-color="#b58364"/></linearGradient></defs>'+
  '<rect width="200" height="220" rx="18" fill="url(#'+u+'bg)"/>'+
  /* pelo trasero largo */
  (L.longH?'<path d="M52 84 Q48 158 58 192 L142 192 Q152 158 148 84 Q146 34 100 32 Q54 34 52 84 Z" fill="'+L.hairc+'"/>':'')+
  /* ropa */
  '<path d="M32 220 Q42 164 78 156 L122 156 Q158 164 168 220 Z" fill="'+L.top+'"/>'+
  '<path d="M78 156 Q100 184 122 156 Z" fill="url(#'+u+'sk)"/>'+
  /* cuello y cara */
  '<path d="M86 132 L86 164 Q100 172 114 164 L114 132 Z" fill="url(#'+u+'sk)"/>'+
  '<ellipse cx="64" cy="98" rx="6" ry="10" fill="'+L.skin+'"/><ellipse cx="136" cy="98" rx="6" ry="10" fill="'+L.skin+'"/>'+
  '<path d="M66 78 Q66 44 100 44 Q134 44 134 78 L131 112 Q128 139 100 144 Q72 139 69 112 Z" fill="url(#'+u+'sk)"/>'+
  /* pelo frontal */
  '<path d="M62 84 Q60 36 100 34 Q140 36 138 84 Q130 58 106 54 Q84 56 62 84 Z" fill="'+L.hairc+'"/>'+
  /* ojos con iris y brillo */
  '<ellipse cx="84" cy="92" rx="7" ry="4.5" fill="#fff"/><circle cx="84" cy="92" r="3.4" fill="'+L.eyec+'"/><circle cx="84" cy="92" r="1.6" fill="#0f172a"/><circle cx="85.5" cy="90.5" r="1.1" fill="#fff"/>'+
  '<ellipse cx="116" cy="92" rx="7" ry="4.5" fill="#fff"/><circle cx="116" cy="92" r="3.4" fill="'+L.eyec+'"/><circle cx="116" cy="92" r="1.6" fill="#0f172a"/><circle cx="117.5" cy="90.5" r="1.1" fill="#fff"/>'+
  '<path d="M74 83 Q84 78 93 82 M107 82 Q116 78 126 83" fill="none" stroke="'+L.hairc+'" stroke-width="2.5" stroke-linecap="round"/>'+
  '<path d="M100 95 L98 110 Q100 113 102 110" fill="none" stroke="rgba(120,70,50,.45)" stroke-width="1.6" stroke-linecap="round"/>'+
  '<path d="'+smile+'" fill="none" stroke="#be185d" stroke-width="2.8" stroke-linecap="round"/>'+
  '<circle cx="76" cy="108" r="6" fill="#fb7185" opacity=".18"/><circle cx="124" cy="108" r="6" fill="#fb7185" opacity=".18"/>'+
  '</svg>';
}

/* ---------- estado y migración segura ---------- */
function persMig(){
 if(typeof S==='undefined'||!S)return;
 if(!S.houses)S.houses=[];
 if(!S.cars)S.cars=[];
 if(!S.carMeta)S.carMeta={};
 S.cars.forEach(function(cid){
  var c=byId(CARS,cid);if(!c)return;
  if(!S.carMeta[cid])S.carMeta[cid]={col:c.col,val:c.c};
 });
 if(!S.pets)S.pets=[];
 if(S.fam&&S.fam.p&&!S.fam.name){
  S.fam.name=pick(PARTNER_NAMES);
  S.fam.job=pick(PARTNER_JOBS);
  S.fam.look=makePartnerLook();
  S.fam.rel=68;
 }
}
function ownedHouse(id){persMig();for(var i=0;i<S.houses.length;i++)if(S.houses[i].id===id)return S.houses[i];return null;}
function home(){return byId(HOUSES,S.home||'h0')||HOUSES[0];}
function homeCost(){var h=home();return ownedHouse(h.id)?h.maint:h.w;}
function allHousesMaint(){persMig();var cur=home().id,t=0;S.houses.forEach(function(x){if(x.id!==cur){var h=byId(HOUSES,x.id);if(h)t+=Math.round(h.maint*0.6);}});return t;}

/* ---------- acciones de Viviendas ---------- */
function moveHome(id){
 persMig();var h=byId(HOUSES,id);if(!h||h.id===home().id)return;
 if(ownedHouse(id)){S.home=id;logm('Te mudas a tu propiedad: '+h.n+'.');toast('Ahora vives en tu '+h.n);save();render();return;}
 var fee=h.w*4;
 if(S.money<fee){toast('Para alquilar necesitas '+fmt(fee)+' (fianza de 4 semanas).',1);return;}
 S.money-=fee;S.home=id;logm('Alquilas y te mudas a: '+h.n+'.');toast('Nueva casa (alquiler): '+h.n);save();render();
}
function buyHouse(id){
 persMig();var h=byId(HOUSES,id);if(!h||!h.buy||ownedHouse(id))return;
 if(S.money<h.buy){toast('Te faltan '+fmt(h.buy-S.money)+' para comprarla.',1);return;}
 S.money-=h.buy;S.houses.push({id:id,val:h.buy,bought:S.season});S.home=id;moral(4);
 logm('Compras en propiedad: '+h.n+' por '+fmt(h.buy)+'.');toast('¡Nueva propiedad! '+h.n);save();render();
}
function sellHouse(id){
 persMig();var o=ownedHouse(id),h=byId(HOUSES,id);if(!o||!h)return;
 var price=Math.round(o.val*0.92/1000)*1000;
 S.money+=price;
 S.houses=S.houses.filter(function(x){return x.id!==id;});
 if(S.home===id){S.home=S.houses.length?S.houses[0].id:'h0';}
 logm('Vendes '+h.n+' por '+fmt(price)+'.');toast('Propiedad vendida: '+fmt(price));save();render();
}

/* ---------- acciones de Garaje ---------- */
function buyCar(id){
 persMig();var c=byId(CARS,id);if(!c||S.cars.indexOf(id)>=0)return;
 if(S.money<c.c){toast('Te faltan '+fmt(c.c-S.money)+'.',1);return;}
 var col=pick(CAR_PAL);
 S.money-=c.c;S.cars.push(id);S.carMeta[id]={col:col,val:c.c};
 if(typeof s3dNow==='function')s3dNow('coche',{n:c.n.toLowerCase(),color:col,kit:s3dKit()});
 if(c.f)S.fol=Math.round(S.fol*(1+c.f));moral(c.m||2);
 logm('Te compras un '+c.n.toLowerCase()+'.');toast('Nuevo coche en el garaje: '+c.n);save();render();
}
function sellCar(id){
 persMig();var c=byId(CARS,id),idx=S.cars.indexOf(id);if(!c||idx<0)return;
 var price=Math.round(c.c*0.72/100)*100;
 S.money+=price;S.cars.splice(idx,1);delete S.carMeta[id];
 logm('Vendes tu '+c.n.toLowerCase()+' por '+fmt(price)+'.');toast('Coche vendido: '+fmt(price));save();render();
}
function carFlex(id){
 persMig();var c=byId(CARS,id);if(!c||S.cars.indexOf(id)<0)return;
 var wk=S.wk||0;if((S.carFlexCd||0)>wk){toast('Disponible en '+(S.carFlexCd-wk)+' semana(s).',1);return;}
 S.carFlexCd=wk+5;var boost=0.01+c.f*0.6;
 S.fol=Math.round(S.fol*(1+boost));moral(2);
 logm('Subes una foto con tu '+c.n.toLowerCase()+': tus seguidores suben un '+ds(boost*100)+'%.');toast('Foto con tu '+c.n+': +'+ds(boost*100)+'% seguidores');save();render();
}

/* ---------- acciones de Mascotas ---------- */
function adoptPet(id){
 persMig();var p=byId(PETS,id);if(!p)return;
 if(S.pets.length>=3){toast('Ya tienes 3 mascotas en casa (máximo).',1);return;}
 if(S.pets.some(function(x){return x.id===id;})){toast('Ya tienes un '+p.n+' en casa.',1);return;}
 if(S.money<p.c){toast('Te faltan '+fmt(p.c-S.money)+'.',1);return;}
 var used=S.pets.map(function(x){return x.name;}),nm=pick(PET_NAMES.filter(function(n){return used.indexOf(n)<0;}))||'Max';
 S.money-=p.c;S.pets.push({id:id,name:nm,hap:85,cd:0});moral(5);
 if(p.f)S.fol=Math.round(S.fol*(1+p.f));
 logm('Adoptas un '+p.n+' y le llamas '+nm+'.');toast('¡Bienvenido a casa, '+nm+'!');save();render();
}
function petCare(idx,kind){
 persMig();var pt=S.pets[idx];if(!pt)return;var wk=S.wk||0;
 if(kind==='walk'){
  if((pt.cd||0)>wk){toast(pt.name+' ya ha salido hace poco (en '+(pt.cd-wk)+' sem.).',1);return;}
  pt.cd=wk+2;pt.hap=clamp(pt.hap+18,0,100);moral(2);S.fol=Math.round(S.fol*1.004);
  logm('Sales a pasear y jugar con '+pt.name+'. ¡Está feliz!');toast('Paseo con '+pt.name+': +2 moral');
 }else{
  var cost=1500;if(S.money<cost){toast('Necesitas '+fmt(cost)+'.',1);return;}
  S.money-=cost;pt.hap=clamp(pt.hap+30,0,100);moral(3);
  logm('Llevas a '+pt.name+' al veterinario y le compras un capricho.');toast(pt.name+' está encantado (+3 moral)');
 }
 save();render();
}
/* ---------- Community Manager para tus mascotas ---------- */
function petCmObj(){return S&&S.petCm?byId(PET_CMS,S.petCm):null;}
function petHappyCount(){persMig();return S.pets.filter(function(x){return (x.hap||0)>=50;}).length;}
function petCmCost(){var c=petCmObj();return c?c.c:0;}
function petSocialIncome(){
 var c=petCmObj();if(!c||!S||!S.pets||!S.pets.length)return 0;
 var hn=Math.max(1,petHappyCount());
 return Math.round((S.fol*c.inc*0.18+600*hn)*(0.7+hn*0.35)/100)*100;
}
function hirePetCM(id){
 persMig();if(!S.pets.length){toast('Primero adopta al menos una mascota.',1);return;}
 var c=byId(PET_CMS,id);if(!c)return;
 S.petCm=id;logm('Contratas «'+c.n+'» para gestionar las redes de tus mascotas ('+fmt(c.c)+'/sem.).');toast('CM de mascotas contratado: '+c.n);save();render();
}
function firePetCM(){
 if(!S.petCm)return;
 S.petCm=null;logm('Prescindes del community manager de tus mascotas.');toast('CM de mascotas despedido');save();render();
}

/* ---------- acciones de Pareja y Familia ---------- */
function partnerMeet(){
 persMig();if(S.fam&&S.fam.p)return;
 var wk=S.wk||0;if((S.meetCd||0)>wk){toast('Inténtalo de nuevo en '+(S.meetCd-wk)+' semana(s).',1);return;}
 if(S.acts<=0){toast('Ya has usado tus 2 acciones de esta semana.',1);return;}
 S.acts--;S.meetCd=wk+4;
 if(Math.random()<0.65){
  var nm=pick(PARTNER_NAMES),job=pick(PARTNER_JOBS);
  S.fam=S.fam||{};S.fam.p=S.season;S.fam.name=nm;S.fam.job=job;S.fam.look=makePartnerLook();S.fam.rel=65;
  moral(6);logm('Conoces a '+nm+' ('+job.toLowerCase()+') y empezáis una relación.');toast('¡Nueva relación con '+nm+'!');
 }else{
  moral(1);logm('Sales a despejarte y conocer gente, pero no surge ninguna chispa.');toast('Buena noche, pero sin chispa todavía');
 }
 save();render();
}
function partnerAct(kind){
 persMig();var F=S.fam;if(!F||!F.p)return;var wk=S.wk||0;
 if((F.cd||0)>wk){toast('Disponible en '+(F.cd-wk)+' semana(s).',1);return;}
 var cfg={
  date:{c:Math.max(800,Math.round(S.contract.wage*0.18/100)*100),cd:3,r:10,m:4,en:0,msg:'Cena romántica con '+F.name+'.'},
  trip:{c:Math.max(4000,Math.round(S.contract.wage*0.65/500)*500),cd:6,r:16,m:6,en:6,msg:'Escapada de fin de semana con '+F.name+': vuelves renovado.'},
  gift:{c:Math.max(3000,Math.round(S.contract.wage*0.5/500)*500),cd:5,r:14,m:4,en:0,fol:0.008,msg:'Sorprendes a '+F.name+' con un regalo especial.'}
 }[kind];if(!cfg)return;
 if(S.money<cfg.c){toast('Te faltan '+fmt(cfg.c-S.money)+'.',1);return;}
 S.money-=cfg.c;F.cd=wk+cfg.cd;F.rel=clamp((F.rel||65)+cfg.r,0,100);moral(cfg.m);
 if(cfg.en)S.energy=Math.min(100,S.energy+cfg.en);
 if(cfg.fol)S.fol=Math.round(S.fol*(1+cfg.fol));
 logm(cfg.msg);toast(cfg.msg);save();render();
}
function partnerMarry(){
 persMig();var F=S.fam;if(!F||!F.p||F.mar)return;
 if((F.rel||0)<75){toast('Necesitas al menos 75 de relación con '+F.name+' para dar el paso.',1);return;}
 var cost=60000;if(S.money<cost){toast('La boda cuesta '+fmt(cost)+'.',1);return;}
 S.money-=cost;F.mar=S.season;F.rel=clamp((F.rel||75)+15,0,100);moral(9);rel('press',2);S.fol=Math.round(S.fol*1.025);
 logm('¡Te casas con '+F.name+'! Una celebración inolvidable.');toast('¡Enhorabuena por la boda con '+F.name+'!');
 if(typeof newsAdd==='function')newsAdd('Boda de '+S.name+' y '+F.name+': así fue la gran celebración','yo');
 if(typeof hito==='function')hito('boda','Boda con '+F.name);
 save();render();
}

/* ---------- ciclo semanal y anual de Vida Personal ---------- */
function lifeWeekly(){
 persMig();
 var h=home(),hc=homeCost()+allHousesMaint();
 if(hc)S.money-=hc;
 if(h.m)moral(h.m);
 if(h.en)S.energy=Math.min(100,S.energy+h.en);
 /* mascotas y su Community Manager */
 S.pets.forEach(function(pt){
  var p=byId(PETS,pt.id);
  pt.hap=clamp((pt.hap||70)-2,10,100);
  if(p&&pt.hap>=50)moral(p.m);
 });
 var pcm=petCmObj();
 if(pcm&&S.pets.length){
  var hn=Math.max(1,petHappyCount());
  S.fol=Math.round(S.fol*(1+pcm.g*(0.7+hn*0.3)));
  if(pcm.fans)rel('fans',pcm.fans);
  if(pcm.pr)rel('press',pcm.pr);
 }
 /* pareja */
 var F=S.fam;
 if(F&&F.p){
  F.rel=clamp((F.rel||65)-0.6,0,100);
  if(F.rel>=70){moral(0.8);S.energy=Math.min(100,S.energy+1);}
  else if(F.rel>=40)moral(0.4);
  else moral(-0.4);
 }
}
function persSeason(){
 persMig();
 /* revalorización anual de tus viviendas en propiedad (+2% a +6%) */
 S.houses.forEach(function(o){o.val=Math.round(o.val*(1.02+Math.random()*0.04)/1000)*1000;});
}
function famTxt(){
 persMig();var F=S.fam||{};
 if(!F.p)return 'Sin pareja actualmente.';
 return (F.mar?'Casado/a con ':'En pareja con ')+'<b>'+esc(F.name)+'</b> ('+esc(F.job)+') desde T'+F.p+(F.kids?' · '+F.kids+' hijo'+(F.kids>1?'s':''):'')+'.';
}

/* ---------- vista completa Vida › Vida personal ---------- */
function lifePersonal(){
 persMig();
 var cur=home(),ownCur=ownedHouse(cur.id),wk=S.wk||0,h='';

 /* 1. Pareja y Familia */
 var F=S.fam||{};
 h+='<div class="card wide"><h3>Pareja y familia</h3>';
 if(F.p){
  var r=Math.round(F.rel||65),cdP=Math.max(0,(F.cd||0)-wk);
  var cDate=Math.max(800,Math.round(S.contract.wage*0.18/100)*100),cTrip=Math.max(4000,Math.round(S.contract.wage*0.65/500)*500),cGift=Math.max(3000,Math.round(S.contract.wage*0.5/500)*500);
  h+='<div class="sci-head">'+partnerSVG(F.look,108,r)+'<div class="sci-meta">'+
   '<div class="rowb" style="flex-wrap:wrap"><b style="font-size:22px;font-family:var(--fd)">'+esc(F.name)+'</b><span class="gpill '+(F.mar?'g-eli':'g-pro')+'">'+(F.mar?'Matrimonio · T'+F.mar:'Pareja · T'+F.p)+'</span></div>'+
   '<p class="small mut" style="margin:3px 0 6px">'+esc(F.job)+(F.kids?' · '+F.kids+' hijo'+(F.kids>1?'s':''):'')+'. Mantener una relación alta sube tu moral y tu descanso cada semana.</p>'+
   '<div class="rowb small"><span>Relación</span><b class="num '+(r>=70?'good':r<35?'bad':'')+'">'+r+' / 100</b></div>'+
   '<div class="bar big '+(r<35?'low':'en')+'"><i style="width:'+r+'%"></i></div>'+
   '<div class="btns" style="margin-top:10px">'+
   '<button class="go alt '+(cdP||S.money<cDate?'dis':'')+'" data-a="pact" data-id="date">Cena romántica · '+fmt(cDate)+'</button>'+
   '<button class="go alt '+(cdP||S.money<cTrip?'dis':'')+'" data-a="pact" data-id="trip">Escapada · '+fmt(cTrip)+'</button>'+
   '<button class="go alt '+(cdP||S.money<cGift?'dis':'')+'" data-a="pact" data-id="gift">Regalo especial · '+fmt(cGift)+'</button>'+
   (!F.mar?'<button class="go '+(r>=75&&S.money>=60000?'':'dis')+'" data-a="pmarry">Pedir matrimonio · '+fmt(60000)+'</button>':'')+
   '</div>'+(cdP?'<div class="small mut" style="margin-top:6px">Próximo plan disponible en '+cdP+' semana(s).</div>':'')+
   '</div></div>';
 }else{
  var cdM=Math.max(0,(S.meetCd||0)-wk);
  h+='<div class="rowb" style="flex-wrap:wrap;gap:10px"><div><p style="margin:0">Estás soltero/a. Puedes esperar a conocer a alguien en un evento o salir a conocer gente.</p><p class="small mut" style="margin:4px 0 0">'+(cdM?'Disponible en '+cdM+' semana(s).':S.acts<=0?'Sin acciones esta semana.':'Usa 1 acción semanal.')+'</p></div>'+
   '<button class="go alt '+(cdM||S.acts<=0?'dis':'')+'" data-a="pmeet">Salir a conocer gente</button></div>';
 }
 h+='</div>';

 /* 2. Viviendas (en propiedad y alquiler) */
 h+='<div class="card wide"><h3>Viviendas y patrimonio</h3>'+
  '<p class="small mut" style="margin-top:0">Residencia actual: <b>'+cur.n+'</b> '+(ownCur?'<span class="good">(en propiedad · mantenimiento '+fmt(cur.maint)+'/sem.)</span>':cur.w?'(alquiler '+fmt(cur.w)+'/sem.)':'(gratis)')+'. Comprar en propiedad reduce muchísimo el gasto semanal y la casa se revaloriza cada temporada.</p>'+
  '<div class="gear-grid">';
 HOUSES.forEach(function(x){
  var isCur=cur.id===x.id,own=ownedHouse(x.id),tm=persTierMeta(x.tier);
  var sellP=own?Math.round(own.val*0.92/1000)*1000:0;
  h+='<div class="gcard '+tm.cls+(isCur?' eq':'')+'">'+houseSVG(x.id,70)+'<div class="gcard-b">'+
   '<div class="rowb"><b>'+x.n+'</b>'+(own?'<span class="gpill g-eli">En propiedad</span>':isCur?'<span class="gpill g-med">Alquilada</span>':'')+'</div>'+
   '<div class="small mut">'+x.d+'</div>'+
   '<div class="small good" style="margin:4px 0">'+(x.m?'Moral +'+ds(x.m)+'/sem.':'')+(x.en?(x.m?' · ':'')+'Energía +'+x.en+'/sem.':'')+(own?' · Valor '+fmt(own.val):'')+'</div>'+
   '<div class="pbtns">'+
   (own?
    (isCur?'<span class="good small"><b>✓ Tu residencia</b></span>':'<button class="go alt" data-a="home" data-id="'+x.id+'">Vivir aquí</button>')+
    '<button class="go alt" data-a="hsell" data-id="'+x.id+'">Vender · '+fmt(sellP)+'</button>'
   :
    (isCur?'<span class="small good"><b>Viviendo (alquiler)</b></span>':'<button class="go alt '+(S.money>=x.w*4?'':'dis')+'" data-a="home" data-id="'+x.id+'">Alquilar'+(x.w?' · '+fmt(x.w)+'/s':'')+'</button>')+
    (x.buy?'<button class="go '+(S.money>=x.buy?'':'dis')+'" data-a="hbuy" data-id="'+x.id+'">Comprar · '+fmt(x.buy)+'</button>':'')
   )+'</div></div></div>';
 });
 h+='</div></div>';

 /* 3. Garaje ilustrado */
 var G=S.cars||[],cdF=Math.max(0,(S.carFlexCd||0)-wk);
 h+='<div class="card wide"><h3>Garaje ('+G.length+'/'+CARS.length+')</h3><div class="gear-grid">';
 CARS.forEach(function(x){
  var has=G.indexOf(x.id)>=0,meta=S.carMeta[x.id]||{},tm=persTierMeta(x.tier),sellP=Math.round(x.c*0.72/100)*100;
  h+='<div class="gcard '+tm.cls+(has?' eq':'')+'">'+carSVG(x.id,meta.col||x.col,74)+'<div class="gcard-b">'+
   '<div class="rowb"><b>'+x.n+'</b>'+(has?'<span class="gpill g-eli">En garaje</span>':'<span class="small mut">'+fmt(x.c)+'</span>')+'</div>'+
   '<div class="small mut">'+x.d+'</div>'+
   '<div class="small good" style="margin:4px 0">'+(x.f?'Seguidores +'+ds(x.f*100)+'% · ':'')+'Moral +'+x.m+'</div>'+
   '<div class="pbtns">'+(has?
    '<button class="go alt '+(cdF?'dis':'')+'" data-a="cflex" data-id="'+x.id+'">Foto redes'+(cdF?' ('+cdF+'s)':'')+'</button><button class="go alt" data-a="csell" data-id="'+x.id+'">Vender · '+fmt(sellP)+'</button>'
   :'<button class="go '+(S.money>=x.c?'':'dis')+'" data-a="car" data-id="'+x.id+'">Comprar · '+fmt(x.c)+'</button>')+'</div></div></div>';
 });
 h+='</div></div>';

 /* 4. Mascotas y su Community Manager */
 var pCat=(typeof UI!=='undefined'&&UI.petCat)||'dog';
 var pcm=petCmObj(),pInc=petSocialIncome();
 h+='<div class="card wide"><h3>Mascotas ('+S.pets.length+'/3)</h3>';
 if(S.pets.length){
  h+='<div class="gear-grid" style="margin-bottom:14px">';
  S.pets.forEach(function(pt,idx){
   var p=byId(PETS,pt.id)||PETS[0],cdW=Math.max(0,(pt.cd||0)-wk),hap=Math.round(pt.hap||80);
   h+='<div class="gcard g-pro eq">'+petSVG(pt.id,68)+'<div class="gcard-b">'+
    '<div class="rowb"><b>'+esc(pt.name)+'</b><span class="gpill g-pro">'+p.n+'</span></div>'+
    '<div class="rowb small" style="margin-top:3px"><span>Felicidad</span><b class="num">'+hap+'%</b></div>'+
    '<div class="bar big '+(hap<40?'low':'en')+'"><i style="width:'+hap+'%"></i></div>'+
    '<div class="pbtns" style="margin-top:8px"><button class="go alt '+(cdW?'dis':'')+'" data-a="pwalk" data-i="'+idx+'">Pasear'+(cdW?' ('+cdW+'s)':'')+'</button><button class="go alt '+(S.money<1500?'dis':'')+'" data-a="pvet" data-i="'+idx+'">Capricho · '+fmt(1500)+'</button></div></div></div>';
  });
  h+='</div>';
 }
 /* CM de mascotas */
 h+='<div class="card" style="background:rgba(12,20,36,.65);margin-bottom:14px"><div class="rowb" style="flex-wrap:wrap"><h4 style="margin:0;color:var(--gold)">Community Manager para tus mascotas</h4>'+(pcm?'<span class="small good">Ingresos est.: <b>'+fmt(pInc)+'/sem.</b></span>':'<span class="small mut">Sin CM de mascotas</span>')+'</div>'+
  '<p class="small mut" style="margin:4px 0 8px">Convierte a tus mascotas en estrellas de las redes: suben seguidores, afición y generan ingresos semanales según cuántas mascotas felices tengas.</p>';
 PET_CMS.forEach(function(c){
  var on=S.petCm===c.id;
  h+='<div class="item"><div><b>'+esc(c.n)+'</b><p>'+c.d+'</p><p class="small">'+fmt(c.c)+'/sem. · +'+ds(c.g*100)+'% seguidores/sem. · afición +'+ds(c.fans)+(c.pr?' · prensa +'+ds(c.pr):'')+'</p></div>'+
   (on?'<button class="go alt" data-a="pcmfire">Despedir</button>':'<button class="go alt '+(S.pets.length?'':'dis')+'" data-a="pcmhire" data-id="'+c.id+'">Contratar</button>')+'</div>';
 });
 h+='</div>';
 /* catálogo de razas por especie */
 var spTabs=[['dog','Perros (6)'],['cat','Gatos (4)'],['bird','Pájaros (4)'],['all','Todas (14)']];
 h+='<div class="cats" role="group" aria-label="Tipo de mascota" style="margin-bottom:8px">'+spTabs.map(function(t){return chip(pCat===t[0],'petcat',t[0],t[1]);}).join('')+'</div><div class="gear-grid">';
 PETS.filter(function(p){return pCat==='all'||p.sp===pCat;}).forEach(function(p){
  var has=S.pets.some(function(x){return x.id===p.id;}),tm=persTierMeta(p.tier);
  h+='<div class="gcard '+tm.cls+'">'+petSVG(p.id,64)+'<div class="gcard-b">'+
   '<div class="rowb"><b>'+p.n+'</b><span class="small mut">'+fmt(p.c)+'</span></div>'+
   '<div class="small mut">'+p.d+'</div>'+
   '<div class="small good" style="margin:4px 0">Moral +'+ds(p.m)+'/sem. · seguidores +'+ds(p.f*100)+'%</div>'+
   (has?'<span class="good small"><b>✓ Ya vive contigo</b></span>':'<button class="go '+(S.money>=p.c&&S.pets.length<3?'':'dis')+'" data-a="padopt" data-id="'+p.id+'">Adoptar · '+fmt(p.c)+'</button>')+
   '</div></div>';
 });
 h+='</div></div>';
 return h;
}
