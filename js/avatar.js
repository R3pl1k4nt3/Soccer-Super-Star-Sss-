/* Estrella del Balón · retrato y cuerpo entero semirrealistas en SVG.
   Proporción atlética real (~7 cabezas), rostro estilizado sin bordes toscos,
   camiseta de una sola pieza con mangas anatómicas, cuello en V ajustado, puños,
   escudo en el pecho, pantalones proporcionados, piernas con gemelos, botas y balón. */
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
 return '#'+((1<<24)+(Math.round(clamp(r*0.85+20,0,255))<<16)+(Math.round(g*0.62)<<8)+Math.round(b*0.62)).toString(16).slice(1);
}

function headParts(L,uid){
 var sk=L.skin||'#e9b896',hc=L.hairc||'#2b1d14';
 var W=L.face==='re'?34.5:L.face==='al'?29.5:L.face==='cu'?33.5:31.5;
 var chin=L.face==='re'?132:L.face==='al'?140:135,top=44,cx=100;
 var g='sk'+uid,gn='nk'+uid,gh='hc'+uid,gl='ir'+uid,rim='rm'+uid,sb='sb'+uid,ink='rgba(20,30,52,.78)';
 var defs=
  '<radialGradient id="'+g+'" cx="38%" cy="32%" r="72%">'+
   '<stop offset="0" stop-color="'+lighten(sk,0.16)+'"/>'+
   '<stop offset=".48" stop-color="'+sk+'"/>'+
   '<stop offset=".84" stop-color="'+shade(sk,0.85)+'"/>'+
   '<stop offset="1" stop-color="'+shade(sk,0.70)+'"/>'+
  '</radialGradient>'+
  '<linearGradient id="'+gn+'" x1="0" y1="0" x2="1" y2="0">'+
   '<stop offset="0" stop-color="'+shade(sk,0.72)+'"/>'+
   '<stop offset=".34" stop-color="'+shade(sk,0.95)+'"/>'+
   '<stop offset=".68" stop-color="'+shade(sk,0.88)+'"/>'+
   '<stop offset="1" stop-color="'+shade(sk,0.68)+'"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+gh+'" x1="0.2" y1="0" x2="0.8" y2="1">'+
   '<stop offset="0" stop-color="'+lighten(hc,0.34)+'"/>'+
   '<stop offset=".40" stop-color="'+hc+'"/>'+
   '<stop offset="1" stop-color="'+shade(hc,0.55)+'"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+sb+'" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0" stop-color="'+hc+'" stop-opacity="0"/>'+
   '<stop offset=".42" stop-color="'+hc+'" stop-opacity=".36"/>'+
   '<stop offset="1" stop-color="'+shade(hc,0.72)+'" stop-opacity=".56"/>'+
  '</linearGradient>'+
  '<radialGradient id="'+gl+'" cx="42%" cy="38%" r="62%">'+
   '<stop offset="0" stop-color="'+lighten(L.eyec||'#4a2c17',0.40)+'"/>'+
   '<stop offset=".62" stop-color="'+(L.eyec||'#4a2c17')+'"/>'+
   '<stop offset="1" stop-color="'+shade(L.eyec||'#4a2c17',0.35)+'"/>'+
  '</radialGradient>'+
  '<linearGradient id="'+rim+'" x1="0" y1="0" x2="1" y2="0">'+
   '<stop offset="0" stop-color="#8ec5ff" stop-opacity=".22"/>'+
   '<stop offset=".20" stop-color="#8ec5ff" stop-opacity="0"/>'+
   '<stop offset=".80" stop-color="#fff4d6" stop-opacity="0"/>'+
   '<stop offset="1" stop-color="#fff4d6" stop-opacity=".18"/>'+
  '</linearGradient>';

 var H='url(#'+gh+')',hairBack='',neck='',front='',head='';
 /* pelo trasero (siempre detrás del cuello y los hombros) */
 var hs=L.hair||'co';
 if(hs==='me')hairBack+='<path d="M'+(cx-W-7)+' 64 C'+(cx-W-15)+' 100 '+(cx-W-13)+' 134 '+(cx-W-6)+' 158 Q'+(cx-W+4)+' 150 '+(cx-W+9)+' 138 L'+(cx+W-9)+' 138 Q'+(cx+W-4)+' 150 '+(cx+W+6)+' 158 C'+(cx+W+13)+' 134 '+(cx+W+15)+' 100 '+(cx+W+7)+' 64 Z" fill="'+H+'"/><path d="M'+(cx-W-6)+' 88 C'+(cx-W-9)+' 116 '+(cx-W-8)+' 138 '+(cx-W-3)+' 152 M'+(cx+W+6)+' 88 C'+(cx+W+9)+' 116 '+(cx+W+8)+' 138 '+(cx+W+3)+' 152" stroke="'+lighten(hc,0.28)+'" stroke-width="2" fill="none" opacity=".38" stroke-linecap="round"/>';
 if(hs==='af')hairBack+='<ellipse cx="100" cy="68" rx="'+(W+22)+'" ry="46" fill="'+H+'"/><ellipse cx="90" cy="52" rx="'+(W+10)+'" ry="20" fill="'+lighten(hc,0.24)+'" opacity=".20"/>';
 if(hs==='rs')[-(W+6),-(W+1),-(W-4),W-4,W+1,W+6].forEach(function(d,i){
  hairBack+='<path d="M'+(cx+d)+' 64 C'+(cx+d*1.08)+' 104 '+(cx+d*1.03)+' 134 '+(cx+d*0.96+(i%2?2.5:-2.5))+' 160" stroke="'+shade(hc,0.84)+'" stroke-width="7.2" stroke-linecap="round" fill="none"/>'+
   '<path d="M'+(cx+d)+' 66 C'+(cx+d*1.07)+' 104 '+(cx+d*1.02)+' 134 '+(cx+d*0.96+(i%2?2.5:-2.5))+' 158" stroke="'+lighten(hc,0.28)+'" stroke-width="1.5" stroke-dasharray="3 5" fill="none" opacity=".68"/>';
 });
 if(hs==='mo')hairBack+='<circle cx="100" cy="34" r="13.5" fill="'+H+'"/><path d="M91 31 q9 -6 18 0" stroke="'+lighten(hc,0.36)+'" stroke-width="1.7" fill="none" opacity=".62"/>';
 if(hs==='co2')hairBack+='<path d="M'+(cx+W-3)+' 74 C'+(cx+W+16)+' 84 '+(cx+W+14)+' 118 '+(cx+W+4)+' 138" stroke="'+hc+'" stroke-width="10" stroke-linecap="round" fill="none"/>';
 if(hs==='ri')for(var i=0;i<13;i++){var a=Math.PI*(0.98+i*0.088);hairBack+='<circle cx="'+(cx+Math.cos(a)*(W+4))+'" cy="'+(75+Math.sin(a)*38)+'" r="9" fill="'+H+'"/>';}

 /* cuello estilizado con transición suave a trapecios */
 neck+='<path d="M84 114 C84 134 81 149 74 160 Q100 176 126 160 C119 149 116 134 116 114 Z" fill="url(#'+gn+')"/>';
 neck+='<path d="M84 122 Q100 144 116 122 L116 134 Q100 153 84 134 Z" fill="'+shade(sk,0.56)+'" opacity=".44"/>';
 neck+='<path d="M89 140 Q94 151 96 160 M111 140 Q106 151 104 160" stroke="'+shade(sk,0.68)+'" stroke-width="1.4" fill="none" opacity=".36" stroke-linecap="round"/>';
 if(L.tat&&L.tat.indexOf('cu')>=0)neck+='<path d="M88 147 q6 -4 12 0 q6 4 12 0 M95 152 l5 -3 5 3" stroke="'+ink+'" stroke-width="1.9" fill="none" opacity=".78"/>';

 /* orejas discretas y pegadas a la cabeza */
 [-1,1].forEach(function(s){
  var ex=cx+s*(W-0.5);
  head+='<path d="M'+(ex-s*1.5)+' 83 C'+(ex+s*6.8)+' 81 '+(ex+s*6.6)+' 103 '+(ex+s*1.4)+' 108 C'+(ex-s*1)+' 109 '+(ex-s*2.5)+' 104 '+(ex-s*1.5)+' 100 Z" fill="'+shade(sk,0.89)+'"/>'+
   '<path d="M'+(ex+s*1)+' 88 C'+(ex+s*4.5)+' 90 '+(ex+s*3.8)+' 101 '+(ex+s*1)+' 104" stroke="'+shade(sk,0.62)+'" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
 });

 /* contorno facial suave y proporcionado (pómulos y mandíbula fluida, cero ángulos cuadrados) */
 var jx=L.face==='cu'?W*0.78:L.face==='re'?W*0.72:W*0.62;
 var face='M'+(cx-W)+' 84 C'+(cx-W)+' 54 '+(cx-W*0.64)+' '+top+' '+cx+' '+top+' C'+(cx+W*0.64)+' '+top+' '+(cx+W)+' 54 '+(cx+W)+' 84 C'+(cx+W*0.95)+' 106 '+(cx+jx)+' '+(chin-10)+' '+(cx+11)+' '+(chin-1.5)+' Q'+cx+' '+(chin+2)+' '+(cx-11)+' '+(chin-1.5)+' C'+(cx-jx)+' '+(chin-10)+' '+(cx-W*0.95)+' 106 '+(cx-W)+' 84 Z';
 head+='<path d="'+face+'" fill="url(#'+g+')"/>';
 head+='<path d="'+face+'" fill="url(#'+rim+')"/>';
 /* volumen suave de pómulos, frente y mentón */
 head+='<ellipse cx="'+(cx-W*0.46)+'" cy="100" rx="9" ry="5" fill="'+lighten(sk,0.18)+'" opacity=".25"/>'+
  '<ellipse cx="'+(cx+W*0.46)+'" cy="100" rx="9" ry="5" fill="'+lighten(sk,0.12)+'" opacity=".16"/>'+
  '<ellipse cx="97" cy="67" rx="15" ry="6.5" fill="'+lighten(sk,0.15)+'" opacity=".18"/>'+
  '<ellipse cx="'+(cx-W*0.50)+'" cy="107" rx="8" ry="4" fill="#d96b78" opacity=".09"/>'+
  '<ellipse cx="'+(cx+W*0.50)+'" cy="107" rx="8" ry="4" fill="#d96b78" opacity=".09"/>'+
  '<ellipse cx="100" cy="'+(chin-5.5)+'" rx="6" ry="2.8" fill="'+lighten(sk,0.16)+'" opacity=".22"/>';
 head+='<path d="M'+(cx-24)+' 85 Q'+(cx-13.5)+' 79 '+(cx-4)+' 87 Q'+(cx-13.5)+' 94 '+(cx-24)+' 85 Z M'+(cx+4)+' 87 Q'+(cx+13.5)+' 79 '+(cx+24)+' 85 Q'+(cx+13.5)+' 94 '+(cx+4)+' 87 Z" fill="'+shade(sk,0.68)+'" opacity=".18"/>';

 /* barba suave integrada */
 if(L.beard==='ct'||L.beard==='po'){
  var full=L.beard==='po';
  head+='<path d="M'+(cx-W+1)+' 94 C'+(cx-W+2.5)+' 114 '+(cx-jx)+' '+(chin+(full?3:-2))+' '+(cx-11)+' '+(chin+(full?5:0.5))+' Q'+cx+' '+(chin+(full?7:2))+' '+(cx+11)+' '+(chin+(full?5:0.5))+' C'+(cx+jx)+' '+(chin+(full?3:-2))+' '+(cx+W-2.5)+' 114 '+(cx+W-1)+' 94 C'+(cx+W-5)+' 109 '+(cx+14)+' 114 '+cx+' 115 C'+(cx-14)+' 114 '+(cx-W+5)+' 109 '+(cx-W+1)+' 94 Z" fill="'+(full?H:'url(#'+sb+')')+'" opacity="'+(full?0.90:0.75)+'"/>';
 }

 /* ojos refinados y expresivos */
 var eo=L.eyes||'no',up=eo==='gr'?6.0:eo==='ra'?3.4:eo==='en'?4.0:4.8,dn=eo==='gr'?4.3:eo==='ra'?2.5:3.3,ir=eo==='gr'?3.9:eo==='ra'?3.0:3.45,ey=91;
 [-1,1].forEach(function(s,idx){
  var ex=cx+s*13.8,cid='ec'+uid+'_'+idx;
  var eyePath='M'+(ex-8.6)+' '+ey+' Q'+(ex-s*0.8)+' '+(ey-up)+' '+(ex+8.6)+' '+ey+' Q'+ex+' '+(ey+dn)+' '+(ex-8.6)+' '+ey+' Z';
  defs+='<clipPath id="'+cid+'"><path d="'+eyePath+'"/></clipPath>';
  head+='<path d="'+eyePath+'" fill="#f4f6fa"/>'+
   '<g clip-path="url(#'+cid+')">'+
    '<circle cx="'+(ex+s*0.25)+'" cy="'+(ey+0.2)+'" r="'+ir+'" fill="url(#'+gl+')" stroke="'+shade(L.eyec||'#4a2c17',0.32)+'" stroke-width=".75"/>'+
    '<circle cx="'+(ex+s*0.25)+'" cy="'+(ey+0.2)+'" r="'+(ir*0.46)+'" fill="#090d14"/>'+
    '<rect x="'+(ex-9.5)+'" y="'+(ey-up-1)+'" width="19" height="'+(up*0.62)+'" fill="#0a101d" opacity=".22"/>'+
    '<circle cx="'+(ex+s*0.25-1.3)+'" cy="'+(ey-1.1)+'" r="1.2" fill="#fff" opacity=".95"/>'+
    '<circle cx="'+(ex+s*0.25+1.2)+'" cy="'+(ey+1.0)+'" r=".55" fill="#fff" opacity=".55"/>'+
   '</g>'+
   '<path d="M'+(ex-9)+' '+(ey+0.1)+' Q'+(ex-s*0.8)+' '+(ey-up-0.8)+' '+(ex+9)+' '+(ey+0.1)+'" stroke="#18110e" stroke-width="'+(eo==='en'?2.3:1.9)+'" fill="none" stroke-linecap="round"/>'+
   '<path d="M'+(ex-7.8)+' '+(ey-up-2)+' Q'+ex+' '+(ey-up-3.8)+' '+(ex+7.8)+' '+(ey-up-1.8)+'" stroke="'+shade(sk,0.62)+'" stroke-width="1" fill="none" opacity=".48" stroke-linecap="round"/>';
  if(eo==='en')head+='<path d="M'+(ex-8.6)+' '+(ey-1)+' Q'+ex+' '+(ey-up+1.4)+' '+(ex+8.6)+' '+(ey-1)+' Q'+ex+' '+(ey-up-2)+' '+(ex-8.6)+' '+(ey-1)+' Z" fill="'+shade(sk,0.88)+'"/>';
  /* cejas estilizadas */
  var th=L.brow==='gr'?3.2:L.brow==='ar'?2.2:1.8,by=ey-(L.brow==='ar'?11.2:9.6),arch=L.brow==='ar'?4.6:2.2;
  var x1=ex-s*10.4,x2=ex+s*9.6;
  head+='<path d="M'+x1+' '+(by+2.1)+' Q'+ex+' '+(by-arch)+' '+x2+' '+(by+1.0)+' Q'+ex+' '+(by-arch+th)+' '+x1+' '+(by+1.9+th)+' Z" fill="'+shade(hc,0.82)+'" opacity=".92"/>';
 });

 /* nariz sutil y natural */
 head+='<path d="M101.4 91 C102.2 97 103 102.5 104.6 106.5 C103 108.8 100.8 109.2 99.8 108.8 C100.6 104.5 101 97 101.4 91 Z" fill="'+shade(sk,0.68)+'" opacity=".28"/>'+
  '<path d="M98.8 92 C98.6 97.5 98.5 102.5 99 106" stroke="'+lighten(sk,0.22)+'" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".50"/>'+
  '<path d="M95.2 107.6 Q100 111.5 104.8 107.6" stroke="'+shade(sk,0.62)+'" stroke-width="1.35" fill="none" stroke-linecap="round" opacity=".75"/>'+
  '<ellipse cx="96.8" cy="108.4" rx="1.5" ry=".85" fill="'+shade(sk,0.46)+'" opacity=".62"/>'+
  '<ellipse cx="103.2" cy="108.4" rx="1.5" ry=".85" fill="'+shade(sk,0.46)+'" opacity=".62"/>';

 /* boca y bigote */
 if(L.beard==='bi'||L.beard==='po')head+='<path d="M88 117 Q94.5 112.2 100 114.2 Q105.5 112.2 112 117 Q105.5 116 100 117.2 Q94.5 116 88 117 Z" fill="'+H+'"/>';
 var lc=lipColor(sk);
 head+='<path d="M90 119.5 Q95.2 117.2 100 118.6 Q104.8 117.2 110 119.5 Q100 121 90 119.5 Z" fill="'+shade(lc,0.82)+'"/>'+
  '<path d="M91 119.8 Q100 126.2 109 119.8 Q100 121.8 91 119.8 Z" fill="'+lc+'"/>'+
  '<path d="M96 122.2 Q100 123.5 104 122.2" stroke="'+lighten(lc,0.36)+'" stroke-width="1.2" fill="none" opacity=".55" stroke-linecap="round"/>'+
  '<path d="M89.5 119.5 Q100 121.7 110.5 119.4" stroke="'+shade(lc,0.48)+'" stroke-width="1.1" fill="none" stroke-linecap="round"/>';
 if(L.beard==='pe')head+='<path d="M92.8 125.5 Q100 123.8 107.2 125.5 Q106 135.5 100 137.5 Q94 135.5 92.8 125.5 Z" fill="'+H+'"/>';
 if(L.beard==='ct')head+='<path d="M93 125.5 Q100 124 107 125.5 Q104 132 100 133 Q96 132 93 125.5 Z" fill="'+H+'" opacity=".42"/>';

 /* pelo delantero más natural, estilizado y menos "casco" */
 var hl='<path d="M'+(cx-W*0.58)+' '+(top+4)+' Q'+(cx-2)+' '+(top-4)+' '+(cx+W*0.44)+' '+(top+5)+'" stroke="'+lighten(hc,0.42)+'" stroke-width="2.1" fill="none" opacity=".48" stroke-linecap="round"/>';
 var sideb='<path d="M'+(cx-W+0.2)+' 77 L'+(cx-W+2)+' 92 M'+(cx+W-0.2)+' 77 L'+(cx+W-2)+' 92" stroke="'+shade(hc,0.8)+'" stroke-width="2.6" stroke-linecap="round" opacity=".52"/>';
 var cap=function(fr,yb){
  return '<path d="M'+(cx-W-1.2)+' '+(yb||82)+' C'+(cx-W-3)+' 49 '+(cx-W*0.52)+' '+(top-8)+' '+cx+' '+(top-8)+' C'+(cx+W*0.52)+' '+(top-8)+' '+(cx+W+3)+' 49 '+(cx+W+1.2)+' '+(yb||82)+' C'+(cx+W-2)+' 68 '+(cx+W*0.58)+' '+fr+' '+(cx+W*0.14)+' '+(fr+1)+' C'+(cx-4)+' '+(fr-4.5)+' '+(cx-W*0.5)+' '+(fr+2.5)+' '+(cx-W+2)+' 71 Z" fill="'+H+'"/>';
 };
 if(hs==='co')front+=cap(60)+sideb+hl;
 else if(hs==='de')front+=cap(58,69)+'<path d="M'+(cx-W-0.5)+' 70 L'+(cx-W+0.5)+' 89 M'+(cx+W+0.5)+' 70 L'+(cx+W-0.5)+' 89" stroke="'+hc+'" stroke-width="3" opacity=".24" stroke-linecap="round"/>'+hl;
 else if(hs==='tu')front+='<path d="M'+(cx-W-1)+' 80 C'+(cx-W-3)+' 47 '+(cx-18)+' 27 '+(cx+11)+' 26 C'+(cx+W+8)+' 27 '+(cx+W+4)+' 49 '+(cx+W+1)+' 80 C'+(cx+W-2)+' 66 '+(cx+W*0.52)+' 55 '+(cx+7)+' 53 C'+(cx-7)+' 53 '+(cx-W*0.6)+' 58 '+(cx-W+2)+' 71 Z" fill="'+H+'"/>'+
  sideb+'<path d="M'+(cx-14)+' 35 Q'+(cx+7)+' 25 '+(cx+22)+' 36 M'+(cx-8)+' 43 Q'+(cx+9)+' 35 '+(cx+20)+' 45" stroke="'+lighten(hc,0.42)+'" stroke-width="1.9" fill="none" opacity=".52" stroke-linecap="round"/>';
 else if(hs==='ra')front+=cap(62,76).replace('fill="'+H+'"','fill="'+hc+'" opacity=".44"');
 else if(hs==='ri'){for(var j=0;j<9;j++){var xx=cx-W+4+j*(2*W-8)/8;front+='<circle cx="'+xx+'" cy="'+(57+Math.abs(j-4)*1.5)+'" r="7.2" fill="'+H+'"/>';}front+=cap(56,74).replace(/fill="url\([^)]*\)"/,'fill="'+hc+'"')+sideb+hl;}
 else if(hs==='af')front+='<path d="M'+(cx-W-3)+' 88 C'+(cx-W-14)+' 38 '+(cx+W+14)+' 38 '+(cx+W+3)+' 88 C'+(cx+W)+' 67 '+(cx+W*0.5)+' 59 '+cx+' 60 C'+(cx-W*0.5)+' 59 '+(cx-W)+' 67 '+(cx-W-3)+' 88 Z" fill="'+H+'"/>';
 else if(hs==='me')front+='<path d="M'+(cx+2)+' '+(top-7)+' C'+(cx-W*0.92)+' '+(top-7)+' '+(cx-W-7)+' 66 '+(cx-W-3)+' 106 L'+(cx-W+4)+' 94 C'+(cx-W+4)+' 74 '+(cx-11)+' 60 '+(cx+2)+' 54 Z" fill="'+H+'"/><path d="M'+(cx+2)+' '+(top-7)+' C'+(cx+W*0.92)+' '+(top-7)+' '+(cx+W+7)+' 66 '+(cx+W+3)+' 106 L'+(cx+W-4)+' 94 C'+(cx+W-4)+' 74 '+(cx+13)+' 60 '+(cx+2)+' 54 Z" fill="'+H+'"/>'+hl;
 else if(hs==='co2'||hs==='mo'||hs==='rs')front+=cap(61,76)+'<path d="M'+(cx-W*0.6)+' 55 Q'+cx+' 47 '+(cx+W*0.6)+' 55" stroke="'+lighten(hc,0.34)+'" stroke-width="1.4" fill="none" opacity=".52"/>';
 if(hs==='ca')front+='<ellipse cx="'+(cx-8)+'" cy="'+(top+10)+'" rx="10" ry="4.5" fill="#fff" opacity=".24"/>';
 if(L.band==='si')front+='<path d="M'+(cx-W-0.5)+' 69 Q'+cx+' 58 '+(cx+W+0.5)+' 69 L'+(cx+W+0.5)+' 75.5 Q'+cx+' 64.5 '+(cx-W-0.5)+' 75.5 Z" fill="#f4f7fc" stroke="rgba(0,0,0,.26)"/>';

 return {defs:defs,hairBack:hairBack,back:hairBack+neck,head:head,front:front};
}

