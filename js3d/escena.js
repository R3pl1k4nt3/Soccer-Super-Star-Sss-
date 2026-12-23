/* Estrella del Balón · escenas 3D mejoradas (Three.js 0.187).
   Estadio nocturno con focos volumétricos, césped con segado realista, vallas LED animadas,
   gradas con público instanciado, red deformable en el impacto, estela de disparo, partículas de césped,
   shader de equipación realista con piel/dorsal/medias/botas/pelo 3D y cámara televisiva con cámara lenta. */
import * as THREE from 'three';
import {GLTFLoader} from '../vendor/three/examples/jsm/loaders/GLTFLoader.js';
import {clone as skClone} from '../vendor/three/examples/jsm/utils/SkeletonUtils.js';
import {crearGestos} from './gestos.js';

let R=null,SC=null,CAM=null,CLOCK=null,ASSETS=null,ACTIVE=null,WRAP=null;
let BALLTEX=null,GRASSTEX=null,LEDTEX=null,GLOWTEX=null,SHADTEX=null,EXTRA=[],FX_LIST=[],DISPOSE=[];
const GW=7.32,GH=2.44;
const ARRIBA=new THREE.Vector3(0,1,0);
const TMP_V1=new THREE.Vector3(),TMP_V2=new THREE.Vector3(),TMP_V3=new THREE.Vector3();

function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function track(o){if(o)DISPOSE.push(o);return o;}
function cleanupScene(){
 EXTRA=[];FX_LIST=[];
 DISPOSE.forEach(o=>{try{if(o.dispose)o.dispose();}catch(e){}});DISPOSE=[];
 if(SC){
  SC.traverse(o=>{
   if(o.isMesh||o.isLine||o.isSprite||o.isPoints){
    if(o.geometry&&!o.userData.sharedGeo)try{o.geometry.dispose();}catch(e){}
    if(o.material){
     const ms=Array.isArray(o.material)?o.material:[o.material];
     ms.forEach(m=>{if(!m.userData||!m.userData.sharedMat){
      if(m.map&&!m.userData?.sharedMap)try{m.map.dispose();}catch(e){}
      if(m.uniforms&&m.uniforms.uBackTex&&m.uniforms.uBackTex.value)try{m.uniforms.uBackTex.value.dispose();}catch(e){}
      try{m.dispose();}catch(e){}
     }});
    }
   }
  });
  SC=null;
 }
}

async function loadAssets(){
 if(ASSETS)return ASSETS;
 const L=new GLTFLoader(),base=new URL('../3d/',import.meta.url).href;
 const [a,b]=await Promise.all([L.loadAsync(base+'jugador-a.glb'),L.loadAsync(base+'jugador-b.glb')]);
 /* a los clips de Quaternius se suman los gestos de fútbol propios */
 [a,b].forEach(m=>{m.animations=m.animations.concat(crearGestos(m.scene,m.animations.find(c=>/^Idle_(No_)?Loop$/.test(c.name))));});
 ASSETS={a,b};return ASSETS;
}

function setup(){
 if(R)return;
 WRAP=el('div','s3d-wrap');WRAP.setAttribute('role','dialog');WRAP.setAttribute('aria-label','Jugada en 3D');
 const box=el('div','s3d-box');
 const bars=el('div','s3d-bars','<i class="s3d-bar-t"></i><i class="s3d-bar-b"></i>');
 const hud=el('div','s3d-hud');
 const cap=el('div','s3d-cap');
 const sub=el('div','s3d-sub');
 const badge=el('div','s3d-live','<span class="s3d-dot"></span> REPETICIÓN 3D');
 const skip=el('button','go alt s3d-skip','Saltar');
 R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
 R.shadowMap.enabled=true;
 R.shadowMap.type=THREE.PCFSoftShadowMap;
 R.toneMapping=THREE.ACESFilmicToneMapping;
 R.toneMappingExposure=1.12;
 R.outputColorSpace=THREE.SRGBColorSpace;
 box.appendChild(R.domElement);
 box.appendChild(bars);
 box.appendChild(hud);
 box.appendChild(badge);
 box.appendChild(cap);
 box.appendChild(sub);
 box.appendChild(skip);
 WRAP.appendChild(box);
 skip.addEventListener('click',()=>{if(ACTIVE)ACTIVE.done();});
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&ACTIVE)ACTIVE.done();});
 window.addEventListener('resize',()=>{if(ACTIVE)size();});
 CAM=new THREE.PerspectiveCamera(40,16/9,0.1,260);
 CLOCK=new THREE.Clock();
}

function size(){
 const maxW=Math.min(window.innerWidth*0.95,1040);
 const maxH=window.innerHeight*0.86;
 let w=maxW,h=w*9/16;
 if(h>maxH){h=maxH;w=h*16/9;}
 R.setSize(Math.round(w),Math.round(h));
 CAM.aspect=w/h;CAM.updateProjectionMatrix();
}

/* ---------- texturas procedurales realistas ---------- */
function grassTex(){
 if(GRASSTEX)return GRASSTEX;
 const c=document.createElement('canvas');c.width=1024;c.height=1024;const g=c.getContext('2d');
 /* bandas de segado principales + ligero patrón cruzado de estadio profesional */
 for(let i=0;i<8;i++){
  g.fillStyle=i%2?'#227a3f':'#1b6a35';
  g.fillRect(0,i*128,1024,128);
 }
 g.globalAlpha=0.14;
 for(let j=0;j<8;j++){
  g.fillStyle=j%2?'#36a85a':'#0f4220';
  g.fillRect(j*128,0,128,1024);
 }
 g.globalAlpha=1;
 /* micro-textura orgánica de briznas de césped */
 for(let i=0;i<26000;i++){
  const x=Math.random()*1024,y=Math.random()*1024;
  g.fillStyle=i%3?'rgba(255,255,255,'+(Math.random()*0.035)+')':'rgba(0,0,0,'+(Math.random()*0.075)+')';
  g.fillRect(x,y,1.5,3+Math.random()*3);
 }
 GRASSTEX=new THREE.CanvasTexture(c);
 GRASSTEX.wrapS=GRASSTEX.wrapT=THREE.RepeatWrapping;
 GRASSTEX.repeat.set(5,6);
 GRASSTEX.anisotropy=8;
 GRASSTEX.colorSpace=THREE.SRGBColorSpace;
 return GRASSTEX;
}

function ballTex(){
 if(BALLTEX)return BALLTEX;
 const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');
 const gr=g.createLinearGradient(0,0,0,256);
 gr.addColorStop(0,'#f7f9fc');gr.addColorStop(0.5,'#ffffff');gr.addColorStop(1,'#e6ecf4');
 g.fillStyle=gr;g.fillRect(0,0,512,256);
 /* costuras hexagonales suaves */
 g.strokeStyle='rgba(30,40,55,0.22)';g.lineWidth=2;
 for(let r=0;r<4;r++)for(let q=0;q<8;q++){
  const cx=q*64+(r%2?32:0),cy=32+r*64;
  g.beginPath();
  for(let k=0;k<6;k++){const a=k*Math.PI/3;g.lineTo(cx+26*Math.cos(a),cy+26*Math.sin(a));}
  g.closePath();g.stroke();
 }
 /* paneles modernos estilo balón de competición */
 for(let i=0;i<12;i++){
  const x=(i%6)*85+(i>5?42:0)+20,y=i>5?176:76;
  g.fillStyle='#141b29';
  g.beginPath();
  for(let k=0;k<5;k++){const a=k*Math.PI*2/5-Math.PI/2;g.lineTo(x+20*Math.cos(a),y+20*Math.sin(a));}
  g.closePath();g.fill();
  g.strokeStyle='#2bd47d';g.lineWidth=2;g.stroke();
  /* acento dorado central en algunos paneles */
  if(i%3===0){g.fillStyle='#f5c542';g.beginPath();g.arc(x,y,5,0,Math.PI*2);g.fill();}
 }
 BALLTEX=new THREE.CanvasTexture(c);BALLTEX.colorSpace=THREE.SRGBColorSpace;BALLTEX.anisotropy=4;
 return BALLTEX;
}

function glowTex(){
 if(GLOWTEX)return GLOWTEX;
 const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');
 const r=g.createRadialGradient(64,64,2,64,64,64);
 r.addColorStop(0,'rgba(255,252,240,1)');
 r.addColorStop(0.25,'rgba(220,238,255,0.65)');
 r.addColorStop(0.55,'rgba(120,180,255,0.18)');
 r.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=r;g.fillRect(0,0,128,128);
 GLOWTEX=new THREE.CanvasTexture(c);GLOWTEX.colorSpace=THREE.SRGBColorSpace;
 return GLOWTEX;
}

function shadowTex(){
 if(SHADTEX)return SHADTEX;
 const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');
 const r=g.createRadialGradient(32,32,2,32,32,30);
 r.addColorStop(0,'rgba(0,0,0,0.65)');
 r.addColorStop(0.55,'rgba(0,0,0,0.28)');
 r.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=r;g.fillRect(0,0,64,64);
 SHADTEX=new THREE.CanvasTexture(c);
 return SHADTEX;
}

function ledTex(){
 if(LEDTEX)return LEDTEX;
 const c=document.createElement('canvas');c.width=1024;c.height=64;const g=c.getContext('2d');
 const items=[
  {bg:'#0a1426',fg:'#f5c542',txt:'★ ESTRELLA DEL BALÓN'},
  {bg:'#082a1a',fg:'#2bd47d',txt:'TRIBANDA PRO'},
  {bg:'#1c1030',fg:'#ffffff',txt:'ARCO SPORT'},
  {bg:'#0d213a',fg:'#5aa9ff',txt:'KAIZEN PERFORMANCE'},
  {bg:'#2a1210',fg:'#ff8a4c',txt:'FELINO ELITE'},
  {bg:'#12241e',fg:'#f5c542',txt:'NORDIKA'}
 ];
 const w=1024/items.length;
 items.forEach((it,i)=>{
  g.fillStyle=it.bg;g.fillRect(i*w,0,w,64);
  g.fillStyle=it.fg;g.fillRect(i*w,0,w,4);g.fillRect(i*w,60,w,4);
  g.font='700 22px "Barlow Condensed",Arial,sans-serif';
  g.textAlign='center';g.textBaseline='middle';
  g.fillText(it.txt,i*w+w/2,33);
 });
 LEDTEX=new THREE.CanvasTexture(c);LEDTEX.wrapS=THREE.RepeatWrapping;LEDTEX.repeat.set(3,1);LEDTEX.colorSpace=THREE.SRGBColorSpace;
 return LEDTEX;
}

/* textura de dorsal para la espalda de la camiseta */
function backNumberTex(num,fg,outline){
 const c=document.createElement('canvas');c.width=256;c.height=256;const g=c.getContext('2d');
 g.clearRect(0,0,256,256);
 g.font='800 154px "Barlow Condensed","Arial Narrow",sans-serif';
 g.textAlign='center';g.textBaseline='middle';
 g.lineJoin='round';g.lineWidth=14;g.strokeStyle=outline||'rgba(0,0,0,0.55)';
 g.strokeText(String(num||10),128,136);
 g.fillStyle=fg||'#ffffff';
 g.fillText(String(num||10),128,136);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;
 return t;
}

/* ---------- geometría del estadio ---------- */
function lineMesh(x1,z1,x2,z2,w){
 const m=new THREE.Mesh(
  new THREE.PlaneGeometry(Math.hypot(x2-x1,z2-z1),w||0.12),
  new THREE.MeshBasicMaterial({color:0xf3f7fb,transparent:true,opacity:0.92})
 );
 m.rotation.x=-Math.PI/2;m.rotation.z=-Math.atan2(z2-z1,x2-x1);
 m.position.set((x1+x2)/2,0.015,(z1+z2)/2);
 return m;
}
function arcMesh(cx,cz,r,a0,a1,w){
 const g=new THREE.RingGeometry(r-(w||0.12)/2,r+(w||0.12)/2,36,1,a0,a1-a0);
 const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xf3f7fb,side:THREE.DoubleSide,transparent:true,opacity:0.92}));
 m.rotation.x=-Math.PI/2;m.position.set(cx,0.015,cz);
 return m;
}

/* red 3D deformable con ondas de impacto */
function buildNetMesh(){
 const gridTex=(()=>{
  const c=document.createElement('canvas');c.width=128;c.height=128;const g=c.getContext('2d');
  g.clearRect(0,0,128,128);
  g.strokeStyle='rgba(245,250,255,0.88)';g.lineWidth=5;
  for(let i=0;i<=128;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,128);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(128,i);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(14,6);t.colorSpace=THREE.SRGBColorSpace;
  return track(t);
 })();
 const mat=new THREE.MeshBasicMaterial({map:gridTex,transparent:true,opacity:0.75,side:THREE.DoubleSide,depthWrite:false});
 const grp=new THREE.Group();
 /* red trasera subdividida para deformarse en el punto exacto de impacto */
 const backGeo=new THREE.PlaneGeometry(GW,GH,24,10);
 const pos=backGeo.attributes.position;
 const orig=new Float32Array(pos.array.length);
 for(let i=0;i<pos.count;i++){
  const yNorm=(pos.getY(i)+GH/2)/GH; /* 0 abajo, 1 arriba */
  const zSlope=lerp(-2.2,-1.55,yNorm);
  pos.setZ(i,zSlope);
 }
 orig.set(pos.array);
 backGeo.computeVertexNormals();
 const back=new THREE.Mesh(backGeo,mat);back.position.set(0,GH/2,0);grp.add(back);
 /* techo de la red */
 const topGeo=new THREE.PlaneGeometry(GW,1.55,16,4);
 const top=new THREE.Mesh(topGeo,mat);top.rotation.x=Math.PI/2;top.position.set(0,GH,-0.775);grp.add(top);
 /* laterales */
 const sMat=mat.clone();sMat.map=gridTex.clone();sMat.map.repeat.set(4,6);track(sMat.map);
 [-1,1].forEach(s=>{
  const sg=new THREE.PlaneGeometry(1.9,GH,6,8);
  const sm=new THREE.Mesh(sg,sMat);
  sm.rotation.y=Math.PI/2;sm.position.set(s*GW/2,GH/2,-0.95);grp.add(sm);
 });
 let impT=-10,impX=0,impY=1.2;
 return {
  group:grp,
  hit(x,y,t){impX=x;impY=y;impT=t;},
  update(t){
   const dt=t-impT;if(dt<0||dt>1.6)return;
   const decay=Math.exp(-dt*3.2),wave=Math.sin(dt*22);
   for(let i=0;i<pos.count;i++){
    const ox=orig[i*3],oy=orig[i*3+1],oz=orig[i*3+2];
    const dist=Math.hypot(ox-impX,(oy+GH/2)-impY);
    const inf=Math.exp(-dist*dist*0.45)*decay;
    /* empuje hacia atrás + vibración elástica */
    const bulge=(-0.55*Math.exp(-dt*2.4)+0.22*wave)*inf;
    pos.setZ(i,oz+bulge);
   }
   pos.needsUpdate=true;
  }
 };
}

/* cielo nocturno degradado */
function buildSky(){
 const mat=new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,
  uniforms:{
   uTop:{value:new THREE.Color(0x050a14)},
   uMid:{value:new THREE.Color(0x0c1b33)},
   uHor:{value:new THREE.Color(0x162d4d)}
  },
  vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'varying vec3 vP;uniform vec3 uTop,uMid,uHor;void main(){float h=clamp(vP.y,0.0,1.0);vec3 c=mix(uHor,uMid,smoothstep(0.0,0.28,h));c=mix(c,uTop,smoothstep(0.25,0.85,h));gl_FragColor=vec4(c,1.0);}'
 });
 return new THREE.Mesh(new THREE.SphereGeometry(140,24,16),mat);
}

