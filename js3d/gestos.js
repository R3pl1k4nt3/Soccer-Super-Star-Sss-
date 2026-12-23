/* Movimientos del futbolista de 3d/futbolista.glb (hecho con BOB, ver 3d/fuente/futbolista.pipe).

   - Gestos de fútbol propios: cada uno es una lista de posturas clave en ángulos del cuerpo (grados), sin archivos que descargar.
   - Movimientos generales (correr, celebrar, sentarse…) de Quaternius, pasados a este esqueleto.
   Cada movimiento se calcula la primera vez que se usa.

   Ejes del jugador: mira hacia +Z, su izquierda es +X y arriba es +Y. Medidas en metros.
   Canales de cada postura (solo se escribe lo que cambia; entre posturas se interpola con suavidad):
     cad  [x,y,z]                    desplazamiento de la cadera respecto a estar de pie
     cadR [inclinar,girar,ladear]    giro de la cadera: adelante +, a su izquierda +, hacia su izquierda +
     tor  [inclinar,girar,ladear]    torso respecto a la cadera
     cab  [inclinar,girar,ladear]    cabeza respecto al torso
     mL mR [flexión,apertura,rotación externa,rodilla,punta del pie]
     bL bR [flexión,apertura,rotación externa,codo]
     pL pR [x,y,z,giro,talón] o 0     tobillo clavado en ese punto (cinemática inversa); 0 lo suelta
   Gesto con `alto`: el balón se toca en el aire y no a ras de césped.
   `contacto` es el segundo en que se toca el balón y `con`, la parte del cuerpo que lo toca. */
import * as THREE from 'three';

const RAD=Math.PI/180,FPS=30;
const CANALES={cad:3,cadR:3,tor:3,cab:3,mL:5,mR:5,bL:4,bR:4};
const GUARDIA={cad:[0,-0.13,-0.03],cadR:[14,0,0],tor:[14,0,0],cab:[-20,0,0],mL:[35,14,12,50,0],mR:[35,14,12,50,0],
 bL:[32,30,-12,62],bR:[32,30,-12,62],pL:[0.25,0.104,0,14,0],pR:[-0.25,0.104,0,-14,0]};
/* tumbado sobre el costado izquierdo, con los brazos estirados: final de las estiradas */
const TUMBADO={cad:[1.62,-0.76,0],cadR:[4,8,85],tor:[6,0,-6],cab:[-8,0,-12],mL:[24,0,0,34,30],mR:[8,14,0,22,30],bL:[158,-14,0,10],bR:[148,-8,0,26],pL:0,pR:0};

