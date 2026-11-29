/* Estrella del Balón · pantalla del partido.
   Mientras juegas un partido (y justo después, con la rueda de prensa) el juego cambia a una pantalla única,
   sin menús ni el resto de secciones: marcador, reloj, tu jugada y todo lo que pasa (goles, asistencias, tarjetas, cambios).
   - El marcador queda fijo arriba y la crónica se desplaza dentro de su caja: los goles y las tarjetas no mueven la pantalla.
   - «Salir del partido» te deja mirar el resto del juego (clasificación, plantillas, noticias…), pero sin hacer nada:
     no corre el reloj y los botones que cambian algo están bloqueados. «Volver al partido» sigue donde lo dejaste.
   - Al acabar: resumen del partido y rueda de prensa (normalmente 3 preguntas) en la misma pantalla. */
function mdActive(){return !!(S&&!S.pre&&!S.summary&&!S.retired&&((S.mdPost&&!S.match)||(S.match&&!UI.mdOut)));}
/* acciones permitidas fuera de la pantalla del partido mientras hay uno en juego: solo mirar */
var MD_RO=['tab','sub','go','seen','cat','comp','ctab','shop','stype','squad','sqp','sqback','sqclose','report','popclose','lang','menu','mdback','livespeed','s3d','retview','retshow'];
function mdBlocked(a){return !!(S&&S.match&&UI.mdOut&&MD_RO.indexOf(a)<0);}
function mdTeams(M){
 var d=M.desc,nat=!!d.nat,h=nat?null:S.clubs[d.h],a=nat?null:S.clubs[d.a];
 return {h:h,a:a,nat:nat};
}
function mdCrest(c){return c&&typeof crestSVG==='function'?crestSVG(c,40):'';}
/* marcador, reloj y barra de tiempo (se repinta solo esta parte cada minuto) */
function mdBoard(M){
 var c=M.clock||0,sc=scoreAt(M,c),T=mdTeams(M),me=mySide(M),os=me==='h'?'a':'h',dn={h:0,a:0};
 (M.cards||[]).forEach(function(x){if(x.t!=='r'||x.pend||x.void||x.min>c)return;dn[x.me||x.side===0?me:os]++;});
 var red=function(s){return dn[s]?' <span class="tarjeta-ico tj-roja" role="img" aria-label="Con uno menos"></span>'.repeat(dn[s]):'';};
 return '<div class="mdscore"><div class="tm'+(me==='h'?' mine':'')+'">'+mdCrest(T.h)+'<span>'+esc(M.hn)+red('h')+'</span></div>'+
  '<div><b class="sc num">'+sc[0]+' - '+sc[1]+'</b><div class="mdclock num" aria-label="Minuto '+c+'">'+(c>=90?'Final':c+"'")+'</div></div>'+
  '<div class="tm'+(me==='a'?' mine':'')+'">'+mdCrest(T.a)+'<span>'+esc(M.an)+red('a')+'</span></div></div>'+
  '<div class="bar lvbar" aria-hidden="true"><i style="width:'+Math.round(Math.min(90,c)/90*100)+'%"></i></div>';
}
/* todo lo que ha pasado, lo último arriba */
function mdFeedItems(M){
 var c=M.clock||0,st=90-M.mins,feed=[];
 M.ev.forEach(function(e){if(e.x||e.min>c)return;var mine=e.sc===S.me||e.as===S.me;feed.push({min:e.min,cls:mine?'me':e.side===mySide(M)?'':'mut',t:'<span class="mdi" aria-hidden="true">⚽</span> '+goalLine(M,e)});});
 if(typeof cardsFeed==='function')feed=feed.concat(cardsFeed(M,c));
 M.decs.forEach(function(x){if(x.done>=0&&!x.skip)feed.push({min:x.min,cls:x.ok?'good':'bad',t:(x.dec?'<span class="star">◆</span> ':'')+esc(x.opts[x.done].n)+': '+esc(x.res)});});
 if(st>0&&c>=st)feed.push({min:st,cls:'mut',t:'Entras al campo'});
 if(M.red&&c>=M.red)feed.push({min:M.red,cls:'bad',t:'Te expulsan: tu partido ha terminado'});
 if(M.subOff&&c>=M.subOff)feed.push({min:M.subOff,cls:'mut',t:'Te cambian'});
 feed.sort(function(a,b){return b.min-a.min;});
 return feed;
}
function mdFeed(M){
 var f=mdFeedItems(M);
 return f.length?f.map(function(x){return '<div class="ev"><b class="num">'+x.min+"'</b><span class='"+x.cls+"'>"+x.t+'</span></div>';}).join(''):'<div class="small mut">Sin novedades todavía.</div>';
}
/* tus números en el partido hasta ahora */
function mdMine(M){
 var c=M.clock||0,g=0,a=0;M.ev.forEach(function(e){if(e.x||e.min>c)return;if(e.sc===S.me)g++;if(e.as===S.me)a++;});
 var y=(M.cards||[]).filter(function(x){return x.me&&!x.pend&&x.t==='y'&&x.min<=c;}).length,r=M.red&&c>=M.red?1:0;
 var won=M.decs.filter(function(x){return x.done>=0&&!x.skip&&x.ok;}).length,pl=M.decs.filter(function(x){return x.done>=0&&!x.skip;}).length;
 return '<div class="kv mdkv"><div><b class="num">'+g+'</b><span>Goles</span></div><div><b class="num">'+a+'</b><span>Asistencias</span></div><div><b class="num">'+won+'/'+pl+'</b><span>Duelos ganados</span></div><div><b class="num">'+(y||r?(y?y+' '+cardIco('y'):'')+(r?' '+cardIco('r'):''):'0')+'</b><span>Tarjetas</span></div></div>';
}
/* mientras no hay jugada tuya */
function mdWait(M){
 var c=M.clock||0,st=90-M.mins,d=nextDec(M);
 var t=M.red&&c>=M.red?'Estás expulsado: el partido sigue sin ti.':M.subOff&&c>=M.subOff?'Te han cambiado: el partido sigue sin ti.':!M.mins?'No juegas este partido: lo sigues desde la grada.':c<st?'Estás en el banquillo: entras en el minuto '+st+"'.":d?'Tu próxima jugada llega pronto.':'Ya no te quedan jugadas en este partido.';
 return '<div class="card mdwait"><h3>'+(c>=90?'Final del partido':'En juego')+'</h3><p class="small mut" style="margin-top:0">'+t+'</p>'+(M.mins?mdMine(M):'')+'</div>';
}
function mdHTML(){
 if(S.mdPost&&!S.match)return mdPostHTML();
 var M=S.match,c=M.clock||0,d=nextDec(M),atDec=d&&c>=d.min,v=liveSpeed();
 var h='<div class="md-in"><header class="mdhead"><div><b>'+esc(compName(M.desc.ck))+'</b>'+(M.desc.rn?' <span class="small mut">· '+esc(M.desc.rn)+'</span>':'')+'</div>'+
  '<button class="go alt" data-a="mdexit">Salir del partido</button></header>'+
  '<div class="mdboard" id="mdboard">'+mdBoard(M)+'</div>'+
  '<div class="mdctl mults"><span class="small mut">Velocidad:</span> '+[1,2,4].map(function(n){return chip(v===n,'livespeed',null,'x'+n,n);}).join('')+
  (atDec?'':' <button class="chip" data-a="livejump">Saltar a la siguiente parada</button>')+' '+chip(s3dOn(),'s3d',null,'Escenas 3D',s3dOn()?0:1)+'</div>'+
  '<div class="mdgrid"><section class="mdplay" id="mdplay">'+(atDec?decisionCard(true):mdWait(M))+'</section>'+
  '<section class="card mdfeedc"><h3>Lo que pasa en el partido</h3><div class="mdfeed" id="mdfeed" tabindex="0" aria-label="Crónica del partido">'+mdFeed(M)+'</div></section></div></div>';
 return h;
}
/* repintado de cada minuto: solo marcador, crónica y caja de espera (no se mueve nada más) */
function mdMinute(){
 var M=S.match;if(!M)return false;var b=$('#mdboard'),f=$('#mdfeed'),p=$('#mdplay');if(!b||!f)return false;
 b.innerHTML=mdBoard(M);f.innerHTML=mdFeed(M);
 var d=nextDec(M);if(p&&!(d&&(M.clock||0)>=d.min))p.innerHTML=mdWait(M);else return false;
 return true;
}
/* ---------- después del partido: resumen y rueda de prensa ---------- */
function mdPostHTML(){
 var r=S.last;if(!r){S.mdPost=0;return '';}
 var h='<div class="md-in"><header class="mdhead"><div><b>Final del partido</b> <span class="small mut">· '+esc(r.comp||'')+'</span></div></header>';
 h+='<div class="mdgrid mdpost"><section>'+(S.press?pressCard():pressDoneHTML())+'</section><section class="card">'+reportHTML(r)+'</section></div>';
 h+='<div class="btns mdend"><button class="go full" data-a="mdfin">'+(S.press?'Terminar sin acabar la rueda de prensa (−2 prensa)':'Terminar')+'</button></div></div>';
 return h;
}
function pressDoneHTML(){
 var P=S.pressLast;
 if(!P)return '<div class="card"><h3>Rueda de prensa</h3><p class="small mut" style="margin-top:0">Hoy no hay rueda de prensa.</p></div>';
 return '<div class="card"><h3>Rueda de prensa · '+esc(P.ctx||'')+'</h3>'+P.ans.map(function(x){return '<div class="ev" style="display:block"><div class="small mut">«'+esc(x.q)+'»</div><b>'+esc(x.a)+'</b>'+(x.fx?'<div class="small mut">'+esc(x.fx)+'</div>':'')+(x.why?'<div class="small" style="color:var(--gold)">'+esc(x.why)+'</div>':'')+'</div>';}).join('')+'</div>';
}
function mdFinish(){
 mdFS(false);
 if(S.press){rel('press',-2);logm('Te vas sin acabar la rueda de prensa.');S.press=null;}
 S.mdPost=0;S.tab='match';UI.mdOut=0;save();render();
}
function mdExit(){mdFS(false);UI.mdOut=1;S.tab='home';UI.pop=null;save();render();toast('Partido en pausa. Aquí solo puedes mirar: vuelve al partido para seguir.');}
function mdBack(){mdFS(true);UI.mdOut=0;render();}
/* aviso fijo arriba cuando sales a mirar */
function mdBanner(){
 if(!(S.match&&UI.mdOut))return '';var M=S.match,c=M.clock||0,sc=scoreAt(M,c);
 return '<div class="card mdbanner"><div><b>Partido en juego · '+c+"'</b> <span class=\"num\">"+esc(M.hn)+' '+sc[0]+' - '+sc[1]+' '+esc(M.an)+'</span><div class="small mut">Estás dentro del partido: aquí solo puedes mirar.</div></div><button class="go" data-a="mdback">Volver al partido</button></div>';
}
/* pantalla completa del navegador al entrar al partido (Android y escritorio; en iPhone Safari no existe y la pantalla
   del partido ocupa igualmente toda la ventana). Solo se puede pedir tras pulsar un botón. */
function mdFS(on){
 if(on&&typeof matchMedia!=='undefined'&&!matchMedia('(max-width:1023px),(pointer:coarse)').matches)return;
 try{var d=document,el=d.documentElement,cur=d.fullscreenElement||d.webkitFullscreenElement;
  if(on&&!cur){var f=el.requestFullscreen||el.webkitRequestFullscreen;if(f){var p=f.call(el,{navigationUI:'hide'});if(p&&p.catch)p.catch(function(){});}}
  else if(!on&&cur){var x=d.exitFullscreen||d.webkitExitFullscreen;if(x){var q=x.call(d);if(q&&q.catch)q.catch(function(){});}}
 }catch(e){}
}