/* torres de focos con haces volumétricos */
function addFloodlights(s){
 const poleMat=new THREE.MeshStandardMaterial({color:0x2b3648,metalness:0.6,roughness:0.5});
 const headMat=new THREE.MeshBasicMaterial({color:0xf8fcff});
 const beamMat=new THREE.MeshBasicMaterial({color:0xbad8ff,transparent:true,opacity:0.045,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
 const spMat=new THREE.SpriteMaterial({map:glowTex(),color:0xfff6e5,transparent:true,opacity:0.9,blending:THREE.AdditiveBlending,depthWrite:false});
 /* torres de focos ligeramente más visibles en el horizonte */
 [[-38,-20],[38,-20],[-42,46],[42,46]].forEach(p=>{
  const g=new THREE.Group();
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.72,22,10),poleMat);pole.position.y=11;g.add(pole);
  const bank=new THREE.Mesh(new THREE.BoxGeometry(6.2,2.6,0.8),headMat);bank.position.set(0,21.5,0);bank.lookAt(-p[0]*0.3,0,-p[1]*0.3);g.add(bank);
  const halo=new THREE.Sprite(spMat);halo.scale.set(22,22,1);halo.position.set(0,21.5,0);g.add(halo);
  /* haz de luz volumétrico suave */
  const beam=new THREE.Mesh(new THREE.ConeGeometry(16,42,16,1,true),beamMat);
  beam.position.set(0,21.5,0);
  const tgt=new THREE.Vector3(0,0,14).sub(new THREE.Vector3(p[0],21.5,p[1])).normalize();
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),tgt);
  beam.position.addScaledVector(tgt,20);
  g.add(beam);
  g.position.set(p[0],0,p[1]);
  s.add(g);
 });
}

/* gradas y público instanciado (1 draw call para >1300 espectadores) */
function addStadiumStands(s,homeCol,awayCol){
 const concrete=new THREE.MeshStandardMaterial({color:0x1b2436,roughness:0.9});
 const wallMat=new THREE.MeshStandardMaterial({color:0x121926,roughness:0.85});
 const roofMat=new THREE.MeshStandardMaterial({color:0x222e44,metalness:0.4,roughness:0.6});
 const railMat=new THREE.MeshStandardMaterial({color:0x55647c,metalness:0.5,roughness:0.4});

 /* vallas publicitarias LED detrás de la portería y en los laterales */
 const ledM=new THREE.MeshBasicMaterial({map:ledTex()});
 const ledBack=new THREE.Mesh(new THREE.PlaneGeometry(76,1.05),ledM);
 ledBack.position.set(0,0.56,-5.8);s.add(ledBack);
 [-1,1].forEach(side=>{
  const lm=new THREE.Mesh(new THREE.PlaneGeometry(66,1.05),ledM);
  lm.rotation.y=-side*Math.PI/2;lm.position.set(side*38,0.56,22);s.add(lm);
 });
 s.userData.ledTex=ledTex();

 /* grada de fondo (9 escalones con asientos de color + cubierta iluminada) */
 const seatBackMat=new THREE.MeshStandardMaterial({color:0x23314a,roughness:0.85});
 const baseWall=new THREE.Mesh(new THREE.BoxGeometry(88,1.7,1.2),wallMat);baseWall.position.set(0,0.85,-7.6);s.add(baseWall);
 for(let k=0;k<9;k++){
  const tier=new THREE.Mesh(new THREE.BoxGeometry(92,1.15,1.45),concrete);
  tier.position.set(0,1.5+k*1.05,-8.8-k*1.32);s.add(tier);
  const strip=new THREE.Mesh(new THREE.BoxGeometry(90,0.42,0.18),seatBackMat);
  strip.position.set(0,2.22+k*1.05,-9.15-k*1.32);s.add(strip);
 }
 const roof=new THREE.Mesh(new THREE.BoxGeometry(96,0.7,16),roofMat);
 roof.position.set(0,14.8,-14.5);roof.rotation.x=0.14;s.add(roof);
 const roofLight=new THREE.Mesh(new THREE.BoxGeometry(86,0.14,0.4),new THREE.MeshBasicMaterial({color:0xdfefff}));
 roofLight.position.set(0,13.6,-7.6);s.add(roofLight);
 const rail=new THREE.Mesh(new THREE.BoxGeometry(88,0.12,0.12),railMat);rail.position.set(0,2.0,-7.1);s.add(rail);

 /* gradas laterales (izquierda y derecha) */
 [-1,1].forEach(side=>{
  for(let k=0;k<5;k++){
   const st=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.15,72),concrete);
   st.position.set(side*(41+k*1.4),1.45+k*1.05,22);s.add(st);
  }
  const sRoof=new THREE.Mesh(new THREE.BoxGeometry(12,0.6,76),roofMat);
  sRoof.position.set(side*45,11.2,22);sRoof.rotation.z=side*0.16;s.add(sRoof);
 });

 /* público instanciado denso y variado (hombros + cabeza, sin filas rígidas de peones) */
 const bodyG=new THREE.BoxGeometry(0.46,0.52,0.24);
 const headG=new THREE.SphereGeometry(0.145,7,6);
 const cMat=new THREE.MeshLambertMaterial({color:0xffffff});
 const seats=[];
 const hc=new THREE.Color(homeCol||'#1565c0'),ac=new THREE.Color(awayCol||'#e53935');
 const palette=[
  hc.clone(),hc.clone().multiplyScalar(0.8),hc.clone().lerp(new THREE.Color('#ffffff'),0.25),
  new THREE.Color('#d7e1ef'),new THREE.Color('#27354f'),new THREE.Color('#1d273c'),
  new THREE.Color('#32415c'),new THREE.Color('#475569'),ac.clone().multiplyScalar(0.85),new THREE.Color('#d9b13b')
 ];
 const skinPalette=[0xf1c29b,0xd49a6e,0xa86b43,0x6e4326].map(c=>new THREE.Color(c));
 /* fondo: más denso, con ligero escalonado y variación de anchura/altura */
 for(let k=0;k<9;k++){
  for(let i=0;i<142;i++){
   if(Math.random()<0.05)continue;
   const sx=0.88+Math.random()*0.26,sy=0.88+Math.random()*0.24;
   seats.push({
    x:-43+i*0.61+(Math.random()-0.5)*0.22,
    y:2.32+k*1.05+(sy-1)*0.2,
    z:-8.75-k*1.32+(Math.random()-0.5)*0.24,
    sx,sy,ph:Math.random()*6.28,
    col:palette[Math.floor(Math.random()*palette.length)],
    sk:skinPalette[Math.floor(Math.random()*skinPalette.length)]
   });
  }
 }
 /* laterales */
 [-1,1].forEach(side=>{
  for(let k=0;k<5;k++){
   for(let i=0;i<78;i++){
    if(Math.random()<0.12)continue;
    seats.push({
     x:side*(41+k*1.4)+(Math.random()-0.5)*0.2,
     y:2.25+k*1.05,
     z:-8+i*0.86+(Math.random()-0.5)*0.25,
     sx:0.95,sy:0.95,rotY:Math.PI/2,ph:Math.random()*6.28,
     col:palette[Math.floor(Math.random()*palette.length)],
     sk:skinPalette[i%skinPalette.length]
    });
   }
  }
 });
 const bodies=new THREE.InstancedMesh(bodyG,cMat,seats.length);
 const heads=new THREE.InstancedMesh(headG,cMat,seats.length);
 const dummy=new THREE.Object3D();
 seats.forEach((p,idx)=>{
  dummy.position.set(p.x,p.y,p.z);dummy.rotation.set(0,p.rotY||0,0);dummy.scale.set(p.sx,p.sy,1);dummy.updateMatrix();
  bodies.setMatrixAt(idx,dummy.matrix);bodies.setColorAt(idx,p.col);
  dummy.position.set(p.x,p.y+0.36*p.sy,p.z);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();
  heads.setMatrixAt(idx,dummy.matrix);heads.setColorAt(idx,p.sk);
 });
 bodies.instanceMatrix.needsUpdate=true;heads.instanceMatrix.needsUpdate=true;
 if(bodies.instanceColor)bodies.instanceColor.needsUpdate=true;
 if(heads.instanceColor)heads.instanceColor.needsUpdate=true;
 s.add(bodies,heads);

 let hype=0.10;
 const crowdCtrl={
  excite(v){hype=Math.max(hype,v||1);},
  update(t){
   if(s.userData.ledTex)s.userData.ledTex.offset.x=(t*0.04)%1;
   hype=Math.max(0.10,hype*0.992);
   const amp=hype*0.24;
   for(let idx=0;idx<seats.length;idx+=4){
    const p=seats[idx];
    const dy=Math.abs(Math.sin(t*(4+hype*6)+p.ph))*amp;
    dummy.position.set(p.x,p.y+dy,p.z);dummy.rotation.set(0,p.rotY||0,0);dummy.scale.set(p.sx,p.sy,1);dummy.updateMatrix();
    bodies.setMatrixAt(idx,dummy.matrix);
    dummy.position.set(p.x,p.y+0.36*p.sy+dy,p.z);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();
    heads.setMatrixAt(idx,dummy.matrix);
   }
   bodies.instanceMatrix.needsUpdate=true;heads.instanceMatrix.needsUpdate=true;
  }
 };
 s.userData.crowd=crowdCtrl;
 FX_LIST.push(crowdCtrl);
}

/* banderines de córner */
function addCornerFlags(s){
 const pMat=new THREE.MeshStandardMaterial({color:0xf5c542,roughness:0.4});
 const fMat=new THREE.MeshStandardMaterial({color:0xff5a1f,side:THREE.DoubleSide,roughness:0.6});
 const flags=[];
 [-34,34].forEach(x=>{
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,1.55,8),pMat);
  pole.position.set(x,0.775,0);s.add(pole);
  const flag=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.3,4,1),fMat);
  flag.position.set(x+(x>0?-0.21:0.21),1.38,0);s.add(flag);
  flags.push(flag);
 });
 FX_LIST.push({update(t){flags.forEach((f,i)=>{f.rotation.y=Math.sin(t*4+i)*0.25;});}});
}

function buildPitch(o){
 const s=new THREE.Scene();
 s.background=new THREE.Color(0x081222);
 s.fog=new THREE.FogExp2(0x091526,0.0085);
 s.add(buildSky());

 /* iluminación nocturna de estadio en 3 puntos */
 s.add(new THREE.HemisphereLight(0xcce2ff,0x1d4728,0.85));
 const key=new THREE.DirectionalLight(0xfff8ec,2.4);
 key.position.set(-18,32,22);key.castShadow=true;
 key.shadow.mapSize.set(2048,2048);
 key.shadow.bias=-0.0005;
 Object.assign(key.shadow.camera,{left:-26,right:26,top:28,bottom:-18,near:5,far:85});
 s.add(key);
 const rim=new THREE.DirectionalLight(0x88bfff,1.05);
 rim.position.set(24,22,-18);s.add(rim);

 /* césped con contorno oscuro exterior */
 const surround=new THREE.Mesh(new THREE.PlaneGeometry(110,110),new THREE.MeshStandardMaterial({color:0x11251b,roughness:0.95}));
 surround.rotation.x=-Math.PI/2;surround.position.set(0,-0.02,22);s.add(surround);

 const turfMat=new THREE.MeshStandardMaterial({map:grassTex(),roughness:0.82,metalness:0.04});
 turfMat.userData={sharedMap:true};
 const turf=new THREE.Mesh(new THREE.PlaneGeometry(72,72),turfMat);
 turf.rotation.x=-Math.PI/2;turf.position.z=24;turf.receiveShadow=true;s.add(turf);

 /* líneas reglamentarias completas */
 [
  [-34,0,34,0],[-34,0,-34,58],[34,0,34,58],
  [-20.16,0,-20.16,16.5],[20.16,0,20.16,16.5],[-20.16,16.5,20.16,16.5],
  [-9.16,0,-9.16,5.5],[9.16,0,9.16,5.5],[-9.16,5.5,9.16,5.5],
  [-34,52.5,34,52.5]
 ].forEach(a=>s.add(lineMesh(a[0],a[1],a[2],a[3])));
 /* punto de penalti y medialuna del área (hacia fuera del área, +Z) */
 const spot=new THREE.Mesh(new THREE.CircleGeometry(0.16,20),new THREE.MeshBasicMaterial({color:0xffffff}));
 spot.rotation.x=-Math.PI/2;spot.position.set(0,0.017,11);s.add(spot);
 s.add(arcMesh(0,11,9.15,-Math.PI*0.79,-Math.PI*0.21,0.12));
 /* arcos de córner y círculo central */
 s.add(arcMesh(-34,0,1.0,0,Math.PI/2,0.12));
 s.add(arcMesh(34,0,1.0,Math.PI/2,Math.PI,0.12));
 s.add(arcMesh(0,52.5,9.15,0,Math.PI*2,0.12));
 addCornerFlags(s);

 /* portería profesional con postes metálicos, escuadras traseras y red deformable */
 const postMat=new THREE.MeshStandardMaterial({color:0xf8fafc,metalness:0.25,roughness:0.28}),r=0.065;
 [[-GW/2,GH/2,0,GH],[GW/2,GH/2,0,GH]].forEach(p=>{
  const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,p[3],16),postMat);
  m.position.set(p[0],p[1],p[2]);m.castShadow=true;s.add(m);
 });
 const bar=new THREE.Mesh(new THREE.CylinderGeometry(r,r,GW+r*2,16),postMat);
 bar.rotation.z=Math.PI/2;bar.position.set(0,GH,0);bar.castShadow=true;s.add(bar);
 /* soportes traseros de la portería */
 const supMat=new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:0.6,roughness:0.4});
 [-GW/2,GW/2].forEach(x=>{
  const topS=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,1.6,8),supMat);
  topS.rotation.x=Math.PI/2;topS.position.set(x,GH,-0.8);s.add(topS);
  const backS=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,GH+0.15,8),supMat);
  backS.position.set(x,GH/2,-1.85);backS.rotation.x=-0.24;s.add(backS);
  const botS=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,2.2,8),supMat);
  botS.rotation.x=Math.PI/2;botS.position.set(x,0.03,-1.1);s.add(botS);
 });
 const botBack=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,GW,8),supMat);
 botBack.rotation.z=Math.PI/2;botBack.position.set(0,0.03,-2.2);s.add(botBack);

 const netCtrl=buildNetMesh();
 s.add(netCtrl.group);
 s.userData.net=netCtrl;
 FX_LIST.push(netCtrl);

 addStadiumStands(s,o?.kit||'#1565c0',o?.oppKit||'#e53935');
 addFloodlights(s);
 return s;
}

/* ---------- balón con sombra dinámica y estela de disparo ---------- */
function makeBall(sc){
 const mat=new THREE.MeshStandardMaterial({map:ballTex(),roughness:0.35,metalness:0.06});
 mat.userData={sharedMap:true};
 const b=new THREE.Mesh(new THREE.SphereGeometry(0.115,28,20),mat);
 b.castShadow=true;b.position.y=0.115;
 /* sombra de contacto suave en el césped: ayuda a leer la altura en cada fotograma */
 const shMat=new THREE.MeshBasicMaterial({map:shadowTex(),transparent:true,opacity:0.75,depthWrite:false});
 shMat.userData={sharedMap:true};
 const sh=new THREE.Mesh(new THREE.PlaneGeometry(0.46,0.46),shMat);
 sh.rotation.x=-Math.PI/2;sh.position.y=0.018;
 if(sc)sc.add(sh);
 /* estela de balón para disparos potentes */
 const trailPts=[];
 const tMat=new THREE.MeshBasicMaterial({color:0xf5c542,transparent:true,opacity:0.28,depthWrite:false,blending:THREE.AdditiveBlending});
 for(let i=0;i<10;i++){
  const m=new THREE.Mesh(new THREE.SphereGeometry(0.085*(1-i*0.08),10,8),tMat.clone());
  m.visible=false;if(sc)sc.add(m);trailPts.push({m,p:new THREE.Vector3(),on:false});
 }
 let prev=new THREE.Vector3(),trailOn=false,tAcc=0;
 const ctrl={
  update(t,dt){
   sh.position.x=b.position.x;sh.position.z=b.position.z;
   const h=Math.max(0,b.position.y-0.115);
   const sSc=1+h*0.35;sh.scale.set(sSc,sSc,1);
   sh.material.opacity=Math.max(0.08,0.44-h*0.07);
   /* giro realista según la dirección de desplazamiento */
   const dx=b.position.x-prev.x,dz=b.position.z-prev.z;
   const dist=Math.hypot(dx,dz);
   if(dist>0.001){b.rotation.x-=dz*5.5;b.rotation.z-=dx*5.5;}
   tAcc+=dt||0.016;
   if(trailOn&&dist>0.04&&tAcc>0.018){
    tAcc=0;
    for(let i=trailPts.length-1;i>0;i--){
     trailPts[i].p.copy(trailPts[i-1].p);trailPts[i].on=trailPts[i-1].on;
    }
    trailPts[0].p.copy(b.position);trailPts[0].on=true;
   }else if(!trailOn){
    trailPts.forEach(q=>q.on=false);
   }
   trailPts.forEach((q,i)=>{
    q.m.visible=q.on;
    if(q.on){q.m.position.copy(q.p);q.m.material.opacity=0.34*(1-i/trailPts.length);}
   });
   prev.copy(b.position);
  }
 };
 b.userData.setTrail=(on,col)=>{trailOn=!!on;if(col)trailPts.forEach(q=>q.m.material.color.set(col));};
 FX_LIST.push(ctrl);
 return b;
}