export const GESTOS={
 /* golpeo con el empeine: apoyo junto al balón, pierna atrás, latigazo y acompañamiento */
 chut:{contacto:0.36,con:'pieR',dur:1.06,luego:'trote',k:[
  {t:0,cad:[0,-0.05,-0.16],cadR:[6,-16,0],tor:[8,12,0],cab:[10,0,0],mL:[42,4,0,20,-8],mR:[-24,4,0,52,25],bL:[22,38,0,40],bR:[-24,18,0,56],pL:0},
  {t:0.15,cad:[0.04,-0.12,-0.1],cadR:[-6,-36,7],tor:[6,32,3],cab:[22,6,0],mL:[30,6,0,24,0],mR:[-38,14,8,100,38],bL:[46,86,0,16],bR:[-48,26,0,40],pL:[0.15,0.104,0.13,4,0]},
  {t:0.26,cad:[0.07,-0.13,0.03],cadR:[-8,-16,12],tor:[16,18,3],cab:[22,4,-4],mR:[4,14,8,106,44],bL:[16,98,0,12],bR:[-28,34,0,30],pL:[0.15,0.104,0.13,4,0]},
  {t:0.36,cad:[0.08,-0.09,0.12],cadR:[-10,8,14],tor:[24,-6,3],cab:[20,0,-4],mR:[34,8,8,22,46],bL:[-20,78,0,16],bR:[14,38,0,28],pL:[0.15,0.104,0.13,4,0]},
  {t:0.48,cad:[0.06,0.02,0.28],cadR:[-10,30,8],tor:[24,-30,0],cab:[4,-6,0],mL:[-16,4,0,10,30],mR:[94,-10,0,6,42],bL:[-50,46,0,22],bR:[60,34,0,24],pL:[0.15,0.15,0.15,10,34]},
  {t:0.6,cad:[0.03,0.09,0.46],cadR:[2,26,3],tor:[18,-24,0],cab:[-4,-4,0],mL:[-34,6,0,46,42],mR:[70,-6,0,20,14],bL:[-40,32,0,40],bR:[50,26,0,44],pL:0,pR:0},
  {t:0.74,cad:[0,-0.07,0.66],cadR:[12,8,-2],tor:[14,-8,0],cab:[-10,0,0],mL:[-16,6,0,84,30],mR:[34,4,0,34,0],bL:[-14,22,0,62],bR:[20,22,0,62],pR:[-0.05,0.104,0.76,2,0]},
  {t:0.92,cad:[0,-0.05,0.9],cadR:[10,-4,0],tor:[10,6,0],cab:[-10,0,0],mL:[42,4,0,72,0],mR:[-6,4,0,22,10],bL:[-22,16,0,72],bR:[26,16,0,72],pR:[-0.05,0.115,0.77,0,12]},
  {t:1.06,cad:[0,-0.04,1.08],cadR:[8,-8,0],tor:[10,8,0],cab:[-10,0,0],mL:[36,4,0,20,-8],mR:[-26,4,0,34,24],bL:[-26,14,0,70],bR:[30,14,0,70],pR:[-0.05,0.16,0.78,0,36]}]},
 /* pase con el interior */
 pase:{luego:'Idle_Loop',contacto:0.3,con:'interiorR',dur:0.95,k:[
  {t:0,cad:[0,-0.05,-0.12],cadR:[4,-8,0],tor:[8,6,0],cab:[14,0,0],mL:[28,4,0,20,0],mR:[-14,6,16,40,10],bL:[14,28,0,34],bR:[-14,20,0,40],pL:0},
  {t:0.13,cad:[0.03,-0.09,-0.05],cadR:[2,-20,4],tor:[8,16,0],cab:[20,4,0],mR:[-34,14,46,62,-6],bL:[26,48,0,28],bR:[-26,26,0,36],pL:[0.14,0.104,0.1,4,0]},
  {t:0.3,cad:[0.05,-0.08,0.07],cadR:[2,2,6],tor:[14,-2,0],cab:[18,0,0],mR:[30,8,66,32,-10],bL:[-6,46,0,28],bR:[4,30,0,32],pL:[0.14,0.104,0.1,4,0]},
  {t:0.46,cad:[0.04,-0.05,0.15],cadR:[2,14,4],tor:[12,-12,0],cab:[2,0,0],mR:[58,-2,52,14,-6],bL:[-18,32,0,30],bR:[24,26,0,34],pL:[0.14,0.115,0.1,6,8]},
  {t:0.68,cad:[0,-0.04,0.24],cadR:[4,4,0],tor:[8,-2,0],cab:[-6,0,0],mL:[-4,4,0,20,8],mR:[18,4,10,14,0],bL:[0,16,0,34],bR:[8,16,0,34],pL:[0.14,0.12,0.12,6,20],pR:[-0.1,0.104,0.38,-4,0]},
  {t:0.95,cad:[0,-0.03,0.28],cadR:[3,0,0],tor:[6,0,0],cab:[-8,0,0],mL:[6,4,4,10,0],bL:[6,12,0,26],bR:[6,12,0,26],pL:[0.12,0.104,0.2,8,0],pR:[-0.1,0.104,0.38,-4,0]}]},
 /* control orientado: el pie sale a buscar el balón y cede para amortiguarlo */
 control:{luego:'Idle_Loop',contacto:0.3,con:'interiorR',dur:0.8,k:[
  {t:0,cad:[0,-0.05,0],cadR:[4,0,0],tor:[6,0,0],cab:[12,0,0],mL:[14,4,0,22,0],mR:[4,4,0,24,0],bL:[8,22,0,34],bR:[8,22,0,34],pL:0},
  {t:0.16,cad:[0.05,-0.08,0],cadR:[0,-6,5],tor:[10,4,2],cab:[20,-4,0],mR:[42,12,46,46,-8],bL:[12,56,0,30],bR:[-8,46,0,34],pL:[0.11,0.104,0,6,0]},
  {t:0.3,cad:[0.06,-0.1,0.01],cadR:[0,-4,6],tor:[14,4,2],cab:[24,-4,0],mR:[40,10,58,32,-12],bL:[8,64,0,26],bR:[-10,52,0,30],pL:[0.11,0.104,0,6,0]},
  {t:0.46,cad:[0.05,-0.12,0.01],cadR:[4,-8,4],tor:[14,6,0],cab:[24,-4,0],mR:[14,8,44,46,-4],bL:[10,50,0,32],bR:[-10,40,0,36],pL:[0.11,0.104,0,6,0]},
  {t:0.8,cad:[0,-0.05,0.08],cadR:[8,0,0],tor:[8,0,0],cab:[10,0,0],mL:[-10,4,0,26,10],mR:[26,4,0,30,0],bL:[24,12,0,60],bR:[-20,12,0,60],pL:0}]},
 /* cabezazo en salto: batida, arco hacia atrás, latigazo de tronco y cuello, y caída */
 cabezazo:{luego:'Idle_Loop',contacto:0.46,con:'cabeza',dur:1.15,k:[
  {t:0,cad:[0,-0.08,0],cadR:[8,0,0],tor:[8,0,0],cab:[-14,0,0],mL:[22,4,0,34,0],mR:[10,4,0,34,0],bL:[-10,18,0,50],bR:[-10,18,0,50],pL:0,pR:0},
  {t:0.13,cad:[0,-0.24,0],cadR:[16,0,0],tor:[16,0,0],cab:[-34,0,0],mL:[56,5,4,82,-20],mR:[50,5,4,82,-20],bL:[-42,20,0,30],bR:[-42,20,0,30],pL:[0.12,0.104,0.02,6,0],pR:[-0.12,0.104,-0.06,-6,0]},
  {t:0.25,cad:[0,0.1,0],cadR:[0,0,0],tor:[-8,0,0],cab:[-18,0,0],mL:[2,4,0,8,46],mR:[-4,4,0,10,46],bL:[72,34,0,70],bR:[72,34,0,70],pL:0,pR:0},
  {t:0.38,cad:[0,0.42,0],cadR:[-12,0,0],tor:[-24,0,0],cab:[-16,0,0],mL:[-20,7,0,52,40],mR:[-26,7,0,64,40],bL:[58,66,0,72],bR:[58,66,0,72]},
  {t:0.46,cad:[0,0.48,0],cadR:[2,0,0],tor:[18,0,0],cab:[12,0,0],mL:[14,7,0,38,36],mR:[8,7,0,46,36],bL:[4,62,0,86],bR:[4,62,0,86]},
  {t:0.56,cad:[0,0.42,0],cadR:[12,0,0],tor:[30,0,0],cab:[16,0,0],mL:[36,7,0,26,24],mR:[30,7,0,30,24],bL:[-22,50,0,74],bR:[-22,50,0,74]},
  {t:0.74,cad:[0,0.02,0.03],cadR:[8,0,0],tor:[14,0,0],cab:[-4,0,0],mL:[16,6,0,22,24],mR:[12,6,0,22,24],bL:[10,52,0,44],bR:[10,52,0,44],pL:0,pR:0},
  {t:0.86,cad:[0,-0.2,0.05],cadR:[16,0,0],tor:[14,0,0],cab:[-16,0,0],mL:[54,7,4,76,-16],mR:[48,7,4,76,-16],bL:[24,40,0,46],bR:[24,40,0,46],pL:[0.14,0.104,0.08,8,0],pR:[-0.14,0.104,0.02,-8,0]},
  {t:1.15,cad:[0,-0.03,0.04],cadR:[3,0,0],tor:[6,0,0],cab:[-8,0,0],mL:[6,4,4,10,0],mR:[4,4,4,10,0],bL:[6,12,0,26],bR:[6,12,0,26],pL:[0.14,0.104,0.08,8,0],pR:[-0.14,0.104,0.02,-8,0]}]},
 /* volea de lado: el cuerpo cae hacia la pierna de apoyo y la otra barre a media altura */
 volea:{luego:'Idle_Loop',alto:1,contacto:0.4,con:'pieR',dur:1.25,k:[
  {t:0,cad:[0,-0.06,-0.08],cadR:[4,-10,0],tor:[4,8,0],cab:[-4,0,0],mL:[26,4,0,22,0],mR:[-12,6,0,40,20],bL:[18,34,0,36],bR:[-14,24,0,44],pL:0},
  {t:0.16,cad:[0.06,-0.1,-0.02],cadR:[-2,-46,10],tor:[4,-8,10],cab:[2,22,0],mR:[-22,34,20,84,36],bL:[42,80,0,22],bR:[-20,52,0,38],pL:[0.12,0.104,0.02,12,0]},
  {t:0.29,cad:[0.1,-0.08,0.02],cadR:[-6,-24,28],tor:[2,4,14],cab:[6,14,-14],mR:[24,56,20,98,42],bL:[20,98,0,16],bR:[-26,58,0,30],pL:[0.12,0.104,0.02,20,0]},
  {t:0.4,cad:[0.12,-0.05,0.05],cadR:[-10,12,34],tor:[10,-8,14],cab:[8,0,-18],mR:[68,48,14,14,44],bL:[-10,88,0,18],bR:[4,58,0,26],pL:[0.12,0.108,0.02,34,6]},
  {t:0.54,cad:[0.12,-0.03,0.09],cadR:[-8,52,28],tor:[12,-34,8],cab:[4,-12,-12],mR:[86,22,0,12,38],bL:[-36,60,0,26],bR:[34,46,0,26],pL:[0.12,0.13,0.02,56,20]},
  {t:0.78,cad:[0.06,-0.08,0.14],cadR:[8,34,6],tor:[12,-16,0],cab:[-6,-8,0],mL:[8,6,0,30,0],mR:[34,8,0,30,6],bL:[-10,34,0,40],bR:[18,34,0,40],pL:[0.12,0.12,0.02,50,14],pR:[-0.08,0.104,0.34,14,0]},
  {t:1.25,cad:[0.02,-0.03,0.18],cadR:[3,4,0],tor:[6,0,0],cab:[-8,0,0],mL:[6,4,4,10,0],bL:[6,12,0,26],bR:[6,12,0,26],pL:[0.14,0.104,0.08,14,0],pR:[-0.08,0.104,0.34,4,0]}]},
 /* chilena, de espaldas a la portería: sube primero la izquierda, tijera y remata la derecha por encima de la cabeza */
 chilena:{alto:1,contacto:0.54,con:'pieR',dur:1.7,k:[
  {t:0,cad:[0,-0.08,0],cadR:[2,0,0],tor:[4,0,0],cab:[-22,0,0],mL:[14,4,0,30,0],mR:[4,4,0,30,0],bL:[-14,20,0,44],bR:[-14,20,0,44],pL:0,pR:0},
  {t:0.16,cad:[0,-0.24,-0.05],cadR:[-6,0,0],tor:[10,0,0],cab:[-36,0,0],mL:[40,4,0,60,0],mR:[36,4,0,78,-14],bL:[-34,26,0,30],bR:[-34,26,0,30],pR:[-0.1,0.104,0,-4,0]},
  {t:0.31,cad:[0,0.08,-0.14],cadR:[-40,0,0],tor:[-2,0,0],cab:[-16,0,0],mL:[92,4,0,46,20],mR:[-14,4,0,18,40],bL:[60,54,0,30],bR:[60,54,0,30],pR:0},
  {t:0.44,cad:[0,0.36,-0.26],cadR:[-80,0,0],tor:[8,0,0],cab:[4,0,0],mL:[108,4,0,20,34],mR:[34,4,0,96,40],bL:[26,82,0,24],bR:[26,82,0,24]},
  {t:0.54,cad:[0,0.4,-0.34],cadR:[-104,0,0],tor:[16,0,0],cab:[10,0,0],mL:[52,6,0,44,30],mR:[104,2,0,8,34],bL:[-8,86,0,20],bR:[-8,86,0,20]},
  {t:0.68,cad:[0,0.18,-0.42],cadR:[-112,0,0],tor:[20,0,0],cab:[16,0,0],mL:[40,8,0,58,24],mR:[112,2,0,22,30],bL:[-46,62,0,18],bR:[-46,62,0,18]},
  {t:0.86,cad:[0,-0.76,-0.5],cadR:[-94,0,0],tor:[14,0,0],cab:[22,0,0],mL:[66,10,0,72,14],mR:[84,8,0,46,20],bL:[-6,64,0,10],bR:[-6,64,0,10]},
  {t:1.05,cad:[0,-0.78,-0.52],cadR:[-88,0,0],tor:[6,0,0],cab:[14,0,0],mL:[56,12,0,96,10],mR:[62,10,0,80,14],bL:[2,60,0,12],bR:[2,60,0,12]},
  {t:1.7,cad:[0,-0.76,-0.52],cadR:[-80,0,0],tor:[26,0,0],cab:[20,0,0],mL:[48,14,0,98,8],mR:[52,12,0,92,8],bL:[-22,40,0,44],bR:[-22,40,0,44],pL:0,pR:0}]},
 /* portero: posición de espera, con un pequeño bote */
 guardia:{bucle:1,dur:0.9,manos:1,k:[
  Object.assign({t:0},GUARDIA),{t:0.45,cad:[0,-0.19,-0.03],bL:[38,34,-12,56],bR:[38,34,-12,56]},Object.assign({t:0.9},GUARDIA)]},
 /* estirada hacia su izquierda a media altura o alta */
 estiradaL:{contacto:0.46,con:'manos',dur:1.35,manos:1,k:[
  Object.assign({t:0},GUARDIA),
  {t:0.13,cad:[0.14,-0.3,0],cadR:[14,4,12],tor:[16,0,8],cab:[-20,6,0],mL:[62,22,22,84,0],mR:[40,14,0,40,14],bL:[24,40,-10,58],bR:[14,34,-10,60],pL:[0.42,0.104,0.02,40,0],pR:[-0.25,0.12,0,-10,16]},
  {t:0.28,cad:[0.56,-0.12,0.02],cadR:[8,6,44],tor:[4,0,10],cab:[-12,8,-10],mL:[4,10,20,22,40],mR:[38,24,0,62,30],bL:[106,22,0,38],bR:[96,-6,0,50],pL:[0.42,0.14,0.02,40,30],pR:0},
  {t:0.46,cad:[1.02,0.02,0.02],cadR:[2,6,74],tor:[-4,0,8],cab:[-8,8,-20],mL:[-8,4,8,8,46],mR:[22,20,0,44,40],bL:[164,2,0,6],bR:[158,-10,0,10],pL:0},
  {t:0.62,cad:[1.36,-0.26,0.01],cadR:[2,6,88],tor:[0,0,6],cab:[-8,6,-20],mL:[4,2,4,16,44],mR:[14,18,0,34,40],bL:[164,2,0,8],bR:[156,-8,0,14]},
  {t:0.78,cad:[1.56,-0.77,0],cadR:[4,8,87],tor:[8,0,-5],cab:[-6,2,-10],mL:[26,0,2,36,34],mR:[6,22,0,26,34],bL:[156,-12,0,12],bR:[146,-6,0,30]},
  {t:0.92,cad:[1.62,-0.75,0],mR:[10,12,0,28,30]},
  Object.assign({t:1.35},TUMBADO)]},
 /* estirada rasa hacia su izquierda */
 estiradaBajaL:{contacto:0.42,con:'manos',dur:1.35,manos:1,k:[
  Object.assign({t:0},GUARDIA),
  {t:0.13,cad:[0.16,-0.38,0],cadR:[16,4,18],tor:[18,0,12],cab:[-20,4,0],mL:[70,24,24,104,0],mR:[34,20,0,34,14],bL:[34,36,-6,40],bR:[24,20,-6,50],pL:[0.38,0.104,0.02,40,0],pR:[-0.27,0.12,0,-10,18]},
  {t:0.28,cad:[0.62,-0.58,0.02],cadR:[10,6,64],tor:[8,0,14],cab:[-14,6,-10],mL:[34,8,10,60,30],mR:[22,26,0,34,34],bL:[112,8,0,18],bR:[104,-10,0,30],pL:0,pR:0},
  {t:0.42,cad:[1.02,-0.74,0.02],cadR:[6,8,82],tor:[4,0,0],cab:[-10,6,-14],mL:[22,2,4,34,40],mR:[12,24,0,24,40],bL:[156,-8,0,6],bR:[150,-10,0,10]},
  {t:0.62,cad:[1.34,-0.77,0.01],cadR:[4,8,86],tor:[6,0,-5],mL:[24,0,2,34,36],mR:[8,18,0,24,36],bL:[158,-12,0,8],bR:[150,-8,0,16]},
  Object.assign({t:1.35},TUMBADO,{cad:[1.45,-0.76,0]})]},
 /* levantarse tras la estirada (desde el costado izquierdo) */
 levantarL:{luego:'reposo',dur:1.15,k:[
  Object.assign({t:0},TUMBADO,{cad:[0,-0.76,0]}),
  {t:0.3,cad:[-0.05,-0.68,0],cadR:[26,8,58],tor:[16,0,-14],cab:[-16,0,-10],mL:[84,0,10,112,10],mR:[66,18,6,96,10],bL:[54,28,0,30],bR:[60,10,0,50]},
  {t:0.58,cad:[-0.12,-0.46,0.02],cadR:[34,4,14],tor:[18,0,-6],cab:[-26,0,0],mL:[40,6,6,112,30],mR:[96,10,6,104,0],bL:[42,34,0,24],bR:[34,18,0,60],pL:[0.06,0.16,-0.3,0,48],pR:[-0.24,0.104,0.16,-8,0]},
  {t:0.86,cad:[-0.08,-0.18,0.02],cadR:[20,0,2],tor:[14,0,0],cab:[-20,0,0],mL:[40,6,6,70,10],mR:[50,8,6,70,0],bL:[14,24,0,46],bR:[14,24,0,46],pL:[0.08,0.104,-0.02,8,0],pR:[-0.24,0.104,0.1,-8,0]},
  {t:1.15,cad:[-0.06,-0.04,0.01],cadR:[4,0,0],tor:[6,0,0],cab:[-8,0,0],mL:[8,4,4,12,0],mR:[8,4,4,12,0],bL:[8,14,0,40],bR:[8,14,0,40],pL:[0.08,0.104,-0.02,8,0],pR:[-0.22,0.104,0.06,-8,0]}]},
 /* incorporarse tras la chilena, desde la espalda */
 incorpora:{luego:'Idle_Loop',dur:1,k:[
  {t:0,cad:[0,-0.76,0],cadR:[-80,0,0],tor:[26,0,0],cab:[20,0,0],mL:[48,14,0,98,8],mR:[52,12,0,92,8],bL:[-22,40,0,44],bR:[-22,40,0,44],pL:0,pR:0},
  {t:0.32,cad:[0,-0.75,0.12],cadR:[-14,0,0],tor:[34,0,0],cab:[6,0,0],mL:[104,14,0,118,0],mR:[96,12,0,108,0],bL:[-40,26,0,20],bR:[-40,26,0,20]},
  {t:0.56,cad:[0,-0.5,0.4],cadR:[36,0,0],tor:[22,0,0],cab:[-26,0,0],mL:[104,10,4,128,-10],mR:[100,10,4,124,-10],bL:[50,24,0,30],bR:[50,24,0,30],pL:[0.14,0.12,0.48,8,8],pR:[-0.14,0.12,0.4,-8,8]},
  {t:0.8,cad:[0,-0.16,0.44],cadR:[18,0,0],tor:[14,0,0],cab:[-16,0,0],mL:[46,6,4,70,0],mR:[42,6,4,64,0],bL:[16,24,0,40],bR:[16,24,0,40],pL:[0.14,0.104,0.48,8,0],pR:[-0.14,0.104,0.4,-8,0]},
  {t:1,cad:[0,-0.04,0.44],cadR:[4,0,0],tor:[6,0,0],cab:[-8,0,0],mL:[8,4,4,12,0],mR:[8,4,4,12,0],bL:[8,14,0,34],bR:[8,14,0,34],pL:[0.14,0.104,0.48,8,0],pR:[-0.14,0.104,0.4,-8,0]}]},
 /* parada al cuerpo: recoge con las dos manos y abraza el balón */
 blocaje:{luego:'reposo',contacto:0.34,con:'manos',dur:1,manos:1,k:[
  Object.assign({t:0},GUARDIA),
  {t:0.2,cad:[0,-0.2,-0.02],cadR:[12,0,0],tor:[12,0,0],cab:[-6,0,0],bL:[64,10,-16,40],bR:[64,10,-16,40]},
  {t:0.34,cad:[0,-0.18,0.02],cadR:[10,0,0],tor:[14,0,0],cab:[4,0,0],bL:[74,2,-20,32],bR:[74,2,-20,32]},
  {t:0.52,cad:[0,-0.24,-0.05],cadR:[14,0,0],tor:[26,0,0],cab:[2,0,0],bL:[46,8,-44,96],bR:[46,8,-44,96],pL:[0.25,0.104,0,14,0],pR:[-0.25,0.104,0,-14,0]},
  {t:1,cad:[0,-0.08,-0.02],cadR:[8,0,0],tor:[14,0,0],cab:[-14,0,0],mL:[20,8,6,30,0],mR:[20,8,6,30,0],bL:[42,8,-46,100],bR:[42,8,-46,100],pL:[0.25,0.104,0,14,0],pR:[-0.25,0.104,0,-14,0]}]},
 /* parada por alto: salta y despeja con las dos manos */
 paradaAlta:{luego:'reposo',contacto:0.42,con:'manos',dur:1.1,manos:1,k:[
  Object.assign({t:0},GUARDIA),
  {t:0.14,cad:[0,-0.3,-0.02],cadR:[16,0,0],tor:[14,0,0],cab:[-36,0,0],bL:[10,30,0,60],bR:[10,30,0,60],pL:[0.22,0.104,0,14,0],pR:[-0.22,0.104,0,-14,0]},
  {t:0.27,cad:[0,0.12,0],cadR:[0,0,0],tor:[-4,0,0],cab:[-26,0,0],mL:[2,5,6,10,46],mR:[8,5,6,16,46],bL:[128,14,0,40],bR:[128,14,0,40],pL:0,pR:0},
  {t:0.42,cad:[0,0.36,0.02],cadR:[-4,0,0],tor:[-8,0,0],cab:[-24,0,0],mL:[-4,5,4,14,46],mR:[44,6,4,72,30],bL:[168,4,0,6],bR:[168,4,0,6]},
  {t:0.7,cad:[0,0,0.04],cadR:[4,0,0],tor:[4,0,0],cab:[-10,0,0],mL:[12,6,4,18,24],mR:[14,6,4,20,24],bL:[104,34,0,30],bR:[104,34,0,30],pL:0,pR:0},
  {t:0.82,cad:[0,-0.2,0.04],cadR:[16,0,0],tor:[14,0,0],cab:[-18,0,0],mL:[52,8,6,76,-14],mR:[52,8,6,76,-14],bL:[50,40,0,40],bR:[50,40,0,40],pL:[0.15,0.104,0.04,10,0],pR:[-0.15,0.104,0.04,-10,0]},
  {t:1.1,cad:[0,-0.04,0.04],cadR:[4,0,0],tor:[6,0,0],cab:[-8,0,0],mL:[8,4,4,12,0],mR:[8,4,4,12,0],bL:[8,14,0,40],bR:[8,14,0,40],pL:[0.15,0.104,0.04,10,0],pR:[-0.15,0.104,0.04,-10,0]}]},
 /* saque de banda: balón detrás de la cabeza, arco y lanzamiento con los dos pies en el suelo */
 banda:{luego:'Idle_Loop',contacto:0.72,con:'manos',dur:1.35,k:[
  {t:0,cad:[0,-0.03,-0.04],cadR:[2,0,0],tor:[2,0,0],cab:[0,0,0],mL:[14,4,4,14,0],mR:[-10,4,4,14,0],bL:[128,2,-14,62],bR:[128,2,-14,62],pL:[0.1,0.104,0.18,4,0],pR:[-0.1,0.12,-0.2,-4,14]},
  {t:0.42,cad:[0,-0.1,-0.08],cadR:[-10,0,0],tor:[-20,0,0],cab:[6,0,0],bL:[166,2,-14,96],bR:[166,2,-14,96],pL:[0.1,0.104,0.18,4,0],pR:[-0.1,0.13,-0.2,-4,20]},
  {t:0.6,cad:[0,-0.06,0.04],cadR:[-4,0,0],tor:[-4,0,0],cab:[2,0,0],bL:[166,2,-14,66],bR:[166,2,-14,66],pL:[0.1,0.104,0.18,4,0],pR:[-0.1,0.16,-0.2,-4,36]},
  {t:0.72,cad:[0,-0.05,0.1],cadR:[6,0,0],tor:[16,0,0],cab:[-4,0,0],bL:[146,2,-10,20],bR:[146,2,-10,20],pL:[0.1,0.104,0.18,4,0],pR:[-0.1,0.19,-0.17,-4,50]},
  {t:0.9,cad:[0,-0.07,0.14],cadR:[14,0,0],tor:[32,0,0],cab:[-16,0,0],bL:[84,6,-8,8],bR:[84,6,-8,8],pL:[0.1,0.104,0.18,4,0],pR:[-0.1,0.2,-0.14,-4,54]},
  {t:1.35,cad:[0,-0.04,0.12],cadR:[4,0,0],tor:[8,0,0],cab:[-8,0,0],bL:[10,14,0,34],bR:[10,14,0,34],pL:[0.1,0.104,0.18,4,0],pR:[-0.1,0.104,0.04,-6,0]}]},
 /* entrada deslizante: cae sobre la cadera izquierda con la derecha estirada y después se levanta */
 entrada:{luego:'Idle_Loop',contacto:0.36,con:'pieR',dur:2.1,k:[
  {t:0,cad:[0,-0.08,-0.05],cadR:[6,0,0],tor:[8,0,0],cab:[0,0,0],mL:[34,4,0,40,0],mR:[-14,4,0,46,20],bL:[-20,18,0,60],bR:[24,18,0,60],pL:0,pR:0},
  {t:0.16,cad:[0,-0.38,0],cadR:[-22,0,18],tor:[12,0,-4],cab:[6,0,-6],mL:[62,14,24,96,20],mR:[56,4,0,40,0],bL:[-30,40,0,30],bR:[30,44,0,40]},
  {t:0.36,cad:[0,-0.76,0.12],cadR:[-52,-6,30],tor:[22,0,-10],cab:[18,0,-12],mL:[46,30,34,118,30],mR:[36,-2,0,4,-6],bL:[-42,34,0,18],bR:[28,62,0,30]},
  {t:0.8,cad:[0,-0.77,0.2],cadR:[-54,-8,32],tor:[24,0,-12],cab:[20,0,-12],mL:[44,30,34,120,30],mR:[34,0,0,8,-2],bL:[-44,34,0,16],bR:[18,56,0,34]},
  {t:1.15,cad:[0,-0.74,0.22],cadR:[-24,-4,18],tor:[34,0,-10],cab:[2,0,-4],mL:[78,28,30,122,24],mR:[80,4,0,72,0],bL:[-36,30,0,16],bR:[34,34,0,50],pL:0,pR:0},
  {t:1.5,cad:[0.02,-0.42,0.36],cadR:[30,0,4],tor:[22,0,0],cab:[-22,0,0],mL:[30,6,6,104,40],mR:[96,8,4,100,0],bL:[-6,30,0,30],bR:[40,20,0,60],pL:[0.12,0.17,0.02,0,50],pR:[-0.12,0.104,0.52,-4,0]},
  {t:1.82,cad:[0,-0.13,0.44],cadR:[14,0,0],tor:[14,0,0],cab:[-16,0,0],mL:[14,5,4,42,10],mR:[34,5,4,40,0],bL:[12,18,0,44],bR:[-4,18,0,44],pL:[0.12,0.12,0.24,4,16],pR:[-0.12,0.104,0.52,-4,0]},
  {t:2.1,cad:[0,-0.03,0.48],cadR:[3,0,0],tor:[6,0,0],cab:[-8,0,0],mL:[6,4,4,10,0],mR:[6,4,4,10,0],bL:[6,12,0,26],bR:[6,12,0,26],pL:[0.12,0.104,0.42,6,0],pR:[-0.12,0.104,0.52,-6,0]}]},
 /* barrera: salto con las manos cubriéndose */
 barrera:{luego:'Idle_Loop',contacto:0.38,con:'cabeza',dur:0.95,k:[
  {t:0,cad:[0,-0.04,0],cadR:[4,0,0],tor:[6,0,0],cab:[0,0,0],mL:[8,4,4,12,0],mR:[8,4,4,12,0],bL:[26,2,-58,34],bR:[26,2,-58,34],pL:[0.11,0.104,0,6,0],pR:[-0.11,0.104,0,-6,0]},
  {t:0.13,cad:[0,-0.24,0],cadR:[16,0,0],tor:[14,0,0],cab:[-18,0,0],mL:[54,4,4,82,-20],mR:[54,4,4,82,-20],bL:[28,2,-58,36],bR:[28,2,-58,36],pL:[0.11,0.104,0,6,0],pR:[-0.11,0.104,0,-6,0]},
  {t:0.24,cad:[0,0.12,0],cadR:[0,0,0],tor:[0,0,0],cab:[-6,14,0],mL:[0,4,0,6,46],mR:[0,4,0,8,46],pL:0,pR:0},
  {t:0.38,cad:[0,0.38,0],cadR:[-2,0,0],tor:[4,0,0],cab:[8,30,0],mL:[4,4,0,24,42],mR:[8,4,0,30,42],bL:[30,2,-58,40],bR:[30,2,-58,40]},
  {t:0.58,cad:[0,0.04,0],cadR:[2,0,0],tor:[6,0,0],cab:[0,20,0],mL:[8,5,0,14,26],mR:[8,5,0,14,26],pL:0,pR:0},
  {t:0.7,cad:[0,-0.18,0],cadR:[14,0,0],tor:[12,0,0],cab:[-12,16,0],mL:[48,5,4,72,-14],mR:[48,5,4,72,-14],bL:[22,16,-30,40],bR:[22,16,-30,40],pL:[0.12,0.104,0.02,6,0],pR:[-0.12,0.104,0.02,-6,0]},
  {t:0.95,cad:[0,-0.03,0],cadR:[3,0,0],tor:[6,0,0],cab:[-4,30,0],mL:[6,4,4,10,0],mR:[6,4,4,10,0],bL:[6,12,0,26],bR:[6,12,0,26],pL:[0.12,0.104,0.02,6,0],pR:[-0.12,0.104,0.02,-6,0]}]},
 /* árbitro: señala el punto de penalti y enseña la tarjeta */
 senala:{dur:0.6,k:[
  {t:0,cad:[0,-0.02,0],tor:[3,0,0],cab:[0,0,0],mL:[4,4,6,6,0],mR:[4,4,6,6,0],bL:[4,10,0,16],bR:[4,10,0,16],pL:[0.12,0.104,0,8,0],pR:[-0.12,0.104,0,-8,0]},
  {t:0.4,cad:[-0.02,-0.02,0.03],cadR:[2,-10,0],tor:[6,-14,0],cab:[2,10,0],bL:[-8,14,0,22],bR:[82,16,0,4]},{t:0.6,bR:[78,16,0,6]}]},
 tarjeta:{dur:0.7,k:[
  {t:0,cad:[0,-0.02,0],tor:[3,0,0],cab:[0,0,0],mL:[4,4,6,6,0],mR:[4,4,6,6,0],bL:[4,10,0,16],bR:[20,14,-20,96],pL:[0.12,0.104,0,8,0],pR:[-0.12,0.104,0,-8,0]},
  {t:0.34,cad:[-0.02,0,0.02],cadR:[0,-6,0],tor:[-4,-4,0],cab:[6,6,0],bL:[-10,16,0,20],bR:[172,10,0,6]},{t:0.7,bR:[166,10,0,10]}]},
 /* el portero espera con el balón abrazado al pecho */
 conBalon:{bucle:1,manos:1,dur:2.4,k:[
  {t:0,cad:[0,-0.03,0],tor:[5,0,0],cab:[-2,0,0],mL:[8,5,8,10,0],mR:[8,5,8,10,0],bL:[26,12,-38,104],bR:[26,12,-38,104],pL:[0.13,0.104,0.02,10,0],pR:[-0.13,0.104,-0.02,-10,0]},
  {t:1.2,cad:[0.015,-0.04,0],cadR:[0,4,0],tor:[7,-2,0],cab:[-2,10,0],bL:[28,13,-38,102],bR:[28,13,-38,102],pL:[0.13,0.104,0.02,10,0],pR:[-0.13,0.104,-0.02,-10,0]},
  {t:2.4,cad:[0,-0.03,0],cadR:[0,0,0],tor:[5,0,0],cab:[-2,0,0],bL:[26,12,-38,104],bR:[26,12,-38,104],pL:[0.13,0.104,0.02,10,0],pR:[-0.13,0.104,-0.02,-10,0]}]},
 /* enseña la camiseta del nuevo club sujetándola por los hombros */
 muestra:{bucle:1,manos:1,dur:2.6,k:[
  {t:0,cad:[0,-0.02,0],tor:[-3,0,0],cab:[4,0,0],mL:[4,4,6,6,0],mR:[4,4,6,6,0],bL:[62,10,0,34],bR:[62,10,0,34],pL:[0.12,0.104,0,8,0],pR:[-0.12,0.104,0,-8,0]},
  {t:1.3,cad:[0.02,-0.03,0],cadR:[0,8,0],tor:[-3,4,0],cab:[4,-8,3],bL:[68,10,0,30],bR:[68,10,0,30],pL:[0.12,0.104,0,8,0],pR:[-0.12,0.104,0,-8,0]},
  {t:2.6,cad:[0,-0.02,0],cadR:[0,0,0],tor:[-3,0,0],cab:[4,0,0],bL:[62,10,0,34],bR:[62,10,0,34],pL:[0.12,0.104,0,8,0],pR:[-0.12,0.104,0,-8,0]}]},
 /* celebraciones: rodillas por el césped, salto con el puño, puños de rabia y el avión */
 rodillas:{dur:0.75,k:[
  {t:0,cad:[0,-0.05,0],tor:[10,0,0],cab:[0,0,0],mL:[40,4,0,40,0],mR:[-16,4,0,50,20],bL:[-20,20,0,60],bR:[30,20,0,60]},
  {t:0.3,cad:[0,-0.36,0.05],cadR:[-8,0,0],tor:[-6,0,0],cab:[0,0,0],mL:[22,8,0,96,40],mR:[12,8,0,96,40],bL:[10,50,0,40],bR:[10,50,0,40]},
  {t:0.48,cad:[0,-0.47,0.08],cadR:[-18,0,0],tor:[-16,0,0],cab:[-14,0,0],mL:[24,10,0,104,50],mR:[24,10,0,104,50],bL:[30,86,0,26],bR:[30,86,0,26]},
  {t:0.75,cad:[0,-0.47,0.08],cadR:[-14,0,0],tor:[-12,0,0],cab:[-20,0,0],mL:[20,10,0,104,50],mR:[20,10,0,104,50],bL:[24,96,0,18],bR:[24,96,0,18]}]},
 festejo:{bucle:1,dur:0.95,k:[
  {t:0,cad:[0,-0.13,0],cadR:[8,0,0],tor:[14,0,0],cab:[-8,0,0],mL:[36,6,4,60,0],mR:[36,6,4,60,0],bL:[-26,20,0,50],bR:[10,24,0,100],pL:[0.13,0.104,0,8,0],pR:[-0.13,0.104,0,-8,0]},
  {t:0.2,cad:[0,0.05,0],cadR:[-4,10,0],tor:[-2,8,0],cab:[-12,0,0],mL:[4,4,0,8,34],mR:[4,4,0,8,34],bL:[20,40,0,60],bR:[120,14,0,60],pL:0,pR:0},
  {t:0.42,cad:[0,0.36,0],cadR:[-10,16,0],tor:[-10,10,0],cab:[-14,0,0],mL:[34,6,0,86,30],mR:[-6,6,0,54,34],bL:[-10,56,0,64],bR:[172,10,0,16]},
  {t:0.66,cad:[0,0.06,0],cadR:[0,6,0],tor:[4,4,0],cab:[-10,0,0],mL:[14,6,0,24,20],mR:[14,6,0,24,20],bL:[0,40,0,60],bR:[130,16,0,70],pL:[0.13,0.12,0,8,14],pR:[-0.13,0.12,0,-8,14]},
  {t:0.95,cad:[0,-0.13,0],cadR:[8,0,0],tor:[14,0,0],cab:[-8,0,0],mL:[36,6,4,60,0],mR:[36,6,4,60,0],bL:[-26,20,0,50],bR:[10,24,0,100],pL:[0.13,0.104,0,8,0],pR:[-0.13,0.104,0,-8,0]}]},
 punos:{bucle:1,dur:0.8,k:[
  {t:0,cad:[0,-0.08,0],cadR:[4,0,0],tor:[-6,0,0],cab:[-14,0,0],mL:[20,12,8,30,0],mR:[20,12,8,30,0],bL:[60,34,-10,104],bR:[60,34,-10,104],pL:[0.2,0.104,0.06,14,0],pR:[-0.2,0.104,-0.04,-14,0]},
  {t:0.26,cad:[0,-0.16,0.03],cadR:[12,0,0],tor:[20,0,0],cab:[-22,0,0],bL:[6,30,-10,92],bR:[6,30,-10,92],pL:[0.2,0.104,0.06,14,0],pR:[-0.2,0.104,-0.04,-14,0]},
  {t:0.8,cad:[0,-0.08,0],cadR:[4,0,0],tor:[-6,0,0],cab:[-14,0,0],bL:[60,34,-10,104],bR:[60,34,-10,104],pL:[0.2,0.104,0.06,14,0],pR:[-0.2,0.104,-0.04,-14,0]}]},
 avion:{sobre:'Jog_Fwd_Loop',lados:'lr',bucle:1,manos:1,dur:1,k:[{t:0,tor:[0,0,0],bL:[8,100,0,6],bR:[8,80,0,6]},{t:0.5,bL:[8,80,0,6],bR:[8,100,0,6]},{t:1,bL:[8,100,0,6],bR:[8,80,0,6]}]},
 /* saluda a la grada con el brazo derecho mientras camina */
 saluda:{sobre:'Walk_Loop',bucle:1,manos:1,dur:1,k:[{t:0,bR:[150,22,0,14]},{t:0.25,bR:[156,8,0,34]},{t:0.5,bR:[150,24,0,14]},{t:0.75,bR:[156,8,0,34]},{t:1,bR:[150,22,0,14]}]},
 /* levanta el trofeo con las dos manos y bota de alegría */
 alzar:{bucle:1,manos:1,dur:0.9,k:[
  {t:0,cad:[0,-0.05,0],cadR:[0,0,0],tor:[-4,0,0],cab:[-20,0,0],mL:[14,8,8,24,0],mR:[14,8,8,24,0],bL:[158,2,-10,26],bR:[158,2,-10,26],pL:[0.15,0.104,0,10,0],pR:[-0.15,0.104,0,-10,0]},
  {t:0.4,cad:[0,0.0,0],tor:[-8,0,0],bL:[168,2,-10,8],bR:[168,2,-10,8],pL:[0.15,0.13,0,10,16],pR:[-0.15,0.13,0,-10,16]},
  {t:0.9,cad:[0,-0.05,0],cadR:[0,0,0],tor:[-4,0,0],cab:[-20,0,0],bL:[158,2,-10,26],bR:[158,2,-10,26],pL:[0.15,0.104,0,10,0],pR:[-0.15,0.104,0,-10,0]}]},
 /* lamento: manos a la cabeza y se encoge */
 lamento:{dur:2.4,k:[
  {t:0,cad:[0,-0.03,0],cadR:[3,0,0],tor:[4,0,0],cab:[-8,0,0],mL:[6,4,4,10,0],mR:[6,4,4,10,0],bL:[10,16,0,34],bR:[10,16,0,34],pL:[0.13,0.104,0,8,0],pR:[-0.13,0.104,0,-8,0]},
  {t:0.35,cad:[0,-0.04,-0.02],cadR:[-2,0,0],tor:[-10,0,0],cab:[-18,0,0],bL:[132,34,-6,122],bR:[132,34,-6,122]},
  {t:0.9,cad:[0,-0.05,-0.02],cadR:[0,0,0],tor:[-6,0,0],cab:[-14,8,0],bL:[134,36,-6,122],bR:[134,36,-6,122]},
  {t:1.5,cad:[0,-0.16,-0.06],cadR:[24,0,0],tor:[24,0,0],cab:[22,0,0],mL:[34,5,4,40,0],mR:[34,5,4,40,0],bL:[114,30,-10,140],bR:[114,30,-10,140]},
  {t:2.4,cad:[0,-0.14,-0.06],cadR:[22,0,0],tor:[24,0,0],cab:[18,-10,0],mL:[32,5,4,36,0],mR:[32,5,4,36,0],bL:[114,30,-10,140],bR:[114,30,-10,140],pL:[0.13,0.104,0,8,0],pR:[-0.13,0.104,0,-8,0]}]}
};

