/* Auditoría de usabilidad en móvil: se carga dentro de la página del juego.
   Un bot recorre el juego pulsando la pantalla como una persona (menú, creación del jugador, pretemporada,
   todas las secciones y sus pestañas, partidos en directo, salir y volver, rueda de prensa) y en cada pantalla mide:
   - botones pequeños para el dedo, botones que se tocan entre sí, texto diminuto, contenido que se sale por el lado,
     textos cortados, barras fijas que tapan demasiado, campos que hacen zoom en iPhone;
   - cuánto tarda en pintarse, tareas largas que bloquean, saltos de la pantalla (CLS) y errores de JavaScript;
   - si la pantalla se mueve sola durante el partido (lo que no debe pasar);
   - accesibilidad con axe-core, si está cargado.
   Uso: en GitHub lo lanza tests/auditoria-movil.js en varios móviles. A mano, en la consola del navegador:
     (cargar este archivo) y luego  await AUD.run({partidos:2})  →  devuelve el resultado en JSON.
   Si existe window.__audShot(nombre) (lo pone el lanzador), se hace una captura de cada pantalla. */
(function(root){
var G=function(){return root.__dbg;},R={screens:[],errores:[],tareasLargas:[],cls:[],saltos:[],renders:[],ticks:[],bloqueos:{probados:0,ok:0},partidos:0,notas:[]},cur='inicio',seen={},opts={};
var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
var nextFrame=function(){return new Promise(function(r){requestAnimationFrame(function(){requestAnimationFrame(r);});});};

/* ---------- vigilancia continua: errores, tareas largas, saltos de diseño, tiempo de pintado ---------- */
function vigilar(){
 if(root.__audOn)return;root.__audOn=1;
 root.addEventListener('error',function(e){R.errores.push({pantalla:cur,msg:String(e.message||e),src:(e.filename||'').split('/').pop()+':'+(e.lineno||'')});});
 root.addEventListener('unhandledrejection',function(e){R.errores.push({pantalla:cur,msg:'Promesa sin capturar: '+String(e.reason&&e.reason.message||e.reason)});});
 var ce=console.error;console.error=function(){try{R.errores.push({pantalla:cur,msg:'console.error: '+[].slice.call(arguments).map(String).join(' ').slice(0,300)});}catch(x){}return ce.apply(console,arguments);};
 try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){R.tareasLargas.push({pantalla:cur,ms:Math.round(e.duration)});});}).observe({type:'longtask',buffered:true});}catch(e){R.notas.push('Este navegador no informa de tareas largas.');}
 try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){if(!e.hadRecentInput&&e.value>0.001)R.cls.push({pantalla:cur,v:+e.value.toFixed(4)});});}).observe({type:'layout-shift',buffered:true});}catch(e){R.notas.push('Este navegador no informa de saltos de diseño (CLS).');}
 /* render() y mdMinute() son funciones globales: se envuelven para medir lo que tardan */
 ['render','mdMinute'].forEach(function(fn){var f=root[fn];if(typeof f!=='function'||f.__aud)return;
  var w=function(){var t=performance.now(),r=f.apply(this,arguments),ms=performance.now()-t;(fn==='render'?R.renders:R.ticks).push({pantalla:cur,ms:+ms.toFixed(1)});return r;};w.__aud=1;root[fn]=w;});
}