/* ---------- partículas de césped / impacto ---------- */
function spawnBurst(sc,pos,count,color,speed){
 const geo=new THREE.BoxGeometry(0.045,0.025,0.045);
 const mat=new THREE.MeshBasicMaterial({color:color||0x2e8b47});
 const pts=[];
 for(let i=0;i<(count||16);i++){
  const m=new THREE.Mesh(geo,mat);
  m.position.copy(pos);m.position.y=Math.max(0.04,m.position.y);
  const a=Math.random()*Math.PI*2,sp=(0.6+Math.random()*1.4)*(speed||2.5);
  m.userData.v=new THREE.Vector3(Math.cos(a)*sp,1.2+Math.random()*2.4,Math.sin(a)*sp);
  m.userData.life=0.5+Math.random()*0.45;
  sc.add(m);pts.push(m);
 }
 let alive=true;
 FX_LIST.push({
  update(t,dt){
   if(!alive)return;
   const d=dt||0.016;let any=false;
   pts.forEach(m=>{
    if(m.userData.life<=0){m.visible=false;return;}
    any=true;m.userData.life-=d;
    m.userData.v.y-=9.2*d;
    m.position.addScaledVector(m.userData.v,d);
    if(m.position.y<0.02){m.position.y=0.02;m.userData.v.multiplyScalar(0.3);}
    m.rotation.x+=8*d;m.rotation.z+=6*d;
   });
   if(!any)alive=false;
  }
 });
}

/* ---------- shader de equipación realista + pelo 3D + guantes ---------- */
function lumHex(hex){
 try{const c=new THREE.Color(hex);return 0.299*c.r+0.587*c.g+0.114*c.b;}catch(e){return 0.3;}
}

function footballerMaterial(cfg){
 const kitA=new THREE.Color(cfg.kit||'#1565c0');
 const kitB=new THREE.Color(cfg.kit2||(lumHex(cfg.kit)>0.6?'#182032':'#ffffff'));
 const shortsCol=new THREE.Color(cfg.shorts||(cfg.ref?'#11141c':cfg.gk?'#151822':cfg.kit2||'#ffffff'));
 const socksCol=new THREE.Color(cfg.socks||(cfg.ref?'#11141c':cfg.kit||'#1565c0'));
 const skinCol=new THREE.Color(cfg.skin||'#dfa77e');
 const bootCol=new THREE.Color(cfg.boot||'#1a1e28');
 const hairCol=new THREE.Color(cfg.hairc||'#2b1d14');
 const numFg=lumHex(cfg.kit)>0.65?'#141b2c':'#ffffff';
 const backTex=track(backNumberTex(cfg.num||10,cfg.suit?'#111':numFg,lumHex(cfg.kit)>0.65?'rgba(255,255,255,0.4)':'rgba(0,0,0,0.65)'));

 const mat=new THREE.MeshStandardMaterial({
  color:0xffffff,
  roughness:cfg.suit?0.55:0.72,
  metalness:cfg.suit?0.12:0.04
 });
 const uniforms={
  uSkin:{value:skinCol},
  uKitA:{value:kitA},
  uKitB:{value:kitB},
  uShorts:{value:shortsCol},
  uSocks:{value:socksCol},
  uBoots:{value:bootCol},
  uHair:{value:hairCol},
  uStripes:{value:cfg.st?1.0:0.0},
  uSleeveX:{value:cfg.sleeve==='la'?0.72:0.37},
  uSockY:{value:cfg.sockH==='al'?0.51:cfg.sockH==='ba'?0.33:0.44},
  uGloves:{value:cfg.gk?1.0:0.0},
  uSuit:{value:cfg.suit?1.0:0.0},
  uBeard:{value:cfg.beard&&cfg.beard!=='no'?1.0:0.0},
  uBald:{value:cfg.hair==='ca'?1.0:0.0},
  uBackTex:{value:backTex}
 };
 mat.uniforms=uniforms;
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,uniforms);
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>','#include <common>\nvarying vec3 vRestPos;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvRestPos = position;');
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>',`#include <common>
varying vec3 vRestPos;
uniform vec3 uSkin,uKitA,uKitB,uShorts,uSocks,uBoots,uHair;
uniform float uStripes,uSleeveX,uSockY,uGloves,uSuit,uBeard,uBald;
uniform sampler2D uBackTex;`)
   .replace('#include <color_fragment>',`