/* ---------- espejo: de la izquierda a la derecha ---------- */
function espejo(g){
 const v3=a=>[a[0],-a[1],-a[2]],pie=a=>a?[-a[0],a[1],a[2],-a[3],a[4]]:0;
 return Object.assign({},g,{k:g.k.map(p=>{
  const o={t:p.t};
  if(p.cad)o.cad=[-p.cad[0],p.cad[1],p.cad[2]];
  ['cadR','tor','cab'].forEach(c=>{if(p[c])o[c]=v3(p[c]);});
  if(p.mL)o.mR=p.mL;if(p.mR)o.mL=p.mR;if(p.bL)o.bR=p.bL;if(p.bR)o.bL=p.bR;
  if(p.pL!==undefined)o.pR=pie(p.pL);if(p.pR!==undefined)o.pL=pie(p.pR);
  return o;
 })});
}
['estirada','estiradaBaja','levantar'].forEach(n=>{GESTOS[n+'R']=espejo(GESTOS[n+'L']);});

/* ---------- interpolación cúbica monótona: suave y sin pasarse de la postura clave ---------- */
function curva(ks){
 const n=ks.length,d=[],m=[];
 for(let i=0;i<n-1;i++)d.push((ks[i+1][1]-ks[i][1])/(ks[i+1][0]-ks[i][0]));
 for(let i=0;i<n;i++)m.push(i===0||i===n-1?0:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
 return t=>{
  if(t<=ks[0][0])return ks[0][1];if(t>=ks[n-1][0])return ks[n-1][1];
  let i=0;while(t>ks[i+1][0])i++;
  const h=ks[i+1][0]-ks[i][0],u=(t-ks[i][0])/h,u2=u*u,u3=u2*u;
  return (2*u3-3*u2+1)*ks[i][1]+(u3-2*u2+u)*h*m[i]+(3*u2-2*u3)*ks[i+1][1]+(u3-u2)*h*m[i+1];
 };
}
/* brazos, tronco y cabeza son masas con inercia: siguen a la postura como un muelle, llegan un poco tarde y se pasan un poco */
const PASO=1/120;
function inercia(f,dur,frec,amort){
 const w=2*Math.PI*frec,ade=1.2*amort/w,v=[];let x=f(0),dx=0;
 for(let t=0;t<=dur+PASO;t+=PASO){v.push(x);dx+=(w*w*(f(Math.min(dur,t+ade))-x)-2*amort*w*dx)*PASO;x+=dx*PASO;}
 return t=>{const u=Math.max(0,Math.min(v.length-1.001,t/PASO)),i=Math.floor(u);return v[i]+(v[i+1]-v[i])*(u-i);};
}
function canales(g){
 const out={};
 Object.keys(CANALES).forEach(c=>{
  const ks=g.k.filter(p=>p[c]);
  out[c]=Array.from({length:CANALES[c]},(_,i)=>ks.length?curva(ks.map(p=>[p.t,p[c][i]])):()=>0);
 });
 if(!g.bucle){
  const m=g.con==='manos'||g.manos,h=g.con==='cabeza',pon=(c,fr,am)=>{out[c]=out[c].map(f=>inercia(f,g.dur,fr,am));};
  pon('bL',m?8:3.6,m?0.8:0.5);pon('bR',m?8:3.6,m?0.8:0.5);pon('tor',h?10:6,0.65);pon('cab',h?10:4.5,0.65);
 }
 ['pL','pR'].forEach(c=>{
  const ks=g.k.filter(p=>p[c]!==undefined),fij=ks.filter(p=>p[c]);
  if(!fij.length){out[c]=null;return;}
  const pesos=ks.map(p=>[p.t,p[c]?1:0]),ant=g.k[g.k.indexOf(ks[0])-1];
  if(ant)pesos.unshift([ant.t,0]);/* antes de su primer apoyo, el pie va suelto */
  out[c]={peso:curva(pesos),v:Array.from({length:5},(_,i)=>curva(fij.map(p=>[p.t,p[c][i]])))};
 });
 return out;
}

/* ---------- de posturas a huesos ---------- */
const HUESOS={
 cad:/(hips|pelvis)$/i,e1:/spine_?0?01$/i,e2:/spine_?0?02$/i,e3:/spine_?0?03$/i,cue:/neck(_01)?$/i,cab:/head$/i,
 cL:/(shoulder|clavicle)_?l$/i,cR:/(shoulder|clavicle)_?r$/i,
 bL:/upper_?arm_?l$/i,bR:/upper_?arm_?r$/i,aL:/(forearm|lowerarm)_?l$/i,aR:/(forearm|lowerarm)_?r$/i,hL:/hand_?l$/i,hR:/hand_?r$/i,
 mL:/thigh_?l$/i,mR:/thigh_?r$/i,gL:/(shin|calf)_?l$/i,gR:/(shin|calf)_?r$/i,tL:/foot_?l$/i,tR:/foot_?r$/i,dL:/(toe|ball)_?l$/i,dR:/(toe|ball)_?r$/i
};
const X=new THREE.Vector3(1,0,0),Y=new THREE.Vector3(0,1,0),Z=new THREE.Vector3(0,0,1),ABAJO=new THREE.Vector3(0,-1,0);
/* punta y talón de la bota respecto al tobillo */
const PLANTA=[new THREE.Vector3(0,-0.1,0.24),new THREE.Vector3(0,-0.1,-0.05)];
const q=(eje,g)=>new THREE.Quaternion().setFromAxisAngle(eje,g*RAD);
const tronco=(p,y,l)=>q(Y,y).multiply(q(X,p)).multiply(q(Z,-l));
const miembro=(f,ab,tw,s)=>q(Z,ab*s).multiply(q(X,-f)).multiply(q(Y,tw*s));

function leerEsqueleto(raiz){
 raiz.updateMatrixWorld(true);
 const inv=raiz.matrixWorld.clone().invert(),R={hueso:{},pos:{},giro:{},medio:{},dedos:{}};
 raiz.traverse(o=>{
  if(o.isMesh)return;/* los archivos de movimientos no traen malla y ahí los huesos son nodos sueltos */
  let k=Object.keys(HUESOS).find(c=>HUESOS[c].test(o.name));
  if(!k){
   /* BOB pone un hueso auxiliar a mitad de cada articulación para que codos y rodillas no se aplasten */
   const med=/^(.*)_half$/.exec(o.name),km=med&&Object.keys(HUESOS).find(c=>HUESOS[c].test(med[1]));
   if(km)R.medio[km]=o;
   const d=/^fingers_([lr])$/i.exec(o.name);if(d)R.dedos[d[1].toUpperCase()]=o;
   return;
  }
  const m=inv.clone().multiply(o.matrixWorld);
  R.hueso[k]=o;R.pos[k]=new THREE.Vector3().setFromMatrixPosition(m);R.giro[k]=new THREE.Quaternion().setFromRotationMatrix(m.clone().extractRotation(m));
 });
 if(Object.keys(HUESOS).some(k=>!R.hueso[k]))return null;
 const pm=inv.clone().multiply(R.hueso.cad.parent.matrixWorld);
 R.padre=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(pm));R.dePadre=pm;R.aPadre=pm.clone().invert();
 /* lleva cada miembro de la postura en T a «firmes»: brazos y piernas rectos hacia abajo */
 const dir=(a,b)=>R.pos[b].clone().sub(R.pos[a]).normalize(),recto=(a,b)=>new THREE.Quaternion().setFromUnitVectors(dir(a,b),ABAJO);
 R.firmes={};
 ['L','R'].forEach(s=>{
  const br=recto('b'+s,'a'+s),an=recto('a'+s,'h'+s);
  R.firmes['b'+s]=br;R.firmes['a'+s]=an;R.firmes['h'+s]=an;R.firmes['m'+s]=recto('m'+s,'g'+s);R.firmes['g'+s]=recto('g'+s,'t'+s);
 });
 R.largo=(a,b)=>R.pos[a].distanceTo(R.pos[b]);
 return R;
}

