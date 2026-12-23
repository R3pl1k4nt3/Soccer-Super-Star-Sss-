/* Estrella del Balón · Inicio (resumen y bandeja) y secciones agrupadas.
   Cinco pestañas: Inicio, Partido, Jugador (entreno, material, aspecto), Carrera (club, competiciones, trayectoria)
   y Vida (relaciones y redes, negocio). */
var SUBS={
 player:[['train','Entreno'],['shop','Material'],['look','Aspecto']],
 career:[['club','Club'],['comp','Competiciones'],['hist','Trayectoria'],['hitos','Hitos']],
 life:[['team','Equipo'],['red','Redes y publicidad'],['pers','Vida personal'],['agent','Representante'],['sci','Científico']],
 biz:[['res','Resumen'],['spon','Patrocinios'],['emp','Empresas']]
};
/* pestañas antiguas (partidas guardadas) → pestaña y sección nuevas */
var OLDTAB={train:['player','train'],shop:['player','shop'],comp:['career','comp'],club:['career','club'],money:['biz','res']};
function normTab(){
 if(S.pot==null||S.val==null||(S.skills[0]&&S.skills[0].gr==null))initProgress();
 ctr();bizMig();hitosMig();addNewSkills();
 if(!S.lgBal){leagueBalance(S.clubs,S.lgs);S.lgBal=1;}
 if(OLDTAB[S.tab]){var o=OLDTAB[S.tab];S.tab=o[0];subSet(o[0],o[1]);}
 if(S.sub&&S.sub.life==='money'){S.sub.life='team';if(S.tab==='life'){S.tab='biz';subSet('biz','res');}}
 if(S.sub&&S.sub.life==='rel')S.sub.life='team';
 if(S.tab==='career'&&!S.sub)subSet('career','hist');
 if(['home','match','player','career','life','biz'].indexOf(S.tab)<0)S.tab='home';
}
function subOf(tab){S.sub=S.sub||{};return S.sub[tab]||SUBS[tab][0][0];}
function subSet(tab,s){S.sub=S.sub||{};S.sub[tab]=s;}
var SUBSHORT={red:'Redes',pers:'Personal',agent:'Agente',comp:'Ligas',hist:'Carrera',spon:'Marcas'};
function subTabs(tab){var cur=subOf(tab);return '<div class="subtabs wide" role="tablist" aria-label="Secciones">'+SUBS[tab].map(function(s){var on=s[0]===cur,sh=SUBSHORT[s[0]];return '<button role="tab" aria-selected="'+on+'" class="'+(on?'on':'')+'" data-a="sub" data-k="'+tab+'" data-id="'+s[0]+'">'+(sh?'<span class="sub-lg">'+s[1]+'</span><span class="sub-sm">'+sh+'</span>':s[1])+'</button>';}).join('')+'</div>';}

function lookCard(){
 var kit=clubColors(myClub());
 return '<div class="card wide"><h3>Tu aspecto</h3><p class="small mut" style="margin-top:0">Cambia peinado, barba, camiseta, medias y más cuando quieras. La altura no se puede cambiar y los tatuajes se pueden añadir, pero no quitar.</p>'+lookEditor(S.look,'game',kit)+'</div>';
}
function viewPlayer(){var s=subOf('player');return subTabs('player')+(s==='shop'?viewShop():s==='look'?lookCard():viewTrain());}
function viewCareerHub(){var s=subOf('career');return subTabs('career')+(s==='club'?viewClub():s==='comp'?viewComp():s==='hitos'?viewHitos():viewCareer()+diffCard());}
function viewLifeHub(){return subTabs('life')+viewLife();}