#include <color_fragment>
{
 vec3 rp = vRestPos;
 float ax = abs(rp.x);
 vec3 c = uSkin;
 if (uSuit > 0.5) {
  /* esmoquin de gala */
  vec3 tux = vec3(0.05, 0.06, 0.10);
  if (rp.y < 0.12) c = vec3(0.03, 0.03, 0.04);
  else if (rp.y < 1.50 && ax < 0.72) {
   c = tux;
   /* camisa blanca en V y pajarita */
   if (rp.z > 0.04 && rp.y > 1.24 && rp.y < 1.52 && ax < (rp.y - 1.20) * 0.42) c = vec3(0.95, 0.96, 0.98);
   if (rp.z > 0.06 && rp.y > 1.45 && rp.y < 1.51 && ax < 0.055) c = vec3(0.08, 0.08, 0.12);
  } else if (rp.y >= 1.50 && ax < 0.22) {
   c = uSkin;
  }
 } else {
  /* botas */
  if (rp.y < 0.125) {
   c = uBoots;
   if (rp.y < 0.032) c *= 0.45;
   else if (rp.y > 0.085 && rp.y < 0.105) c = mix(c, uKitB, 0.55);
  }
  /* medias */
  else if (rp.y < uSockY) {
   c = uSocks;
   if (rp.y > uSockY - 0.045 && rp.y < uSockY - 0.015) c = uKitB;
  }
  /* rodillas / muslo descubierto */
  else if (rp.y < 0.65) {
   c = uSkin;
  }
  /* pantalón */
  else if (rp.y < 1.015) {
   c = uShorts;
   if (ax > 0.17 && rp.y > 0.67 && rp.y < 0.99) c = mix(c, uKitA, 0.72);
   if (rp.y > 0.985) c *= 0.86;
  }
  /* torso y brazos */
  else if (rp.y < 1.52) {
   if (ax < uSleeveX) {
    /* camiseta */
    c = uKitA;
    if (uStripes > 0.5) {
     float st = step(0.5, fract((rp.x + 0.5) * 9.5));
     c = mix(uKitA, uKitB, st);
    }
    /* cuello y puños */
    if (rp.y > 1.47 && ax < 0.13) c = uKitB;
    if (ax > uSleeveX - 0.035) c = uKitB;
    /* ligero sombreado de tela en cintura y axilas */
    float clothAO = 0.92 + 0.08 * smoothstep(1.015, 1.18, rp.y);
    c *= clothAO;
    /* escudo sutil en el pecho izquierdo */
    if (rp.z > 0.06 && rp.x > 0.045 && rp.x < 0.095 && rp.y > 1.32 && rp.y < 1.375) {
     c = mix(c, uKitB, 0.45);
     if (length(vec2(rp.x - 0.07, rp.y - 1.348)) < 0.02) c = mix(c, vec3(0.92, 0.74, 0.24), 0.75);
    }
    /* dorsal en la espalda */
    if (rp.z < -0.04 && ax < 0.15 && rp.y > 1.10 && rp.y < 1.44) {
     vec2 buv = vec2((-rp.x / 0.30) + 0.5, (rp.y - 1.10) / 0.34);
     vec4 nt = texture2D(uBackTex, buv);
     c = mix(c, nt.rgb, nt.a);
    }
   } else {
    /* antebrazos y manos */
    c = uSkin;
    if (uGloves > 0.5 && ax > 0.72) c = mix(vec3(0.95, 0.96, 0.98), uKitB, 0.35);
   }
  }
  /* cuello y cabeza */
  else {
   c = uSkin;
   /* ligera sombra bajo la mandíbula */
   if (rp.y < 1.60) c *= 0.90;
  }
 }
 /* rasgos faciales estilizados + pelo en el cráneo */
 if (rp.y > 1.58 && ax < 0.16) {
  /* pelo en coronilla y nuca */
  if (uBald < 0.5 && (rp.y > 1.755 || (rp.z < -0.01 && rp.y > 1.645) || (rp.y > 1.735 && ax > 0.06))) {
   c = uHair;
  }
  /* cara frontal (+Z) */
  if (rp.z > 0.055) {
   /* ojos */
   float eyeL = length(vec2((rp.x + 0.036) * 1.1, (rp.y - 1.702) * 1.5));
   float eyeR = length(vec2((rp.x - 0.036) * 1.1, (rp.y - 1.702) * 1.5));
   if (eyeL < 0.016 || eyeR < 0.016) c = vec3(0.94, 0.95, 0.96);
   if (eyeL < 0.009 || eyeR < 0.009) c = vec3(0.10, 0.11, 0.14);
   /* cejas */
   if (rp.y > 1.718 && rp.y < 1.730 && ax > 0.018 && ax < 0.056) c = mix(c, uHair * 0.85, 0.85);
   /* sombra nariz y boca */
   if (ax < 0.012 && rp.y > 1.662 && rp.y < 1.696) c *= 0.91;
   if (ax < 0.025 && rp.y > 1.638 && rp.y < 1.646) c *= 0.78;
   /* barba opcional */
   if (uBeard > 0.5 && rp.y < 1.648 && rp.y > 1.595 && ax < 0.075) c = mix(c, uHair, 0.65);
  }
 }
 diffuseColor.rgb *= c;
}
`);
 };
 mat.customProgramCacheKey=()=>'footballer_kit_v2';
 return mat;
}

/* pelo 3D unido al hueso de la cabeza */
function attachHair(P,style,color){
 if(!style||style==='ca'||style==='ra')return;
 const head=boneOf(P,/head$/i);if(!head)return;
 const m=new THREE.MeshStandardMaterial({color:new THREE.Color(color||'#2b1d14'),roughness:0.85,metalness:0.05});
 const g=new THREE.Group();
 /* en el rig el hueso head apunta hacia arriba (+Y local) desde la base del cráneo */
 const cap=new THREE.Mesh(new THREE.SphereGeometry(0.112,14,10,0,Math.PI*2,0,Math.PI*0.62),m);
 cap.position.set(0,0.115,-0.01);g.add(cap);
 if(style==='tu'){
  const t=new THREE.Mesh(new THREE.SphereGeometry(0.078,12,10),m);
  t.scale.set(0.95,0.62,1.25);t.position.set(0,0.195,0.028);t.rotation.x=-0.18;g.add(t);
 }else if(style==='af'){
  const a=new THREE.Mesh(new THREE.SphereGeometry(0.165,14,12),m);
  a.position.set(0,0.155,-0.01);g.add(a);
 }else if(style==='ri'){
  for(let i=0;i<9;i++){
   const ang=i/9*Math.PI*2;
   const r=new THREE.Mesh(new THREE.SphereGeometry(0.048,8,8),m);
   r.position.set(Math.cos(ang)*0.085,0.18+Math.sin(i*2)*0.02,Math.sin(ang)*0.085-0.01);g.add(r);
  }
 }else if(style==='mo'){
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.052,10,8),m);
  b.position.set(0,0.21,-0.08);g.add(b);
 }else if(style==='co2'){
  const p=new THREE.Mesh(new THREE.CylinderGeometry(0.026,0.04,0.18,8),m);
  p.position.set(0,0.10,-0.13);p.rotation.x=0.35;g.add(p);
 }else if(style==='me'||style==='rs'){
  const bk=new THREE.Mesh(new THREE.CylinderGeometry(0.105,0.125,0.20,12,1,false,Math.PI*0.35,Math.PI*1.3),m);
  bk.position.set(0,0.07,-0.03);g.add(bk);
 }
 head.add(g);
}

/* guantes de portero en ambas manos */
function attachGloves(P,col){
 const gm=new THREE.MeshStandardMaterial({color:new THREE.Color(col||'#f8fafc'),roughness:0.6});
 ['/hand.?l$/i','/hand.?r$/i'].forEach((s,i)=>{
  const h=boneOf(P,i?/hand.?r$/i:/hand.?l$/i);if(!h)return;
  const g=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.13,0.055),gm);
  g.position.set(0,0.06,0);h.add(g);
 });
}

function normalizeCfg(colorOrCfg,extra){
 if(typeof colorOrCfg==='string')return Object.assign({kit:colorOrCfg},extra||{});
 return Object.assign({},colorOrCfg||{},extra||{});
}

function makePlayer(kind,colorOrCfg,extra){
 const cfg=normalizeCfg(colorOrCfg,extra);
 const src=ASSETS[kind],obj=skClone(src.scene);
 const kitMat=footballerMaterial(cfg);
 obj.traverse(o=>{
  if(o.isMesh){
   o.castShadow=true;o.receiveShadow=true;
   o.material=kitMat;
  }
 });
 if(cfg.alt){const sy=Math.max(0.92,Math.min(1.09,(cfg.alt||180)/180));obj.scale.set(1,sy,1);}
 const mixer=new THREE.AnimationMixer(obj),clips={};
 src.animations.forEach(c=>clips[c.name]=c);
 const bone=re=>{let f=null;obj.traverse(o=>{if(!f&&o.isBone&&re.test(o.name))f=o;});return f;};
 const P={
  obj,mixer,cur:null,cfg,
  hips:bone(/(hips|pelvis)$/i),
  thighR:bone(/thigh.?r$/i),shinR:bone(/(shin.?r|calf_r)$/i),
  thighL:bone(/thigh.?l$/i),shinL:bone(/(shin.?l|calf_l)$/i),
  spine:bone(/spine.?0?0?3$|spine_03$/i),spine1:bone(/spine.?0?0?1$|spine_01$/i),
  armL:bone(/upper_?arm.?l$/i),armR:bone(/upper_?arm.?r$/i),
  foreL:bone(/(forearm.?l|lowerarm_l)$/i),foreR:bone(/(forearm.?r|lowerarm_r)$/i),
  play(name,fade,once,speed){
   const c=clips[name];if(!c)return;
   /* un gesto acaba un paso más allá: al enlazar, el jugador se queda donde ha llegado */
   const v=P.avance();if(v)P.corre={v,t:fade||0.18,d:fade||0.18};
   const a=mixer.clipAction(c);a.reset();
   a.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat);
   a.clampWhenFinished=!!once;
   if(speed)a.timeScale=speed;else a.timeScale=1;
   if(P.cur&&P.cur!==a)P.cur.crossFadeTo(a,fade||0.18,false);
   /* sin animación previa se coloca ya en la primera postura: si no, se vería un fotograma en cruz */
   const nuevo=!P.cur;a.play();P.cur=a;if(nuevo)mixer.update(0);
  },
  /* tocar el balón dentro de `falta` segundos */
  gesto(name,falta,fade){P.play(name,fade||0.001,true);P.cur.time=Math.max(0,P.contacto(name)-falta);mixer.update(0);P.hecho=name;},
  gestoUna(name,falta,fade){if(P.hecho!==name)P.gesto(name,falta,fade);},
  contacto:name=>clips[name].userData.contacto,
  /* centro del balón en el contacto: respecto al jugador, en el campo, y dónde colocarse para que coincida con un punto */
  toque:name=>clips[name].userData.punto.clone().multiply(obj.scale),
  mundo:name=>P.toque(name).applyAxisAngle(ARRIBA,obj.rotation.y).add(obj.position),
  sitio(name,punto,giro){const d=P.toque(name).applyAxisAngle(ARRIBA,giro);return new THREE.Vector3(punto.x-d.x,0,punto.z-d.z);},
  avance(){
   const c=P.cur&&P.cur.getClip(),u=c&&c.userData;if(!u||!u.gesto||u.bucle||!u.avance.lengthSq())return null;
   return u.avance.clone().multiplyScalar(Math.min(1,P.cur.time/c.duration)).applyAxisAngle(ARRIBA,obj.rotation.y);
  },
  /* pasa a la posición del objeto lo que ha avanzado el gesto, sin transición (la postura siguiente parte del origen) */
  asienta(){const v=P.avance();if(v){obj.position.add(v);mixer.stopAllAction();P.cur=null;}},
  encadena(name){P.asienta();P.play(name,0.001,true);},
  reinicia(name){mixer.stopAllAction();P.cur=P.corre=P.vuelo=P.hecho=null;obj.position.y=0;P.play(name);},
  paso(dt){
   mixer.update(dt);
   if(P.corre){const q=Math.min(dt,P.corre.t);obj.position.addScaledVector(P.corre.v,q/P.corre.d);P.corre.t-=q;if(P.corre.t<=0)P.corre=null;}
  }
 };
 attachHair(P,cfg.hair||'co',cfg.hairc||'#2b1d14');
 if(cfg.gk)attachGloves(P,cfg.kit2||'#ffffff');
 return P;
}

/* ---------- gestos de fútbol (gestos.js) dentro de una escena ---------- */
const HAND_L=/hand.?l$/i,HAND_R=/hand.?r$/i;
/* giro para mirar de un punto a otro */
function rumbo(a,b){return Math.atan2(b.x-a.x,b.z-a.z);}
/* carrera hasta el sitio justo y gesto con el contacto en tc; el pie de apoyo llega al suelo a la vez que el jugador a su sitio */
function golpea(P,nombre,t,tc,desde,fin,arranque){
 const c=P.contacto(nombre),llega=tc-c+0.14;
 if(t<=llega+0.1)P.obj.position.lerpVectors(desde,fin,Math.pow(Math.max(0,Math.min(1,t/llega)),arranque||1));
 if(t>=tc-c)P.gestoUna(nombre,tc-t,0.1);
}
/* el portero elige la parada según adónde va el balón y llega con las manos en tc; si `falla`, se queda corto */
function vuela(gk,t,tc,meta,falla){
 if(!gk.vuelo){
  const b=gk.obj.position,dx=meta.x-b.x,lado=dx>0?'L':'R';
  const n=Math.abs(dx)<0.8?(meta.y>1.6?'paradaAlta':'blocaje'):(meta.y<0.6?'estiradaBaja':'estirada')+lado;
  if(t<tc-gk.contacto(n))return;
  const d=meta.clone().sub(gk.mundo(n)),lim=(v,a,z)=>Math.max(a,Math.min(z,v));
  d.set(lim(d.x,-1.1,1.1),lim(d.y,-0.45,0.5),lim(d.z,-0.6,0.6));
  if(falla){d.x-=Math.sign(dx)*0.55;d.y-=0.25;}
  gk.vuelo={n,base:b.clone(),d,lado:/^estirada/.test(n)?lado:null};
  gk.gesto(n,tc-t,0.08);
 }
 const v=gk.vuelo;if(v.fin)return;
 const k=ease((t-tc+0.3)/0.3),baja=1-ease((t-tc)/0.3);
 gk.obj.position.set(v.base.x+v.d.x*k,Math.max(v.d.y*k*baja,-0.45),v.base.z+v.d.z*k);
}
function levanta(gk){const v=gk.vuelo;if(!v||v.fin||!v.lado)return;v.fin=1;gk.obj.position.y=0;gk.encadena('levantar'+v.lado);}
/* balón sujeto entre las dos manos */
function enManos(P,ball){
 P.obj.updateMatrixWorld(true);
 const a=boneOf(P,HAND_L).getWorldPosition(new THREE.Vector3()),b=boneOf(P,HAND_R).getWorldPosition(new THREE.Vector3());
 const ca=boneOf(P,/(forearm|lowerarm).?l$/i).getWorldPosition(new THREE.Vector3()),cb=boneOf(P,/(forearm|lowerarm).?r$/i).getWorldPosition(new THREE.Vector3());
 const d=a.clone().sub(ca).add(b.clone().sub(cb)).normalize();
 ball.position.copy(a.add(b).multiplyScalar(0.5)).addScaledVector(d,0.12);ball.position.y=Math.max(0.115,ball.position.y);
}

const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
const easeOut=t=>t<0?0:t>1?1:1-(1-t)*(1-t);
const lerp=(a,b,t)=>a+(b-a)*t;

/* trayectoria parabólica + curva lateral opcional (efecto Magnus) */
function ballAt(a,b,t,h,curve){
 t=Math.max(0,Math.min(1,t));
 const arc=Math.sin(t*Math.PI);
 return new THREE.Vector3(
  lerp(a.x,b.x,t)+arc*(curve||0),
  lerp(a.y,b.y,t)+arc*(h||0),
  lerp(a.z,b.z,t)
 );
}

/* helpers de configuración de jugadores desde las opciones o */
function meCfg(o){
 const L=o.look||{};
 return {
  kit:o.kit||'#1565c0',kit2:o.kit2||'#ffffff',st:!!o.st,
  shorts:o.shorts||o.kit2||'#ffffff',socks:o.socks||o.kit||'#1565c0',
  skin:L.skin||'#e6b48c',hair:L.hair||'co',hairc:L.hairc||'#2b1d14',beard:L.beard||'no',
  num:o.num||L.num||10,sleeve:L.sleeve||'co',sockH:L.socks||'no',boot:o.boot||'#1e88e5',alt:L.alt||180
 };
}
function mateCfg(o,n){
 const skins=['#f2ccb0','#dfa77e','#b87a52','#784a2c'],hairs=['co','de','ri','tu','ra'],hcs=['#1b1410','#4a2e1c','#c49a52','#2b1d14'];
 const i=(n||1)%4;
 return {kit:o.kit||'#1565c0',kit2:o.kit2||'#ffffff',st:!!o.st,shorts:o.shorts||o.kit2||'#ffffff',socks:o.socks||o.kit||'#1565c0',skin:skins[i],hair:hairs[i],hairc:hcs[i],num:7+((n||1)*3)%18,boot:'#222630'};
}
function oppCfg(o,n){
 const skins=['#e8bd9c','#c98c62','#f3d0b5','#8a5634'],hairs=['co','tu','ra','de'],hcs=['#1d1510','#4a2e1c','#b08542','#231914'];
 const i=(n||2)%4;
 const k1=o.oppKit||'#d32f2f',k2=o.oppKit2||'#ffffff';
 return {kit:k1,kit2:k2,st:!!o.oppSt,shorts:k2,socks:k1,skin:skins[i],hair:hairs[i],hairc:hcs[i],num:2+((n||1)*4)%19,boot:'#181c24'};
}
function gkCfg(o,mine){
 const k1=mine?(lumHex(o.kit)>0.5?'#1e88e5':'#f5c542'):'#f5c542';
 return {kit:k1,kit2:'#141926',shorts:'#141926',socks:k1,skin:'#e2ae86',hair:'co',hairc:'#2a1d15',num:1,sleeve:'la',gk:true,boot:'#ff5a1f'};
}

/* ---------- celebraciones ---------- */
const CELEB=['dance','jump','yes','slide','fold','punch','grada','grupo'];
function celebrate(sc,scorer,o,mate,t0,kind){
 let P=scorer;const useB=kind==='yes'||kind==='slide'||kind==='fold';
 const cfg=scorer.cfg||meCfg(o);
 if(useB){
  P=makePlayer('b',cfg);P.obj.position.copy(scorer.obj.position);P.obj.rotation.y=Math.PI;
  sc.add(P.obj);scorer.obj.visible=false;
 }
 if(kind==='dance')P.play('Dance_Loop',0.25);
 else if(kind==='jump')P.play('Jump_Start',0.15,true);
 else if(kind==='yes')P.play('Yes',0.15);
 else if(kind==='slide'){P.play('Slide_Start',0.15,true);spawnBurst(sc,P.obj.position,18,0x2e8b47,2.4);}
 else if(kind==='punch')P.play('Punch_Jab',0.15);
 else if(kind==='grada')P.play('Spell_Simple_Shoot',0.15,true);
 else if(kind==='grupo'){
  P.play('Jump_Loop',0.18);
  for(let i=0;i<3;i++){
   const m=makePlayer(i===1?'b':'a',mateCfg(o,i+2)),a=Math.PI*(0.3+i*0.35);
   m.obj.position.set(P.obj.position.x+Math.cos(a)*1.35,0,P.obj.position.z+Math.sin(a)*1.35);
   m.obj.lookAt(P.obj.position.x,0,P.obj.position.z);sc.add(m.obj);
   m.play(i===1?'Yes':'Jump_Loop',0.1);EXTRA.push(m);
  }
 } else P.play('Idle_FoldArms_Loop',0.25);
 if(mate)mate.play('Sprint_Loop',0.2);
 if(sc.userData.crowd)sc.userData.crowd.excite(1.3);
 return {P,kind,t0};
}

/* ---------- utilidades: cámara suave, sacudida, árbitro, trofeo, confeti, coche ---------- */
function camRig(pos,look){
 CAM.position.copy(pos);CAM.lookAt(look);
 const curLook=look.clone();let shake=0;
 return {
  shake(v){shake=Math.max(shake,v||0.18);},
  /* cambio de plano, una sola vez por escena */
  corte(pos,look){if(this.cortado)return;this.cortado=true;CAM.position.copy(pos);curLook.copy(look);},
  go(toPos,toLook,speed,fov){
   const k=speed||0.06;
   CAM.position.lerp(toPos,k);
   curLook.lerp(toLook,k*1.25);
   if(fov&&Math.abs(CAM.fov-fov)>0.1){CAM.fov=lerp(CAM.fov,fov,0.06);CAM.updateProjectionMatrix();}
   if(shake>0.004){
    CAM.position.x+=(Math.random()-0.5)*shake;
    CAM.position.y+=(Math.random()-0.5)*shake*0.7;
    shake*=0.86;
   }else shake=0;
   CAM.lookAt(curLook);
  }
 };
}

function boneOf(P,re){let f=null;P.obj.traverse(o=>{if(!f&&o.isBone&&re.test(o.name))f=o;});return f;}
const ARM={x:0,y:0,z:2.4,lx:0,ly:0,lz:2.4};export function debugArm(a){Object.assign(ARM,a);}
function armsUp(P,k,one){
 const L=boneOf(P,/upper_?arm.?l$/i),Rr=boneOf(P,/upper_?arm.?r$/i);k=Math.max(0,Math.min(1,k));
 if(Rr){Rr.rotation.x+=ARM.x*k;Rr.rotation.y+=ARM.y*k;Rr.rotation.z+=ARM.z*k;}
 if(L&&!one){L.rotation.x+=ARM.lx*k;L.rotation.y+=ARM.ly*k;L.rotation.z+=ARM.lz*k;}
}
function holdInHand(P,mesh,left){const h=boneOf(P,left?/hand.?l$/i:/hand.?r$/i);if(h)h.add(mesh);return mesh;}
function referee(sc,x,z){
 const r=makePlayer('a',{kit:'#181c26',kit2:'#f5c542',shorts:'#11141c',socks:'#11141c',skin:'#e0b08a',hair:'ra',hairc:'#2a2018',num:0,ref:true,boot:'#111'});
 r.obj.position.set(x,0,z);sc.add(r.obj);r.play('Idle_Loop');return r;
}
function cardMesh(c){
 return new THREE.Mesh(new THREE.BoxGeometry(0.068,0.10,0.005),new THREE.MeshBasicMaterial({color:c==='r'?0xe53935:0xf5c542}));
}
function trophyMesh(){
 const g=new THREE.Group(),mat=new THREE.MeshStandardMaterial({color:0xf5c542,metalness:0.92,roughness:0.18});
 const pts=[];for(let i=0;i<=14;i++){const t=i/14;pts.push(new THREE.Vector2(0.04+0.11*Math.sin(t*Math.PI*0.88)+(t>0.85?0.055:0),t*0.44));}
 const cup=new THREE.Mesh(new THREE.LatheGeometry(pts,24),mat);cup.position.y=0.11;g.add(cup);
 const base=new THREE.Mesh(new THREE.CylinderGeometry(0.095,0.12,0.11,24),new THREE.MeshStandardMaterial({color:0x1b1d24,metalness:0.4,roughness:0.4}));base.position.y=0.055;g.add(base);
 [-1,1].forEach(s=>{const h=new THREE.Mesh(new THREE.TorusGeometry(0.065,0.013,8,18,Math.PI),mat);h.position.set(s*0.14,0.38,0);h.rotation.z=s*Math.PI/2;g.add(h);});
 return g;
}
function confetti(sc,n,area,gold){
 const g=new THREE.Group(),cols=gold?[0xf5c542,0xfff3c4,0xffffff]:[0xf5c542,0xe53935,0x2bd47d,0x5aa9ff,0xffffff];
 for(let i=0;i<n;i++){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(0.09,0.14),new THREE.MeshBasicMaterial({color:cols[i%cols.length],side:THREE.DoubleSide}));
  m.position.set((Math.random()-0.5)*area,2.5+Math.random()*6,(Math.random()-0.5)*area);
  m.userData.v=0.7+Math.random()*0.9;m.userData.r=1.5+Math.random()*3.5;m.userData.sw=Math.random()*6.28;g.add(m);
 }
 sc.add(g);
 return {upd(dt){g.children.forEach(m=>{m.position.y-=m.userData.v*dt;m.position.x+=Math.sin(m.position.y*2+m.userData.sw)*0.3*dt;m.rotation.x+=m.userData.r*dt;m.rotation.y+=dt*2;if(m.position.y<0.05)m.position.y=7.5;});}};
}
function carMesh(color){
 const g=new THREE.Group();
 const paint=new THREE.MeshStandardMaterial({color:color||'#c62828',metalness:0.75,roughness:0.2});
 const dark=new THREE.MeshStandardMaterial({color:0x141923,metalness:0.4,roughness:0.5});
 const glass=new THREE.MeshStandardMaterial({color:0x1b3048,metalness:0.7,roughness:0.1,transparent:true,opacity:0.65});
 const body=new THREE.Mesh(new THREE.BoxGeometry(1.95,0.48,4.35),paint);body.position.y=0.52;body.castShadow=true;g.add(body);
 const hood=new THREE.Mesh(new THREE.BoxGeometry(1.85,0.22,1.6),paint);hood.position.set(0,0.74,1.1);hood.rotation.x=0.14;g.add(hood);
 const cab=new THREE.Mesh(new THREE.BoxGeometry(1.62,0.44,1.9),glass);cab.position.set(0,0.96,-0.22);g.add(cab);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(1.56,0.08,1.5),paint);roof.position.set(0,1.19,-0.25);g.add(roof);
 const spo=new THREE.Mesh(new THREE.BoxGeometry(1.85,0.06,0.26),dark);spo.position.set(0,0.9,-2.05);g.add(spo);
 /* faros delanteros y pilotos traseros */
 const hlM=new THREE.MeshBasicMaterial({color:0xfff6d6}),tlM=new THREE.MeshBasicMaterial({color:0xff2a2a});
 [-0.68,0.68].forEach(x=>{
  const hl=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.12,0.06),hlM);hl.position.set(x,0.58,2.18);g.add(hl);
  const tl=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.10,0.06),tlM);tl.position.set(x,0.62,-2.18);g.add(tl);
 });
 const rimM=new THREE.MeshStandardMaterial({color:0xd8e0ec,metalness:0.85,roughness:0.2});
 [[-0.96,1.35],[0.96,1.35],[-0.96,-1.35],[0.96,-1.35]].forEach(p=>{
  const w=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.35,0.28,20),dark);
  w.rotation.z=Math.PI/2;w.position.set(p[0],0.35,p[1]);w.castShadow=true;g.add(w);
  const rm=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.29,14),rimM);
  rm.rotation.z=Math.PI/2;rm.position.set(p[0],0.35,p[1]);g.add(rm);
 });
 return g;
}

/* ====================== ESCENAS DE PARTIDO ====================== */
function scenePen(sc,o){
 const me=makePlayer('a',meCfg(o)),gk=makePlayer('a',gkCfg(o,false)),ball=makeBall(sc);
 gk.obj.position.set(0,0,0.25);sc.add(me.obj,gk.obj,ball);ball.position.set(0,0.115,11);
 const ref=referee(sc,5.2,12.8);ref.obj.lookAt(0,0,11);
 me.play('Jog_Fwd_Loop',0.1,false,1.1);gk.play('guardia');
 const aim=o.aim||{d:'cen',h:'media',w:'media'},out=o.out||'gol',gd=o.gkDir||'cen',pw={suave:0,media:0.5,fuerte:1}[aim.w];
 let tx={izq:-2.75,cen:0,der:2.75}[aim.d],ty={abajo:0.28,media:1.22,arriba:2.12}[aim.h],tz=-0.5;
 if(out==='fuera'){if(aim.h==='arriba')ty=3.2;else tx=aim.d==='der'?4.4:aim.d==='izq'?-4.4:tx+4.2;tz=-3.5;}
 const gx={izq:-2.45,cen:0,der:2.45}[gd],tKick=1.32,fly=lerp(0.72,0.36,pw),tHit=tKick+fly;
 if(out==='parada'){tx=gx;ty=Math.min(1.55,ty);tz=0.55;}
 const start=new THREE.Vector3(0,0.115,11),end=new THREE.Vector3(tx,ty,tz),rebound=new THREE.Vector3(tx*1.45+(tx?0:1.6),0.115,4.8);
 const giro=Math.PI-0.24,fin=me.sitio('chut',start,giro),desde=fin.clone().add(new THREE.Vector3(-1.05,0,3.1));
 me.obj.position.copy(desde);me.obj.rotation.y=giro;
 let cel=null,kicked=0,hitDone=0;
 const cam=camRig(new THREE.Vector3(-0.7,1.65,17.4),new THREE.Vector3(0,1.1,1));
 return {
  len:out==='gol'?6.2:5.1,
  cap:{gol:'¡GOOOL!',parada:'¡PARADÓN!',fuera:'¡FUERA!'}[out],
  sub:out==='gol'?(o.meName?o.meName+' marca desde los once metros':''):'',
  tCap:tHit+0.08,
  slowWindow:[tKick-0.1,tKick+0.3],
  cinematicAt:out==='gol'?tHit+0.45:99,
  update(t){
   golpea(me,'chut',t,tKick,desde,fin,1.35);
   if(t>=tKick&&!kicked){kicked=1;spawnBurst(sc,start,14,0x2e8b47,2.8);ball.userData.setTrail(pw>=0.5,'#f5c542');cam.shake(0.08+pw*0.09);}
   if(out==='parada')vuela(gk,t,tHit,end);
   else if(gd!=='cen')vuela(gk,t,tHit,new THREE.Vector3(gx,ty,0.4),Math.sign(gx)===Math.sign(tx));
   if(t<tKick)ball.position.copy(start);
   else if(t<tHit)ball.position.copy(ballAt(start,end,(t-tKick)/fly,out==='fuera'&&aim.h==='arriba'?0.65:0.22,aim.d==='izq'?-0.22:aim.d==='der'?0.22:0));
   else {
    ball.userData.setTrail(false);
    if(!hitDone){
     hitDone=1;
     if(out==='gol'){sc.userData.net.hit(tx,ty,t);sc.userData.crowd.excite(1.5);cam.shake(0.14);}
     else if(out==='parada'){spawnBurst(sc,end,12,0xffffff,2.0);cam.shake(0.12);}
    }
    if(out==='parada')ball.position.copy(ballAt(end,rebound,(t-tHit)/0.75,0.85));
    else if(out==='gol')ball.position.copy(ballAt(end,new THREE.Vector3(tx*0.88,0.115,-1.7),(t-tHit)/0.55,0.06));
   }
   if(t>tKick+0.95&&t>tHit+0.55&&!cel){
    if(out==='gol'){me.asienta();me.obj.rotation.y=0;cel=celebrate(sc,me,o,null,t,pick2(CELEB));}
    else{me.play('lamento',0.25,true);cel={P:me};}
   }
   if(out!=='gol'&&t>tHit+0.95)levanta(gk);
   if(cel&&cel.kind==='slide'&&t>cel.t0+0.45&&t<cel.t0+2.1)cel.P.obj.position.z+=0.042;
   if(t<tKick)cam.go(new THREE.Vector3(-0.4,1.65,16.4),new THREE.Vector3(0,1.1,2),0.04,38);
   else if(t<tHit+0.55)cam.go(new THREE.Vector3(tx?tx*0.25:1.3,1.8,14.5),new THREE.Vector3(tx*0.5,1.2,0),0.08,34);
   else{const p=(cel&&cel.P?cel.P:me).obj.position,s=out==='gol'?1:-1;if(s<0)cam.corte(new THREE.Vector3(p.x+1.6,1.6,p.z-4.6),new THREE.Vector3(p.x,1.15,p.z));cam.go(new THREE.Vector3(p.x+2.4,1.85,p.z+4.1*s),new THREE.Vector3(p.x,1.15,p.z),0.045,36);}
   if(t<tKick)armsUp(ref,0.55,true);
  },
  mixers:()=>[me,gk,ref].concat(cel&&cel.P&&cel.P!==me?[cel.P]:[])
 };
}

function sceneGol(sc,o){
 const me=makePlayer('a',meCfg(o)),df=makePlayer('a',oppCfg(o,1)),df2=makePlayer('a',oppCfg(o,2)),gk=makePlayer('a',gkCfg(o,false)),ball=makeBall(sc),dribble=!!o.dribble;
 const side=Math.random()<0.5?-1:1,gd=-side;
 sc.add(me.obj,df.obj,df2.obj,gk.obj,ball);
 df.obj.position.set(side*3.2,0,17.2);df.obj.rotation.y=0;
 df2.obj.position.set(-side*2.8,0,19.5);df2.obj.rotation.y=Math.PI*0.8;
 gk.obj.position.set(0,0,0.4);
 df.play('Jog_Fwd_Loop');df2.play('Sprint_Loop');gk.play('guardia');
 /* sin regate, primero controla un pase y después arranca */
 const tCtl=0.5,tRun=dribble?0:0.82,tShot=dribble?2.55:2.6,fly=0.52,shotFrom=new THREE.Vector3(side*1.8,0.115,dribble?12.2:14.8);
 const goalT=new THREE.Vector3(gd*2.85,0.65+Math.random()*1.35,-0.5);
 const giro=Math.PI+side*0.2,fin=me.sitio('chut',shotFrom,giro),desde=new THREE.Vector3(side*5.2,0,dribble?26.5:25);
 me.obj.position.copy(desde);me.obj.rotation.y=giro;me.play(dribble?'Sprint_Loop':'Idle_Loop');
 const ctl=me.mundo('control'),pase=new THREE.Vector3(-side*7,0.115,20);
 let cel=null,kicked=0,hitDone=0,run=dribble?1:0;
 const cam=camRig(new THREE.Vector3(side*10.5,3.4,30.5),new THREE.Vector3(side*2,1.1,16));
 return {
  len:dribble?6.5:7.0,cap:'¡GOOOL!',sub:o.meName?(dribble?o.meName+' · Jugada individual':o.meName+' define a la perfección'):'',
  tCap:tShot+0.55,slowWindow:[tShot-0.1,tShot+0.28],cinematicAt:tShot+0.6,
  update(t){
   const regate=dribble&&t>1.15&&t<2.05,feint=regate?Math.sin((t-1.15)/0.9*Math.PI*2)*0.75:0;
   if(!dribble&&t>=tCtl-0.3)me.gestoUna('control',tCtl-t,0.12);
   if(t>=tRun){
    if(!run){run=1;me.play('Sprint_Loop',0.16);}
    golpea(me,'chut',t-tRun,tShot-tRun,desde,fin,1.1);
    if(t<tShot-0.36){me.obj.position.x+=feint;me.obj.rotation.y=giro+(regate?Math.cos((t-1.15)/0.9*Math.PI*2)*0.35:0);}
   }
   const x=me.obj.position.x,z=me.obj.position.z,pies=new THREE.Vector3(x-0.2*side,0.115,z-0.75);
   if(t<tCtl&&!dribble)ball.position.copy(ballAt(pase,ctl,t/tCtl,0));
   else if(t<tShot){
    if(!dribble)pies.lerpVectors(ctl,pies,Math.min(1,(t-tCtl)/0.5));
    ball.position.lerpVectors(pies,shotFrom,ease((t-tShot+0.45)/0.4));
   }
   if(t<tShot){
    df.obj.position.lerp(new THREE.Vector3(x-side*1.3,0,z-1.2),0.035);df.obj.lookAt(x,0,z);
    df2.obj.position.lerp(new THREE.Vector3(x-side*2.6,0,z+0.8),0.028);df2.obj.lookAt(x,0,z);
   }
   if(dribble&&t>1.65&&!df.f){df.f=1;df.play('Death01',0.12,true);spawnBurst(sc,df.obj.position,10,0x2e8b47,1.8);}
   if(t>=tShot&&!kicked){kicked=1;spawnBurst(sc,shotFrom,15,0x2e8b47,3.0);ball.userData.setTrail(true,'#f5c542');cam.shake(0.14);df2.play('Idle_Loop',0.25);if(!df.f)df.play('Idle_Loop',0.25);}
   vuela(gk,t,tShot+fly,goalT,true);
   if(t>=tShot){
    const u=(t-tShot)/fly;
    if(u<=1)ball.position.copy(ballAt(shotFrom,goalT,u,0.32,-side*0.45));
    else{
     ball.userData.setTrail(false);
     if(!hitDone){hitDone=1;sc.userData.net.hit(goalT.x,goalT.y,t);sc.userData.crowd.excite(1.6);cam.shake(0.15);df2.play('lamento',0.25,true);if(!df.f)df.play('lamento',0.35,true);}
     ball.position.copy(ballAt(goalT,new THREE.Vector3(goalT.x*0.85,0.115,-1.7),(t-tShot-fly)/0.55,0.05));
    }
   }
   if(t>tShot+0.92&&!cel){me.asienta();me.obj.rotation.y=0;cel=celebrate(sc,me,o,null,t,pick2(CELEB));}
   if(cel&&cel.kind==='slide'&&t<cel.t0+2.1)cel.P.obj.position.z+=0.042;
   const p=(cel&&cel.P?cel.P:me).obj.position;
   if(t<tShot+0.55)cam.go(new THREE.Vector3(p.x+side*5.2,2.45,p.z+6.8),new THREE.Vector3(p.x*0.45,1.05,p.z-5.5),0.06,39);
   else cam.go(new THREE.Vector3(p.x+2.6,1.85,p.z+4.2),new THREE.Vector3(p.x,1.15,p.z),0.045,35);
  },
  mixers:()=>[me,df,df2,gk].concat(cel&&cel.P&&cel.P!==me?[cel.P]:[])
 };
}

function sceneAsis(sc,o){
 const me=makePlayer('a',meCfg(o)),mt=makePlayer('a',mateCfg(o,2)),df=makePlayer('a',oppCfg(o,1)),gk=makePlayer('a',gkCfg(o,false)),ball=makeBall(sc);
 const side=Math.random()<0.5?-1:1,raso=Math.random()<0.5,toque=raso?'pase':'chut';
 sc.add(me.obj,mt.obj,df.obj,gk.obj,ball);
 df.obj.position.set(-side*1.2,0,15.5);df.obj.rotation.y=Math.PI;
 gk.obj.position.set(0,0,0.4);
 me.play('Jog_Fwd_Loop');mt.play('Sprint_Loop');df.play('Sprint_Loop');gk.play('guardia');
 const tPass=1.25,tShot=2.35,fly=0.44,pf=new THREE.Vector3(side*13.4,0.115,13.6),rcv=new THREE.Vector3(-side*0.8,0.115,9.4),goalT=new THREE.Vector3(side*2.75,0.6+Math.random()*1.3,-0.5);
 const g1=rumbo(pf,rcv),f1=me.sitio(toque,pf,g1),d1=f1.clone().add(new THREE.Vector3(-Math.sin(g1),0,-Math.cos(g1)).multiplyScalar(3.4));
 const g2=Math.PI-side*0.2,f2=mt.sitio('chut',rcv,g2),d2=new THREE.Vector3(-side*3.2,0,20.5);
 me.obj.position.copy(d1);me.obj.rotation.y=g1;mt.obj.position.copy(d2);mt.obj.rotation.y=g2;
 let cel=null,pDone=0,sDone=0,hitDone=0;
 const cam=camRig(new THREE.Vector3(side*18.5,4.2,24),new THREE.Vector3(0,1.1,11));
 return {
  len:6.4,cap:'¡ASISTENCIA!',sub:o.meName?'Pase milimétrico de '+o.meName:'',
  tCap:tShot+0.55,slowWindow:[tShot-0.1,tShot+0.26],cinematicAt:tShot+0.6,
  update(t){
   golpea(me,toque,t,tPass,d1,f1,1);
   if(t<tPass)ball.position.copy(pf);
   if(t>=tPass&&!pDone){pDone=1;spawnBurst(sc,pf,10,0x2e8b47,2.0);ball.userData.setTrail(true,'#2bd47d');}
   golpea(mt,'chut',t,tShot,d2,f2,1);
   if(t<tShot)df.obj.position.set(lerp(-side*1.2,rcv.x-side*1.5,t/tShot),0,lerp(15.5,rcv.z-0.9,t/tShot));
   if(t>=tPass&&t<tShot)ball.position.copy(ballAt(pf,rcv,(t-tPass)/(tShot-tPass),raso?0:1.15,side*0.6));
   if(t>=tShot){
    if(!sDone){sDone=1;df.play('Idle_Loop',0.25);spawnBurst(sc,rcv,14,0x2e8b47,2.8);ball.userData.setTrail(true,'#f5c542');cam.shake(0.13);}
    const u=(t-tShot)/fly;
    if(u<=1)ball.position.copy(ballAt(rcv,goalT,u,0.22));
    else{
     ball.userData.setTrail(false);
     if(!hitDone){hitDone=1;sc.userData.net.hit(goalT.x,goalT.y,t);sc.userData.crowd.excite(1.4);cam.shake(0.12);df.play('lamento',0.3,true);}
     ball.position.copy(ballAt(goalT,new THREE.Vector3(goalT.x*0.85,0.115,-1.7),(t-tShot-fly)/0.5,0.05));
    }
   }
   vuela(gk,t,tShot+fly,goalT,true);
   if(t>tShot+0.92&&!cel){me.obj.rotation.y=Math.PI;me.play('Sprint_Loop',0.18);mt.asienta();mt.obj.rotation.y=0;cel=celebrate(sc,mt,o,null,t,pick2(['jump','yes','dance','punch']));}
   if(cel){const tg=(cel.P||mt).obj.position;me.obj.position.lerp(new THREE.Vector3(tg.x+0.95,0,tg.z+0.45),0.035);me.obj.lookAt(tg.x,0,tg.z);}
   const f=t<tShot?ball.position:(cel&&cel.P?cel.P:mt).obj.position;
   cam.go(new THREE.Vector3(f.x+side*4.4,2.5,f.z+6.8),new THREE.Vector3(f.x*0.65,1.05,f.z-2),0.05,37);
  },
  mixers:()=>[me,mt,df,gk].concat(cel&&cel.P&&cel.P!==mt?[cel.P]:[])
 };
}

function sceneEntrada(sc,o){
 const me=makePlayer('a',meCfg(o)),rv=makePlayer('b',oppCfg(o,1)),run=makePlayer('a',oppCfg(o,1)),ball=makeBall(sc);
 sc.add(me.obj,rv.obj,run.obj,ball);rv.obj.visible=false;
 const tC=1.3,ini=new THREE.Vector3(4.2,0,24.2),alto=new THREE.Vector3(1.2,0,21.7),gr=rumbo(ini,alto);
 run.obj.position.copy(ini);run.obj.rotation.y=gr;rv.obj.rotation.y=gr;run.play('Sprint_Loop');
 const corte=new THREE.Vector3(0.72,0.115,21.3),desde=new THREE.Vector3(-4.6,0,19.6),giro=rumbo(desde,corte),av=new THREE.Vector3(Math.sin(giro),0,Math.cos(giro)),fin=me.sitio('entrada',corte,giro);
 me.obj.position.copy(desde);me.obj.rotation.y=giro;me.play('Sprint_Loop');
 const cam=camRig(new THREE.Vector3(4.6,1.65,26.6),new THREE.Vector3(0.8,0.65,21.5));let hit=0;
 return {
  len:4.8,cap:'¡ROBO LIMPIO!',sub:o.meName?o.meName+' corta al límite':'',
  tCap:tC+0.4,slowWindow:[tC-0.12,tC+0.26],
  update(t){
   if(t<tC){
    const k=t/tC;run.obj.position.lerpVectors(ini,alto,k);
    ball.position.set(run.obj.position.x-0.48,0.115,run.obj.position.z-0.4);
    me.obj.position.lerpVectors(desde,fin,k);
   }else{
    /* sigue deslizándose y frena */
    me.obj.position.copy(fin).addScaledVector(av,0.15*easeOut((t-tC)/0.4));
    ball.position.copy(ballAt(corte,new THREE.Vector3(3.6,0.115,18.4),(t-tC)/1.0,0.4));
   }
   if(t>=tC-0.36)me.gestoUna('entrada',tC-t,0.1);
   if(t>=tC&&!hit){hit=1;spawnBurst(sc,corte,24,0x2e8b47,3.2);cam.shake(0.18);}
   if(t>tC+0.08&&!rv.f){rv.f=1;rv.obj.position.set(run.obj.position.x-Math.sin(gr)*0.4,0,run.obj.position.z-Math.cos(gr)*0.4);rv.obj.visible=true;run.obj.visible=false;rv.play('Hit_Knockback',0.05,true);sc.userData.crowd.excite(0.8);}
   cam.go(new THREE.Vector3(2.6,1.35,25.6),new THREE.Vector3(0.5,0.6,21.2),0.045,36);
  },
  mixers:()=>[me,rv,run]
 };
}

function sceneCorner(sc,o){
 const hd=makePlayer('a',meCfg(o)),df=makePlayer('a',oppCfg(o,1)),df2=makePlayer('a',oppCfg(o,2)),gk=makePlayer('a',gkCfg(o,false)),tk=makePlayer('a',mateCfg(o,3)),ball=makeBall(sc),goal=o.out!=='fallo';
 sc.add(hd.obj,df.obj,df2.obj,gk.obj,tk.obj,ball);
 df2.obj.position.set(-2.2,0,7.5);gk.obj.position.set(0,0,0.5);
 hd.play('Sprint_Loop');df.play('Jog_Fwd_Loop');gk.play('guardia');df2.play('Idle_Loop');tk.play('Jog_Fwd_Loop');
 const quien=goal?hd:df,otro=goal?df:hd,gGol=Math.PI+0.35,gDes=0.3;
 const flag=new THREE.Vector3(33.2,0.115,0.4),hp=new THREE.Vector3(0.15,quien.toque('cabezazo').y,6.2),gt=new THREE.Vector3(-2.5,1.35,-0.5),cl=new THREE.Vector3(6.5,0.115,17),tC=0.88,tH=2.35;
 const gt1=rumbo(flag,hp),ft=tk.sitio('chut',flag,gt1),dt0=ft.clone().add(new THREE.Vector3(1.4,0,-0.5));tk.obj.rotation.y=gt1;tk.obj.position.copy(dt0);
 hd.obj.rotation.y=gGol;df.obj.rotation.y=gDes;
 const fin=quien.sitio('cabezazo',hp,goal?gGol:gDes),finO=fin.clone().add(new THREE.Vector3(goal?0.75:-0.7,0,goal?-0.15:0.45));
 const dH=new THREE.Vector3(-1.4,0,12.4),dD=new THREE.Vector3(1.5,0,5.2);hd.obj.position.copy(dH);df.obj.position.copy(dD);
 let cel=null,cDone=0,hDone=0,hitDone=0;
 const cam=camRig(new THREE.Vector3(29,2,6.4),new THREE.Vector3(32.8,1.1,1));
 return {
  len:6.2,cap:goal?'¡GOL DE CABEZA!':'¡DESPEJE!',sub:goal&&o.meName?o.meName+' impone su ley en el área':'',
  tCap:tH+0.48,slowWindow:[tH-0.18,tH+0.22],cinematicAt:goal?tH+0.55:99,
  update(t){
   golpea(tk,'chut',t,tC,dt0,ft,1);
   if(t>=tC&&!cDone){cDone=1;spawnBurst(sc,flag,10,0x2e8b47,2.2);ball.userData.setTrail(true,'#ffffff');}
   if(t<tC)ball.position.copy(flag);
   else if(t<tH)ball.position.copy(ballAt(flag,hp,(t-tC)/(tH-tC),4.8,-2.2));
   /* el rematador llega en carrera; el rival salta una décima tarde */
   golpea(quien,'cabezazo',t-0.7,tH-0.7,goal?dH:dD,fin,1);
   golpea(otro,'cabezazo',t-0.8,tH-0.68,goal?dD:dH,finO,1);
   if(t>=tH){
    if(!hDone){hDone=1;ball.userData.setTrail(goal,'#f5c542');cam.shake(0.14);}
    if(goal){
     const u=(t-tH)/0.45;
     if(u<=1)ball.position.copy(ballAt(hp,gt,u,0.08));
     else{
      ball.userData.setTrail(false);
      if(!hitDone){hitDone=1;sc.userData.net.hit(gt.x,gt.y,t);sc.userData.crowd.excite(1.5);df2.play('lamento',0.3,true);}
      ball.position.copy(ballAt(gt,new THREE.Vector3(gt.x*0.85,0.115,-1.7),(t-tH-0.45)/0.5,0.05));
     }
    }else ball.position.copy(ballAt(hp,cl,(t-tH)/1.0,2.2));
   }
   if(goal)vuela(gk,t,tH+0.45,gt,true);
   if(goal&&t>tH+0.92&&!cel){hd.obj.rotation.y=0;cel=celebrate(sc,hd,o,null,t,pick2(CELEB));}
   /* primer plano del saque y corte al área mientras el balón vuela */
   if(t<tC+0.3)cam.go(new THREE.Vector3(29.6,1.8,5.6),new THREE.Vector3(32.6,1.1,1),0.02,40);
   else{
    const p=(cel&&cel.P?cel.P:hd).obj.position;
    cam.corte(new THREE.Vector3(6.8,2.6,15.6),new THREE.Vector3(0.4,1.9,6));
    if(t<tH+0.8)cam.go(new THREE.Vector3(5,1.9,13.6),new THREE.Vector3(0.1,1.5,5.4),0.03,36);
    else cam.go(new THREE.Vector3(p.x+2.8,1.85,p.z+4.6),new THREE.Vector3(p.x,1.2,p.z-(goal?0:1)),0.05,37);
   }
  },
  mixers:()=>[hd,df,df2,gk,tk].concat(cel&&cel.P&&cel.P!==hd?[cel.P]:[])
 };
}

function sceneParada(sc,o){
 const cfgP=Object.assign(meCfg(o),{gk:true,sleeve:'la'}),sh=makePlayer('a',oppCfg(o,1)),me=makePlayer('a',cfgP),ball=makeBall(sc),side=Math.random()<0.5?-1:1,catchIt=Math.random()<0.5;
 sc.add(sh.obj,me.obj,ball);
 me.obj.position.set(0,0,0.55);me.play('guardia');sh.play('Sprint_Loop');
 /* al cuerpo, por alto o a un lado (raso o a media altura) */
 const tipo=pick2(['lado','lado','lado','raso','alto','cuerpo']);
 const to={lado:new THREE.Vector3(side*2.3,1.15,0.6),raso:new THREE.Vector3(side*2.25,0.24,0.65),alto:new THREE.Vector3(side*0.25,2.35,0.6),cuerpo:new THREE.Vector3(side*0.2,1.0,1.25)}[tipo];
 const ataja=tipo==='cuerpo'||(tipo!=='alto'&&catchIt);
 const tS=1.35,fly=0.48,from=new THREE.Vector3(-side*1.5,0.115,14),giro=Math.PI+side*0.12,fin=sh.sitio('chut',from,giro),desde=new THREE.Vector3(-side*3,0,20.5);
 sh.obj.position.copy(desde);sh.obj.rotation.y=giro;
 const suelo=tipo==='lado'||tipo==='raso',tLev=tS+fly+0.85,tFin=suelo?tLev+1.15:tS+1.45;
 let thr=null,kDone=0,svDone=0;
 const cam=camRig(new THREE.Vector3(-side*3.4,1.5,7.4),new THREE.Vector3(side*0.6,1.05,0.5));
 return {
  len:tFin+3,cap:ataja?'¡BLOCADO!':'¡PARADÓN!',sub:o.meName?o.meName+' vuela bajo palos':'',
  tCap:tS+0.55,slowWindow:[tS+fly-0.2,tS+fly+0.14],
  update(t){
   golpea(sh,'chut',t,tS,desde,fin,1);
   if(t<tS)ball.position.lerpVectors(new THREE.Vector3(sh.obj.position.x+0.15,0.115,sh.obj.position.z-0.75),from,ease((t-tS+0.45)/0.4));
   if(t>=tS&&!kDone){kDone=1;spawnBurst(sc,from,12,0x2e8b47,2.5);ball.userData.setTrail(true,'#ff6b6b');}
   vuela(me,t,tS+fly,to);
   if(t>=tS&&t<tS+fly)ball.position.copy(ballAt(from,to,(t-tS)/fly,0.28));
   else if(t>=tS+fly){
    ball.userData.setTrail(false);
    if(!svDone){svDone=1;spawnBurst(sc,to,14,0xffffff,2.2);sc.userData.crowd.excite(1.2);cam.shake(0.15);sh.play('lamento',0.4,true);}
    if(!ataja)ball.position.copy(ballAt(to,new THREE.Vector3(side*5.4,0.115,3.2),(t-tS-fly)/0.85,1.1));
    else if(!thr)enManos(me,ball);
   }
   if(suelo&&t>tLev)levanta(me);
   if(t>tFin&&!thr){
    me.asienta();thr=makePlayer('b',cfgP);thr.obj.position.set(me.obj.position.x,0,me.obj.position.z);sc.add(thr.obj);me.obj.visible=false;thr.play(ataja?'OverhandThrow':'Yes',0.1,ataja);
   }
   if(thr&&ataja){
    const k2=t-tFin,m=boneOf(thr,HAND_R);
    if(k2<0.65){m.getWorldPosition(ball.position);thr.suelta=ball.position.clone();}
    else ball.position.copy(ballAt(thr.suelta,new THREE.Vector3(-side*8,0.115,22),(k2-0.65)/1.2,2.5));
   }
   if(t>tFin-0.3){const p=(thr||me).obj.position;cam.go(new THREE.Vector3(p.x-side*2.6,1.7,5.6),new THREE.Vector3(p.x,1.0,0.6),0.05,36);}
   else if(t>tS)cam.go(new THREE.Vector3(-side*2.2,1.35,6.6),new THREE.Vector3(to.x*0.55,0.95,0.5),0.07,37);
  },
  mixers:()=>[sh,me].concat(thr?[thr]:[])
 };
}

function sceneFalta(sc,o){
 const me=makePlayer('a',meCfg(o)),gk=makePlayer('a',gkCfg(o,false)),ball=makeBall(sc),wall=[],goal=o.out!=='fallo',side=Math.random()<0.5?-1:1;
 gk.obj.position.set(-side*0.65,0,0.45);
 sc.add(me.obj,gk.obj,ball);ball.position.set(0,0.115,23);
 for(let i=0;i<4;i++){const w=makePlayer('a',oppCfg(o,i+1));w.obj.position.set(-0.95+i*0.62,0,14);sc.add(w.obj);w.play('Idle_Loop');wall.push(w);}
 me.play('Jog_Fwd_Loop');gk.play('guardia');
 const tK=1.18,fly=1.02,start=new THREE.Vector3(0,0.115,23),end=goal?new THREE.Vector3(side*3.15,2.12,-0.5):new THREE.Vector3(side*2.4,1.6,0.6);
 const giro=Math.PI-0.24,fin=me.sitio('chut',start,giro),desde=fin.clone().add(new THREE.Vector3(-1.2,0,2.9));
 me.obj.position.copy(desde);me.obj.rotation.y=giro;
 let cel=null,kDone=0,hitDone=0;
 const cam=camRig(new THREE.Vector3(-2.1,2.1,29.5),new THREE.Vector3(0,1.25,9));
 return {
  len:goal?6.6:5.4,cap:goal?'¡GOLAZO DE FALTA!':'¡PARADA!',sub:goal&&o.meName?o.meName+' la clava por la escuadra':'',
  tCap:tK+1.1,slowWindow:[tK+0.78,tK+1.12],cinematicAt:goal?tK+1.25:99,
  update(t){
   golpea(me,'chut',t,tK,desde,fin,1.35);
   if(t>=tK&&!kDone){kDone=1;spawnBurst(sc,start,14,0x2e8b47,2.6);ball.userData.setTrail(true,'#f5c542');cam.shake(0.11);}
   wall.forEach((w,i)=>{const ts=tK+0.42+i*0.025;if(t>=ts-0.38)w.gestoUna('barrera',ts-t,0.1);});
   if(t>=tK){
    const u=(t-tK)/fly;
    if(u<=1)ball.position.copy(ballAt(start,end,u,2.75,-side*1.35));
    else{
     ball.userData.setTrail(false);
     if(!hitDone){
      hitDone=1;
      if(goal){sc.userData.net.hit(end.x,end.y,t);sc.userData.crowd.excite(1.7);cam.shake(0.16);}
      else{spawnBurst(sc,end,12,0xffffff,2.0);cam.shake(0.12);me.play('lamento',0.3,true);}
     }
     if(!goal)ball.position.copy(ballAt(end,new THREE.Vector3(side*6,0.115,2.5),(t-tK-fly)/0.75,1.0));
     else ball.position.copy(ballAt(end,new THREE.Vector3(end.x*0.86,0.115,-1.7),(t-tK-fly)/0.55,0.05));
    }
   }
   vuela(gk,t,tK+fly,end,goal);
   if(!goal&&t>tK+fly+0.95)levanta(gk);
   if(goal&&t>tK+1.55&&!cel){me.asienta();me.obj.rotation.y=0;cel=celebrate(sc,me,o,null,t,pick2(CELEB));}
   if(cel&&cel.kind==='slide'&&t<cel.t0+2.1)cel.P.obj.position.z+=0.042;
   if(!goal&&t>tK+0.6){cam.corte(new THREE.Vector3(-side*1.8,1.6,8.4),new THREE.Vector3(side*1.2,1.2,0.5));cam.go(new THREE.Vector3(-side*1.2,1.5,7.2),new THREE.Vector3(end.x*0.75,1.05,0.5),0.05,36);}
   else if(t<tK+1.35)cam.go(new THREE.Vector3(-side*1.4,2.2,Math.max(16.5,26.5-Math.max(0,t-tK)*5.5)),ball.position,0.06,36);
   else{const p=(cel&&cel.P?cel.P:me).obj.position;cam.go(new THREE.Vector3(p.x+2.4,1.85,p.z+4.2),new THREE.Vector3(p.x,1.15,p.z),0.045,35);}
  },
  mixers:()=>[me,gk].concat(wall,cel&&cel.P&&cel.P!==me?[cel.P]:[])
 };
}

function sceneRemate(sc,o){
 const me=makePlayer('a',meCfg(o)),gk=makePlayer('a',gkCfg(o,false)),df=makePlayer('a',oppCfg(o,1)),ball=makeBall(sc),tipo=o.tipo||'volea',side=Math.random()<0.5?-1:1;
 sc.add(me.obj,gk.obj,df.obj,ball);
 gk.obj.position.set(0,0,0.45);gk.play('guardia');
 const g={cabeza:'cabezazo',volea:'volea',chilena:'chilena'}[tipo],chil=tipo==='chilena';
 const cr=new THREE.Vector3(side*18,0.35,6),hit=new THREE.Vector3(side*0.2,me.toque(g).y,10),tH=1.78,gt=new THREE.Vector3(-side*2.6,0.9+Math.random()*1.2,-0.5);
 /* la chilena se remata de espaldas: llega desde el lado de la portería y mira hacia el campo */
 const giro=chil?0:Math.PI+side*0.12,fin=me.sitio(g,hit,giro),desde=fin.clone().add(new THREE.Vector3(side*0.4,0,chil?-3.4:6.4));
 me.obj.position.copy(desde);me.obj.rotation.y=giro;me.play(chil?'Jog_Fwd_Loop':'Sprint_Loop');
 const dd=fin.clone().add(new THREE.Vector3(side*1.9,0,3.6)),df1=fin.clone().add(new THREE.Vector3(side*1.35,0,chil?1.5:0.7));
 df.obj.position.copy(dd);df.obj.rotation.y=Math.PI;df.play('Jog_Fwd_Loop');
 const tCel=tH+(chil?2.15:1);
 let cel=null,hDone=0,hitDone=0,up=0;
 const cam=camRig(new THREE.Vector3(-side*5.6,1.7,15.6),new THREE.Vector3(0,1.3,9.5));
 return {
  len:chil?7.4:6.2,cap:{volea:'¡QUÉ VOLEA!',chilena:'¡DE CHILENA!',cabeza:'¡GOL DE CABEZA!'}[tipo],
  sub:o.meName?o.meName+' firma una obra de arte':'',
  tCap:tH+0.55,slowWindow:[tH-0.24,tH+0.2],cinematicAt:tH+0.6,
  update(t){
   golpea(me,g,t,tH,desde,fin,1);
   if(t<tH){ball.position.copy(ballAt(cr,hit,t/tH,3.6,-side*1.2));df.obj.position.lerpVectors(dd,df1,t/tH);}
   else{
    if(!hDone){hDone=1;ball.userData.setTrail(true,'#f5c542');cam.shake(0.16);df.play('Idle_Loop',0.25);}
    const u=(t-tH)/0.44;
    if(u<=1)ball.position.copy(ballAt(hit,gt,u,0.08));
    else{
     ball.userData.setTrail(false);
     if(!hitDone){hitDone=1;sc.userData.net.hit(gt.x,gt.y,t);sc.userData.crowd.excite(1.7);df.play('lamento',0.3,true);}
     ball.position.copy(ballAt(gt,new THREE.Vector3(gt.x*0.85,0.115,-1.7),(t-tH-0.44)/0.5,0.05));
    }
   }
   vuela(gk,t,tH+0.44,gt,true);
   if(chil&&t>tH+1.15&&!up){up=1;me.encadena('incorpora');}
   if(t>tCel&&!cel){me.asienta();me.obj.rotation.set(0,0,0);cel=celebrate(sc,me,o,null,t,pick2(CELEB));}
   if(cel&&cel.kind==='slide'&&t<cel.t0+2.1)cel.P.obj.position.z+=0.042;
   const p=(cel&&cel.P?cel.P:me).obj.position;
   if(cel)cam.go(new THREE.Vector3(p.x-side*2.5,1.85,p.z+4.3),new THREE.Vector3(p.x,1.15,p.z),0.045,35);
   else cam.go(new THREE.Vector3(-side*4.3,1.55,14.1),new THREE.Vector3(side*0.1,t>tH+0.7&&chil?0.8:1.25,9.6),0.05,37);
  },
  mixers:()=>[me,gk,df].concat(cel&&cel.P&&cel.P!==me?[cel.P]:[])
 };
}

function sceneFallo(sc,o){
 const me=makePlayer('a',meCfg(o)),gk=makePlayer('a',gkCfg(o,false)),ball=makeBall(sc),side=Math.random()<0.5?-1:1;
 sc.add(me.obj,gk.obj,ball);
 gk.obj.position.set(0,0,0.45);
 me.play('Sprint_Loop');gk.play('guardia');
 const tS=1.55,from=new THREE.Vector3(side*1.4,0.115,13),to=new THREE.Vector3(-side*4.7,1.4+Math.random()*1.6,-2.5);
 const giro=Math.PI+side*0.2,fin=me.sitio('chut',from,giro),desde=new THREE.Vector3(side*4.2,0,22.4);
 me.obj.position.copy(desde);me.obj.rotation.y=giro;
 let sad=null,kDone=0;
 const cam=camRig(new THREE.Vector3(side*5.4,2.2,24.5),new THREE.Vector3(0,1.0,8));
 return {
  len:5.2,cap:'¡FUERA POR POCO!',tCap:tS+0.7,slowWindow:[tS-0.1,tS+0.2],
  update(t){
   golpea(me,'chut',t,tS,desde,fin,1);
   if(t<tS)ball.position.lerpVectors(new THREE.Vector3(me.obj.position.x-side*0.15,0.115,me.obj.position.z-0.75),from,ease((t-tS+0.45)/0.4));
   else{
    if(!kDone){kDone=1;spawnBurst(sc,from,12,0x2e8b47,2.4);ball.userData.setTrail(true,'#ffffff');}
    ball.position.copy(ballAt(from,to,(t-tS)/0.72,0.45));
    if(t>tS+0.72)ball.userData.setTrail(false);
   }
   vuela(gk,t,tS+0.6,new THREE.Vector3(-side*2.9,Math.min(2,to.y),0.4),true);
   if(t>tS+0.92&&!sad){sad=1;me.play('lamento',0.25,true);}
   if(t>tS+0.85)cam.corte(new THREE.Vector3(me.obj.position.x+1.4,1.6,me.obj.position.z-4.4),new THREE.Vector3(me.obj.position.x,1.2,me.obj.position.z));
   if(t>tS+0.85)cam.go(new THREE.Vector3(me.obj.position.x+2.2,1.75,me.obj.position.z-3.8),new THREE.Vector3(me.obj.position.x,1.2,me.obj.position.z),0.06,35);
   else cam.go(new THREE.Vector3(me.obj.position.x+side*3.4,1.9,me.obj.position.z+5.4),new THREE.Vector3(me.obj.position.x*0.5,1.0,me.obj.position.z-5),0.06,38);
  },
  mixers:()=>[me,gk]
 };
}

function sceneTanda(sc,o){
 const kk=makePlayer('a',meCfg(o)),kr=makePlayer('a',oppCfg(o,1)),gk=makePlayer('a',gkCfg(o,false)),ball=makeBall(sc),seq=o.seq||[];
 sc.add(kk.obj,kr.obj,gk.obj,ball);gk.play('guardia');
 const D=2.15,uK=0.88,fly=0.44,giro=Math.PI-0.24,start=new THREE.Vector3(0,0.115,11);let idx=-1,cur=null,dir=0,score=[0,0],fin=null,desde=null;
 const cam=camRig(new THREE.Vector3(0,1.75,16.5),new THREE.Vector3(0,1.1,0));
 return {
  len:seq.length*D+2,cap:o.win?'¡GANÁIS LA TANDA!':'Perdéis en los penaltis',tCap:seq.length*D+0.25,
  update(t){
   const i=Math.floor(t/D),u=t-i*D;
   if(i!==idx&&i<seq.length){
    idx=i;const s=seq[i];cur=s.mine?kk:kr;(s.mine?kr:kk).obj.visible=false;cur.obj.visible=true;
    fin=cur.sitio('chut',start,giro);desde=fin.clone().add(new THREE.Vector3(-0.7,0,2));
    cur.reinicia('Jog_Fwd_Loop');cur.obj.position.copy(desde);cur.obj.rotation.y=giro;cur.h=0;
    dir=pick2([-2.55,0,2.55]);gk.reinicia('guardia');gk.obj.position.set(0,0,0.35);
    const cap=WRAP.querySelector('.s3d-cap');cap.classList.add('on');cap.style.fontSize='24px';cap.textContent='Tanda: '+score[0]+' - '+score[1];
   }
   if(i<seq.length&&cur){
    const s=seq[idx];
    golpea(cur,'chut',u,uK,desde,fin,1.2);
    if(u>uK&&!cur.k){cur.k=1;spawnBurst(sc,start,10,0x2e8b47,2.2);}
    const gdir=s.ok?(dir?-dir:2.4):(dir||2.4),end=s.ok?new THREE.Vector3(dir||0.15,1.15,-0.5):new THREE.Vector3(gdir*0.92,1.05,0.5);
    vuela(gk,u,uK+fly,s.ok?new THREE.Vector3(gdir*0.9,1.05,0.5):end);
    if(u<uK){ball.position.copy(start);cur.k=0;}
    else{
     const v=(u-uK)/fly;
     ball.position.copy(v<=1||s.ok?ballAt(start,end,v,0.22):ballAt(end,new THREE.Vector3(end.x*1.5,0.115,4.4),(v-1)*fly/0.6,0.6));
     if(s.ok&&v>1&&!cur.h){cur.h=1;sc.userData.net.hit(end.x,end.y,t);sc.userData.crowd.excite(1.1);}
    }
    if(u>1.58&&!s.counted){
     s.counted=1;if(s.ok){if(s.mine)score[0]++;else score[1]++;}
     const cap=WRAP.querySelector('.s3d-cap');cap.textContent=(s.ok?'¡Gol! ':'¡Parada! ')+score[0]+' - '+score[1];
    }
   }
   if(t>seq.length*D){const cap=WRAP.querySelector('.s3d-cap');cap.style.fontSize='';}
   cam.go(new THREE.Vector3(Math.sin(t*0.5)*0.6,1.8,16.5),new THREE.Vector3(0,1.1,0),0.04,38);
  },
  mixers:()=>[kk,kr,gk]
 };
}

function sceneLesion(sc,o){
 const me=makePlayer('a',meCfg(o)),rv=makePlayer('a',oppCfg(o,1)),ball=makeBall(sc);let up=null;
 sc.add(me.obj,rv.obj,ball);
 me.obj.position.set(-3.2,0,22);me.obj.rotation.y=Math.PI/2;rv.obj.position.set(2.2,0,22.4);rv.obj.rotation.y=-Math.PI/2;
 me.play('Sprint_Loop');rv.play('Sprint_Loop');
 const cam=camRig(new THREE.Vector3(2.5,1.65,27.2),new THREE.Vector3(-0.5,0.6,22));
 const tC=0.98;
 return {
  len:5.8,cap:'Te duele…',tCap:tC+0.48,slowWindow:[tC,tC+0.28],
  update(t){
   if(t<tC){const k=t/tC;me.obj.position.x=lerp(-3.2,-0.3,k);rv.obj.position.x=lerp(2.2,0.4,k);ball.position.set(me.obj.position.x+0.4,0.115,22.2);}
   if(t>=tC&&!me.f){me.f=1;me.play('Death01',0.06,true);rv.play('Idle_Loop',0.2);spawnBurst(sc,new THREE.Vector3(0,0.1,22.2),16,0x2e8b47,2.4);cam.shake(0.18);}
   if(t>=tC)ball.position.copy(ballAt(new THREE.Vector3(0,0.115,22.2),new THREE.Vector3(4.5,0.115,26.2),(t-tC)/1.2,0.35));
   if(t>tC+3&&!up&&!o.grave){up=makePlayer('b',meCfg(o));up.obj.position.copy(me.obj.position);up.obj.rotation.y=me.obj.rotation.y;sc.add(up.obj);me.obj.visible=false;up.play('LayToIdle',0.1,true);}
   cam.go(new THREE.Vector3(1.8,1.35,25.6),new THREE.Vector3(-0.3,0.45,22),0.04,35);
  },
  mixers:()=>[me,rv].concat(up?[up]:[])
 };
}

function sceneTarjeta(sc,o){
 const me=makePlayer('b',meCfg(o)),ref=referee(sc,4.2,25.2),walk=makePlayer('a',meCfg(o)),c=o.c||'y',card=cardMesh(c);
 sc.add(me.obj,walk.obj);walk.obj.visible=false;
 me.obj.position.set(0,0,22);me.obj.rotation.y=Math.PI/4;ref.obj.lookAt(0,0,22);ref.play('Jog_Fwd_Loop');me.play('Idle_FoldArms_Loop');
 const cam=camRig(new THREE.Vector3(-3.2,1.65,25.4),new THREE.Vector3(1.0,1.3,22.6));let shown=false;
 return {
  len:c==='r'?5.8:4.4,cap:c==='r'?'¡TARJETA ROJA!':'TARJETA AMARILLA',tCap:1.65,
  update(t){
   if(t<1.2){ref.obj.position.lerp(new THREE.Vector3(1.35,0,23.1),0.065);}
   else if(!ref.s){ref.s=1;ref.play('Idle_Loop',0.18);ref.obj.lookAt(0,0,22);}
   if(t>1.28){
    if(!shown){shown=true;holdInHand(ref,card);card.position.set(0,0.12,0);me.play('Idle_No_Loop',0.18);if(c==='r')sc.userData.crowd.excite(1.1);}
    armsUp(ref,Math.min(1,(t-1.28)/0.28),true);
   }
   if(c==='r'&&t>3.1){
    if(!walk.obj.visible){walk.obj.visible=true;walk.obj.position.copy(me.obj.position);me.obj.visible=false;walk.play('Walk_Loop',0.18);walk.obj.rotation.y=-Math.PI*0.8;}
    walk.obj.position.x-=0.022;walk.obj.position.z+=0.014;
   }
   cam.go(new THREE.Vector3(-2.6,1.6,24.8),new THREE.Vector3(0.7,1.35,22.4),0.04,35);
  },
  mixers:()=>[me,ref,walk]
 };
}

function sceneBanda(sc,o){
 const me=makePlayer('a',meCfg(o)),mt=makePlayer('a',mateCfg(o,3)),ball=makeBall(sc),tL=0.72,vuelo=0.85;
 sc.add(me.obj,mt.obj,ball);
 me.obj.position.set(-20.6,0,26);mt.obj.position.set(-15,0,23.2);
 me.obj.rotation.y=rumbo(me.obj.position,mt.obj.position);mt.obj.rotation.y=rumbo(mt.obj.position,me.obj.position);
 me.gesto('banda',tL,0);mt.play('Idle_Loop');
 const cam=camRig(new THREE.Vector3(-23.6,1.8,30.2),new THREE.Vector3(-17,1.2,24)),llega=mt.mundo('control'),luego=llega.clone().add(new THREE.Vector3(1.6,0,-0.5));let sale=null;
 return {
  len:3.6,cap:'Saque de banda',tCap:0.55,
  update(t){
   if(t<tL){enManos(me,ball);sale=ball.position.clone();}
   else if(t<tL+vuelo)ball.position.copy(ballAt(sale,llega,(t-tL)/vuelo,1.0));
   else ball.position.copy(ballAt(llega,luego,(t-tL-vuelo)/0.9,0));
   if(t>=tL+vuelo-0.3)mt.gestoUna('control',tL+vuelo-t,0.12);
   cam.go(new THREE.Vector3(-21.6,1.9,30),new THREE.Vector3(Math.min(-16.5,ball.position.x+0.6),1.15,24.4),0.05,38);
  },
  mixers:()=>[me,mt]
 };
}

/* ====================== ESCENAS DE CARRERA Y CELEBRACIÓN ====================== */
function sceneTrofeo(sc,o){
 const me=makePlayer('a',meCfg(o)),cup=trophyMesh(),mates=[],conf=confetti(sc,280,18,false);
 sc.add(me.obj);me.obj.position.set(0,0,20);me.play('Idle_Loop');
 sc.add(cup);cup.scale.setScalar(1.55);
 for(let i=0;i<6;i++){
  const m=makePlayer(i%2?'b':'a',mateCfg(o,i+1)),a=i/6*Math.PI*2;
  m.obj.position.set(Math.cos(a)*2.3,0,20+Math.sin(a)*2.3);m.obj.lookAt(0,0,20);sc.add(m.obj);
  m.play(i%2?'Yes':'Jump_Loop');mates.push(m);
 }
 if(sc.userData.crowd)sc.userData.crowd.excite(1.8);
 const cam=camRig(new THREE.Vector3(0,2.3,27),new THREE.Vector3(0,1.6,20));
 return {
  len:7.0,cap:'¡CAMPEONES!',sub:o.n||'',tCap:0.75,cinematicAt:0.3,
  update(t,dt){
   const ku=Math.min(1,t/0.8);armsUp(me,ku);
   cup.position.set(me.obj.position.x,1.55+0.55*ku+Math.sin(t*4)*0.05,me.obj.position.z+0.12);
   cup.rotation.y=t*0.9;conf.upd(dt||1/60);
   mates.forEach((m,i)=>{if(!(i%2))m.obj.position.y=Math.abs(Math.sin(t*5.5+i))*0.38;});
   cam.go(new THREE.Vector3(Math.sin(t*0.45)*6.8,2.35,20+Math.cos(t*0.45)*6.8),new THREE.Vector3(0,1.55,20),0.08,36);
  },
  mixers:()=>[me].concat(mates)
 };
}

function sceneGala(sc,o){
 sc.background=new THREE.Color(0x05070e);sc.fog=null;
 sc.children.slice().forEach(c=>{if(!c.isLight)sc.remove(c);});
 FX_LIST=[];
 sc.add(new THREE.AmbientLight(0x8899c0,1.3));
 const spot=new THREE.SpotLight(0xfff0c2,190,45,0.42,0.55);spot.position.set(0,13,6);spot.target.position.set(0,0.4,0);spot.castShadow=true;sc.add(spot,spot.target);
 const goldRim=new THREE.PointLight(0xf5c542,45,18);goldRim.position.set(-4,4,-3);sc.add(goldRim);
 /* escenario circular con borde dorado iluminado */
 const stage=new THREE.Mesh(new THREE.CylinderGeometry(5.2,5.5,0.4,56),new THREE.MeshStandardMaterial({color:0x13192b,metalness:0.55,roughness:0.25}));stage.position.y=0.2;stage.receiveShadow=true;sc.add(stage);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(5.25,0.06,12,64),new THREE.MeshBasicMaterial({color:0xf5c542}));ring.rotation.x=Math.PI/2;ring.position.y=0.41;sc.add(ring);
 const ped=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.48,1.15,28),new THREE.MeshStandardMaterial({color:0x0e121e,metalness:0.6,roughness:0.3}));ped.position.set(0,0.97,-1.2);sc.add(ped);
 /* Balón de Oro brillante */
 const bdo=new THREE.Mesh(new THREE.SphereGeometry(0.24,36,24),new THREE.MeshStandardMaterial({map:ballTex(),color:0xf5c542,metalness:0.95,roughness:0.15}));
 bdo.material.userData={sharedMap:true};bdo.position.set(0,1.8,-1.2);sc.add(bdo);
 /* público elegante */
 const audG=new THREE.SphereGeometry(0.16,6,6),audM=new THREE.MeshLambertMaterial({color:0x232d48});
 const aud=new THREE.InstancedMesh(audG,audM,180),dum=new THREE.Object3D();
 for(let i=0;i<180;i++){dum.position.set(-9+Math.random()*18,0.6+Math.random()*1.4,6+Math.random()*7);dum.updateMatrix();aud.setMatrixAt(i,dum.matrix);}
 sc.add(aud);
 const me=makePlayer('a',Object.assign(meCfg(o),{suit:true}));
 me.obj.position.set(-5.8,0.4,0.8);me.obj.rotation.y=Math.PI/2;sc.add(me.obj);me.play('Walk_Formal_Loop');
 const conf=confetti(sc,260,11,true);
 const cam=camRig(new THREE.Vector3(4.2,2.2,9.2),new THREE.Vector3(0,1.45,0));
 return {
  len:8.0,cap:'¡BALÓN DE ORO!',sub:o.meName?o.meName+' · El mejor jugador del mundo':'',tCap:3.8,cinematicAt:3.4,
  update(t,dt){
   bdo.rotation.y=t*1.2;
   if(t<3.0){me.obj.position.x=lerp(-5.8,-0.15,ease(t/3.0));}
   else if(!me.s){me.s=1;me.play('Idle_Loop',0.28);me.obj.rotation.y=0;}
   if(t>3.35){const ku=ease((t-3.35)/0.65);bdo.position.set(me.obj.position.x,lerp(1.8,2.32,ku),me.obj.position.z+0.12);armsUp(me,ku);}
   if(t>3.9)conf.upd(dt||1/60);
   cam.go(new THREE.Vector3(me.obj.position.x+2.4,2.05,me.obj.position.z+5.0),new THREE.Vector3(me.obj.position.x,1.65,me.obj.position.z),0.035,34);
  },
  mixers:()=>[me]
 };
}

function sceneFichaje(sc,o){
 const me=makePlayer('b',meCfg(o));
 sc.add(me.obj);me.obj.position.set(0,0,18);me.play('Yes');
 /* camiseta de presentación con rayas y dorsal */
 const scv=document.createElement('canvas');scv.width=256;scv.height=280;const g=scv.getContext('2d');
 g.fillStyle=o.kit||'#1565c0';g.fillRect(0,0,256,280);
 if(o.st){g.fillStyle=o.kit2||'#ffffff';for(let i=0;i<5;i++)g.fillRect(i*56+10,0,26,280);}
 g.fillStyle=o.kit2||'#ffffff';g.fillRect(0,0,256,16);
 g.font='800 120px "Barlow Condensed",sans-serif';g.textAlign='center';g.strokeStyle='rgba(0,0,0,0.5)';g.lineWidth=10;
 g.strokeText(String(o.num||10),128,178);g.fillText(String(o.num||10),128,178);
 const stex=track(new THREE.CanvasTexture(scv));stex.colorSpace=THREE.SRGBColorSpace;
 const shirt=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.72),new THREE.MeshStandardMaterial({map:stex,side:THREE.DoubleSide,roughness:0.65}));
 shirt.position.set(0,1.46,18.42);sc.add(shirt);
 if(sc.userData.crowd)sc.userData.crowd.excite(1.4);
 const cam=camRig(new THREE.Vector3(0,1.72,22.4),new THREE.Vector3(0,1.4,18));
 return {
  len:5.5,cap:o.n?'¡Bienvenido al '+o.n+'!':'¡Nuevo club!',sub:o.meName?'Presentación oficial · Dorsal #'+(o.num||10):'',tCap:0.7,cinematicAt:0.4,
  update(t){
   shirt.position.y=1.46+Math.sin(t*3)*0.04;shirt.rotation.y=Math.sin(t*1.6)*0.12;
   cam.go(new THREE.Vector3(Math.sin(t*0.55)*2.4,1.75,22.2),new THREE.Vector3(0,1.4,18),0.05,36);
  },
  mixers:()=>[me]
 };
}

function scenePrensa(sc,o){
 sc.background=new THREE.Color(0x141d2e);sc.fog=null;
 sc.children.slice().forEach(c=>{if(!c.isLight)sc.remove(c);});
 FX_LIST=[];
 const wallTex=(()=>{
  const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');
  g.fillStyle='#162238';g.fillRect(0,0,512,256);
  const words=['ESTRELLA','TRIBANDA','ARCO','KAIZEN','FELINO','NORDIKA'];
  g.font='700 22px "Barlow Condensed",sans-serif';g.textAlign='center';
  for(let r=0;r<4;r++)for(let q=0;q<4;q++){
   g.fillStyle=(r+q)%2?'rgba(245,197,66,0.28)':'rgba(255,255,255,0.22)';
   g.fillText(words[(r*4+q)%words.length],64+q*128,40+r*62);
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return track(t);
 })();
 const wall=new THREE.Mesh(new THREE.PlaneGeometry(10,4.2),new THREE.MeshStandardMaterial({map:wallTex,roughness:0.8}));wall.position.set(0,2,-1.5);sc.add(wall);
 const table=new THREE.Mesh(new THREE.BoxGeometry(2.6,0.75,0.75),new THREE.MeshStandardMaterial({color:0x0e1424,roughness:0.5}));table.position.set(0,0.375,0.35);sc.add(table);
 const chair=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.45,0.55),new THREE.MeshStandardMaterial({color:0x2b3446}));chair.position.set(0,0.22,-0.45);sc.add(chair);
 for(let i=0;i<4;i++){
  const mic=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.35,8),new THREE.MeshStandardMaterial({color:0x1b1e24}));mic.position.set(-0.32+i*0.21,0.96,0.62);mic.rotation.x=-0.5;sc.add(mic);
  const foam=new THREE.Mesh(new THREE.SphereGeometry(0.036,8,8),new THREE.MeshStandardMaterial({color:[0x2bd47d,0xf5c542,0xe53935,0x5aa9ff][i]}));foam.position.set(-0.32+i*0.21,1.11,0.52);sc.add(foam);
 }
 const me=makePlayer('a',meCfg(o));me.obj.position.set(0,0.02,-0.45);sc.add(me.obj);me.play('Sitting_Talking_Loop');
 const flash=new THREE.PointLight(0xffffff,0,14);flash.position.set(0,2.1,4);sc.add(flash);
 const cam=camRig(new THREE.Vector3(0.7,1.35,2.55),new THREE.Vector3(0,1.05,-0.3));
 return {
  len:4.5,cap:'Rueda de prensa',sub:o.meName||'',tCap:0.5,
  update(t){
   flash.intensity=Math.random()<0.065?48:flash.intensity*0.78;
   cam.go(new THREE.Vector3(0.7+Math.sin(t*0.65)*0.35,1.36,2.55),new THREE.Vector3(0,1.05,-0.3),0.06,36);
  },
  mixers:()=>[me]
 };
}

function sceneEntreno(sc,o){
 const me=makePlayer('a',meCfg(o));sc.add(me.obj);me.obj.position.set(-8.5,0,20);me.obj.rotation.y=Math.PI/2;me.play('Sprint_Loop');
 for(let i=0;i<6;i++){
  const c=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.36,14),new THREE.MeshStandardMaterial({color:0xff7a1a,roughness:0.4}));
  c.position.set(-6+i*2,0.18,20+(i%2?0.85:-0.85));c.castShadow=true;sc.add(c);
 }
 const hurdle=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.52,1.3),new THREE.MeshStandardMaterial({color:0xf5c542}));hurdle.position.set(6.5,0.26,20);sc.add(hurdle);
 const cam=camRig(new THREE.Vector3(0,2.0,27),new THREE.Vector3(-4,0.85,20));
 return {
  len:5.0,cap:o.n||'¡Entrenamiento completado!',tCap:3.6,
  update(t){
   const x=lerp(-8.5,9.2,Math.min(1,t/4));me.obj.position.x=x;me.obj.position.z=20+(x<5?Math.sin(x*1.6)*0.85:0);
   if(x>5.8&&!me.j){me.j=1;me.play('Jump_Start',0.05,true);spawnBurst(sc,me.obj.position,10,0x2e8b47,2.0);}
   me.obj.position.y=x>5.8&&x<7.4?Math.sin((x-5.8)/1.6*Math.PI)*0.65:0;
   if(x>7.5&&!me.r){me.r=1;me.play('Sprint_Loop',0.1);}
   cam.go(new THREE.Vector3(x*0.45,1.95,26.2),new THREE.Vector3(x*0.75,0.9,20),0.06,38);
  },
  mixers:()=>[me]
 };
}

function sceneCoche(sc,o){
 const car=carMesh(o.color||'#c62828'),me=makePlayer('a',meCfg(o));
 car.add(me.obj);me.obj.position.set(-0.4,0.15,-0.2);me.play('Driving_Loop');
 car.position.set(-13,0,25);car.rotation.y=Math.PI/2;sc.add(car);
 const cam=camRig(new THREE.Vector3(-2,2.1,32),new THREE.Vector3(-4,0.8,25));
 return {
  len:5.0,cap:o.n?'¡Tu nuevo '+o.n+'!':'¡Coche nuevo!',tCap:0.9,
  update(t){
   car.position.x=lerp(-13,13,ease(t/5));
   car.children.forEach(w=>{if(w.geometry&&w.geometry.type==='CylinderGeometry')w.rotation.x+=0.34;});
   cam.go(new THREE.Vector3(car.position.x*0.25,2.05,31.5),new THREE.Vector3(car.position.x,0.85,25),0.06,36);
  },
  mixers:()=>[me]
 };
}

function sceneRetiro(sc,o){
 const me=makePlayer('a',meCfg(o)),conf=confetti(sc,240,32,true);
 sc.add(me.obj);me.obj.position.set(-10,0,5);me.obj.rotation.y=Math.PI/2;me.play('Walk_Loop');
 if(sc.userData.crowd)sc.userData.crowd.excite(1.8);
 const cam=camRig(new THREE.Vector3(-4,1.8,11.2),new THREE.Vector3(-8,1.4,5));
 return {
  len:7.0,cap:'¡Gracias, '+(o.n||'leyenda')+'!',sub:'Ovación cerrada de todo el estadio',tCap:0.9,cinematicAt:0.4,
  update(t,dt){
   me.obj.position.x=lerp(-10,6,t/7);
   armsUp(me,0.55+0.25*Math.sin(t*6),true);conf.upd(dt||1/60);
   cam.go(new THREE.Vector3(me.obj.position.x+3.2,1.8,10.8),new THREE.Vector3(me.obj.position.x,1.4,5),0.05,35);
  },
  mixers:()=>[me]
 };
}

function pick2(a){return a[Math.floor(Math.random()*a.length)];}
const SCENES={
 pen:scenePen,gol:sceneGol,asis:sceneAsis,entrada:sceneEntrada,corner:sceneCorner,
 parada:sceneParada,falta:sceneFalta,remate:sceneRemate,fallo:sceneFallo,tanda:sceneTanda,
 lesion:sceneLesion,tarjeta:sceneTarjeta,banda:sceneBanda,trofeo:sceneTrofeo,gala:sceneGala,
 fichaje:sceneFichaje,prensa:scenePrensa,entreno:sceneEntreno,coche:sceneCoche,retiro:sceneRetiro
};

/* ---------- reproducción con cámara lenta, HUD y limpieza GPU ---------- */
export function debugStep(n,dt){return ACTIVE&&ACTIVE.step?ACTIVE.step(n,dt||1/30):-1;}
/* se comprueba una sola vez: cada prueba abre un contexto WebGL y, a partir de unos 16, el navegador cierra el de las escenas */
let WEBGL=null;
export function supported(){
 if(WEBGL===null)try{const c=document.createElement('canvas');WEBGL=!!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')));}catch(e){WEBGL=false;}
 return WEBGL;
}

export async function play(kind,o){
 if(!SCENES[kind]||!supported())return false;
 setup();size();document.body.appendChild(WRAP);
 WRAP.classList.add('load');WRAP.classList.remove('cine');
 const cap=WRAP.querySelector('.s3d-cap'),sub=WRAP.querySelector('.s3d-sub'),hud=WRAP.querySelector('.s3d-hud');
 cap.textContent='Preparando estadio…';cap.classList.remove('on');cap.style.fontSize='';
 sub.textContent='';sub.classList.remove('on');
 /* marcador televisivo en la esquina superior izquierda durante partidos */
 const H=o&&o.hud;
 if(H){
  hud.innerHTML='<span class="s3d-hud-t">'+String(H.hn||'').slice(0,14)+'</span><b class="s3d-hud-s">'+H.s0+' - '+H.s1+'</b><span class="s3d-hud-t">'+String(H.an||'').slice(0,14)+'</span>'+(H.min!=null?'<span class="s3d-hud-m">'+H.min+"'</span>":'');
  hud.classList.add('on');
 }else{hud.innerHTML='';hud.classList.remove('on');}
 try{await loadAssets();}catch(e){WRAP.remove();return false;}
 WRAP.classList.remove('load');cap.textContent='';
 cleanupScene();
 SC=buildPitch(o||{});
 const S3=SCENES[kind](SC,o||{});
 return new Promise(res=>{
  let t=0,stop=false;CLOCK.start();
  ACTIVE={
   done(){if(stop)return;stop=true;ACTIVE=null;WRAP.classList.remove('cine');WRAP.remove();cleanupScene();res(true);},
   step(n,dt){
    for(let i=0;i<n;i++){
     t+=dt;
     S3.mixers().concat(EXTRA).forEach(p=>p.paso(dt));
     S3.update(t,dt);
     FX_LIST.forEach(fx=>fx.update&&fx.update(t,dt));
    }
    R.render(SC,CAM);return t;
   }
  };
  (function loop(){
   if(stop)return;
   const rawDt=Math.min(0.05,CLOCK.getDelta());
   const sw=S3.slowWindow;
   const slow=sw&&t>=sw[0]&&t<=sw[1]?0.36:1.0;
   const dt=rawDt*slow;
   t+=dt;
   S3.mixers().concat(EXTRA).forEach(p=>p.paso(dt));
   S3.update(t,dt);
   FX_LIST.forEach(fx=>fx.update&&fx.update(t,dt));
   if(S3.cinematicAt!=null&&t>=S3.cinematicAt&&!WRAP.classList.contains('cine'))WRAP.classList.add('cine');
   if(t>S3.tCap&&!cap.classList.contains('on')){
    cap.textContent=S3.cap;cap.classList.add('on');
    if(S3.sub){sub.textContent=S3.sub;sub.classList.add('on');}
   }
   R.render(SC,CAM);
   if(t>=S3.len){ACTIVE&&ACTIVE.done();return;}
   requestAnimationFrame(loop);
  })();
 });
}