/* postura completa en un instante: giro de cada hueso y posición de las articulaciones, en el espacio del jugador */
function postura(R,C,t){
 const v=c=>C[c].map(f=>f(t)),F={},P={};
 const pon=(h,padre,desde)=>{P[h]=R.pos[h].clone().sub(R.pos[desde]).applyQuaternion(F[padre]).add(P[desde]);};
 const cad=v('cad'),cr=v('cadR'),to=v('tor'),cb=v('cab');
 P.cad=R.pos.cad.clone().add(new THREE.Vector3(cad[0],cad[1],cad[2]));F.cad=tronco(cr[0],cr[1],cr[2]);
 const tercio=tronco(to[0]/3,to[1]/3,to[2]/3);
 F.e1=F.cad.clone().multiply(tercio);F.e2=F.e1.clone().multiply(tercio);F.e3=F.e2.clone().multiply(tercio);
 pon('e1','cad','cad');pon('e2','e1','e1');pon('e3','e2','e2');
 const medio=tronco(cb[0]/2,cb[1]/2,cb[2]/2);
 F.cue=F.e3.clone().multiply(medio);F.cab=F.cue.clone().multiply(medio);pon('cue','e3','e3');pon('cab','cue','cue');
 [['L',1],['R',-1]].forEach(([s,sg])=>{
  const b=v('b'+s),rb=miembro(b[0],b[1],b[2],sg),sube=Math.max(0,ABAJO.clone().applyQuaternion(rb).y);
  F['c'+s]=F.e3.clone().multiply(q(Z,sg*26*sube));pon('c'+s,'e3','e3');
  F['b'+s]=F.e3.clone().multiply(rb);pon('b'+s,'c'+s,'c'+s);
  F['a'+s]=F['b'+s].clone().multiply(q(X,-b[3]));
  P['a'+s]=ABAJO.clone().multiplyScalar(R.largo('b'+s,'a'+s)).applyQuaternion(F['b'+s]).add(P['b'+s]);
  F['h'+s]=F['a'+s].clone();P['h'+s]=ABAJO.clone().multiplyScalar(R.largo('a'+s,'h'+s)).applyQuaternion(F['a'+s]).add(P['a'+s]);
  /* pierna */
  const m=v('m'+s),lm=R.largo('m'+s,'g'+s),lg=R.largo('g'+s,'t'+s);
  pon('m'+s,'cad','cad');F['m'+s]=F.cad.clone().multiply(miembro(m[0],m[1],m[2],sg));F['g'+s]=F['m'+s].clone().multiply(q(X,m[3]));
  const rod=()=>ABAJO.clone().multiplyScalar(lm).applyQuaternion(F['m'+s]).add(P['m'+s]),tob=()=>ABAJO.clone().multiplyScalar(lg).applyQuaternion(F['g'+s]).add(P['g'+s]);
  P['g'+s]=rod();P['t'+s]=tob();F['t'+s]=F['g'+s].clone().multiply(q(X,m[4]));
  const pie=C['p'+s],w=pie?pie.peso(t):0;
  /* lleva el tobillo a un punto doblando cadera y rodilla */
  const llevar=meta=>{
   const d=meta.clone().sub(P['m'+s]),L=Math.min(d.length(),(lm+lg)*0.999),u=d.normalize(),frente=Z.clone().applyQuaternion(F['m'+s]);
   frente.addScaledVector(u,-frente.dot(u)).normalize();
   const co=Math.max(-1,Math.min(1,(lm*lm+L*L-lg*lg)/(2*lm*L))),si=Math.sqrt(1-co*co);
   const rodilla=u.clone().multiplyScalar(co*lm).addScaledVector(frente,si*lm).add(P['m'+s]),fin=u.clone().multiplyScalar(L).add(P['m'+s]);
   const base=(de,a2)=>{const y=de.clone().sub(a2).normalize(),z=frente.clone().addScaledVector(y,-frente.dot(y)).normalize(),x=y.clone().cross(z);return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));};
   F['m'+s]=base(P['m'+s],rodilla);F['g'+s]=base(rodilla,fin);P['g'+s]=rodilla;P['t'+s]=fin;
  };
  if(w>0.001){
   const a=pie.v.map(f=>f(t));
   llevar(P['t'+s].clone().lerp(new THREE.Vector3(a[0],a[1],a[2]),w));
   F['t'+s].slerp(q(Y,a[3]).multiply(q(X,a[4])),w);
  }
  /* ningún pie atraviesa el césped: punta y talón */
  const suela=Math.min(...PLANTA.map(pt=>pt.clone().applyQuaternion(F['t'+s]).y))+P['t'+s].y;
  if(w<0.5&&suela<0){const f=F['t'+s].clone();llevar(P['t'+s].clone().add(new THREE.Vector3(0,-suela,0)));F['t'+s]=f;}
  P['d'+s]=R.pos['d'+s].clone().sub(R.pos['t'+s]).applyQuaternion(F['t'+s]).add(P['t'+s]);
  /* los dedos se quedan planos al levantar el talón apoyado */
  F['d'+s]=F['t'+s].clone();if(w>0.001)F['d'+s].slerp(q(Y,pie.v[3](t)),w);
 });
 return {F,P};
}