function kitDefs(kit,uid,stripeW){
 var sw=stripeW||18;
 return '<linearGradient id="ko'+uid+'" x1="0.1" y1="0" x2="0.95" y2="1">'+
   '<stop offset="0" stop-color="#ffffff" stop-opacity=".20"/>'+
   '<stop offset=".45" stop-color="#ffffff" stop-opacity="0"/>'+
   '<stop offset=".78" stop-color="#000000" stop-opacity=".10"/>'+
   '<stop offset="1" stop-color="#000000" stop-opacity=".34"/>'+
  '</linearGradient>'+
  '<pattern id="ks'+uid+'" width="'+sw+'" height="'+sw+'" patternUnits="userSpaceOnUse">'+
   '<rect width="'+sw+'" height="'+sw+'" fill="'+kit.a+'"/>'+
   (kit.st?'<rect width="'+(sw/2)+'" height="'+sw+'" fill="'+kit.b+'" opacity=".94"/>':'')+
  '</pattern>';
}
function miniChestCrest(x,y,kit,sc){
 sc=sc||1;
 return '<g transform="translate('+x+' '+y+') scale('+sc+')">'+
  '<path d="M0 -8 L7 -8 L7 0 C7 5 3.6 8 0 10 C-3.6 8 -7 5 -7 0 L-7 -8 Z" fill="'+kit.b+'" stroke="#f5c542" stroke-width="1.4"/>'+
  '<path d="M-4 -5 L4 -5 L4 0 C4 2.8 1.9 5 0 6.5 C-1.9 5 -4 2.8 -4 0 Z" fill="'+kit.a+'"/>'+
  '<circle cx="0" cy="-1" r="1.8" fill="#f5c542"/></g>';
}

