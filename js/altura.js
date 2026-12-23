/* Estrella del Balón · Aprovechar el alto de la pantalla.
   Las secciones se maquetan en columnas y cada tarjeta mide lo que su contenido, así que quedaba hueco por debajo.
   Después de cada pintado:
   1) se reparten las tarjetas para que las columnas queden lo más parejas posible, sin cambiar el orden ni dejar
      columnas vacías (y con una columna menos si así sobra bastante menos hueco sin alargar la página);
   2) si a una columna le sobra sitio, sus listas enseñan más filas: las marcadas con class="mas" hidden;
   3) la última tarjeta de cada columna se alarga hasta el final de la columna más larga o, si la sección es corta,
      hasta el final de la pantalla. Las demás no cambian: los botones siguen junto a su texto.
   El menú, la creación y el partido lo hacen solo con CSS (final de css/estilo.css). */

/* reparte alturas en k columnas sin cambiar el orden: devuelve dónde empieza cada una.
   Primero, que la más alta sea lo más baja posible; con ese tope, que las demás queden parecidas. */
function repartirColumnas(hs,gap,k){
 var n=hs.length,sum=[0];hs.forEach(function(h,x){sum.push(sum[x]+h+gap);});
 function dp(coste){
  var best=[],cut=[],c,i,j;
  for(c=0;c<=k;c++){best.push([]);cut.push([]);for(i=0;i<=n;i++){best[c].push(Infinity);cut[c].push(c?c-1:0);}}
  best[0][0]=0;
  for(c=1;c<=k;c++)for(i=c;i<=n;i++)for(j=c-1;j<i;j++){var v=coste(best[c-1][j],sum[i]-sum[j]);if(v<best[c][i]){best[c][i]=v;cut[c][i]=j;}}
  return {v:best[k][n],cut:cut};
 }
 var tope=dp(Math.max).v,r=dp(function(a,h){return h>tope?Infinity:a+h*h;}),st=[];
 for(var c=k,i=n;c>0;c--){i=r.cut[c][i];st.unshift(i);}
 return st;
}
/* enseña las filas de reserva de una tarjeta mientras quepan en el hueco; devuelve lo que ha crecido */
function masFilas(card,hueco){
 var f=Array.prototype.slice.call(card.querySelectorAll('.mas')),h0=card.offsetHeight;if(!f.length)return 0;
 f.forEach(function(x){x.hidden=false;});
 while(f.length&&card.offsetHeight-h0>hueco)f.pop().hidden=true;
 return card.offsetHeight-h0;
}
function ajustarAlto(){
 if(typeof matchMedia!=='function'||!matchMedia('all').matches)return; /* pruebas en Node: sin pantalla */
 var view=$('#view'),page=view&&view.querySelector('.page');if(!page)return;
 var top0=view.scrollTop,els=Array.prototype.filter.call(page.children,function(e){return e.offsetHeight>0;});
 page.style.columnCount='';
 Array.prototype.forEach.call(page.querySelectorAll('.mas'),function(x){x.hidden=true;});
 els.forEach(function(e){e.style.minHeight=e.style.breakBefore='';});
 var cs=getComputedStyle(page),multi=cs.columnCount!=='auto',maxCols=multi?+cs.columnCount:1;
 /* tramos: lo que hay entre dos elementos a todo lo ancho */
 var segs=[],cur=null;
 els.forEach(function(e){
  if(multi&&getComputedStyle(e).columnSpan==='all'){segs.push([e]);cur=null;return;}
  if(!cur)segs.push(cur=[]);cur.push(e);});
 if(!segs.length)return;
 var gap=multi?parseFloat(getComputedStyle(els[els.length-1]).marginBottom)||0:parseFloat(cs.rowGap)||0;
 var fondo=(parseFloat(cs.paddingBottom)||0)+(multi?gap:0),y0=view.getBoundingClientRect().top;
 function plan(cols){
  if(multi)page.style.columnCount=cols;
  els.forEach(function(e){e.style.breakBefore='';});
  var hueco=0,total=0,p=segs.map(function(seg){
   var hs=seg.map(function(e){return e.offsetHeight;}),k=Math.min(cols,seg.length),st=repartirColumnas(hs,gap,k);
   st.forEach(function(x,c){if(c)seg[x].style.breakBefore='column';});
   var tot=st.map(function(x,c){var end=c+1<k?st[c+1]:seg.length,t=-gap;for(var i=x;i<end;i++)t+=hs[i]+gap;return t;});
   return {seg:seg,st:st,k:k,tot:tot,goal:Math.max.apply(null,tot)};});
  /* el último tramo llega, como poco, hasta el final de la pantalla */
  var u=p[p.length-1];u.goal=Math.max(u.goal,Math.floor(view.clientHeight-fondo-(u.seg[0].getBoundingClientRect().top-y0+view.scrollTop)));
  p.forEach(function(s){if(s.seg.length<2&&s!==u)return;total+=s.goal*cols;hueco+=s.goal*cols;s.tot.forEach(function(t){hueco-=t;});});
  return {p:p,hueco:total?hueco/total:0,alto:p.reduce(function(a,s){return a+s.goal;},0)};
 }
 var cols=Math.min(maxCols,Math.max.apply(null,segs.map(function(s){return s.length;}))),r=plan(cols);
 if(cols>2){var r2=plan(cols-1);if(r2.hueco<r.hueco-0.1&&r2.alto<=r.alto*1.02)r=r2;else r=plan(cols);}
 r.p.forEach(function(s){
  s.st.forEach(function(x,c){
   var end=c+1<s.k?s.st[c+1]:s.seg.length,extra=s.goal-s.tot[c],last=s.seg[end-1];
   for(var i=x;i<end&&extra>1;i++)extra-=masFilas(s.seg[i],extra);
   if(extra>1&&last.classList.contains('card'))last.style.minHeight=last.offsetHeight+Math.floor(extra)+'px';
  });
 });
 view.scrollTop=top0;
}
var altoT=0;
function altoLuego(){if(typeof requestAnimationFrame!=='function')return;cancelAnimationFrame(altoT);altoT=requestAnimationFrame(ajustarAlto);}
if(typeof window!=='undefined'&&window.addEventListener){
 window.addEventListener('resize',altoLuego);
 if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',altoLuego);
}