/* dónde queda el centro del balón en el momento del contacto */
const RB=0.115;
function toque(con,o,alto){
 const {F,P}=o,del=new THREE.Vector3(0,0,RB*0.95);
 if(con==='cabeza')return new THREE.Vector3(0,0.12,0.1+RB).applyQuaternion(F.cab).add(P.cab);
 if(con==='manos'){const m=P.hL.clone().add(P.hR).multiplyScalar(0.5),d=ABAJO.clone().applyQuaternion(F.aL).add(ABAJO.clone().applyQuaternion(F.aR)).normalize();return m.addScaledVector(d,0.12);}
 const c=P.tR.clone().lerp(P.dR,0.6),b=con==='interiorR'?new THREE.Vector3(RB+0.03,0,0).applyQuaternion(F.tR).add(c):new THREE.Vector3(0,RB*0.7,0).applyQuaternion(F.tR).add(c).add(alto?new THREE.Vector3():del);
 if(!alto)b.y=RB;
 return b;
}

/* ---------- de posturas a clips ---------- */
const ORDEN=Object.keys(HUESOS),UNO=new THREE.Quaternion();
function padres(R){const p={};ORDEN.forEach(k=>{p[k]=ORDEN.find(j=>R.hueso[j]===R.hueso[k].parent)||null;});return p;}