/* ---------- bandeja: lo que está pendiente ---------- */
function pendingItems(){
 var p=[];
 if(S.match)p.push({k:'hl',t:'Tienes un partido en juego.',go:'match',btn:'Ir al partido'});
 if(S.press)p.push({k:'hl',t:'Te espera una rueda de prensa.',go:'match',btn:'Responder'});
 if(newTraitSlot())p.push({k:'hl',t:'Puedes elegir un rasgo nuevo.',go:'player',sub:'train',btn:'Elegir rasgo'});
 if(S.neg)p.push({k:'hl',t:'Tienes una negociación de contrato abierta.',go:'life',sub:'team',btn:'Negociar'});
 if(S.bm)p.push({k:'hl',t:'La directiva quiere reunirse contigo: '+BM[S.bm.k].t.toLowerCase()+'.',go:'life',sub:'team',btn:'Ir a la reunión'});
 if(S.contract&&S.contract.years<=1&&!S.bm&&!S.neg)p.push({k:'bad',t:'Último año de contrato: si no renuevas, al acabar la temporada quedarás libre.',go:'life',sub:'team',btn:'Ver contrato'});
 if(S.event)p.push({t:EVENTS[S.event.i].t+'.',go:'life',sub:'team',btn:'Decidir'});
 if(windowOpen()&&S.offers.length)p.push({t:S.offers.length+(S.offers.length>1?' clubes quieren ficharte':' club quiere ficharte')+' y el mercado está abierto.',go:'career',sub:'club',btn:'Ver ofertas'});
 if(S.sofs.length)p.push({t:S.sofs.length+(S.sofs.length>1?' marcas quieren':' marca quiere')+' patrocinarte.',go:'biz',sub:'spon',btn:'Ver propuestas'});
 if((S.ads||[]).length)p.push({t:S.ads.length+(S.ads.length>1?' campañas de publicidad esperan':' campaña de publicidad espera')+' tu respuesta.',go:'life',sub:'red',btn:'Ver campañas'});
 if(S.pol)p.push({k:'hl',t:POLEM[S.pol.k].t+': decide cómo responder.',go:'life',sub:'red',btn:'Responder'});
 if(S.sci&&S.sci.offer)p.push({k:'hl',t:'Mensaje privado del '+SCI_NAME+': te propone un lote nuevo.',go:'life',sub:'sci',btn:'Ver propuesta'});
 if(typeof sciActive==='function'&&sciActive()){var sa=sciActive();p.push({t:'Compuesto activo ('+sa.n+'): +'+sa.skB+' hab. · quedan '+sa.left+' partido(s) de efecto y rastro.',go:'life',sub:'sci',btn:'Ver estado'});}
 if(!S.post)p.push({k:'hl',t:'Aún no has hecho la colaboración pagada en redes de esta semana: cobrarías '+fmt(postValue())+'. Si no publicas antes de jugar, la pierdes.',go:'life',sub:'red',btn:'Ir a redes'});
 S.spons.forEach(function(s){if(s.done<s.posts&&s.wk!==S.slot)p.push({k:'hl',t:byId(BRANDS,s.id).n+': aún no has hecho la publicación de esta semana (llevas '+s.done+'/'+s.posts+' este mes; si no llegas, la marca te avisa y puede rescindir).',go:'life',sub:'red',btn:'Ir a redes'});});
 var free=ACTS.filter(function(a){return actState(a).ok;}).length;
 if(S.acts>0&&free)p.push({t:'Te quedan '+S.acts+' acciones esta semana ('+free+' disponibles).',go:'life',sub:'team',btn:'Ver acciones'});
 var ib=iosBackupDue();if(ib)p.push({k:'bad',t:ib,a:'export',btn:'Hacer copia'});
 var bk=ib?0:backupDue();if(bk)p.push({t:'Hace '+bk+' temporadas que no haces una copia de tu partida. El navegador podría borrarla: guárdala en un archivo.',a:'export',btn:'Hacer copia'});
 banTxt().forEach(function(t){p.push({k:'bad',t:t});});
 if(S.injured>0)p.push(S.injDec?{k:'bad',t:'Estás lesionado: '+S.injured+' semana(s) de baja'+(S.injDec==='toc'?' (juegas tocado).':'.')}:{k:'bad',t:'Estás lesionado: '+S.injured+' semana(s) de baja. Decide si jugar tocado o parar.',go:'match',btn:'Decidir'});
 else if(S.energy<35)p.push({k:'bad',t:'Energía baja ('+Math.round(S.energy)+' %): rindes menos y te puedes lesionar.'});
 if(S.moral<35)p.push({k:'bad',t:'Moral baja ('+S.moral+'). Un buen partido o una rueda de prensa positiva ayudan.'});
 return p;
}
function unreadN(){return Math.max(0,(S.logN||0)-(S.logSeen||0));}
function homeBadge(){return pendingItems().filter(function(x){return x.go;}).length+unreadN();}