/* ---------- utilidades del DOM ---------- */
function desc(el){
 if(!el||!el.tagName)return '';var s=el.tagName.toLowerCase();
 if(el.id)s+='#'+el.id;
 var c=(el.getAttribute('class')||'').trim().split(/\s+/).filter(Boolean).slice(0,2);if(c.length)s+='.'+c.join('.');
 var a=el.getAttribute('data-a');if(a)s+='[data-a='+a+(el.getAttribute('data-id')!=null?' '+el.getAttribute('data-id'):'')+']';
 var t=(el.getAttribute('aria-label')||el.textContent||'').replace(/\s+/g,' ').trim().slice(0,40);
 return s+(t?' «'+t+'»':'');
}
function visRect(el){
 var r=el.getBoundingClientRect();if(r.width<=2||r.height<=2)return null;if(el.classList&&el.classList.contains("sr"))return null;
 var cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)return null;
 return r;
}
/* ¿está el elemento dentro de una caja que recorta o se desplaza en horizontal? */
function clipAncestor(el){
 for(var p=el.parentElement;p&&p!==document.body;p=p.parentElement){var o=getComputedStyle(p).overflowX;if(o!=='visible')return p;}
 return null;
}
function interactivos(){
 var all=[].slice.call(document.querySelectorAll('button,a[href],input,select,textarea,[data-a],[role=button],summary'));
 return all.filter(function(el){
  for(var p=el.parentElement;p;p=p.parentElement){if(p.matches&&p.matches('button,a[href],[data-a],[role=button]'))return false;}
  return !!visRect(el);
 });
}
/* lo de detrás de una ventana abierta no se puede tocar: se mira solo la ventana */
/* barra o caja fija a la que pertenece (lo que se desplaza por debajo de una barra fija no cuenta como montado) */
/* dentro de columnas CSS (modo horizontal) WebKit da posiciones poco fiables: no se comparan */
function enColumnas(el){for(var p=el.parentElement;p&&p!==document.body;p=p.parentElement){if(getComputedStyle(p).columnCount!=="auto")return true;}return false;}
function capaFija(el){for(var p=el;p&&p!==document.body;p=p.parentElement){var q=getComputedStyle(p).position;if(q==="fixed"||q==="sticky")return p;}return null;}
/* parte del elemento que se ve de verdad: lo que queda fuera de una caja con desplazamiento no se ve ni se puede tocar */
function rectVisible(el){var r=el.getBoundingClientRect(),a={l:r.left,t:r.top,r:r.right,b:r.bottom};
 for(var p=el.parentElement;p&&p!==document.body;p=p.parentElement){var cs=getComputedStyle(p);if(cs.overflowX==="visible"&&cs.overflowY==="visible")continue;var q=p.getBoundingClientRect();a.l=Math.max(a.l,q.left);a.t=Math.max(a.t,q.top);a.r=Math.min(a.r,q.right);a.b=Math.min(a.b,q.bottom);}
 return a.r-a.l>1&&a.b-a.t>1?a:null;}
function capaActiva(){return document.querySelector('.modal')||document.querySelector('.busy')||null;}