/* `marcos` es la lista de posturas {F,P}, una por instante de `ts` */
function aClip(R,nombre,dur,ts,marcos,dedos){
 const de=R.padres||(R.padres=padres(R)),giros={},medios={},cad=[],tr=[];
 ORDEN.forEach(k=>{giros[k]=[];medios[k]=[];});
 marcos.forEach(o=>{
  const W={};
  ORDEN.forEach(k=>{W[k]=o.F[k].clone();if(R.firmes[k])W[k].multiply(R.firmes[k]);W[k].multiply(R.giro[k]);});
  ORDEN.forEach(k=>{
   const l=(de[k]?W[de[k]]:R.padre).clone().invert().multiply(W[k]),a=giros[k],j=a.length;
   if(j&&a[j-4]*l.x+a[j-3]*l.y+a[j-2]*l.z+a[j-1]*l.w<0)l.set(-l.x,-l.y,-l.z,-l.w);
   a.push(l.x,l.y,l.z,l.w);
   if(R.medio[k]){const m=k==='cad'?l:UNO.clone().slerp(l,0.5);medios[k].push(m.x,m.y,m.z,m.w);}
  });
  const c=o.P.cad.clone().applyMatrix4(R.aPadre);cad.push(c.x,c.y,c.z);
 });
 ORDEN.forEach(k=>{
  tr.push(new THREE.QuaternionKeyframeTrack(R.hueso[k].name+'.quaternion',ts,giros[k]));
  if(R.medio[k])tr.push(new THREE.QuaternionKeyframeTrack(R.medio[k].name+'.quaternion',ts,medios[k]));
 });
 [R.hueso.cad,R.medio.cad].forEach(h=>{if(h)tr.push(new THREE.VectorKeyframeTrack(h.name+'.position',ts,cad));});
 [['L',1],['R',-1]].forEach(([s,sg])=>{
  if(!R.dedos[s])return;
  const h=R.firmes['h'+s].clone().multiply(R.giro['h'+s]),l=h.clone().invert().multiply(q(Z,-sg*dedos)).multiply(h);
  tr.push(new THREE.QuaternionKeyframeTrack(R.dedos[s].name+'.quaternion',[0],l.toArray()));
 });
 return new THREE.AnimationClip(nombre,dur,tr);
}

