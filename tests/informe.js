/* Informe de la auditoría móvil: convierte informe/resultados.json en informe/index.html (con capturas)
   y en informe/resumen.md (lo que se ve directamente en la página de GitHub Actions).
   Uso suelto: node tests/informe.js [carpeta]   (por defecto informe/) */
const fs=require('fs'),path=require('path');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PESO={alta:3,media:2,baja:1},GRAV={alta:'Alta',media:'Media',baja:'Baja'};
/* qué hacer con cada tipo de problema */
const CONSEJO=[
 [/demasiado pequeño para el dedo/,'Agrandar la zona que se puede tocar a 44×44 px como mínimo (más relleno o min-height), aunque el texto siga igual. En enlaces dentro de tablas, hacer que toda la fila sea pulsable.'],
 [/justo para el dedo/,'Subir botones y chips a 44 px de alto (Apple) o 48 px (Android). Es la recomendación, no un fallo grave.'],
 [/se montan uno encima/,'Separar esos botones: si dos zonas táctiles se pisan, el dedo pulsa la que no quería.'],
 [/tapado por otro/,'Algo (una barra, un aviso o una capa) queda encima del botón: revisar z-index, márgenes inferiores o el hueco que deja la barra de abajo.'],
 [/Texto demasiado pequeño/,'Subir la letra a 12 px como mínimo (mejor 14 px para leer). En la barra de abajo, 11 px se lee mal en móviles pequeños.'],
 [/se sale de la pantalla/,'Ese elemento es más ancho que la pantalla: poner max-width:100%, permitir que el texto salte de línea o meterlo en una caja con desplazamiento horizontal.'],
 [/Texto cortado sin aviso/,'El texto no cabe y se corta sin «…»: dejar que salte de línea o acortarlo.'],
 [/acortado con/,'Comprobar que lo importante se ve antes del «…» (nombres de equipos, competiciones).'],
 [/barras fijas tapan/,'Las barras fijas (arriba y abajo) dejan poco espacio para el juego: hacerlas más bajas o que se oculten al desplazarse.'],
 [/zoom al tocarlo en iPhone/,'Poner la letra de los campos y desplegables a 16 px: si es menor, Safari amplía la pantalla al tocarlos y hay que alejar a mano.'],
 [/sin texto ni nombre/,'Añadir aria-label a los botones que solo tienen icono.']
];
const consejo=t=>(CONSEJO.find(c=>c[0].test(t))||[0,''])[1];
const ms=v=>v==null?'—':Math.round(v)+' ms';
function agrupar(datos){
 const tipos={},axe={};
 datos.moviles.forEach(m=>(m.screens||[]).forEach(s=>{
  (s.problemas||[]).forEach(p=>{const T=tipos[p.tipo]||(tipos[p.tipo]={tipo:p.tipo,grav:p.grav,moviles:new Set(),pantallas:new Set(),ej:{},n:0});
   T.moviles.add(m.movil.nombre);T.pantallas.add(s.nombre);T.n+=p.n;
   p.ej.forEach(e=>{const k=e.replace(/ \(\d+(\.\d+)?×?\d*(\.\d+)? ?(px)?\)$/,'');(T.ej[k]=T.ej[k]||{e:e,n:0,pant:new Set()}).n++;T.ej[k].pant.add(s.nombre);});});
  (s.axe||[]).forEach(v=>{const A=axe[v.id]||(axe[v.id]={id:v.id,impacto:v.impacto,ayuda:v.ayuda,pantallas:new Set(),moviles:new Set(),n:0,ej:new Set()});A.pantallas.add(s.nombre);A.moviles.add(m.movil.nombre);A.n+=v.n;v.ej.forEach(e=>A.ej.size<5&&A.ej.add(e));});
 }));
 const lista=Object.values(tipos).map(T=>({...T,punt:PESO[T.grav]*Math.log2(1+T.pantallas.size)*Math.log2(1+T.moviles.size)})).sort((a,b)=>b.punt-a.punt);
 const ax=Object.values(axe).sort((a,b)=>({critical:4,serious:3,moderate:2,minor:1}[b.impacto]||0)-({critical:4,serious:3,moderate:2,minor:1}[a.impacto]||0)||b.pantallas.size-a.pantallas.size);
 return {lista,ax};
}
function mejoras(datos,g){
 const out=[],tot=(f)=>datos.moviles.reduce((a,m)=>a+f(m),0);
 const err=tot(m=>(m.errores||[]).length+(m.fallosPagina||[]).length);
 if(err)out.push(['alta','Corregir los errores de JavaScript ('+err+'): cada uno puede dejar una pantalla a medias.']);
 const sal=tot(m=>(m.saltos||[]).length);
 if(sal)out.push(['alta','La pantalla del partido se mueve sola '+sal+' veces mientras corre el reloj: fijar alturas de las cajas que cambian.']);
 const bl=tot(m=>((m.bloqueos||{}).probados||0)-((m.bloqueos||{}).ok||0));
 if(bl)out.push(['alta','Fuera del partido se pudo cambiar la partida '+bl+' veces: revisar la lista de acciones permitidas (MD_RO).']);
 const p95=Math.max(0,...datos.moviles.map(m=>(m.pintado||{}).p95||0));
 if(p95>50)out.push(['media','Algunas pantallas tardan en pintarse (p95 '+Math.round(p95)+' ms en el móvil más lento de la prueba): pintar solo la parte que cambia o dividir listas largas.']);
 const lt=Math.max(0,...datos.moviles.map(m=>Math.max(0,...(m.tareasLargas||[]).map(t=>t.ms))));
 if(lt>200)out.push(['media','Hay bloqueos de '+lt+' ms (el móvil no responde mientras tanto): mirar en qué pantalla ocurren en la tabla de rendimiento.']);
 const cls=Math.max(0,...datos.moviles.map(m=>m.clsTotal||0));
 if(cls>0.1)out.push(['media','Saltos de diseño (CLS '+cls+'): reservar el hueco de imágenes, escudos y fuentes antes de que carguen.']);
 const lh=(datos.lighthouse||{}).movil;
 if(lh&&lh.cat){if(lh.cat.performance<80)out.push(['media','Lighthouse da '+lh.cat.performance+'/100 de rendimiento en móvil: '+(lh.mejoras.slice(0,3).map(x=>x.t).join('; ')||'ver su informe')+'.']);
  if(lh.cat.accessibility<90)out.push(['media','Lighthouse da '+lh.cat.accessibility+'/100 de accesibilidad: '+lh.fallos.slice(0,3).join('; ')+'.']);}
 g.lista.slice(0,8).forEach(T=>out.push([T.grav,T.tipo+' (en '+T.pantallas.size+' pantallas y '+T.moviles.size+' móviles): '+consejo(T.tipo)]));
 g.ax.filter(a=>a.impacto==='critical'||a.impacto==='serious').slice(0,4).forEach(a=>out.push(['media','Accesibilidad: '+a.ayuda+' (axe «'+a.id+'», en '+a.pantallas.size+' pantallas).']));
 return out.sort((a,b)=>PESO[b[0]]-PESO[a[0]]);
}
function escribir(datos,dir){
 const g=agrupar(datos),mj=mejoras(datos,g),M=datos.moviles,lh=datos.lighthouse||{};
 const cuenta=(m,gr)=>(m.screens||[]).reduce((a,s)=>a+(s.problemas||[]).filter(p=>p.grav===gr).length,0);
 let h=`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Informe de usabilidad móvil · Estrella del Balón</title><style>
body{font:15px/1.45 system-ui,sans-serif;margin:0;background:#0d1320;color:#e6ebf5}main{max-width:1100px;margin:auto;padding:16px}h1{font-size:24px}h2{margin-top:32px;border-bottom:1px solid #2a3550;padding-bottom:4px}
table{border-collapse:collapse;width:100%;font-size:13px;margin:8px 0}th,td{border:1px solid #2a3550;padding:5px 7px;text-align:left;vertical-align:top}th{background:#172038}
.alta{color:#ff7a7a;font-weight:600}.media{color:#ffc857}.baja{color:#9fb3d1}.ok{color:#6fdc8c}.mut{color:#8d9ab3;font-size:13px}.box{background:#141c2e;border:1px solid #2a3550;border-radius:10px;padding:12px;margin:10px 0}
.sc{display:inline-block;min-width:54px;text-align:center;font-size:22px;font-weight:700;border-radius:8px;padding:6px;margin-right:6px}.gal{display:flex;flex-wrap:wrap;gap:10px}.gal figure{margin:0;width:200px}.gal img{width:100%;border:1px solid #2a3550;border-radius:6px}.gal figcaption{font-size:12px}
details{margin:6px 0}summary{cursor:pointer;font-weight:600}code{background:#1d2740;padding:1px 4px;border-radius:4px;font-size:12px}li{margin:4px 0}</style></head><body><main>`;
 h+=`<h1>Informe de usabilidad en móvil</h1><p class="mut">Estrella del Balón · ${esc(new Date(datos.fecha).toLocaleString('es-ES',{timeZone:'Europe/Madrid'}))}${datos.commit?' · commit <code>'+esc(datos.commit.slice(0,7))+'</code>':''} · ${M.length} móviles · ${datos.partidos} partidos en directo por móvil</p>`;
 h+=`<p>Un bot ha jugado en cada móvil pulsando la pantalla como una persona: menú, creación del jugador, pretemporada, todas las secciones y pestañas, partidos en directo (con salir y volver) y la rueda de prensa. En cada pantalla ha medido el tamaño de los botones, la letra, lo que se sale o se corta, lo que tarda en pintarse, los errores y si la pantalla se mueve sola.</p>`;
 /* mejoras */
 h+=`<h2>Mejoras propuestas (por prioridad)</h2><ol>`+(mj.length?mj.map(x=>`<li><span class="${x[0]}">[${GRAV[x[0]]}]</span> ${esc(x[1])}</li>`).join(''):'<li class="ok">No se han encontrado problemas.</li>')+'</ol>';
 /* lighthouse */
 if(lh.movil||lh.escritorio){h+='<h2>Lighthouse (Google)</h2><p class="mut">Mide la carga de la primera pantalla (menú de partidas). 90–100 bien, 50–89 mejorable, menos de 50 mal.</p>';
  for(const [k,nm] of [['movil','Móvil'],['escritorio','Ordenador']]){const L=lh[k];if(!L)continue;
   if(L.error){h+=`<div class="box"><b>${nm}</b>: no se pudo ejecutar (${esc(L.error)})</div>`;continue;}
   const col=v=>v>=90?'#1f6f3a':v>=50?'#7a5a12':'#7a1f1f',nmC={performance:'Rendimiento',accessibility:'Accesibilidad','best-practices':'Buenas prácticas',seo:'SEO'};
   h+=`<div class="box"><b>${nm}</b> · <a href="${esc(L.html)}" style="color:#8cc4ff">informe completo</a><div style="margin:8px 0">`+Object.entries(L.cat).map(([id,v])=>`<span class="sc" style="background:${col(v)}">${v}</span><span class="mut" style="margin-right:14px">${nmC[id]||id}</span>`).join('')+'</div>';
   h+='<div class="mut">Primera pintura '+esc(L.met['first-contentful-paint'])+' · Pintura principal '+esc(L.met['largest-contentful-paint'])+' · Bloqueo total '+esc(L.met['total-blocking-time'])+' · Saltos '+esc(L.met['cumulative-layout-shift'])+' · Índice de velocidad '+esc(L.met['speed-index'])+'</div>';
   if(L.mejoras.length)h+='<ul>'+L.mejoras.map(x=>`<li>${esc(x.t)} <span class="mut">${esc(x.ahorro)}</span></li>`).join('')+'</ul>';
   if(L.fallos.length)h+='<details><summary>Comprobaciones que no pasa ('+L.fallos.length+')</summary><ul>'+L.fallos.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul></details>';
   h+='</div>';}}
 /* rendimiento por móvil */
 h+=`<h2>Resumen por móvil</h2><table><tr><th>Móvil</th><th>Motor</th><th>Pantalla</th><th>Pantallas vistas</th><th>Problemas (alta/media/baja)</th><th>Errores JS</th><th>Saltos en el partido</th><th>Fuera del partido bloqueado</th><th>Pintado (mediana / p95 / máx)</th><th>Minuto del partido</th><th>Bloqueos &gt;50 ms</th><th>CLS</th><th>Carga (1.ª pintura / completa)</th></tr>`;
 M.forEach(m=>{const d=m.dispositivo||{},p=m.pintado||{},c=m.carga||{},b=m.bloqueos||{},lt=m.tareasLargas||[],er=(m.errores||[]).length+(m.fallosPagina||[]).length;
  h+=`<tr><td><b>${esc(m.movil.nombre)}</b>${m.fallo?'<div class="alta">El bot falló: '+esc(m.fallo.slice(0,200))+'</div>':''}</td><td>${esc(m.movil.motor)}</td><td>${d.ancho||'?'}×${d.alto||'?'} · ×${d.dpr||1}</td><td>${(m.screens||[]).length} · ${m.partidos||0} partidos</td>`+
   `<td><span class="alta">${cuenta(m,'alta')}</span> / <span class="media">${cuenta(m,'media')}</span> / <span class="baja">${cuenta(m,'baja')}</span></td><td class="${er?'alta':'ok'}">${er}</td><td class="${(m.saltos||[]).length?'alta':'ok'}">${(m.saltos||[]).length}</td>`+
   `<td class="${b.probados&&b.ok===b.probados?'ok':'alta'}">${b.ok||0}/${b.probados||0}</td><td>${ms(p.mediana)} / ${ms(p.p95)} / ${ms(p.max)}</td><td>${ms((m.minuto||{}).mediana)} / ${ms((m.minuto||{}).max)}</td>`+
   `<td>${lt.length?lt.length+' (máx '+Math.max(...lt.map(t=>t.ms))+' ms)':'0'}</td><td>${m.clsTotal==null?'—':m.clsTotal}</td><td>${ms(c.fcp)} / ${ms(c.load)}</td></tr>`;});
 h+='</table><p class="mut">«Pintado»: lo que tarda el juego en dibujar una pantalla al pulsar algo (por debajo de 16 ms es inmediato; por encima de 100 ms se nota). Safari no informa de bloqueos ni de CLS.</p>';
 /* problemas agrupados */
 h+=`<h2>Problemas de pantalla</h2>`;
 if(!g.lista.length)h+='<p class="ok">Ninguno.</p>';
 g.lista.forEach(T=>{const ej=Object.values(T.ej).sort((a,b)=>b.pant.size-a.pant.size);
  h+=`<details class="box"${T.grav==='alta'?' open':''}><summary><span class="${T.grav}">[${GRAV[T.grav]}]</span> ${esc(T.tipo)} <span class="mut">· ${T.pantallas.size} pantallas · ${T.moviles.size} móviles</span></summary><p>${esc(consejo(T.tipo))}</p><table><tr><th>Elemento</th><th>Pantallas</th></tr>`+
   ej.slice(0,25).map(e=>`<tr><td><code>${esc(e.e)}</code></td><td class="mut">${e.pant.size}: ${esc([...e.pant].slice(0,4).join(', '))}${e.pant.size>4?'…':''}</td></tr>`).join('')+'</table></details>';});
 /* errores, saltos y notas */
 const errs=[],sal=[],notas=[];M.forEach(m=>{(m.errores||[]).concat((m.fallosPagina||[]).map(x=>({msg:x,pantalla:'(página)'}))).forEach(e=>errs.push([m.movil.nombre,e.pantalla,e.msg]));(m.saltos||[]).forEach(s=>sal.push([m.movil.nombre,s.pantalla,s.minuto,s.que]));(m.notas||[]).forEach(n=>notas.push([m.movil.nombre,n]));});
 h+='<h2>Errores de JavaScript</h2>'+(errs.length?'<table><tr><th>Móvil</th><th>Pantalla</th><th>Error</th></tr>'+errs.slice(0,60).map(e=>`<tr><td>${esc(e[0])}</td><td>${esc(e[1])}</td><td><code>${esc(e[2])}</code></td></tr>`).join('')+'</table>':'<p class="ok">Ninguno.</p>');
 h+='<h2>La pantalla del partido se mueve sola</h2>'+(sal.length?'<table><tr><th>Móvil</th><th>Pantalla</th><th>Minuto</th><th>Qué se mueve</th></tr>'+sal.slice(0,60).map(e=>`<tr><td>${esc(e[0])}</td><td>${esc(e[1])}</td><td>${esc(e[2])}'</td><td>${esc(e[3])}</td></tr>`).join('')+'</table>':'<p class="ok">No se ha movido en ningún móvil mientras corría el reloj.</p>');
 if(notas.length)h+='<h2>Notas del bot</h2><ul>'+notas.map(n=>`<li><b>${esc(n[0])}</b>: ${esc(n[1])}</li>`).join('')+'</ul>';
 /* axe */
 h+='<h2>Accesibilidad (axe-core)</h2>'+(g.ax.length?'<table><tr><th>Impacto</th><th>Regla</th><th>Pantallas</th><th>Ejemplos</th></tr>'+g.ax.map(a=>`<tr><td class="${a.impacto==='critical'||a.impacto==='serious'?'alta':'media'}">${esc(a.impacto)}</td><td>${esc(a.ayuda)} <span class="mut">(${esc(a.id)})</span></td><td>${a.pantallas.size}</td><td class="mut">${[...a.ej].map(x=>'<code>'+esc(x)+'</code>').join(' ')}</td></tr>`).join('')+'</table>':'<p class="ok">Sin problemas (o axe no se cargó).</p>');
 /* pantallas */
 h+='<h2>Pantallas y capturas</h2>';
 M.forEach(m=>{h+=`<details class="box"><summary>${esc(m.movil.nombre)} · ${(m.screens||[]).length} pantallas</summary><div class="gal">`+
  (m.screens||[]).map(s=>`<figure>${s.captura?`<a href="${esc(s.captura)}"><img loading="lazy" src="${esc(s.captura)}" alt=""></a>`:''}<figcaption><b>${esc(s.nombre)}</b><br><span class="mut">${ms(s.ms)} · ${s.nodos} nodos · ${s.botones} botones</span>`+
   (s.problemas||[]).map(p=>`<br><span class="${p.grav}">${p.n}× ${esc(p.tipo)}</span>`).join('')+`</figcaption></figure>`).join('')+'</div></details>';});
 h+='</main></body></html>';
 fs.writeFileSync(path.join(dir,'index.html'),h);
 /* resumen corto para GitHub */
 let md=`## Informe de usabilidad en móvil\n\n${M.length} móviles · ${datos.partidos} partidos en directo por móvil. Informe completo con capturas: https://r3pl1k4nt3.github.io/Soccer-Super-Star-Sss-/auditoria/ (también en **Artifacts → informe-movil**).\n\n`;
 if(lh.movil&&lh.movil.cat)md+=`**Lighthouse móvil:** rendimiento ${lh.movil.cat.performance} · accesibilidad ${lh.movil.cat.accessibility} · buenas prácticas ${lh.movil.cat['best-practices']} · SEO ${lh.movil.cat.seo}\n\n`;
 md+='| Móvil | Pantallas | Alta / media / baja | Errores | Saltos | Pintado p95 |\n|---|---|---|---|---|---|\n';
 M.forEach(m=>{md+=`| ${m.movil.nombre} | ${(m.screens||[]).length} | ${cuenta(m,'alta')} / ${cuenta(m,'media')} / ${cuenta(m,'baja')} | ${(m.errores||[]).length+(m.fallosPagina||[]).length} | ${(m.saltos||[]).length} | ${ms((m.pintado||{}).p95)} |\n`;});
 md+='\n### Mejoras propuestas\n\n'+(mj.length?mj.map((x,i)=>`${i+1}. **[${GRAV[x[0]]}]** ${x[1]}`).join('\n'):'Ninguna.')+'\n';
 fs.writeFileSync(path.join(dir,'resumen.md'),md);
 return {resumen:mj.length+' mejoras propuestas, '+g.lista.length+' tipos de problema'};
}
module.exports={escribir};
if(require.main===module){const dir=path.resolve(process.argv[2]||path.join(__dirname,'..','informe'));const d=JSON.parse(fs.readFileSync(path.join(dir,'resultados.json'),'utf8'));if(!d.moviles){console.log('resultados.json incompleto');process.exit(1);}console.log(escribir(d,dir).resumen);}
