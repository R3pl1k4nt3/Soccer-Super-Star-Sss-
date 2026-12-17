/* Estrella del Balón · retrato y cuerpo entero semirrealistas en SVG.
   Iluminación de estudio nocturno (luz clave superior izquierda, sombra cálida y luz de recorte azul),
   anatomía facial detallada, pelo con brillos por mechones, equipación con rayas, pliegues, escudo del club,
   botas deportivas con tacos y guantes si eres portero. */
var AVN=0;
function lighten(hex,f){
 if(!hex||hex.charAt(0)!=='#')return '#ffffff';
 if(hex.length===4)hex='#'+hex[1]+hex[1]+hex[2]+hex[2]+hex[3]+hex[3];
 var n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;
 r=Math.round(r+(255-r)*f);g=Math.round(g+(255-g)*f);b=Math.round(b+(255-b)*f);
 return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}
function lipColor(sk){
 if(!sk||sk.charAt(0)!=='#')return '#b96c62';
 if(sk.length===4)sk='#'+sk[1]+sk[1]+sk[2]+sk[2]+sk[3]+sk[3];
 var n=parseInt(sk.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;
 return '#'+((1<<24)+(Math.round(clamp(r*0.84+24,0,255))<<16)+(Math.round(g*0.62)<<8)+Math.round(b*0.62)).toString(16).slice(1);
}

function headParts(L,uid){
 var sk=L.skin||'#e9b896',hc=L.hairc||'#4a2e1c';
 var W=L.face==='re'?36:L.face==='al'?30.5:L.face==='cu'?35:32.5;
 var chin=L.face==='re'?131:L.face==='al'?141:135,top=46,cx=100;
 var g='sk'+uid,gn='nk'+uid,gh='hc'+uid,gl='ir'+uid,rim='rm'+uid,ink='rgba(20,30,52,.78)';
 var defs=
  '<radialGradient id="'+g+'" cx="36%" cy="32%" r="74%">'+
   '<stop offset="0" stop-color="'+lighten(sk,0.16)+'"/>'+
   '<stop offset=".48" stop-color="'+sk+'"/>'+
   '<stop offset=".85" stop-color="'+shade(sk,0.82)+'"/>'+
   '<stop offset="1" stop-color="'+shade(sk,0.68)+'"/>'+
  '</radialGradient>'+
  '<linearGradient id="'+gn+'" x1="0" y1="0" x2="1" y2="0">'+
   '<stop offset="0" stop-color="'+shade(sk,0.72)+'"/>'+
   '<stop offset=".35" stop-color="'+shade(sk,0.92)+'"/>'+
   '<stop offset=".68" stop-color="'+shade(sk,0.86)+'"/>'+
   '<stop offset="1" stop-color="'+shade(sk,0.66)+'"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+gh+'" x1="0.15" y1="0" x2="0.85" y2="1">'+
   '<stop offset="0" stop-color="'+lighten(hc,0.28)+'"/>'+
   '<stop offset=".42" stop-color="'+hc+'"/>'+
   '<stop offset="1" stop-color="'+shade(hc,0.58)+'"/>'+
  '</linearGradient>'+
  '<radialGradient id="'+gl+'" cx="45%" cy="40%" r="60%">'+
   '<stop offset="0" stop-color="'+lighten(L.eyec||'#4a2c17',0.32)+'"/>'+
   '<stop offset=".65" stop-color="'+(L.eyec||'#4a2c17')+'"/>'+
   '<stop offset="1" stop-color="'+shade(L.eyec||'#4a2c17',0.42)+'"/>'+
  '</radialGradient>'+
  '<linearGradient id="'+rim+'" x1="0" y1="0" x2="1" y2="0">'+
   '<stop offset="0" stop-color="#8ec5ff" stop-opacity=".22"/>'+
   '<stop offset=".25" stop-color="#8ec5ff" stop-opacity="0"/>'+
   '<stop offset=".78" stop-color="#fff4d6" stop-opacity="0"/>'+
   '<stop offset="1" stop-color="#fff4d6" stop-opacity=".2"/>'+
  '</linearGradient>';

 var H='url(#'+gh+')',back='',front='',head='';
 /* cuello atlético con sombra de mandíbula y músculos esternocleidomastoideos */
 back+='<path d="M82 114 L80 156 Q100 172 120 156 L118 114 Z" fill="url(#'+gn+')"/>';
 back+='<path d="M82 122 Q100 144 118 122 L118 134 Q100 154 82 134 Z" fill="'+shade(sk,0.56)+'" opacity=".48"/>';
 back+='<path d="M88 138 Q94 150 96 160 M112 138 Q106 150 104 160" stroke="'+shade(sk,0.68)+'" stroke-width="1.6" fill="none" opacity=".45" stroke-linecap="round"/>';
 if(L.tat&&L.tat.indexOf('cu')>=0)back+='<path d="M87 145 q6 -5 13 0 q7 5 13 0 M95 151 l5 -3 5 3" stroke="'+ink+'" stroke-width="2.1" fill="none" opacity=".82"/>';

 /* pelo trasero (para peinados largos) */
 var hs=L.hair||'co';
 if(hs==='me')back+='<path d="M'+(cx-W-7)+' 68 C'+(cx-W-14)+' 116 '+(cx-W-10)+' 154 '+(cx-W+2)+' 170 L'+(cx+W-2)+' 170 C'+(cx+W+10)+' 154 '+(cx+W+14)+' 116 '+(cx+W+7)+' 68 Z" fill="'+H+'"/><path d="M'+(cx-W-6)+' 95 C'+(cx-W-8)+' 130 '+(cx-W-5)+' 152 '+(cx-W+2)+' 165 M'+(cx+W+6)+' 95 C'+(cx+W+8)+' 130 '+(cx+W+5)+' 152 '+(cx+W-2)+' 165" stroke="'+lighten(hc,0.22)+'" stroke-width="2" fill="none" opacity=".35"/>';
 if(hs==='af')back+='<ellipse cx="100" cy="72" rx="'+(W+24)+'" ry="48" fill="'+H+'"/><ellipse cx="92" cy="56" rx="'+(W+12)+'" ry="22" fill="'+lighten(hc,0.2)+'" opacity=".22"/>';
 if(hs==='rs')[-(W+7),-(W+1),-(W-5),W-5,W+1,W+7].forEach(function(d,i){
  back+='<path d="M'+(cx+d)+' 64 C'+(cx+d*1.09)+' 108 '+(cx+d*1.03)+' 138 '+(cx+d*0.95+(i%2?3:-3))+' 168" stroke="'+shade(hc,0.85)+'" stroke-width="8" stroke-linecap="round" fill="none"/>'+
   '<path d="M'+(cx+d)+' 66 C'+(cx+d*1.08)+' 108 '+(cx+d*1.02)+' 138 '+(cx+d*0.95+(i%2?3:-3))+' 166" stroke="'+lighten(hc,0.24)+'" stroke-width="1.6" stroke-dasharray="3 5" fill="none" opacity=".7"/>';
 });
 if(hs==='mo')back+='<circle cx="100" cy="35" r="14" fill="'+H+'"/><path d="M90 32 q10 -7 20 0" stroke="'+lighten(hc,0.34)+'" stroke-width="1.8" fill="none" opacity=".65"/>';
 if(hs==='co2')back+='<path d="M'+(cx+W-3)+' 74 C'+(cx+W+18)+' 84 '+(cx+W+16)+' 122 '+(cx+W+4)+' 142" stroke="'+hc+'" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M'+(cx+W+4)+' 84 C'+(cx+W+14)+' 98 '+(cx+W+12)+' 122 '+(cx+W+5)+' 136" stroke="'+lighten(hc,0.25)+'" stroke-width="2" fill="none" opacity=".45"/>';
 if(hs==='ri')for(var i=0;i<13;i++){var a=Math.PI*(0.98+i*0.088);back+='<circle cx="'+(cx+Math.cos(a)*(W+4))+'" cy="'+(78+Math.sin(a)*40)+'" r="9.5" fill="'+H+'"/>';}

 /* orejas anatómicas */
 [-1,1].forEach(function(s){
  var ex=cx+s*(W+0.5);
  head+='<path d="M'+(ex-s*2)+' 84 C'+(ex+s*9)+' 82 '+(ex+s*9)+' 106 '+(ex+s*2)+' 110 C'+(ex-s*1)+' 111 '+(ex-s*3)+' 106 '+(ex-s*2)+' 102 Z" fill="'+shade(sk,0.88)+'"/>'+
   '<path d="M'+(ex+s*1.5)+' 89 C'+(ex+s*6)+' 91 '+(ex+s*5)+' 103 '+(ex+s*1)+' 105" stroke="'+shade(sk,0.62)+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+
   '<path d="M'+(ex+s*0.5)+' 95 q'+(s*2.5)+' 2 '+(s*0.5)+' 6" stroke="'+shade(sk,0.58)+'" stroke-width="1.3" fill="none"/>';
 });

 /* contorno facial con pómulos y mandíbula esculpida */
 var jaw=L.face==='cu'?[cx+W,115,cx+W*0.82,chin-1]:L.face==='re'?[cx+W+1,111,cx+W*0.64,chin]:[cx+W-0.5,111,cx+W*0.54,chin-2];
 var face='M'+(cx-W)+' 86 C'+(cx-W)+' 56 '+(cx-W*0.62)+' '+top+' '+cx+' '+top+' C'+(cx+W*0.62)+' '+top+' '+(cx+W)+' 56 '+(cx+W)+' 86 C'+jaw[0]+' '+jaw[1]+' '+jaw[2]+' '+jaw[3]+' '+cx+' '+chin+' C'+(2*cx-jaw[2])+' '+jaw[3]+' '+(2*cx-jaw[0])+' '+jaw[1]+' '+(cx-W)+' 86 Z';
 head+='<path d="'+face+'" fill="url(#'+g+')"/>';
 head+='<path d="'+face+'" fill="url(#'+rim+')"/>';
 /* planos de pómulos, sienes y barbilla */
 head+='<ellipse cx="'+(cx-W*0.48)+'" cy="102" rx="9" ry="5.5" fill="'+lighten(sk,0.18)+'" opacity=".26"/>'+
  '<ellipse cx="'+(cx+W*0.48)+'" cy="102" rx="9" ry="5.5" fill="'+lighten(sk,0.12)+'" opacity=".16"/>'+
  '<ellipse cx="'+(cx-W*0.52)+'" cy="108" rx="8" ry="4" fill="#d86878" opacity=".09"/>'+
  '<ellipse cx="'+(cx+W*0.52)+'" cy="108" rx="8" ry="4" fill="#d86878" opacity=".09"/>'+
  '<path d="M'+(cx-W*0.82)+' 112 Q'+(cx-W*0.5)+' '+(chin-5)+' '+cx+' '+(chin-1)+' Q'+(cx+W*0.5)+' '+(chin-5)+' '+(cx+W*0.82)+' 112" fill="none" stroke="'+shade(sk,0.62)+'" stroke-width="1.2" opacity=".32"/>'+
  '<ellipse cx="100" cy="'+(chin-6)+'" rx="6" ry="3.2" fill="'+lighten(sk,0.16)+'" opacity=".25"/>';
 /* sombra sutil bajo las cejas (cuenca ocular) */
 head+='<path d="M'+(cx-25)+' 86 Q'+(cx-14)+' 80 '+(cx-4)+' 88 Q'+(cx-14)+' 95 '+(cx-25)+' 86 Z M'+(cx+4)+' 88 Q'+(cx+14)+' 80 '+(cx+25)+' 86 Q'+(cx+14)+' 95 '+(cx+4)+' 88 Z" fill="'+shade(sk,0.68)+'" opacity=".22"/>';

 /* barba integrada en la mandíbula */
 if(L.beard==='ct'||L.beard==='po'){
  var full=L.beard==='po',bo=full?0.92:0.42;
  head+='<path d="M'+(cx-W+0.5)+' 94 C'+(cx-W+1.5)+' 118 '+(cx-W*0.55)+' '+(chin+(full?7:1.5))+' '+cx+' '+(chin+(full?8.5:2))+' C'+(cx+W*0.55)+' '+(chin+(full?7:1.5))+' '+(cx+W-1.5)+' 118 '+(cx+W-0.5)+' 94 C'+(cx+W-5)+' 109 '+(cx+13)+' 113 '+cx+' 114 C'+(cx-13)+' 113 '+(cx-W+5)+' 109 '+(cx-W+0.5)+' 94 Z" fill="'+H+'" opacity="'+bo+'"/>';
  if(full)head+='<path d="M'+(cx-18)+' '+(chin-2)+' Q100 '+(chin+6)+' '+(cx+18)+' '+(chin-2)+'" stroke="'+lighten(hc,0.22)+'" stroke-width="1.8" fill="none" opacity=".35"/>';
 }

 /* ojos semirrealistas con iris degradado, anillo limbal y brillos */
 var eo=L.eyes||'no',up=eo==='gr'?6.8:eo==='ra'?3.5:eo==='en'?4.4:5.4,dn=eo==='gr'?5.2:eo==='ra'?2.9:4.0,ir=eo==='gr'?4.3:eo==='ra'?3.2:3.7,ey=92;
 [-1,1].forEach(function(s,idx){
  var ex=cx+s*14.5,cid='ec'+uid+'_'+idx;
  var eyePath='M'+(ex-9.2)+' '+ey+' Q'+ex+' '+(ey-up)+' '+(ex+9.2)+' '+ey+' Q'+ex+' '+(ey+dn)+' '+(ex-9.2)+' '+ey+' Z';
  defs+='<clipPath id="'+cid+'"><path d="'+eyePath+'"/></clipPath>';
  head+='<path d="'+eyePath+'" fill="#f4f6fa"/>'+
   '<g clip-path="url(#'+cid+')">'+
    '<circle cx="'+(ex+s*0.4)+'" cy="'+(ey+0.2)+'" r="'+ir+'" fill="url(#'+gl+')" stroke="'+shade(L.eyec||'#4a2c17',0.35)+'" stroke-width=".7"/>'+
    '<circle cx="'+(ex+s*0.4)+'" cy="'+(ey+0.2)+'" r="'+(ir*0.46)+'" fill="#0b0e14"/>'+
    '<rect x="'+(ex-10)+'" y="'+(ey-up-1)+'" width="20" height="'+(up*0.62)+'" fill="#0c1322" opacity=".2"/>'+
    '<circle cx="'+(ex+s*0.4-1.3)+'" cy="'+(ey-1.2)+'" r="1.15" fill="#fff" opacity=".95"/>'+
    '<circle cx="'+(ex+s*0.4+1.4)+'" cy="'+(ey+1.1)+'" r=".55" fill="#fff" opacity=".55"/>'+
   '</g>'+
   '<path d="M'+(ex-9.6)+' '+(ey+0.3)+' Q'+ex+' '+(ey-up-0.9)+' '+(ex+9.6)+' '+(ey+0.3)+'" stroke="#1d1410" stroke-width="'+(eo==='en'?2.4:1.9)+'" fill="none" stroke-linecap="round"/>'+
   '<path d="M'+(ex-8)+' '+(ey-up-2.2)+' Q'+ex+' '+(ey-up-4.2)+' '+(ex+8)+' '+(ey-up-2.0)+'" stroke="'+shade(sk,0.62)+'" stroke-width="1.1" fill="none" opacity=".55" stroke-linecap="round"/>'+
   '<path d="M'+(ex-7.5)+' '+(ey+dn+1.2)+' Q'+ex+' '+(ey+dn+2.8)+' '+(ex+7.5)+' '+(ey+dn+1)+'" stroke="'+shade(sk,0.68)+'" stroke-width="1.1" fill="none" opacity=".52"/>';
  if(eo==='en')head+='<path d="M'+(ex-9.2)+' '+(ey-1.2)+' Q'+ex+' '+(ey-up+1.6)+' '+(ex+9.2)+' '+(ey-1.2)+' Q'+ex+' '+(ey-up-2.2)+' '+(ex-9.2)+' '+(ey-1.2)+' Z" fill="'+shade(sk,0.88)+'"/>';
  /* cejas esculpidas con dirección natural */
  var th=L.brow==='gr'?3.8:L.brow==='ar'?2.5:1.9,by=ey-(L.brow==='ar'?11.8:10.2),arch=L.brow==='ar'?5.6:2.6;
  var x1=ex-s*11.5,x2=ex+s*10.5;
  head+='<path d="M'+x1+' '+(by+2.4)+' Q'+ex+' '+(by-arch)+' '+x2+' '+(by+1.2)+' Q'+ex+' '+(by-arch+th)+' '+x1+' '+(by+2.2+th)+' Z" fill="'+shade(hc,0.86)+'"/>';
 });

 /* nariz esculpida (puente con luz + sombra lateral + aletas y fosas) */
 head+='<path d="M101.5 91 C102.5 98 103.5 103 105.5 107 C103.5 109.5 101 110 100 109.8 C101 105 101.2 98 101.5 91 Z" fill="'+shade(sk,0.68)+'" opacity=".34"/>'+
  '<path d="M98.8 92 C98.5 98 98.4 103 98.9 106.5" stroke="'+lighten(sk,0.22)+'" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".52"/>'+
  '<path d="M94.2 108.2 Q100 112.8 105.8 108.2" stroke="'+shade(sk,0.6)+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+
  '<ellipse cx="96.5" cy="109.2" rx="1.8" ry="1.0" fill="'+shade(sk,0.45)+'" opacity=".75"/>'+
  '<ellipse cx="103.5" cy="109.2" rx="1.8" ry="1.0" fill="'+shade(sk,0.45)+'" opacity=".75"/>'+
  '<path d="M98.5 112.5 L98.5 117 M101.5 112.5 L101.5 117" stroke="'+shade(sk,0.72)+'" stroke-width=".9" opacity=".28"/>';

 /* bigote, boca y perilla */
 if(L.beard==='bi'||L.beard==='po')head+='<path d="M87.5 117.5 Q94 112 100 114.2 Q106 112 112.5 117.5 Q106 116.5 100 117.8 Q94 116.5 87.5 117.5 Z" fill="'+H+'"/>';
 var lc=lipColor(sk);
 head+='<path d="M89.5 120.2 Q95 117.2 100 118.8 Q105 117.2 110.5 120.2 Q100 121.6 89.5 120.2 Z" fill="'+shade(lc,0.82)+'"/>'+
  '<path d="M90.5 120.5 Q100 127.8 109.5 120.5 Q100 122.4 90.5 120.5 Z" fill="'+lc+'"/>'+
  '<path d="M96 122.8 Q100 124.2 104 122.8" stroke="'+lighten(lc,0.35)+'" stroke-width="1.3" fill="none" opacity=".55" stroke-linecap="round"/>'+
  '<path d="M89 120.2 Q100 122.2 111 120.1" stroke="'+shade(lc,0.48)+'" stroke-width="1.2" fill="none" stroke-linecap="round"/>'+
  '<path d="M94.5 127.5 Q100 129.4 105.5 127.5" stroke="'+shade(sk,0.62)+'" stroke-width="1.3" fill="none" opacity=".4" stroke-linecap="round"/>';
 if(L.beard==='pe')head+='<path d="M92.5 126 Q100 124 107.5 126 Q106.5 137 100 139 Q93.5 137 92.5 126 Z" fill="'+H+'"/>';
 if(L.beard==='ct')head+='<path d="M92.5 126 Q100 124 107.5 126 Q104.5 133 100 134 Q95.5 133 92.5 126 Z" fill="'+H+'" opacity=".48"/>';

 /* pelo delantero con volumen y mechones */
 var hl='<path d="M'+(cx-W*0.58)+' '+(top+3)+' Q'+(cx-4)+' '+(top-4)+' '+(cx+W*0.42)+' '+(top+4)+'" stroke="'+lighten(hc,0.42)+'" stroke-width="2.2" fill="none" opacity=".5" stroke-linecap="round"/>'+
  '<path d="M'+(cx-W*0.3)+' '+(top+9)+' Q'+(cx+4)+' '+(top+3)+' '+(cx+W*0.52)+' '+(top+12)+'" stroke="'+lighten(hc,0.32)+'" stroke-width="1.4" fill="none" opacity=".35" stroke-linecap="round"/>';
 var cap=function(fr,yb){
  return '<path d="M'+(cx-W-1.5)+' '+(yb||85)+' C'+(cx-W-3.5)+' 52 '+(cx-W*0.48)+' '+(top-9)+' '+cx+' '+(top-9)+' C'+(cx+W*0.5)+' '+(top-9)+' '+(cx+W+3.5)+' 52 '+(cx+W+1.5)+' '+(yb||85)+' C'+(cx+W-2)+' 71 '+(cx+W*0.62)+' '+fr+' '+(cx+W*0.18)+' '+(fr+1)+' C'+(cx-4)+' '+(fr-4.5)+' '+(cx-W*0.5)+' '+(fr+3)+' '+(cx-W+2)+' 73 Z" fill="'+H+'"/>'+
   '<path d="M'+(cx-W+2)+' 74 C'+(cx-W*0.4)+' '+(fr+4)+' '+(cx+W*0.4)+' '+(fr+3)+' '+(cx+W-2)+' 73" stroke="'+shade(sk,0.55)+'" stroke-width="2.2" fill="none" opacity=".22"/>';
 };
 if(hs==='co')front+=cap(61)+hl;
 else if(hs==='de')front+=cap(59,72)+'<path d="M'+(cx-W-1)+' 73 L'+(cx-W)+' 90 M'+(cx+W+1)+' 73 L'+(cx+W)+' 90" stroke="'+hc+'" stroke-width="3.2" opacity=".34"/>'+hl;
 else if(hs==='tu')front+='<path d="M'+(cx-W-1.5)+' 83 C'+(cx-W-3.5)+' 48 '+(cx-18)+' 24 '+(cx+12)+' 24 C'+(cx+W+10)+' 24 '+(cx+W+5)+' 50 '+(cx+W+1.5)+' 83 C'+(cx+W-2)+' 69 '+(cx+W*0.5)+' 57 '+(cx+6)+' 55 C'+(cx-8)+' 55 '+(cx-W*0.6)+' 61 '+(cx-W+2)+' 73 Z" fill="'+H+'"/>'+
  '<path d="M'+(cx-14)+' 33 Q'+(cx+8)+' 22 '+(cx+25)+' 35 M'+(cx-8)+' 42 Q'+(cx+10)+' 34 '+(cx+22)+' 44" stroke="'+lighten(hc,0.42)+'" stroke-width="2" fill="none" opacity=".55" stroke-linecap="round"/>';
 else if(hs==='ra')front+=cap(63,79).replace('fill="'+H+'"','fill="'+hc+'" opacity=".52"');
 else if(hs==='ri'){for(var j=0;j<9;j++){var xx=cx-W+4+j*(2*W-8)/8;front+='<circle cx="'+xx+'" cy="'+(59+Math.abs(j-4)*1.6)+'" r="7.5" fill="'+H+'"/>';}front+=cap(57,77).replace(/fill="url\([^)]*\)"/,'fill="'+hc+'"')+hl;}
 else if(hs==='af')front+='<path d="M'+(cx-W-4)+' 91 C'+(cx-W-15)+' 38 '+(cx+W+15)+' 38 '+(cx+W+4)+' 91 C'+(cx+W)+' 69 '+(cx+W*0.5)+' 61 '+cx+' 62 C'+(cx-W*0.5)+' 61 '+(cx-W)+' 69 '+(cx-W-4)+' 91 Z" fill="'+H+'"/>';
 else if(hs==='me')front+='<path d="M'+(cx+2)+' '+(top-7)+' C'+(cx-W*0.92)+' '+(top-7)+' '+(cx-W-7)+' 68 '+(cx-W-4)+' 109 L'+(cx-W+4)+' 96 C'+(cx-W+4)+' 75 '+(cx-12)+' 61 '+(cx+2)+' 55 Z" fill="'+H+'"/><path d="M'+(cx+2)+' '+(top-7)+' C'+(cx+W*0.92)+' '+(top-7)+' '+(cx+W+7)+' 68 '+(cx+W+4)+' 109 L'+(cx+W-4)+' 96 C'+(cx+W-4)+' 75 '+(cx+14)+' 61 '+(cx+2)+' 55 Z" fill="'+H+'"/>'+hl;
 else if(hs==='co2'||hs==='mo'||hs==='rs')front+=cap(63,79)+'<path d="M'+(cx-W*0.62)+' 57 Q'+cx+' 48 '+(cx+W*0.62)+' 57 M'+(cx-W*0.42)+' 51 Q'+cx+' 45 '+(cx+W*0.42)+' 51" stroke="'+lighten(hc,0.34)+'" stroke-width="1.4" fill="none" opacity=".55"/>';
 if(hs==='ca')front+='<ellipse cx="'+(cx-9)+'" cy="'+(top+10)+'" rx="10" ry="4.5" fill="#fff" opacity=".24"/>';
 if(L.band==='si')front+='<path d="M'+(cx-W-1)+' 71 Q'+cx+' 59 '+(cx+W+1)+' 71 L'+(cx+W+1)+' 78 Q'+cx+' 66 '+(cx-W-1)+' 78 Z" fill="#f2f5fa" stroke="rgba(0,0,0,.28)"/>';

 return {defs:defs,back:back,head:head,front:front};
}

function kitDefs(kit,uid){
 return '<linearGradient id="ko'+uid+'" x1="0.1" y1="0" x2="0.95" y2="1">'+
   '<stop offset="0" stop-color="#ffffff" stop-opacity=".22"/>'+
   '<stop offset=".42" stop-color="#ffffff" stop-opacity="0"/>'+
   '<stop offset=".75" stop-color="#000000" stop-opacity=".08"/>'+
   '<stop offset="1" stop-color="#000000" stop-opacity=".34"/>'+
  '</linearGradient>'+
  '<pattern id="ks'+uid+'" width="20" height="20" patternUnits="userSpaceOnUse">'+
   '<rect width="20" height="20" fill="'+kit.a+'"/>'+
   (kit.st?'<rect width="10" height="20" fill="'+kit.b+'" opacity=".95"/>':'')+
  '</pattern>';
}
function miniChestCrest(x,y,kit){
 return '<g transform="translate('+x+' '+y+')">'+
  '<path d="M0 -8 L7 -8 L7 0 C7 5 3.5 8 0 10 C-3.5 8 -7 5 -7 0 L-7 -8 Z" fill="'+kit.b+'" stroke="#f5c542" stroke-width="1.3"/>'+
  '<path d="M-4 -5 L4 -5 L4 0 C4 3 2 5 0 6.5 C-2 5 -4 3 -4 0 Z" fill="'+kit.a+'"/>'+
  '<circle cx="0" cy="-1" r="1.8" fill="#f5c542"/></g>';
}

/* retrato a medio cuerpo con iluminación de estadio, camiseta detallada y escudo */
function portraitSVG(L,kit,size,label){
 if(typeof gfxOn==='function'&&gfxOn()){var gp=portraitPlus(L||defaultLook('DC'),kit||{a:'#1565c0',b:'#ffffff',st:0},size||160,label);if(gp)return gp;}
 L=L||defaultLook('DC');kit=kit||{a:'#1565c0',b:'#ffffff',st:0};var u=++AVN,P=headParts(L,u),bw=L.build==='de'?0.92:L.build==='fu'?1.08:1;
 var shPath='M'+(100-94*bw)+' 220 C'+(100-90*bw)+' 180 '+(100-64*bw)+' 162 72 156 Q100 174 128 156 C'+(100+64*bw)+' 162 '+(100+90*bw)+' 180 '+(100+94*bw)+' 220 Z';
 var bg='<radialGradient id="pbg'+u+'" cx="50%" cy="28%" r="72%"><stop offset="0" stop-color="#223b66" stop-opacity=".55"/><stop offset="1" stop-color="#0b1324" stop-opacity="0"/></radialGradient>';
 var sh='<rect width="200" height="220" fill="url(#pbg'+u+')"/>'+
  '<path d="'+shPath+'" fill="url(#ks'+u+')"/>'+
  '<path d="'+shPath+'" fill="url(#ko'+u+')"/>'+
  /* cuello elástico bicolor y costuras de hombros */
  '<path d="M72 156 Q100 177 128 156 L122 153 Q100 170 78 153 Z" fill="'+kit.b+'" stroke="rgba(0,0,0,.22)" stroke-width=".8"/>'+
  '<path d="M'+(100-62*bw)+' 176 Q'+(100-56*bw)+' 198 '+(100-58*bw)+' 220 M'+(100+62*bw)+' 176 Q'+(100+56*bw)+' 198 '+(100+58*bw)+' 220" stroke="rgba(0,0,0,.22)" stroke-width="2.2" fill="none"/>'+
  '<path d="M'+(100-46*bw)+' 190 Q'+(100-32*bw)+' 206 '+(100-34*bw)+' 220 M'+(100+46*bw)+' 190 Q'+(100+32*bw)+' 206 '+(100+34*bw)+' 220" stroke="rgba(255,255,255,.12)" stroke-width="2" fill="none"/>'+
  /* franja sutil de hombro */
  '<path d="M'+(100-74*bw)+' 169 L'+(100-50*bw)+' 160 M'+(100+74*bw)+' 169 L'+(100+50*bw)+' 160" stroke="'+kit.b+'" stroke-width="3" stroke-linecap="round" opacity=".82"/>'+
  miniChestCrest(132,193,kit)+
  '<text x="68" y="205" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="22" fill="'+kit.b+'" stroke="rgba(0,0,0,.45)" stroke-width="2" paint-order="stroke">'+(L.num||10)+'</text>';
 var W=size||160;
 return '<svg viewBox="0 0 200 220" width="'+W+'" height="'+Math.round(W*1.1)+'" role="img" aria-label="'+esc(label||'Retrato del jugador')+'"><defs>'+bg+P.defs+kitDefs(kit,u)+'</defs>'+P.back+sh+P.head+P.front+'</svg>';
}

/* solo la cara para miniaturas y barra superior */
function faceSVG(L,kit,size){
 if(typeof gfxOn==='function'&&gfxOn()){var gp=facePlus(L||defaultLook('DC'),kit||{a:'#1565c0',b:'#fff',st:0},size);if(gp)return gp;}
 L=L||defaultLook('DC');var u=++AVN,P=headParts(L,u);kit=kit||{a:'#1565c0',b:'#fff',st:0};
 var sh='<path d="M10 220 C14 180 40 162 72 156 Q100 174 128 156 C160 162 186 180 190 220 Z" fill="url(#ks'+u+')"/><path d="M10 220 C14 180 40 162 72 156 Q100 174 128 156 C160 162 186 180 190 220 Z" fill="url(#ko'+u+')"/><path d="M72 156 Q100 174 128 156 L122 153 Q100 168 78 153 Z" fill="'+kit.b+'"/>';
 return '<svg viewBox="30 22 140 144" width="'+size+'" height="'+size+'" aria-hidden="true"><defs>'+P.defs+kitDefs(kit,u)+'</defs>'+P.back+sh+P.head+P.front+'</svg>';
}

/* cuerpo entero atlético con sombreado muscular, pliegues, escudo, botas con tacos y guantes si es portero */
function bodySVG(L,kit,size){
 if(typeof gfxOn==='function'&&gfxOn()){var gp=bodyPlus(L||defaultLook('DC'),kit||{a:'#1565c0',b:'#ffffff',st:0},size||150);if(gp)return gp;}
 L=L||defaultLook('DC');kit=kit||{a:'#1565c0',b:'#ffffff',st:0};var u=++AVN,P=headParts(L,u);
 var sk=L.skin||'#e9b896',ink='rgba(20,30,52,.78)',bw=L.build==='de'?0.9:L.build==='fu'?1.12:1,sy=clamp((L.alt||180)/180,0.93,1.08);
 var cx=100,sw=44*bw,hip=29*bw,hem=L.shirt==='de'?298:320,sl=L.sleeve==='la',gk=typeof S!=='undefined'&&S&&S.pos==='POR',h='';
 var kf='url(#ks'+u+')',skg='url(#bs'+u+')',shg='url(#sh'+u+')';
 var defs=P.defs+kitDefs(kit,u)+
  '<linearGradient id="bs'+u+'" x1="0" x2="1"><stop offset="0" stop-color="'+shade(sk,0.74)+'"/><stop offset=".38" stop-color="'+lighten(sk,0.1)+'"/><stop offset=".75" stop-color="'+sk+'"/><stop offset="1" stop-color="'+shade(sk,0.7)+'"/></linearGradient>'+
  '<linearGradient id="sh'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+lighten(kit.b,0.08)+'"/><stop offset="1" stop-color="'+shade(kit.b,0.78)+'"/></linearGradient>'+
  '<radialGradient id="gsh'+u+'" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>';

 /* piernas atléticas (cuádriceps, rodillas, gemelos, medias, botas con tacos) */
 var sockTop=L.socks==='al'?404:L.socks==='no'?430:468;
 var bc=typeof bootColor==='function'?bootColor():'#222';
 [-1,1].forEach(function(s){
  var lx=cx+s*16*bw;
  /* pierna con contorno muscular */
  h+='<path d="M'+(lx-12*bw)+' 332 C'+(lx-12*bw)+' 366 '+(lx-10)+' 392 '+(lx-9)+' 414 C'+(lx-11)+' 434 '+(lx-9)+' 462 '+(lx-7)+' 492 L'+(lx+7)+' 492 C'+(lx+9)+' 462 '+(lx+11)+' 434 '+(lx+9)+' 414 C'+(lx+10)+' 392 '+(lx+12*bw)+' 366 '+(lx+12*bw)+' 332 Z" fill="'+skg+'"/>';
  /* definición de rodilla */
  h+='<path d="M'+(lx-5)+' 410 Q'+lx+' 415 '+(lx+5)+' 410" stroke="'+shade(sk,0.62)+'" stroke-width="1.4" fill="none" opacity=".45"/>';
  if(s>0&&L.tat&&L.tat.indexOf('pn')>=0)h+='<path d="M'+(lx-4)+' 378 q8 6 0 14 q-8 6 0 14 M'+(lx+3)+' 384 l2 14" stroke="'+ink+'" stroke-width="2.2" fill="none"/>';
  /* medias con franja y brillo */
  h+='<path d="M'+(lx-10.2)+' '+sockTop+' L'+(lx-7.5)+' 494 L'+(lx+7.5)+' 494 L'+(lx+10.2)+' '+sockTop+' Z" fill="'+kit.a+'" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>';
  h+='<rect x="'+(lx-10)+'" y="'+(sockTop+5)+'" width="20" height="4.5" fill="'+kit.b+'" opacity=".92"/>';
  h+='<rect x="'+(lx-10)+'" y="'+(sockTop+12)+'" width="20" height="2" fill="'+kit.b+'" opacity=".65"/>';
  if(L.socks==='ba')h+='<rect x="'+(lx-10)+' " y="'+(sockTop-26)+'" width="20" height="26" rx="4" fill="#dfe7f2" stroke="rgba(0,0,0,.2)"/>';
  /* bota deportiva moderna con acento y tacos */
  var bx0=lx-10,bx1=lx+s*26;
  h+='<path d="M'+(lx-10)+' 488 L'+(lx+9)+' 488 C'+(lx+s*18)+' 490 '+(lx+s*26)+' 496 '+bx1+' 504 L'+(lx-s*11)+' 506 C'+(lx-s*13)+' 498 '+(lx-10)+' 492 '+bx0+' 488 Z" fill="'+bc+'" stroke="rgba(0,0,0,.5)" stroke-width="1"/>'+
   '<path d="M'+(lx-4)+' 497 Q'+(lx+s*10)+' 494 '+(lx+s*20)+' 501" stroke="'+kit.b+'" stroke-width="2.2" fill="none" opacity=".85" stroke-linecap="round"/>'+
   '<path d="M'+(lx-s*10)+' 507 L'+(lx+s*24)+' 505" stroke="#0c1018" stroke-width="2.8" stroke-linecap="round"/>'+
   '<g fill="#d8e2f0"><circle cx="'+(lx-s*6)+'" cy="508.5" r="1.4"/><circle cx="'+(lx+s*4)+'" cy="508.2" r="1.4"/><circle cx="'+(lx+s*14)+'" cy="507.5" r="1.4"/><circle cx="'+(lx+s*21)+'" cy="506.8" r="1.3"/></g>';
 });

 /* pantalón deportivo con volumen, pliegue central y bandas laterales */
 h+='<path d="M'+(cx-hip-2)+' 296 L'+(cx+hip+2)+' 296 L'+(cx+hip+9)+' 353 L'+(cx+4)+' 358 L'+cx+' 336 L'+(cx-4)+' 358 L'+(cx-hip-9)+' 353 Z" fill="'+shg+'" stroke="rgba(0,0,0,.25)"/>'+
  '<path d="M'+(cx-hip-2)+' 296 L'+(cx-hip-9)+' 353 L'+(cx-hip-4)+' 353 L'+(cx-hip+2)+' 296 Z M'+(cx+hip+2)+' 296 L'+(cx+hip+9)+' 353 L'+(cx+hip+4)+' 353 L'+(cx+hip-2)+' 296 Z" fill="'+kit.a+'" opacity=".88"/>'+
  '<path d="M'+cx+' 312 L'+cx+' 338" stroke="rgba(0,0,0,.22)" stroke-width="1.6"/>';

 /* brazos atléticos + mangas + muñequera o guantes de portero */
 [-1,1].forEach(function(s){
  var sx=cx+s*(sw-6),side=s<0?'i':'d',ex=cx+s*(sw+8),hx=cx+s*(sw+10);
  h+='<path d="M'+sx+' 178 Q'+(cx+s*(sw+11))+' 210 '+ex+' 246 Q'+(cx+s*(sw+12))+' 280 '+hx+' 312" stroke="'+skg+'" stroke-width="'+(16*bw)+'" stroke-linecap="round" fill="none"/>';
  if(!sl){
   if(L.tat&&L.tat.indexOf('b'+side)>=0)h+='<path d="M'+(cx+s*(sw+2))+' 222 q'+(s*8)+' 10 '+(s*4)+' 22 q'+(s*-6)+' 12 '+(s*4)+' 26 q'+(s*8)+' 12 '+(s*2)+' 26" stroke="'+ink+'" stroke-width="3.6" fill="none"/>';
   if(L.tat&&L.tat.indexOf('p'+side)>=0)h+='<path d="M'+(ex+s*1)+' 262 l'+(s*2)+' 30 M'+(ex-s*3)+' 270 q'+(s*5)+' 6 '+(s*1)+' 14" stroke="'+ink+'" stroke-width="3" fill="none"/>';
  }
  /* manga de camiseta con puño */
  h+='<path d="M'+sx+' 176 Q'+(cx+s*(sw+10))+' 206 '+(sl?ex:cx+s*(sw+6))+' '+(sl?246:222)+(sl?' Q'+(cx+s*(sw+12))+' 280 '+hx+' 304':'')+'" stroke="'+kf+'" stroke-width="'+(19.5*bw)+'" stroke-linecap="round" fill="none"/>';
  h+='<path d="M'+sx+' 176 Q'+(cx+s*(sw+10))+' 206 '+(sl?ex:cx+s*(sw+6))+' '+(sl?246:222)+(sl?' Q'+(cx+s*(sw+12))+' 280 '+hx+' 304':'')+'" stroke="url(#ko'+u+')" stroke-width="'+(19.5*bw)+'" stroke-linecap="round" fill="none"/>';
  if(L.wrist==='si'&&s>0)h+='<rect x="'+(hx-9)+'" y="292" width="18" height="9" rx="3" fill="'+kit.b+'" stroke="rgba(0,0,0,.2)"/>';
  if(gk){
   /* guantes de portero acolchados */
   h+='<rect x="'+(hx-10)+'" y="302" width="20" height="26" rx="8" fill="#f5f8fc" stroke="'+kit.a+'" stroke-width="2"/><rect x="'+(hx-9)+'" y="300" width="18" height="6" rx="2" fill="'+kit.a+'"/>';
  }else{
   h+='<ellipse cx="'+hx+'" cy="318" rx="7.5" ry="10" fill="'+sk+'" stroke="'+shade(sk,0.72)+'" stroke-width=".8"/>';
   if(s<0&&L.tat&&L.tat.indexOf('ma')>=0)h+='<path d="M'+(hx-3)+' 316 l6 0 M'+hx+' 313 l0 6" stroke="'+ink+'" stroke-width="2"/>';
  }
 });

 /* torso / camiseta deportiva con volumen, pliegues, cuello, escudo y dorsal */
 var torso='M'+(cx-sw)+' 173 Q'+cx+' 160 '+(cx+sw)+' 173 L'+(cx+sw-4)+' 238 L'+(cx+hip+4)+' '+hem+' Q'+cx+' '+(hem+5)+' '+(cx-hip-4)+' '+hem+' L'+(cx-sw+4)+' 238 Z';
 h+='<path d="'+torso+'" fill="'+kf+'" stroke="rgba(0,0,0,.26)"/>'+
  '<path d="'+torso+'" fill="url(#ko'+u+')"/>'+
  '<path d="M'+(cx-sw+10)+' 198 Q'+(cx-sw+16)+' 248 '+(cx-hip)+' '+(hem-5)+' M'+(cx+sw-10)+' 198 Q'+(cx+sw-16)+' 248 '+(cx+hip)+' '+(hem-5)+'" stroke="rgba(0,0,0,.15)" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
 if(L.shirt==='de')h+='<path d="M'+(cx-hip-4)+' 293 Q'+cx+' 299 '+(cx+hip+4)+' 293 L'+(cx+hip+4)+' 301 Q'+cx+' 305 '+(cx-hip-4)+' 301 Z" fill="'+shade(kit.b,0.78)+'"/>';
 h+='<path d="M85 166 Q100 189 115 166" fill="none" stroke="'+kit.b+'" stroke-width="5.2" stroke-linecap="round"/>';
 h+=miniChestCrest(cx+18,197,kit);
 h+='<text x="'+cx+'" y="250" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="38" fill="'+kit.b+'" stroke="rgba(0,0,0,.45)" stroke-width="2.4" paint-order="stroke">'+(L.num||10)+'</text>';

 /* cabeza proporcionada sobre el cuello */
 var hd='<g transform="translate('+(cx-100*0.62)+' 80) scale(.62)">'+P.back.replace(/<path d="M82 114[^>]*>/,'')+P.head+P.front+'</g>';
 h='<path d="M88 140 L88 175 Q100 184 112 175 L112 140 Z" fill="url(#nk'+u+')"/>'+(L.tat&&L.tat.indexOf('cu')>=0?'<path d="M92 166 q8 -5 16 0" stroke="'+ink+'" stroke-width="2.2" fill="none"/>':'')+h+hd;
 var Wd=size||150;
 return '<svg viewBox="0 0 200 520" width="'+Wd+'" height="'+Math.round(Wd*2.6)+'" role="img" aria-label="Jugador de cuerpo entero"><defs>'+defs+'</defs><ellipse cx="100" cy="509" rx="68" ry="9" fill="url(#gsh'+u+')"/><g transform="translate(0 '+(520-520*sy)+') scale(1 '+sy+')">'+h+'</g></svg>';
}