function clipDeGesto(R,nombre){
 const g=GESTOS[nombre],C=canales(g),n=Math.round(g.dur*FPS),ts=[],marcos=[];
 for(let i=0;i<=n;i++){ts.push(i/n*g.dur);marcos.push(postura(R,C,i/n*g.dur));}
 const clip=aClip(R,nombre,g.dur,ts,marcos,g.manos?6:34),fin=marcos[n].P.cad;
 clip.userData={gesto:true,bucle:!!g.bucle,luego:g.luego||null,contacto:g.contacto||0,
  punto:g.con?toque(g.con,postura(R,C,g.contacto),g.alto):null,
  avance:new THREE.Vector3(fin.x-R.pos.cad.x,0,fin.z-R.pos.cad.z)};
 return clip;
}

/* pasa a nuestro futbolista un clip hecho para otro esqueleto: copia el giro de cada parte del cuerpo, no el de cada hueso */
function clipAjeno(R,O,clip){
 const n=Math.max(1,Math.round(clip.duration*FPS)),ts=[],marcos=[],pista={},de=O.padres||(O.padres=padres(O));
 clip.tracks.forEach(t=>{pista[t.name]=t.createInterpolant();});
 const lee=(h,c,t)=>{const p=pista[h.name+'.'+c];return p?p.evaluate(t):h[c].toArray();};
 for(let i=0;i<=n;i++){
  const t=i/n*clip.duration,W={},F={};ts.push(t);
  ORDEN.forEach(k=>{
   const l=lee(O.hueso[k],'quaternion',t);
   W[k]=(de[k]?W[de[k]]:O.padre).clone().multiply(new THREE.Quaternion(l[0],l[1],l[2],l[3]));
   F[k]=W[k].clone().multiply(O.giro[k].clone().invert());if(O.firmes[k])F[k].multiply(O.firmes[k].clone().invert());
  });
  const p=lee(O.hueso.cad,'position',t),c=new THREE.Vector3(p[0],p[1],p[2]).applyMatrix4(O.dePadre);
  marcos.push({F,P:{cad:c.sub(O.pos.cad).add(R.pos.cad)}});
 }
 const c=aClip(R,clip.name,clip.duration,ts,marcos,/Sprint|Jog|Punch/.test(clip.name)?62:34);c.userData={};return c;
}