/* ---------- revisión de una pantalla ---------- */
function revisar(){
 var vw=document.documentElement.clientWidth,vh=root.innerHeight,iss=[],capa=capaActiva();
 var add=function(tipo,grav,ejs,extra){if(!ejs.length)return;iss.push({tipo:tipo,grav:grav,n:ejs.length,ej:ejs.slice(0,6),extra:extra||''});};
 var ints=interactivos().filter(function(el){return !capa||capa.contains(el);});
 /* 1. botones pequeños (WCAG 2.5.8 pide al menos 24×24 px; Apple y Google recomiendan 44–48 px) */
 var muy=[],peq=[];
 ints.forEach(function(el){var r=el.getBoundingClientRect();if(el.tagName==='INPUT'&&/checkbox|radio/.test(el.type))return;
  var m=Math.min(r.width,r.height);if(m<24)muy.push(desc(el)+' ('+Math.round(r.width)+'×'+Math.round(r.height)+')');else if(m<40)peq.push(desc(el)+' ('+Math.round(r.width)+'×'+Math.round(r.height)+')');});
 add('Botón demasiado pequeño para el dedo (menos de 24 px)','alta',muy);
 add('Botón justo para el dedo (24–40 px; se recomiendan 44)','baja',peq);
 /* 2. botones que se pisan */
 var pis=[],fx=ints.map(capaFija),vr=ints.map(function(el){return enColumnas(el)?null:rectVisible(el);});
 for(var i=0;i<ints.length&&i<400;i++){var a=vr[i];if(!a)continue;
  for(var j=i+1;j<ints.length&&j<400;j++){var b=vr[j];if(!b||fx[i]!==fx[j]||ints[i].contains(ints[j])||ints[j].contains(ints[i]))continue;
   var ox=Math.min(a.r,b.r)-Math.max(a.l,b.l),oy=Math.min(a.b,b.b)-Math.max(a.t,b.t);
   if(ox>4&&oy>4)pis.push(desc(ints[i])+' ↔ '+desc(ints[j]));}}
 add('Botones que se montan uno encima de otro','alta',pis);
 /* 3. botones tapados por otra cosa (solo los que están en pantalla) */
 var tap=[];
 ints.forEach(function(el){var r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>vw||y>vh)return;
  var h=document.elementFromPoint(x,y);if(h&&h!==el&&!el.contains(h)&&!h.contains(el)){var fix=h.closest("#nav,#top,.mdboard,.mdbanner,#toasts,.toast")||(capaFija(h)&&capaFija(h)!==capaFija(el));if(!fix)tap.push(desc(el)+' tapado por '+desc(h));}});
 add('Botón tapado por otro elemento','media',tap);
 /* 4. texto diminuto */
 var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,peqT=[],minF=99,seenP=new Set();
 while((n=tw.nextNode())){if(!n.nodeValue.trim())continue;var p=n.parentElement;if(!p||seenP.has(p))continue;seenP.add(p);if(capa&&!capa.contains(p))continue;
  if(p.closest('svg'))continue;var r=visRect(p);if(!r)continue;var fs=parseFloat(getComputedStyle(p).fontSize);if(fs<minF)minF=fs;
  if(fs<11.5)peqT.push(desc(p)+' ('+fs+' px)');}
 add('Texto demasiado pequeño para leer en el móvil (menos de 12 px)','media',peqT);
 /* 5. contenido que se sale por el lado */
 var docW=document.documentElement.scrollWidth,fuera=[];
 [].slice.call(document.body.querySelectorAll('*')).forEach(function(el){
  if(el.closest('svg')&&el.tagName.toLowerCase()!=='svg')return;var r=visRect(el);if(!r)return;
  if(r.right<=vw+1&&r.left>=-1)return;if(clipAncestor(el))return;
  var pr=el.parentElement&&el.parentElement.getBoundingClientRect();if(pr&&(pr.right>vw+1||pr.left<-1)&&!clipAncestor(el.parentElement))return;
  fuera.push(desc(el)+' (hasta '+Math.round(r.right)+' px de '+vw+')');});
 if(docW>vw+1)fuera.unshift('La página entera mide '+docW+' px de ancho y la pantalla '+vw+' px: hay desplazamiento lateral');
 add('Contenido que se sale de la pantalla por el lado','alta',fuera);
 /* 6. textos cortados dentro de su caja */
 var cort=[],elip=[];
 [].slice.call(document.body.querySelectorAll('*')).forEach(function(el){
  if(!el.firstChild||el.closest('svg'))return;var hasT=[].some.call(el.childNodes,function(c){return c.nodeType===3&&c.nodeValue.trim();});if(!hasT)return;
  var r=visRect(el);if(!r)return;var cs=getComputedStyle(el);
  if(el.scrollWidth>el.clientWidth+2&&cs.overflowX!=='visible'){(cs.textOverflow==='ellipsis'?elip:cort).push(desc(el));}});
 add('Texto cortado sin aviso (no se ve entero)','media',cort);
 add('Texto acortado con «…»','baja',elip);
 /* 7. barras fijas que se comen la pantalla */
 var fijos=[].slice.call(document.body.querySelectorAll('*')).filter(function(el){var p=getComputedStyle(el).position;return (p==='fixed'||p==='sticky')&&!el.closest('.modal,.busy,#toasts')&&visRect(el)&&!el.classList.contains('md');});
 /* se cuenta la superficie que ocupan (una columna lateral fija no tapa el contenido de al lado como una barra) */
 fijos=fijos.filter(function(el){return !fijos.some(function(o){return o!==el&&o.contains(el);});});
 /* una columna lateral fija (p. ej. la crónica del partido en horizontal) no es una barra: no tapa lo de al lado */
 fijos=fijos.filter(function(el){return el.getBoundingClientRect().width>=vw*0.6;});
 var area=0;fijos.forEach(function(el){var r=el.getBoundingClientRect(),w=Math.min(vw,r.right)-Math.max(0,r.left),h=Math.min(vh,r.bottom)-Math.max(0,r.top);if(w>0&&h>0)area+=w*h;});
 var cub=Math.min(100,Math.round(area/(vw*vh)*100));
 if(cub>30)add('Las barras fijas tapan mucha pantalla','media',[cub+'% de la pantalla: '+fijos.slice(0,4).map(desc).join(', ')]);
 /* 8. campos que hacen zoom al tocarlos en iPhone (letra menor de 16 px) */
 var zoom=[];[].slice.call(document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=file]),select,textarea')).forEach(function(el){if(!visRect(el))return;var fs=parseFloat(getComputedStyle(el).fontSize);if(fs<16)zoom.push(desc(el)+' ('+fs+' px)');});
 add('Campo de texto que hace zoom al tocarlo en iPhone (letra menor de 16 px)','media',zoom);
 /* 9. botones sin nombre que se pueda leer */
 var sinN=ints.filter(function(el){return !((el.labels&&el.labels.length)||el.getAttribute("placeholder")||el.getAttribute("aria-labelledby")||el.getAttribute("aria-label")||el.textContent.trim()||el.getAttribute('title')||el.getAttribute('alt')||(el.querySelector&&el.querySelector('img[alt]')));}).map(desc);
 add('Botón sin texto ni nombre (los lectores de pantalla no saben qué es)','media',sinN);
 return {iss:iss,vw:vw,vh:vh,nodos:document.getElementsByTagName('*').length,botones:ints.length,letraMin:minF===99?null:minF,cubierto:cub};
}
async function axeRun(){
 if(!opts.axe||typeof root.axe==='undefined')return null;
 try{var r=await root.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','best-practice']},resultTypes:['violations']});
  return r.violations.map(function(v){return {id:v.id,impacto:v.impact,ayuda:v.help,n:v.nodes.length,ej:v.nodes.slice(0,3).map(function(x){return (x.target||[]).join(' ');})};});}
 catch(e){return [{id:'axe-error',impacto:'minor',ayuda:String(e),n:0,ej:[]}];}
}
/* revisar la pantalla actual con un nombre (una vez por nombre) */
async function check(name,force){
 cur=name;if(seen[name]&&!force)return;seen[name]=1;
 await nextFrame();await sleep(60);
 var last=R.renders.filter(function(x){return x.pantalla===name;}).slice(-1)[0];
 var r=revisar(),ax=await axeRun();
 var sc={nombre:name,ms:last?last.ms:null,nodos:r.nodos,botones:r.botones,letraMin:r.letraMin,cubierto:r.cubierto,problemas:r.iss,axe:ax,captura:null};
 R.screens.push(sc);
 if(typeof root.__audShot==='function'){try{sc.captura=await root.__audShot(name);}catch(e){}}
}

