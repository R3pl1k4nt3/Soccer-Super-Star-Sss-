/* Estrella del Balón · escudos heráldicos detallados.
   8 siluetas europeas, 10 divisiones heráldicas, 8 emblemas metálicos, bisel dorado/plateado,
   brillo esmaltado, cartela con monograma y estrellas de palmarés.
   En versión real usa los escudos oficiales descargados (js/escudos-reales.js) si están presentes. */
var CREST_STOP={fc:1,cf:1,cd:1,ud:1,sd:1,ac:1,as:1,sc:1,ss:1,us:1,afc:1,rc:1,rcd:1,sv:1,vfl:1,vfb:1,tsv:1,fk:1,sk:1,bk:1,gd:1,de:1,del:1,la:1,el:1,los:1,las:1,y:1,'&':1,da:1,do:1,des:1,di:1,du:1,the:1,club:1,'1.':1,'1.fc':1};
function crestInitials(n){
 var w=n.replace(/[()'.]/g,' ').split(/\s+/).filter(function(x){return x&&!CREST_STOP[x.toLowerCase()]&&!/^\d+$/.test(x);});
 if(!w.length)w=n.split(/\s+/);
 return (w.length===1?w[0].slice(0,3):w.slice(0,3).map(function(x){return x.charAt(0);}).join('')).toUpperCase();
}
function lum(hex){
 if(!hex||hex.charAt(0)!=='#')return 0.3;
 if(hex.length===4)hex='#'+hex[1]+hex[1]+hex[2]+hex[2]+hex[3]+hex[3];
 var n=parseInt(hex.slice(1),16);return (0.299*(n>>16)+0.587*(n>>8&255)+0.114*(n&255))/255;
}
/* 8 siluetas clásicas y modernas del fútbol europeo */
var CREST_SHAPES=[
 'M14 14 H86 V48 C86 73 69 89 50 96 C31 89 14 73 14 48 Z',
 'M50 10 A42 42 0 1 1 49.9 10 Z',
 'M16 14 H84 Q90 14 90 20 V68 Q90 90 50 96 Q10 90 10 68 V20 Q10 14 16 14 Z',
 'M16 12 L50 18 L84 12 V50 C84 74 68 89 50 96 C32 89 16 74 16 50 Z',
 'M12 18 L30 11 L50 18 L70 11 L88 18 V50 C88 74 70 89 50 96 C30 89 12 74 12 50 Z',
 'M50 10 C75 10 88 28 88 52 C88 76 74 96 50 96 C26 96 12 76 12 52 C12 28 25 10 50 10 Z',
 'M16 16 H84 L90 46 L50 96 L10 46 Z',
 'M18 14 H32 V20 H43 V14 H57 V20 H68 V14 H82 V50 C82 74 68 89 50 96 C32 89 18 74 18 50 Z'
];
/* 8 emblemas heráldicos nítidos */
var CREST_EMBLEMS=[
 /* corona real */
 '<path d="M35 45 L33 32 L42 38 L50 28 L58 38 L67 32 L65 45 Z" fill="url(#M)" stroke="rgba(0,0,0,.4)" stroke-width="1.2"/><rect x="35" y="45" width="30" height="4" rx="1.5" fill="url(#M)"/>',
 /* estrella heráldica de 8 puntas */
 '<path d="M50 26 L53 36 L63 39 L53 42 L50 52 L47 42 L37 39 L47 36 Z" fill="url(#M)" stroke="rgba(0,0,0,.35)" stroke-width="1"/>',
 /* balón clásico */
 '<g transform="translate(50 39)"><circle r="11" fill="#f7f9fc" stroke="rgba(0,0,0,.5)" stroke-width="1.4"/><polygon points="0,-5 4.8,-1.5 3,4.2 -3,4.2 -4.8,-1.5" fill="#182032"/><path d="M0,-5 V-11 M4.8,-1.5 L10.5,-3.5 M3,4.2 L7,9 M-3,4.2 L-7,9 M-4.8,-1.5 L-10.5,-3.5" stroke="#182032" stroke-width="1.2"/></g>',
 /* castillo / torre */
 '<path d="M39 48 V32 H43 V36 H47 V32 H53 V36 H57 V32 H61 V48 Z" fill="url(#M)" stroke="rgba(0,0,0,.4)" stroke-width="1.2"/><path d="M47 48 V41 A3 3 0 0 1 53 41 V48 Z" fill="rgba(0,0,0,.55)"/>',
 /* alas / águila */
 '<path d="M50 31 C44 30 36 31 28 35 C32 39 38 41 44 41 L50 47 L56 41 C62 41 68 39 72 35 C64 31 56 30 50 31 Z" fill="url(#M)" stroke="rgba(0,0,0,.4)" stroke-width="1.1"/>',
 /* ancla marítima */
 '<g stroke="url(#M)" stroke-width="2.6" fill="none" stroke-linecap="round"><line x1="50" y1="28" x2="50" y2="48"/><line x1="42" y1="33" x2="58" y2="33"/><path d="M38 41 A12 12 0 0 0 62 41"/><circle cx="50" cy="27" r="2.2" fill="none"/></g>',
 /* laurel / corona de victoria */
 '<path d="M35 45 C31 38 33 31 40 28 M65 45 C69 38 67 31 60 28" stroke="url(#M)" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M50 28 L52.5 34 59 34.5 54 38.5 55.5 45 50 41.5 44.5 45 46 38.5 41 34.5 47.5 34 Z" fill="url(#M)"/>',
 /* león / escudo interior */
 '<path d="M41 30 H59 V39 C59 44 54.5 48 50 50 C45.5 48 41 44 41 39 Z" fill="url(#M)" stroke="rgba(0,0,0,.4)" stroke-width="1.2"/><path d="M50 33 L52 38 56 38 53 41 54 45 50 42.5 46 45 47 41 44 38 48 38 Z" fill="rgba(16,24,42,.75)"/>'
];

function crestSVG(c,size){
 if(!c)return '';size=size||22;
 if(typeof crestPlus==='function'){var cp=crestPlus(c,size);if(cp)return cp;}
 if(S&&S.real&&typeof ESCUDOS!=='undefined'&&ESCUDOS[c.n])return '<img class="crest" src="'+esc(ESCUDOS[c.n])+'" alt="" width="'+size+'" height="'+size+'" loading="lazy">';
 var k=clubColors(c),h=hashStr(c.n),shape=CREST_SHAPES[h%CREST_SHAPES.length],div=(h>>3)%10,embI=(h>>7)%CREST_EMBLEMS.length,id='cr'+(++AVN);
 var a=k.a,b=k.b;if(a===b)b=lum(a)>0.5?'#141b2c':'#ffffff';
 var goldRim=(h>>5)%3!==0;
 var met='m'+id,gl='g'+id;
 var defs='<clipPath id="'+id+'"><path d="'+shape+'"/></clipPath>'+
  '<linearGradient id="'+met+'" x1="0" y1="0" x2="1" y2="1">'+
   (goldRim?'<stop offset="0" stop-color="#fff0a8"/><stop offset=".45" stop-color="#f5c542"/><stop offset="1" stop-color="#a87914"/>':
    '<stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/>')+
  '</linearGradient>'+
  '<linearGradient id="'+gl+'" x1="0" y1="0" x2=".85" y2=".95">'+
   '<stop offset="0" stop-color="#ffffff" stop-opacity=".34"/><stop offset=".44" stop-color="#ffffff" stop-opacity=".06"/><stop offset=".45" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".28"/>'+
  '</linearGradient>';

 /* patrón heráldico interior */
 var body='<rect width="100" height="104" fill="'+a+'"/>';
 if(k.st||div===0)body+='<rect x="18" width="12" height="104" fill="'+b+'"/><rect x="44" width="12" height="104" fill="'+b+'"/><rect x="70" width="12" height="104" fill="'+b+'"/>';
 else if(div===1)body+='<rect x="50" width="50" height="104" fill="'+b+'"/>';
 else if(div===2)body+='<rect x="50" width="50" height="52" fill="'+b+'"/><rect y="52" width="50" height="52" fill="'+b+'"/>';
 else if(div===3)body+='<path d="M-10 22 L24 -10 H48 L-10 46 Z M38 104 L104 38 V62 L62 104 Z" fill="'+b+'"/><path d="M-8 84 L84 -8 H106 L-8 106 Z" fill="'+b+'" opacity=".95"/>';
 else if(div===4)body+='<path d="M0 44 L50 68 L100 44 V60 L50 84 L0 60 Z" fill="'+b+'"/>';
 else if(div===5)body+='<rect y="28" width="100" height="14" fill="'+b+'"/><rect y="56" width="100" height="14" fill="'+b+'"/><rect y="82" width="100" height="14" fill="'+b+'"/>';
 else if(div===6)body+='<rect x="42" width="16" height="104" fill="'+b+'"/><rect y="42" width="100" height="16" fill="'+b+'"/>';
 else if(div===7)body+='<path d="M0 0 L18 0 L100 82 V104 H82 L0 22 Z M100 0 H82 L0 82 V104 H18 L100 22 Z" fill="'+b+'"/>';
 else if(div===8)body+='<rect x="34" width="32" height="104" fill="'+b+'"/>';
 else body+='<rect y="0" width="100" height="44" fill="'+b+'"/>';

 /* cartela oscura elegante para legibilidad perfecta del monograma */
 var ini=crestInitials(c.n),fs=ini.length>=3?22:26;
 var ribbon='<rect x="18" y="54" width="64" height="24" rx="5" fill="rgba(8,14,26,.82)" stroke="url(#'+met+')" stroke-width="1.6"/>'+
  '<text x="50" y="72.5" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="'+fs+'" letter-spacing=".04em" fill="#f8fafc">'+esc(ini)+'</text>';
 var emb=CREST_EMBLEMS[embI].replace(/url\(#M\)/g,'url(#'+met+')');

 /* estrellas de campeón arriba para los grandes clubes de Primera */
 var stars='',ns=c.t===1?(c.str>=86?3:c.str>=82?2:c.str>=78?1:0):0;
 if(ns){
  var xs=ns===1?[50]:ns===2?[41,59]:[35,50,65];
  xs.forEach(function(sx,si){
   var sy=ns===3&&si===1?1.5:3.5;
   stars+='<path d="M0 -4.8 L1.4 -1.4 L5 -1 L2.2 1.3 L3 4.8 L0 2.9 L-3 4.8 L-2.2 1.3 L-5 -1 L-1.4 -1.4 Z" transform="translate('+sx+' '+sy+')" fill="#f5c542" stroke="rgba(0,0,0,.45)" stroke-width=".7"/>';
  });
 }
 /* brillo superior de esmalte */
 var sheen='<path d="M8 8 H92 V46 Q50 56 8 38 Z" fill="url(#'+gl+')"/>';
 return '<svg class="crest" viewBox="0 -3 100 104" width="'+size+'" height="'+size+'" aria-hidden="true"><defs>'+defs+'</defs>'+
  '<g clip-path="url(#'+id+')">'+body+sheen+emb+ribbon+'</g>'+
  '<path d="'+shape+'" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="5.2" stroke-linejoin="round"/>'+
  '<path d="'+shape+'" fill="none" stroke="url(#'+met+')" stroke-width="3.2" stroke-linejoin="round"/>'+
  '<path d="'+shape+'" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1" stroke-linejoin="round"/>'+
  stars+'</svg>';
}
/* nombre de club con escudo, como botón que abre la plantilla */
function clubLink(c,extra){return '<button class="lnk clublnk" data-a="squad" data-id="'+c.id+'">'+crestSVG(c,20)+'<span>'+esc(c.n)+'</span></button>'+(extra||'');}