/* devuelve una función que da el movimiento con ese nombre, propio o de los archivos de `fuentes` */
export function movimientos(raiz,fuentes){
 const R=leerEsqueleto(raiz),hechos={};
 const ajenos=fuentes.map(f=>({O:leerEsqueleto(f.scene),clips:f.animations}));
 const mov=nombre=>{
  if(hechos[nombre]===undefined){
   let c=null;
   const g=GESTOS[nombre];
   if(g&&g.sobre){
    /* solo los brazos (o el derecho) son del gesto; el resto, del movimiento de debajo */
    const b=mov(g.sobre),p=clipDeGesto(R,nombre),brazo=new RegExp('^(shoulder|upperarm|forearm|hand|fingers)_['+(g.lados||'r')+']');
    p.tracks.forEach(t=>{t.times=t.times.map(x=>x/p.duration*b.duration);});
    c=new THREE.AnimationClip(nombre,b.duration,b.tracks.filter(t=>!brazo.test(t.name)).concat(p.tracks.filter(t=>brazo.test(t.name))));c.userData=p.userData;
   }else if(g)c=clipDeGesto(R,nombre);
   else ajenos.some(f=>{const x=f.clips.find(k=>k.name===nombre);if(x)c=clipAjeno(R,f.O,x);return !!c;});
   hechos[nombre]=c;
  }
  return hechos[nombre];
 };
 return mov;
}