/* ---------- vigilar que la pantalla no se mueva sola ---------- */
function refs(){
 var c=document.querySelector('#md')||document.querySelector('#view'),out={sc:c?c.scrollTop:0,top:{}};
 ['#mdplay','.mdfeedc','#mdboard','.mdctl','.page > .card'].forEach(function(s){var e=document.querySelector(s);if(e)out.top[s]=Math.round(e.getBoundingClientRect().top);});
 return out;
}
async function quieto(ms,motivo){
 var a=refs(),t0=performance.now(),dec=!!document.querySelector('[data-a=choose]');
 while(performance.now()-t0<ms){await sleep(50);
  var d=!!document.querySelector('[data-a=choose]'),b=refs();
  if(d!==dec||capaActiva()){return;} /* llega una jugada o una ventana: es un cambio buscado */
  var mov=[];if(Math.abs(b.sc-a.sc)>2)mov.push('desplazamiento '+(b.sc-a.sc)+' px');
  Object.keys(a.top).forEach(function(k){if(b.top[k]!=null&&Math.abs(b.top[k]-a.top[k])>3)mov.push(k+' se mueve '+(b.top[k]-a.top[k])+' px');});
  if(mov.length){var M=G().S.match;R.saltos.push({pantalla:cur,minuto:M?M.clock:null,motivo:motivo,que:mov.join(', ')});a=b;}
 }
}