/* retrato a medio cuerpo con hombros en caída natural, cuello en V ajustado y camiseta limpia */
function portraitSVG(L,kit,size,label){
 L=L||defaultLook('DC');kit=kit||{a:'#1565c0',b:'#ffffff',st:0};var u=++AVN,P=headParts(L,u),bw=L.build==='de'?0.92:L.build==='fu'?1.07:1;
 var shPath='M'+(100-88*bw)+' 220 C'+(100-85*bw)+' 186 '+(100-62*bw)+' 167 74 157 Q100 175 126 157 C'+(100+62*bw)+' 167 '+(100+85*bw)+' 186 '+(100+88*bw)+' 220 Z';
 var bg='<radialGradient id="pbg'+u+'" cx="50%" cy="28%" r="72%"><stop offset="0" stop-color="#25406e" stop-opacity=".5"/><stop offset="1" stop-color="#0b1324" stop-opacity="0"/></radialGradient>';
 var sh='<rect width="200" height="220" fill="url(#pbg'+u+')"/>'+
  '<clipPath id="pc'+u+'"><path d="'+shPath+'"/></clipPath>'+
  '<path d="'+shPath+'" fill="url(#ks'+u+')"/>'+
  '<g clip-path="url(#pc'+u+')">'+
   /* costuras raglán limpias y sombra sutil de pecho */
   '<path d="M74 157 Q60 185 52 220 M126 157 Q140 185 148 220" stroke="rgba(0,0,0,.22)" stroke-width="2" fill="none"/>'+
   '<path d="M'+(100-72*bw)+' 173 L'+(100-50*bw)+' 164 M'+(100+72*bw)+' 173 L'+(100+50*bw)+' 164" stroke="'+kit.b+'" stroke-width="3" stroke-linecap="round" opacity=".88"/>'+
  '</g>'+
  '<path d="'+shPath+'" fill="url(#ko'+u+')"/>'+
  /* cuello en V bicolor bien ajustado a la garganta */
  '<path d="M72 156 Q100 180 128 156 L123 153 Q100 172 77 153 Z" fill="'+kit.b+'" stroke="rgba(0,0,0,.3)" stroke-width=".9"/>'+
  miniChestCrest(128,194,kit,0.95)+
  '<text x="72" y="203" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="22" fill="#ffffff" stroke="rgba(5,10,22,.88)" stroke-width="3.2" paint-order="stroke">'+(L.num||10)+'</text>';
 var W=size||160;
 return '<svg viewBox="0 0 200 220" width="'+W+'" height="'+Math.round(W*1.1)+'" role="img" aria-label="'+esc(label||'Retrato del jugador')+'"><defs>'+bg+P.defs+kitDefs(kit,u,18)+'</defs>'+P.back+sh+P.head+P.front+'</svg>';
}