function formChips(){
 var f=S.form||[];if(!f.length)return '<span class="small mut">Sin partidos todavía.</span>';
 return f.map(function(r){var c=r>=7.5?'f-top':r>=6.5?'f-good':r>=5.5?'f-mid':'f-bad';return '<span class="fchip '+c+'" title="Nota '+ds(r)+'">'+ds(r)+'</span>';}).join('');
}
function radarSVG(size){
 size=size||188;
 var cats=S.pos==='POR'?[['men','Mental'],['fis','Físico'],['def','Portería'],['med','Distrib.'],['ata','Ataque']]:
  [['men','Mental'],['fis','Físico'],['def','Defensa'],['med','Medioc.'],['ata','Ataque']];
 var vals=cats.map(function(c){return clamp(Math.round(catAvg(c[0])||0),0,99);});
 var cx=105,cy=96,R=58,n=5,pts=[],rings='';
 [0.33,0.66,1].forEach(function(f){
  var rp=[];for(var i=0;i<n;i++){var a=-Math.PI/2+i*Math.PI*2/n;rp.push((cx+Math.cos(a)*R*f).toFixed(1)+','+(cy+Math.sin(a)*R*f).toFixed(1));}
  rings+='<polygon points="'+rp.join(' ')+'" fill="none" stroke="rgba(148,163,184,.22)" stroke-width="1"/>';
 });
 var axes='',lbls='',dots='';
 for(var i=0;i<n;i++){
  var a=-Math.PI/2+i*Math.PI*2/n,ax=cx+Math.cos(a)*R,ay=cy+Math.sin(a)*R;
  var vf=Math.max(0.12,vals[i]/99),vx=cx+Math.cos(a)*R*vf,vy=cy+Math.sin(a)*R*vf;
  pts.push(vx.toFixed(1)+','+vy.toFixed(1));
  axes+='<line x1="'+cx+'" y1="'+cy+'" x2="'+ax.toFixed(1)+'" y2="'+ay.toFixed(1)+'" stroke="rgba(148,163,184,.18)" stroke-width="1"/>';
  dots+='<circle cx="'+vx.toFixed(1)+'" cy="'+vy.toFixed(1)+'" r="3.2" fill="#f5c542" stroke="#0a101d" stroke-width="1.2"/>';
  var lx=cx+Math.cos(a)*(R+24),ly=cy+Math.sin(a)*(R+19);
  lbls+='<text x="'+lx.toFixed(1)+'" y="'+(ly-2).toFixed(1)+'" text-anchor="middle" font-size="10.5" font-weight="700" fill="#cbd5e1">'+cats[i][1]+'</text>'+
   '<text x="'+lx.toFixed(1)+'" y="'+(ly+10).toFixed(1)+'" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-size="13" font-weight="800" fill="#f5c542">'+vals[i]+'</text>';
 }
 return '<svg class="radar-svg" viewBox="0 0 210 192" width="'+size+'" height="'+Math.round(size*0.91)+'" role="img" aria-label="Radar de habilidades">'+
  rings+axes+
  '<polygon points="'+pts.join(' ')+'" fill="rgba(43,212,125,.24)" stroke="#2bd47d" stroke-width="2.2" stroke-linejoin="round"/>'+
  dots+lbls+'</svg>';
}
function viewHome(){
 var me=S.pl[S.me],c=myClub(),kit=clubColors(c),lg=lgOf(c.id),tb=table(lg),pos=tb.indexOf(c)+1,en=Math.round(S.energy),un=unreadN(),ov=overall();
 var cardTier=ov>=85?'pro-eli':ov>=75?'pro-gold':ov>=65?'pro-sil':'pro-bas';
 var h='<div class="card wide herocard club-hero"><div class="hero-pro">'+
  '<div class="fcard '+cardTier+'">'+
   '<div class="fcard-top"><div class="fcard-ovr"><b class="num">'+Math.round(ov)+'</b><span>'+S.pos+'</span></div><div class="fcard-cr">'+crestSVG(c,30)+'</div></div>'+
   '<div class="fcard-fig">'+portraitSVG(S.look,kit,108,'Retrato de '+S.name)+'</div>'+
   '<div class="fcard-nm">'+esc(S.name)+'</div>'+
  '</div>'+
  '<div class="hinfo">'+
   '<div class="rowb" style="flex-wrap:wrap"><b class="hname">'+esc(S.name)+'</b><span class="gpill g-eli">★ '+ds(ov)+' OVR</span></div>'+
   '<span class="mut">'+POS[S.pos]+' · '+S.age+' años · '+natName(me.nat)+'</span>'+
   '<span class="hclub">'+crestSVG(c,22)+esc(c.n)+' <span class="mut small">· '+esc(lg.n)+', '+pos+'º</span></span>'+
   '<div class="hstats"><div><b class="good num">'+fmv(mv(me))+'</b><span>Valor</span></div><div><b class="num">'+Math.round(starterP(c)*100)+'%</b><span>Titular</span></div><div><b class="num">'+S.ss.g+' / '+S.ss.a+'</b><span>G / A temp.</span></div></div>'+
   '<div class="hform"><span class="small mut">Forma</span>'+formChips()+'</div>'+
   '<div class="hbars-in"><div class="rowb small"><span>Energía</span><span class="num">'+en+'%</span></div><div class="bar big en '+(en<30?'low':'')+'"><i style="width:'+en+'%"></i></div>'+
   '<div class="rowb small" style="margin-top:6px"><span>Moral</span><span class="num">'+S.moral+'</span></div><div class="bar big '+(S.moral<35?'low':'en')+'"><i style="width:'+S.moral+'%"></i></div></div>'+
  '</div>'+
  '<div class="hradar"><div class="small mut" style="text-align:center;margin-bottom:2px">Perfil técnico</div>'+radarSVG(186)+'</div>'+
  '</div></div>';
 h+=tutCard();
 /* próximo partido */
 h+='<div class="card"><h3>Próximo partido</h3>'+nextInfo()+(S.match||S.press?'<button class="go block" data-a="go" data-id="match" style="margin-top:10px">Ir al partido</button>':
  '<div class="btns" style="margin-top:10px"><button class="go" data-a="play" data-n="1">Jugar siguiente</button><button class="go alt" data-a="go" data-id="match">Ver partido</button></div>')+'</div>';
 h+=gateCard()+rivalCard()+newsCard();
 /* pendiente */
 var P=pendingItems();
 h+='<div class="card"><h3>Pendiente</h3>'+(P.length?P.map(function(x){return '<div class="item"><div><p style="margin:0;color:var(--'+(x.k==='bad'?'bad':x.k==='hl'?'gold':'txt')+')">'+x.t+'</p></div>'+(x.go?'<button class="go alt" data-a="go" data-id="'+x.go+'"'+(x.sub?' data-k="'+x.sub+'"':'')+'>'+x.btn+'</button>':x.a?'<button class="go alt" data-a="'+x.a+'">'+x.btn+'</button>':'<span></span>')+'</div>';}).join(''):'<p class="small mut">Todo al día.</p>')+'</div>';
 /* novedades */
 h+='<div class="card"><div class="rowb"><h3 style="margin:0">Novedades'+(un?' <span class="badge">'+un+' nuevas</span>':'')+'</h3>'+(un?'<button class="chip" data-a="seen">Marcar leídas</button>':'')+'</div>';
 S.log.slice(0,30).forEach(function(l,i){h+='<div class="ev'+(i<un?' new':'')+(i>7?' mas" hidden>':'">')+'<b style="min-width:74px;font-size:13px">'+l.t+'</b><span>'+esc(l.m)+'</span></div>';});
 h+='<button class="lnk small" data-a="go" data-id="career" data-k="hist" style="margin-top:8px">Ver todas en Trayectoria</button></div>';
 /* liga */
 /* los cinco primeros y tu club; el resto de filas salen si sobra sitio (js/altura.js) */
 h+='<div class="card"><h3>'+esc(lg.n)+'</h3><div class="tw" tabindex="0"><table><tr><th>#</th><th>Club</th><th>PJ</th><th>Pts</th></tr>'+tb.map(function(x,j){var i=j+1;return '<tr class="'+(x===c?'mine">':i>5?'mas" hidden>':'">')+'<td class="num">'+i+'</td><td>'+clubLink(x)+'</td><td class="num">'+x.pj+'</td><td class="num">'+x.pts+'</td></tr>';}).join('')+'</table></div>'+
  '<button class="lnk small" data-a="go" data-id="career" data-k="comp" style="margin-top:8px">Ver clasificación completa</button></div>';
 return h;
}