/* ---------- el bot ---------- */
function click(sel){var e=typeof sel==='string'?document.querySelector(sel):sel;if(!e)return false;e.click();return true;}
function rnd(n){return Math.floor(Math.random()*n);}
async function cerrarVentanas(tag){
 for(var k=0;k<8;k++){var g=G(),S=g.S,UI=g.UI;
  if(UI.pen){await check('Partido · penalti');click('[data-a=penshoot]');await sleep(80);continue;}
  var m=document.querySelector('.modal');if(!m)return;
  var kind=(UI.pop&&UI.pop.k)||(S&&S.neg?'negociación':'ventana');
  await check('Ventana · '+kind);
  if(!(click(m.querySelector('[data-a=tenpick]'))||click(m.querySelector('[data-a=popclose]'))||click(m.querySelector('[data-a=negacc]'))||click(m.querySelector('[data-a=negquit]'))||click(m.querySelector('[data-a=shareclose]')))){UI.pop=null;if(S)S.neg=null;g.render();}
  await sleep(60);
 }
}
/* lo que queda pendiente fuera del partido se resuelve con las funciones del juego (como el bot de pruebas) */
function pendientes(){
 var g=G(),S=g.S;if(!S)return;
 if(S.event)g.doEvent(rnd(2));
 if(S.pol&&typeof polemDo==='function')polemDo(rnd(3));
 if(S.injured>0&&!S.injDec&&typeof injSet==='function')injSet('rest');
 if(S.bm&&typeof BM!=='undefined')g.boardAns(0);
 if(S.neg){g.negAcceptCur();}
 if(S.press)g.pressAnswer(0);
 if(S.ads&&S.ads.length)g.adDo(0,true);
 if(S.sofs&&S.sofs.length)g.signSponsor(0);
 g.UI.pop=null;
}
async function recorrerSecciones(){
 var tabs=(root.TABS||[]).map(function(t){return t[0];}),nom={};(root.TABS||[]).forEach(function(t){nom[t[0]]=t[1];});
 for(var i=0;i<tabs.length;i++){
  var t=tabs[i];if(!click('[data-a=tab][data-id="'+t+'"]')){G().S.tab=t;G().render();}
  await check(nom[t]);
  /* pestañas dentro de la sección */
  var subs=[].slice.call(document.querySelectorAll('#view [data-a=sub]')).map(function(b){return [b.getAttribute('data-k'),b.getAttribute('data-id'),b.textContent.trim()];});
  for(var j=0;j<subs.length&&j<10;j++){
   var b=document.querySelector('#view [data-a=sub][data-k="'+subs[j][0]+'"][data-id="'+subs[j][1]+'"]');if(!b)continue;b.click();await check(nom[t]+' · '+subs[j][2].slice(0,30));
   /* pestañas de tercer nivel (clasificación, calendario…) */
   var ct=[].slice.call(document.querySelectorAll('#view [data-a=ctab]')).map(function(x){return [x.getAttribute('data-id'),x.textContent.trim()];});
   for(var q=0;q<ct.length&&q<6;q++){if(click('#view [data-a=ctab][data-id="'+ct[q][0]+'"]'))await check(nom[t]+' · '+subs[j][2].slice(0,30)+' · '+ct[q][1].slice(0,24));}
  }
  /* abrir una plantilla si hay botón */
  if(t==='career'&&click('#view [data-a=squad]')){await check('Plantilla de un equipo');click('[data-a=sqclose]');}
 }
}
async function partidoEnDirecto(num){
 var g=G(),S=g.S;
 try{localStorage.setItem('estrella_vel','4');}catch(e){}
 if(!click('[data-a=tab][data-id=match]')){S.tab='match';g.render();}
 await check('Partido (antes de jugar)');
 if(!click('#view [data-a=play][data-n="1"]')){R.notas.push('No se encontró el botón de jugar el partido '+num+'.');return false;}
 await sleep(50);
 var t0=performance.now(),salido=false,jug=0;
 while(g.S.match&&performance.now()-t0<120000){
  if(capaActiva()&&!document.querySelector('#md [data-a=choose]')){await cerrarVentanas();continue;}
  if(document.querySelector('#md [data-a=choose]')){
   await check('Partido · jugada'+(document.documentElement.clientWidth>document.documentElement.clientHeight?' (horizontal)':''));
   var os=document.querySelectorAll('#md [data-a=choose]');os[rnd(os.length)].click();jug++;await sleep(60);await cerrarVentanas();continue;
  }
  if(!document.querySelector('#md')){await sleep(80);continue;}
  await check('Partido · en juego');
  await quieto(1500,'reloj en marcha');
  /* una vez: salir del partido, intentar tocar algo prohibido y volver */
  if(!salido&&jug>=1&&click('[data-a=mdexit]')){salido=true;await check('Fuera del partido (solo mirar)');
   var cl0=g.S.match.clock,ro=root.MD_RO||[],prohib=function(){return [].slice.call(document.querySelectorAll('#view [data-a]')).filter(function(b){return ro.indexOf(b.getAttribute('data-a'))<0&&!!visRect(b);});};
   /* en cada sección se prueba a pulsar un botón que cambiaría algo: no debe cambiar nada */
   for(var ti=0;ti<(root.TABS||[]).length;ti++){if(root.TABS[ti][0]==="match")continue; /* la pestaña Partido devuelve al partido */
    click('[data-a=tab][data-id="'+root.TABS[ti][0]+'"]');await sleep(40);var pb=prohib()[0];if(!pb)continue;
    var st0=JSON.stringify(g.S);R.bloqueos.probados++;pb.click();await sleep(40);
    if(JSON.stringify(g.S)===st0)R.bloqueos.ok++;else R.notas.push('Fuera del partido se pudo usar «'+desc(pb)+'» y cambió la partida.');}
   await sleep(400);if(g.S.match&&g.S.match.clock!==cl0)R.notas.push('El reloj del partido siguió corriendo fuera del partido.');
   if(!click('[data-a=mdback]'))R.notas.push('No apareció el botón «Volver al partido».');await sleep(60);continue;}
  if(performance.now()-t0>8000)click('#md [data-a=livejump]');
 }
 if(g.S.match){R.notas.push('El partido '+num+' no terminó en 2 minutos.');g.liveEnd();}
 /* después: rueda de prensa en la misma pantalla */
 await cerrarVentanas();
 if(g.S.mdPost){
  await check('Después del partido · rueda de prensa');
  for(var k=0;k<5&&document.querySelector('#md [data-a=press]');k++){var ps=document.querySelectorAll('#md [data-a=press]');ps[rnd(ps.length)].click();await sleep(60);}
  await check('Después del partido · resumen final');
  click('#md [data-a=mdfin]');
 }
 R.partidos++;await cerrarVentanas();pendientes();g.render();return true;
}
async function run(o){
 opts=o||{};vigilar();seen={};cur="inicio";R.screens=[];R.errores=[];R.tareasLargas=[];R.cls=[];R.saltos=[];R.renders=[];R.ticks=[];R.bloqueos={probados:0,ok:0};R.partidos=0;R.notas=[];var t0=performance.now(),g=G();
 R.dispositivo={ua:navigator.userAgent,ancho:root.innerWidth,alto:root.innerHeight,dpr:root.devicePixelRatio,tactil:navigator.maxTouchPoints>0,idioma:typeof LANG!=='undefined'?LANG:'es'};
 var mv=document.querySelector('meta[name=viewport]');R.viewport=mv?mv.content:'';
 if(/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/.test(R.viewport))R.notas.push('La página impide ampliar con los dedos (viewport): malo para accesibilidad.');
 try{localStorage.setItem('estrella_3d','0');}catch(e){}
 try{
  /* 1. menú y creación del jugador */
  if(!g.S){UI.screen='menu';g.render();await check('Menú de partidas');
   if(!click('[data-a=newslot]')){UI.screen='new';g.render();}
   setupState.name='Auditor';setupState.tp=setupState.tp||'';
   for(var s=1;s<=6;s++){setupState.step=s;setupState.maxStep=Math.max(setupState.maxStep||1,s);g.render();var h=document.querySelector('.wizard h2');if(!h)break;
    await check('Crear jugador · paso '+s+' · '+h.textContent.trim().slice(0,30));
    if(s===3){var tb=document.querySelectorAll('[data-a=trait]');if(tb[0])tb[0].click();await sleep(30);tb=document.querySelectorAll('[data-a=trait]');for(var x=0;x<tb.length;x++){if(tb[x].getAttribute('data-k')==='ts'){tb[x].click();break;}}}
    if(!document.querySelector('[data-a=step][data-n="'+(s+1)+'"]')&&!document.querySelector('.wizard [data-a=step]'))break;}
   if(!setupState.tp||!setupState.ts){var tr=TRAITS.filter(function(t){return !t.gk;});setupState.tp=tr[0].id;setupState.ts=tr[1].id;}
   if(!click('[data-a=start]'))g.newGame('Auditor',setupState.pos,setupState.tp,setupState.ts,setupState.nat,setupState.co,false);
   await sleep(80);
  }
  /* 2. pretemporada */
  for(var p=0;p<4&&g.S&&g.S.pre;p++){await check('Pretemporada'+(p?' '+(p+1):''));if(g.preAutoSign)g.preAutoSign();g.render();await sleep(40);}
  await cerrarVentanas();pendientes();g.render();
  /* 3. todas las secciones */
  await recorrerSecciones();
  /* 4. partidos en directo (con una semana rápida entre medias para que pasen cosas) */
  var np=opts.partidos||3;
  for(var k=1;k<=np&&!g.S.summary;k++){
   await partidoEnDirecto(k);
   if(k===1)for(var w=0;w<(opts.semanas||4)&&!g.S.summary;w++){pendientes();g.S.auto=1;g.playN(1);var q=0;while(g.S.match&&nextDec(g.S.match)&&q++<8)g.choose(rnd(3));if(g.S.match)g.liveEnd();g.S.auto=0;g.S.mdPost=0;pendientes();g.render();}
  }
  /* 5. otra vuelta por las secciones con la temporada ya avanzada (salen avisos, noticias, etc.) */
  pendientes();g.render();seen={};var scr0=R.screens.length;await recorrerSecciones();
  R.screens.slice(scr0).forEach(function(x){x.nombre+=' (más tarde)';});
 }catch(e){R.errores.push({pantalla:cur,msg:'Fallo del bot de auditoría: '+(e&&e.stack||e)});}
 R.duracion=Math.round((performance.now()-t0)/1000);
 var ms=R.renders.map(function(x){return x.ms;}).sort(function(a,b){return a-b;}),pc=function(p){return ms.length?ms[Math.min(ms.length-1,Math.floor(ms.length*p))]:null;};
 R.pintado={n:ms.length,mediana:pc(0.5),p95:pc(0.95),max:ms.length?ms[ms.length-1]:null};
 var tk=R.ticks.map(function(x){return x.ms;}).sort(function(a,b){return a-b;});R.minuto={n:tk.length,mediana:tk.length?tk[Math.floor(tk.length/2)]:null,max:tk.length?tk[tk.length-1]:null};
 R.clsTotal=+R.cls.reduce(function(a,b){return a+b.v;},0).toFixed(3);
 if(performance.memory)R.memoriaMB=Math.round(performance.memory.usedJSHeapSize/1048576);
 var out=JSON.parse(JSON.stringify(R));delete out.renders;delete out.ticks;R.renders=[];R.ticks=[];
 return out;
}
root.AUD={run:run,check:check,revisar:revisar};
})(typeof window!=='undefined'?window:this);