/* solo la cara para miniaturas y barra superior */
function faceSVG(L,kit,size){
 L=L||defaultLook('DC');var u=++AVN,P=headParts(L,u);kit=kit||{a:'#1565c0',b:'#fff',st:0};
 var sh='<path d="M16 220 C20 186 42 167 74 157 Q100 175 126 157 C158 167 180 186 184 220 Z" fill="url(#ks'+u+')"/><path d="M16 220 C20 186 42 167 74 157 Q100 175 126 157 C158 167 180 186 184 220 Z" fill="url(#ko'+u+')"/><path d="M72 156 Q100 179 128 156 L123 153 Q100 171 77 153 Z" fill="'+kit.b+'"/>';
 return '<svg viewBox="30 22 140 144" width="'+size+'" height="'+size+'" aria-hidden="true"><defs>'+P.defs+kitDefs(kit,u,18)+'</defs>'+P.back+sh+P.head+P.front+'</svg>';
}

/* cuerpo entero atlético proporcionado (~7 cabezas, camiseta de una pieza con mangas a medida, brazos y piernas esculpidos) */
function bodySVG(L,kit,size){
 L=L||defaultLook('DC');kit=kit||{a:'#1565c0',b:'#ffffff',st:0};var u=++AVN,P=headParts(L,u);
 var sk=L.skin||'#e9b896',ink='rgba(20,30,52,.78)',bw=L.build==='de'?0.92:L.build==='fu'?1.09:1,sy=clamp((L.alt||180)/180,0.94,1.06);
 var cx=110,sw=42*bw,waist=28*bw,hip=31*bw,hem=L.shirt==='de'?264:282,sl=L.sleeve==='la',gk=typeof S!=='undefined'&&S&&S.pos==='POR',h='';
 var kf='url(#ks'+u+')',skg='url(#bs'+u+')',shg='url(#sh'+u+')';
 var defs=P.defs+kitDefs(kit,u,15)+
  '<linearGradient id="bs'+u+'" x1="0" x2="1"><stop offset="0" stop-color="'+shade(sk,0.74)+'"/><stop offset=".38" stop-color="'+lighten(sk,0.12)+'"/><stop offset=".74" stop-color="'+sk+'"/><stop offset="1" stop-color="'+shade(sk,0.68)+'"/></linearGradient>'+
  '<linearGradient id="sh'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+lighten(kit.b,0.08)+'"/><stop offset="1" stop-color="'+shade(kit.b,0.76)+'"/></linearGradient>'+
  '<radialGradient id="gsh'+u+'" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity=".58"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>';

 /* 1. PIERNAS ATLÉTICAS PROPORCIONADAS (y = 310..484) */
 var sockTop=L.socks==='al'?384:L.socks==='no'?408:446;
 var bc=typeof bootColor==='function'?bootColor():'#ff5a1f';
 [-1,1].forEach(function(s){
  var hX=cx+s*16*bw,kX=cx+s*19.5*bw,aX=cx+s*22*bw;
  /* muslo, rodilla, gemelo estilizado y tobillo */
  h+='<path d="M'+(hX-13*bw)+' 312 C'+(hX-13.5*bw)+' 346 '+(kX-10.5)+' 370 '+(kX-9.5)+' 390 C'+(aX-12.5)+' 414 '+(aX-10)+' 446 '+(aX-6.8)+' 478 L'+(aX+6.8)+' 478 C'+(aX+10)+' 446 '+(aX+12.5)+' 414 '+(kX+9.5)+' 390 C'+(kX+10.5)+' 370 '+(hX+13.5*bw)+' 346 '+(hX+13*bw)+' 312 Z" fill="'+skg+'"/>';
  h+='<path d="M'+(kX-4.5)+' 386 Q'+kX+' 391 '+(kX+4.5)+' 386" stroke="'+shade(sk,0.60)+'" stroke-width="1.5" fill="none" opacity=".46"/>';
  if(s>0&&L.tat&&L.tat.indexOf('pn')>=0)h+='<path d="M'+(kX-3)+' 358 q7 5 0 12 q-7 5 0 12" stroke="'+ink+'" stroke-width="2" fill="none"/>';
  /* medias con ribete bicolor */
  var sxTop=lerp2(kX,aX,(sockTop-390)/88);
  h+='<path d="M'+(sxTop-10.8)+' '+sockTop+' C'+(aX-11)+' '+(sockTop+28)+' '+(aX-9.5)+' 454 '+(aX-7.2)+' 480 L'+(aX+7.2)+' 480 C'+(aX+9.5)+' 454 '+(aX+11)+' '+(sockTop+28)+' '+(sxTop+10.8)+' '+sockTop+' Z" fill="'+kit.a+'" stroke="rgba(0,0,0,.26)" stroke-width=".9"/>'+
   '<rect x="'+(sxTop-10.5)+'" y="'+(sockTop+4)+'" width="21" height="4.5" fill="'+kit.b+'" opacity=".94"/>'+
   '<rect x="'+(sxTop-10.2)+'" y="'+(sockTop+11)+'" width="20.4" height="2" fill="'+kit.b+'" opacity=".62"/>';
  if(L.socks==='ba')h+='<rect x="'+(sxTop-9.5)+'" y="'+(sockTop-22)+'" width="19" height="22" rx="4" fill="#dfe7f2" stroke="rgba(0,0,0,.2)"/>';
  /* bota deportiva estilizada con tacos */
  h+='<path d="M'+(aX-s*9)+' 474 L'+(aX+s*9)+' 474 C'+(aX+s*20)+' 476 '+(aX+s*28)+' 483 '+(aX+s*27)+' 492 L'+(aX-s*10)+' 494 C'+(aX-s*12)+' 486 '+(aX-s*10)+' 479 '+(aX-s*9)+' 474 Z" fill="'+bc+'" stroke="rgba(0,0,0,.52)" stroke-width="1"/>'+
   '<path d="M'+(aX-s*3)+' 484 Q'+(aX+s*11)+' 480 '+(aX+s*21)+' 488" stroke="'+kit.b+'" stroke-width="2.2" fill="none" opacity=".9" stroke-linecap="round"/>'+
   '<path d="M'+(aX-s*9)+' 495 L'+(aX+s*25)+' 493" stroke="#0b0f18" stroke-width="2.6" stroke-linecap="round"/>'+
   '<g fill="#e2e8f0"><circle cx="'+(aX-s*5)+'" cy="496.5" r="1.4"/><circle cx="'+(aX+s*5)+'" cy="496.2" r="1.4"/><circle cx="'+(aX+s*15)+'" cy="495.5" r="1.4"/><circle cx="'+(aX+s*22)+'" cy="494.8" r="1.3"/></g>';
 });

 /* 2. PANTALÓN CORTO PROPORCIONADO (y = 262..338) */
 h+='<path d="M'+(cx-hip)+' 262 L'+(cx+hip)+' 262 L'+(cx+hip+12)+' 334 Q'+(cx+19)+' 340 '+(cx+5)+' 336 L'+cx+' 312 L'+(cx-5)+' 336 Q'+(cx-19)+' 340 '+(cx-hip-12)+' 334 Z" fill="'+shg+'" stroke="rgba(0,0,0,.28)"/>'+
  '<path d="M'+(cx-hip)+' 262 L'+(cx-hip-12)+' 334 L'+(cx-hip-7)+' 335 L'+(cx-hip+4)+' 262 Z M'+(cx+hip)+' 262 L'+(cx+hip+12)+' 334 L'+(cx+hip+7)+' 335 L'+(cx+hip-4)+' 262 Z" fill="'+kit.a+'" opacity=".9"/>'+
  '<path d="M'+cx+' 280 L'+cx+' 314" stroke="rgba(0,0,0,.22)" stroke-width="1.6"/>';

 /* 3. BRAZOS ANATÓMICOS (nacen DENTRO de la bocamanga: cero fugas de piel en hombros o mangas) */
 [-1,1].forEach(function(s){
  var side=s<0?'i':'d';
  var elO=cx+s*(sw+17),elI=cx+s*(sw+4.5),wrO=cx+s*(sw+14),wrI=cx+s*(sw+3.5);
  if(!sl){
   /* manga corta: el brazo descubierto nace limpiamente dentro de la manga (y = 190) */
   var topO=cx+s*(sw+14.5),topI=cx+s*(sw+4);
   h+='<path d="M'+topO+' 190 C'+elO+' 204 '+elO+' 216 '+elO+' 224 C'+(cx+s*(sw+17))+' 246 '+wrO+' 268 '+wrO+' 282 L'+wrI+' 283 C'+(cx+s*(sw+4.5))+' 264 '+elI+' 238 '+elI+' 216 L'+topI+' 192 Z" fill="'+skg+'"/>';
   if(L.tat&&L.tat.indexOf('b'+side)>=0)h+='<path d="M'+(cx+s*(sw+9))+' 200 q'+(s*5)+' 8 '+(s*2)+' 18 q'+(s*-4)+' 9 '+(s*2)+' 18" stroke="'+ink+'" stroke-width="3" fill="none"/>';
   if(L.tat&&L.tat.indexOf('p'+side)>=0)h+='<path d="M'+(cx+s*(sw+10))+' 236 l'+(s*-2)+' 26 M'+(cx+s*(sw+6.5))+' 246 q'+(s*4.5)+' 5 '+(s*1)+' 11" stroke="'+ink+'" stroke-width="2.5" fill="none"/>';
  }else{
   /* manga larga: solo un breve enlace de muñeca bajo el puño */
   h+='<path d="M'+wrO+' 273 L'+wrO+' 283 L'+wrI+' 283 L'+wrI+' 273 Z" fill="'+skg+'"/>';
  }
  var hx=(wrO+wrI)/2;
  if(L.wrist==='si'&&s>0)h+='<rect x="'+(hx-7.5)+'" y="270" width="15" height="8" rx="3" fill="'+kit.b+'" stroke="rgba(0,0,0,.22)"/>';
  if(gk){
   h+='<path d="M'+(hx-9)+' 278 L'+(hx+9)+' 278 L'+(hx+10.5)+' 298 Q'+hx+' 308 '+(hx-10.5)+' 298 Z" fill="#f8fafc" stroke="'+kit.a+'" stroke-width="2"/><rect x="'+(hx-8.5)+'" y="276" width="17" height="6" rx="2" fill="'+kit.a+'"/>';
  }else{
   /* mano anatómica con pulgar sutil */
   h+='<path d="M'+(hx-6.2)+' 281 L'+(hx+6.2)+' 281 L'+(hx+6.8)+' 296 Q'+hx+' 304 '+(hx-6.8)+' 296 Z" fill="'+sk+'" stroke="'+shade(sk,0.68)+'" stroke-width=".8"/>'+
    '<ellipse cx="'+(hx-s*6)+'" cy="289" rx="2.6" ry="5" fill="'+shade(sk,0.92)+'" transform="rotate('+(s*18)+' '+(hx-s*6)+' 289)"/>';
   if(s<0&&L.tat&&L.tat.indexOf('ma')>=0)h+='<path d="M'+(hx-3)+' 290 l6 0 M'+hx+' 287 l0 6" stroke="'+ink+'" stroke-width="1.8"/>';
  }
 });

 /* 4. CAMISETA A MEDIDA DE UNA SOLA PIEZA (torso + mangas integradas con caída de hombro redondeada) */
 var slXL=sl?(cx-sw-15.5):(cx-sw-17),slXR=sl?(cx+sw+15.5):(cx+sw+17);
 var slYL=sl?276:194,slInL=sl?(cx-sw-2.5):(cx-sw-2),slInR=sl?(cx+sw+2.5):(cx+sw+2),slYIn=sl?278:198;
 var jersey=
  'M'+(cx-16)+' 120 Q'+cx+' 136 '+(cx+16)+' 120 '+
  'C'+(cx+sw*0.76)+' 123 '+(cx+sw+7)+' 133 '+(cx+sw+13)+' 152 '+
  (sl?'C'+(cx+sw+18)+' 176 '+(cx+sw+19)+' 204 '+(cx+sw+18)+' 222 L'+slXR+' '+slYL+' L'+slInR+' '+slYIn+' L'+(cx+sw+3)+' 216 ':'Q'+(cx+sw+16)+' 172 '+slXR+' '+slYL+' L'+slInR+' '+slYIn+' ')+
  'L'+(cx+sw-6)+' 178 L'+(cx+waist+4)+' '+hem+' Q'+cx+' '+(hem+6)+' '+(cx-waist-4)+' '+hem+' L'+(cx-sw+6)+' 178 '+
  (sl?'L'+(cx-sw-3)+' 216 L'+slInL+' '+slYIn+' L'+slXL+' '+slYL+' L'+(cx-sw-18)+' 222 C'+(cx-sw-19)+' 204 '+(cx-sw-18)+' 176 '+(cx-sw-13)+' 152 ':'L'+slInL+' '+slYIn+' L'+slXL+' '+slYL+' Q'+(cx-sw-16)+' 172 '+(cx-sw-13)+' 152 ')+
  'C'+(cx-sw-7)+' 133 '+(cx-sw*0.76)+' 123 '+(cx-16)+' 120 Z';
 h+='<clipPath id="jc'+u+'"><path d="'+jersey+'"/></clipPath>'+
  '<path d="'+jersey+'" fill="'+kf+'" stroke="rgba(0,0,0,.28)" stroke-width="1.1"/>'+
  '<g clip-path="url(#jc'+u+')">'+
   /* costuras de sisa/hombro, bandas de hombro y pliegues de cintura */
   '<path d="M'+(cx-sw+4)+' 134 Q'+(cx-sw+1)+' 160 '+(cx-sw+6)+' 178 M'+(cx+sw-4)+' 134 Q'+(cx+sw-1)+' 160 '+(cx+sw-6)+' 178" stroke="rgba(0,0,0,.22)" stroke-width="1.8" fill="none"/>'+
   '<path d="M'+(cx-sw+10)+' 178 Q'+(cx-waist+4)+' 222 '+(cx-waist+2)+' '+(hem-4)+' M'+(cx+sw-10)+' 178 Q'+(cx+waist-4)+' 222 '+(cx+waist-2)+' '+(hem-4)+'" stroke="rgba(0,0,0,.16)" stroke-width="2.8" fill="none" stroke-linecap="round"/>'+
   /* puños contrastados en las mangas */
   '<line x1="'+slXL+'" y1="'+(slYL-2)+'" x2="'+slInL+'" y2="'+(slYIn-2)+'" stroke="'+kit.b+'" stroke-width="4.5"/>'+
   '<line x1="'+slXR+'" y1="'+(slYL-2)+'" x2="'+slInR+'" y2="'+(slYIn-2)+'" stroke="'+kit.b+'" stroke-width="4.5"/>'+
   /* franja sutil de hombros */
   '<path d="M'+(cx-18)+' 122 L'+(cx-sw-2)+' 136 M'+(cx+18)+' 122 L'+(cx+sw+2)+' 136" stroke="'+kit.b+'" stroke-width="2.6" opacity=".82"/>'+
  '</g>'+
  '<path d="'+jersey+'" fill="url(#ko'+u+')"/>';
 if(L.shirt==='de')h+='<path d="M'+(cx-waist-3)+' 260 Q'+cx+' 266 '+(cx+waist+3)+' 260 L'+(cx+waist+3)+' 267 Q'+cx+' 271 '+(cx-waist-3)+' 267 Z" fill="'+shade(kit.b,0.78)+'"/>';
 /* cuello en V ajustado, escudo en pecho izquierdo y dorsal limpio en pecho */
 h+='<path d="M'+(cx-17)+' 119 Q'+cx+' 142 '+(cx+17)+' 119 L'+(cx+13)+' 116 Q'+cx+' 134 '+(cx-13)+' 116 Z" fill="'+kit.b+'" stroke="rgba(0,0,0,.32)" stroke-width=".9"/>';
 h+=miniChestCrest(cx+17,156,kit,0.85);
 h+='<text x="'+cx+'" y="210" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="30" fill="#ffffff" stroke="rgba(5,10,22,.88)" stroke-width="3.4" paint-order="stroke">'+(L.num||10)+'</text>';

 /* 5. CABEZA PROPORCIONADA (~7,2 cabezas de estatura, scale 0.74, pelo trasero detrás del torso) */
 var scH=0.74,hx0=cx-100*scH,hy0=8;
 var hb='<g transform="translate('+hx0+' '+hy0+') scale('+scH+')">'+(P.hairBack||'')+'</g>';
 var hd='<g transform="translate('+hx0+' '+hy0+') scale('+scH+')">'+P.head+P.front+'</g>';
 var nk='<path d="M'+(cx-12)+' 94 C'+(cx-12)+' 110 '+(cx-14)+' 118 '+(cx-16)+' 124 Q'+cx+' 137 '+(cx+16)+' 124 C'+(cx+14)+' 118 '+(cx+12)+' 110 '+(cx+12)+' 94 Z" fill="url(#nk'+u+')"/>'+
  '<path d="M'+(cx-11)+' 100 Q'+cx+' 116 '+(cx+11)+' 100 L'+(cx+11)+' 109 Q'+cx+' 122 '+(cx-11)+' 109 Z" fill="'+shade(sk,0.56)+'" opacity=".42"/>'+
  (L.tat&&L.tat.indexOf('cu')>=0?'<path d="M'+(cx-7)+' 114 q7 -4 14 0" stroke="'+ink+'" stroke-width="1.9" fill="none"/>':'');
 h=hb+nk+h+hd;

 /* 6. BALÓN PROFESIONAL JUNTO AL PIE DERECHO */
 var ball='<g transform="translate(174 482)">'+
  '<ellipse cx="2" cy="14" rx="14" ry="4" fill="rgba(0,0,0,.5)"/>'+
  '<circle r="13.5" fill="#f8fafc" stroke="#1e293b" stroke-width="1.3"/>'+
  '<polygon points="0,-5 5,-1 3,5 -3,5 -5,-1" fill="#1e293b"/>'+
  '<path d="M0,-5 L0,-13 M5,-1 L12,-4 M3,5 L9,10 M-3,5 L-9,10 M-5,-1 L-12,-4" stroke="#1e293b" stroke-width="1.3"/>'+
  '<circle cx="-4" cy="-5" r="3" fill="#fff" opacity=".6"/></g>';

 var Wd=size||150;
 return '<svg viewBox="0 0 220 512" width="'+Wd+'" height="'+Math.round(Wd*2.33)+'" role="img" aria-label="Jugador de cuerpo entero"><defs>'+defs+'</defs><ellipse cx="'+cx+'" cy="498" rx="74" ry="10" fill="url(#gsh'+u+')"/><g transform="translate(0 '+(512-512*sy)+') scale(1 '+sy+')">'+h+ball+'</g></svg>';
}
function lerp2(a,b,t){return a+(b-a)*clamp(t,0,1);}
