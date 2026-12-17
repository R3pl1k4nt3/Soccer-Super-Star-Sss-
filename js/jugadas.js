/* Estrella del Balón · más jugadas en tus partidos.
   - Situaciones nuevas por puesto (SITX) que se suman a las de partido.js (SITS).
   - Situaciones comunes de ataque (para defensas y medios) y de defensa (para delanteros, extremos y mediapuntas):
     los atacantes también defienden y los defensores también atacan.
   - Cada situación tiene su zona del campo (z: [x de 0 a 100 hacia la portería rival, y de 0 a 100 desde tu banda]),
     con algo de variación, para que el minicampo no muestre siempre el mismo sitio. */
var SITX={
 POR:[
  {t:'Disparo lejano con efecto hacia la escuadra.',v:'MC',z:[5,50],anim:'gksave',o:[
   {n:'Volar a la escuadra',sk:['ref','agi'],ok:['tir','fin'],rk:1,ef:'def',anim:'gksave'},
   {n:'Blocar en dos tiempos',sk:['cap','pos'],ok:['tir','fin'],rk:0,ef:'def',anim:'gksave'},
   {n:'Despejar a córner con una mano',sk:['ref','fue'],ok:['tir','fin'],rk:2,ef:'def',anim:'gksave'}]},
  {t:'Falta directa al borde del área: la barrera tapa un palo.',v:'MP',z:[8,46],anim:'gksave',o:[
   {n:'Estirada imposible al palo largo',sk:['ref','agi'],ok:['efe','bpa'],rk:2,ef:'def',anim:'gksave'},
   {n:'Mantener tu palo bien cubierto',sk:['pos','con'],ok:['bpa','tir'],rk:0,ef:'def',anim:'gksave'},
   {n:'Dar un paso previo leyendo la carrera',sk:['ant','ref'],ok:['efe','tir'],rk:1,ef:'def',anim:'gksave'}]},
  {t:'Penalti en contra.',v:'DC',z:[3,50],o:[
   {n:'Tirarte a tu derecha',sk:['ref','agi'],ok:['fin','cfz'],rk:1,ef:'def'},
   {n:'Esperar hasta el último momento',sk:['con','pos'],ok:['fin','cst'],rk:0,ef:'def'},
   {n:'Adivinar y tirarte antes',sk:['arr','ref'],ok:['fin','tir'],rk:2,ef:'def'}]},
  {t:'Balón suelto tras un rechace: el rival remata a bocajarro.',v:'DC',z:[6,52],anim:'gksave',o:[
   {n:'Hacerte gigante achicando el ángulo',sk:['uno','arr'],ok:['fin','des'],rk:1,ef:'def',anim:'gksave'},
   {n:'Mano abajo por puro reflejo',sk:['ref','agi'],ok:['fin','tir'],rk:2,ef:'def',anim:'gksave'},
   {n:'Desviar al lateral y ordenar a la defensa',sk:['pos','com'],ok:['fin','ctl'],rk:0,ef:'def',anim:'goalline'}]}],
 DFC:[
  {t:'Salida de balón con presión del rival.',v:'DC',z:[16,50],anim:'longpass',o:[
   {n:'Pase largo de 45 metros a la espalda',sk:['pal','vis'],ok:['ant','pos'],vs:'DFC',rk:2,ef:'att',anim:'longpass',chain:'counter_pass'},
   {n:'Conducir hasta el medio campo',sk:['ctl','fue'],ok:['ent','res'],rk:1,ef:'att',anim:'dribble'},
   {n:'Pase seguro al portero',sk:['pas','con'],ok:['ant','vel'],rk:0,ef:'att'}]},
  {t:'El delantero rival pide el balón al espacio.',v:'DC',z:[24,38],o:[
   {n:'Correr con él y encimar',sk:['vel','res'],ok:['ace','des'],rk:0,ef:'def'},
   {n:'Tirar el fuera de juego',sk:['pos','lid'],ok:['des','ant'],rk:2,ef:'def'},
   {n:'Cruzarte y despejar al límite',sk:['ant','fue'],ok:['ace','ctl'],rk:1,ef:'def',anim:'goalline'}]},
  {t:'El portero queda vencido y el balón va camino de la red.',v:'DC',z:[9,50],anim:'goalline',o:[
   {n:'Lanzarte en plancha bajo palos',sk:['ant','agi'],ok:['fin','tir'],rk:2,ef:'def',anim:'goalline'},
   {n:'Despejar de cabeza en la línea',sk:['cab','pos'],ok:['fin','cab'],rk:1,ef:'def',anim:'goalline'},
   {n:'Cerrar el tiro con el cuerpo',sk:['fue','mar'],ok:['tir','fin'],rk:0,ef:'def',anim:'goalline'}]},
  {t:'Falta frontal en campo propio tras robo: ocasión de lanzar a la contra.',v:'MC',z:[34,54],anim:'longpass',o:[
   {n:'Cambio de orientación de 45 m al extremo',sk:['pal','vis'],ok:['ant','pos'],rk:1,ef:'att',anim:'longpass',chain:'cross_box'},
   {n:'Filtrar raso al pivote',sk:['pas','con'],ok:['ent','ant'],rk:0,ef:'att',anim:'wallpass'},
   {n:'Sumarte al ataque rompiendo líneas',sk:['vel','ctl'],ok:['ent','res'],rk:2,ef:'att',anim:'counter',chain:'finish_area'}]}],
 LAT:[
  {t:'El extremo rival recibe a tu espalda.',v:'EXT',z:[26,12],o:[
   {n:'Volver a toda velocidad',sk:['vel','res'],ok:['vel','ctl'],rk:1,ef:'def'},
   {n:'Entrada por detrás al balón',sk:['ent','ace'],ok:['agi','reg'],rk:2,ef:'def',anim:'goalline'},
   {n:'Encerrarle contra la línea',sk:['pos','mar'],ok:['reg','fue'],rk:0,ef:'def'}]},
  {t:'Llegas desdoblando hasta línea de fondo.',v:'EXT',z:[88,10],anim:'cross2',o:[
   {n:'Centro templado al segundo palo',sk:['cen','vis'],ok:['ant','pos'],rk:1,ef:'att',anim:'cross2'},
   {n:'Encarar y disparar al primer palo',sk:['reg','tir'],ok:['ent','pos'],vs:'POR',rk:2,ef:'att',shot:1,anim:'1v1',style:'low'},
   {n:'Pared corta hacia dentro',sk:['pas','des'],ok:['ant','mar'],vs:'MC',rk:0,ef:'att',anim:'wallpass',chain:'finish_area'}]},
  {t:'Ves la banda contraria completamente vacía.',v:'EXT',z:[52,14],anim:'longpass',o:[
   {n:'Cambio de orientación cruzado de 45 m',sk:['pal','vis'],ok:['ant','pos'],rk:1,ef:'att',anim:'longpass',chain:'cross_box'},
   {n:'Pared rápida con el interior',sk:['pas','ace'],ok:['mar','ent'],vs:'MC',rk:1,ef:'att',anim:'wallpass',chain:'cross_box'},
   {n:'Conducir hacia dentro y buscar tiro',sk:['ctl','tir'],ok:['ent','pos'],vs:'POR',rk:2,ef:'att',shot:1,anim:'longshot'}]}],
 MCD:[
  {t:'El rival prepara un contraataque en superioridad.',v:'MC',z:[42,50],anim:'counter',o:[
   {n:'Falta táctica inteligente',sk:['ent','dec'],ok:['agi','reg'],rk:2,ef:'def'},
   {n:'Temporizar hasta que vuelvan los centrales',sk:['pos','res'],ok:['pas','vis'],rk:0,ef:'def'},
   {n:'Robo limpio y lanzar la contra',sk:['ent','ant'],ok:['ctl','fue'],rk:1,ef:'def',anim:'counter',chain:'counter_pass'}]},
  {t:'Recibes solo en la medular con todo el campo de frente.',v:'MC',z:[52,50],anim:'longpass',o:[
   {n:'Cambio de orientación milimétrico',sk:['pal','vis'],ok:['ant','pos'],rk:1,ef:'att',anim:'longpass',chain:'cross_box'},
   {n:'Trallazo desde 28 metros',sk:['pot','tir'],ok:['ref','pos'],vs:'POR',rk:2,ef:'att',shot:1,anim:'longshot'},
   {n:'Asegurar la posesión en corto',sk:['pas','con'],ok:['ent','res'],rk:0,ef:'att'}]},
  {t:'Centro raso al área pequeña que supera a tu central.',v:'DC',z:[12,48],anim:'goalline',o:[
   {n:'Cruzarte al límite bajo palos',sk:['ant','ent'],ok:['fin','des'],rk:2,ef:'def',anim:'goalline'},
   {n:'Bloquear el remate con el cuerpo',sk:['fue','pos'],ok:['tir','fin'],rk:1,ef:'def',anim:'goalline'},
   {n:'Despejar sin contemplaciones',sk:['pos','cab'],ok:['des','ctl'],rk:0,ef:'def'}]}],
 MC:[
  {t:'Llegas desde segunda línea al área.',v:'MCD',z:[80,56],anim:'longshot',o:[
   {n:'Pisar área y fusilar de primeras',sk:['des','fin'],ok:['mar','res'],vs:'POR',rk:2,ef:'att',shot:1,anim:'longshot'},
   {n:'Pared al primer toque en la frontal',sk:['pas','vis'],ok:['pos','ant'],rk:1,ef:'att',anim:'wallpass',chain:'finish_1v1'},
   {n:'Abrir al segundo palo para el extremo',sk:['pal','vis'],ok:['ant','pos'],rk:0,ef:'att',anim:'longpass'}]},
  {t:'Balón dividido en el centro del campo.',v:'MC',z:[50,50],o:[
   {n:'Ir con todo y salir a la contra',sk:['fue','ent'],ok:['fue','ent'],rk:2,ef:'def',anim:'counter',chain:'counter_pass'},
   {n:'Llegar antes leyendo la jugada',sk:['ant','ace'],ok:['ant','ace'],rk:1,ef:'def'},
   {n:'Esperar y tapar la línea de pase',sk:['pos','con'],ok:['ctl','pas'],rk:0,ef:'def'}]},
  {t:'Te queda un rebote botando en la media luna.',v:'POR',z:[78,50],anim:'longshot',o:[
   {n:'Volea a la escuadra',sk:['tir','pot'],ok:['ref','agi'],rk:2,ef:'att',shot:1,anim:'longshot'},
   {n:'Amagar el tiro y filtrar al hueco',sk:['ctl','vis'],ok:['ant','pos'],vs:'DFC',rk:1,ef:'att',anim:'wallpass',chain:'finish_1v1'},
   {n:'Bajarla con calma y abrir a banda',sk:['ctl','pas'],ok:['ent','mar'],vs:'MCD',rk:0,ef:'att',anim:'longpass'}]}],
 INT:[
  {t:'Recibes de espaldas y presionado entre líneas.',v:'MCD',z:[60,30],anim:'dribble',o:[
   {n:'Girarte con un control orientado y romper',sk:['ctl','agi'],ok:['ent','ant'],rk:2,ef:'att',anim:'dribble',chain:'finish_area'},
   {n:'Pared rápida al primer toque',sk:['pas','des'],ok:['mar','ant'],rk:1,ef:'att',anim:'wallpass',chain:'finish_area'},
   {n:'Aguantar y buscar la falta',sk:['fue','ctl'],ok:['ent','fue'],rk:0,ef:'att'}]},
  {t:'Transición rápida 3 contra 2 por tu carril.',v:'LAT',z:[66,22],anim:'counter',o:[
   {n:'Lanzar la contra con pase tenso',sk:['vis','pas'],ok:['ant','vel'],rk:1,ef:'att',anim:'counter',chain:'finish_1v1'},
   {n:'Centro tocado al segundo palo',sk:['cen','efe'],ok:['cab','pos'],vs:'DFC',rk:1,ef:'att',anim:'cross2'},
   {n:'Recortar hacia dentro y soltar el latigazo',sk:['reg','tir'],ok:['ref','pos'],vs:'POR',rk:2,ef:'att',shot:1,anim:'longshot'}]}],
 MP:[
  {t:'Falta directa en la frontal del área.',v:'POR',z:[78,50],anim:'fk25',o:[
   {n:'Por encima de la barrera a la escuadra',sk:['efe','bpa'],ok:['ref','agi'],rk:2,ef:'att',shot:1,anim:'fk25'},
   {n:'Disparo potente al palo del portero',sk:['pot','bpa'],ok:['ref','pos'],rk:1,ef:'att',shot:1,anim:'fk25'},
   {n:'Jugada ensayada en pared',sk:['pas','vis'],ok:['ant','pos'],vs:'MCD',rk:0,ef:'att',anim:'wallpass',chain:'finish_area'}]},
  {t:'Ves el desmarque del delantero entre los centrales.',v:'MCD',z:[66,50],anim:'wallpass',o:[
   {n:'Pared 1-2 rompiendo la defensa',sk:['vis','pas'],ok:['ant','pos'],rk:1,ef:'att',anim:'wallpass',chain:'finish_1v1'},
   {n:'Pase picado al segundo palo',sk:['pal','vis'],ok:['sal','pos'],vs:'DFC',rk:2,ef:'att',anim:'cross2'},
   {n:'Caño en la frontal para encarar',sk:['reg','agi'],ok:['ent','mar'],rk:2,ef:'att',anim:'dribble',chain:'finish_1v1'}]},
  {t:'Recibes en la frontal con medio segundo para armar la pierna.',v:'POR',z:[79,48],anim:'longshot',o:[
   {n:'Rosca colocada a la escuadra',sk:['efe','tir'],ok:['ref','agi'],rk:2,ef:'att',shot:1,anim:'longshot'},
   {n:'Trallazo seco raso al poste',sk:['pot','fin'],ok:['ref','pos'],rk:1,ef:'att',shot:1,anim:'longshot'},
   {n:'Dejarla muerta para la llegada de cara',sk:['pas','dec'],ok:['ant','mar'],vs:'DFC',rk:0,ef:'att',anim:'wallpass'}]}],
 DC:[
  {t:'Te quedas mano a mano con el portero en carrera.',v:'POR',z:[85,50],anim:'1v1',o:[
   {n:'Vaselina sutil por encima del portero',sk:['fin','efe'],ok:['uno','agi'],rk:2,ef:'att',shot:1,anim:'1v1',style:'chip'},
   {n:'Regatear al portero y marcar a puerta vacía',sk:['reg','agi'],ok:['uno','arr'],rk:2,ef:'att',shot:1,anim:'1v1',style:'round'},
   {n:'Disparo raso ajustado al palo largo',sk:['fin','con'],ok:['ref','uno'],rk:1,ef:'att',shot:1,anim:'1v1',style:'low'}]},
  {t:'Desmarque a la espalda de la defensa.',v:'DFC',z:[82,50],anim:'counter',o:[
   {n:'Romper al espacio y quedarte mano a mano',sk:['des','ace'],ok:['ant','vel'],rk:1,ef:'att',anim:'counter',chain:'finish_1v1'},
   {n:'Pedirla al pie, girarte y fusilar',sk:['ctl','reg'],ok:['ent','fue'],rk:2,ef:'att',shot:1,anim:'dribble'},
   {n:'Pared rápida con el mediapunta',sk:['pas','des'],ok:['pos','mar'],rk:0,ef:'att',anim:'wallpass',chain:'finish_area'}]},
  {t:'Balón largo del portero: te toca pelearlo.',v:'DFC',z:[62,50],anim:'longpass',o:[
   {n:'Ganar el salto y prolongar a la contra',sk:['sal','cab'],ok:['sal','cab'],rk:1,ef:'att',anim:'counter',chain:'counter_pass'},
   {n:'Proteger con el cuerpo y descargar',sk:['fue','pas'],ok:['fue','ent'],rk:0,ef:'att',anim:'wallpass'},
   {n:'Control orientado de crack y encarar',sk:['ctl','reg'],ok:['ent','ant'],rk:2,ef:'att',anim:'dribble',chain:'finish_1v1'}]},
  {t:'Centro pasado al segundo palo con el lateral dormido.',v:'DFC',z:[88,64],anim:'cross2',o:[
   {n:'Cabezazo picado al palo contrario',sk:['cab','sal'],ok:['sal','mar'],rk:2,ef:'att',shot:1,anim:'cross2'},
   {n:'Volea acrobática de primeras',sk:['tir','agi'],ok:['ref','pos'],vs:'POR',rk:2,ef:'att',shot:1,anim:'longshot'},
   {n:'Dejarla atrás de cabeza a un compañero',sk:['cab','vis'],ok:['mar','ant'],rk:0,ef:'att',anim:'cross2'}]}],
 EXT:[
  {t:'El lateral te tapa y te cierra la banda.',v:'LAT',z:[78,10],anim:'dribble',o:[
   {n:'Bicicleta explosiva y salir por fuera',sk:['reg','agi'],ok:['ent','agi'],rk:2,ef:'att',anim:'dribble',chain:'cross_box'},
   {n:'Pared con el interior para entrar al área',sk:['pas','des'],ok:['ant','mar'],vs:'MC',rk:1,ef:'att',anim:'wallpass',chain:'finish_1v1'},
   {n:'Diagonal hacia dentro y trallazo al palo largo',sk:['reg','tir'],ok:['ref','pos'],vs:'POR',rk:2,ef:'att',shot:1,anim:'longshot'}]},
  {t:'Centro desde la otra banda al segundo palo.',v:'LAT',z:[88,72],anim:'cross2',o:[
   {n:'Volea al primer toque',sk:['tir','pot'],ok:['sal','pos'],vs:'POR',rk:2,ef:'att',shot:1,anim:'longshot'},
   {n:'Remate en plancha al segundo palo',sk:['cab','des'],ok:['sal','mar'],rk:1,ef:'att',shot:1,anim:'cross2'},
   {n:'Controlar y encarar al portero',sk:['ctl','con'],ok:['ent','ant'],rk:0,ef:'att',anim:'dribble',chain:'finish_1v1'}]},
  {t:'Salís en contraataque 3 contra 2 a campo abierto.',v:'DFC',z:[64,18],anim:'counter',o:[
   {n:'Acelerar y poner el pase de la muerte',sk:['vel','vis'],ok:['vel','ant'],rk:1,ef:'att',anim:'counter'},
   {n:'Recorte eléctrico hacia dentro para el mano a mano',sk:['ace','reg'],ok:['ent','agi'],rk:2,ef:'att',anim:'dribble',chain:'finish_1v1'},
   {n:'Cambio de banda al compañero solo',sk:['pal','pas'],ok:['ant','pos'],rk:0,ef:'att',anim:'longpass'}]}]
};
/* jugadas de ataque para defensas y medios */
var SITC_ATT=[
 {t:'Recuperáis el balón y salís a la contra 3 contra 2.',v:'MCD',z:[55,50],anim:'counter',o:[
  {n:'Conducir y filtrar el pase decisivo',sk:['ctl','vis'],ok:['ant','pos'],rk:1,ef:'att',anim:'counter',chain:'finish_1v1'},
  {n:'Cambio de orientación al extremo libre',sk:['pal','vis'],ok:['vel','ant'],vs:'DFC',rk:2,ef:'att',anim:'longpass',chain:'cross_box'},
  {n:'Asegurar y esperar al equipo',sk:['pas','dec'],ok:['mar','res'],rk:0,ef:'att'}]},
 {t:'Te llega un rechace botando en la frontal del área.',v:'POR',z:[80,44],anim:'longshot',o:[
  {n:'Trallazo de primeras a la escuadra',sk:['pot','tir'],ok:['pos','ref'],vs:'POR',rk:2,ef:'att',shot:1,anim:'longshot'},
  {n:'Pared rápida para entrar hasta la cocina',sk:['ctl','pas'],ok:['ent','ant'],vs:'MCD',rk:1,ef:'att',anim:'wallpass',chain:'finish_area'},
  {n:'Devolverla atrás con calma',sk:['pas','con'],ok:['ant','mar'],vs:'MCD',rk:0,ef:'att'}]},
 {t:'Falta directa escorada en tres cuartos de campo.',v:'POR',z:[76,30],anim:'fk25',o:[
  {n:'Buscar la escuadra por encima de la barrera',sk:['bpa','efe'],ok:['ref','agi'],rk:2,ef:'att',shot:1,anim:'fk25'},
  {n:'Centro tenso al segundo palo',sk:['bpa','cen'],ok:['cab','pos'],vs:'DFC',rk:1,ef:'att',anim:'cross2'},
  {n:'Sacar en corto y montar la pared',sk:['pas','dec'],ok:['ant','mar'],vs:'MCD',rk:0,ef:'att',anim:'wallpass'}]}
];
/* jugadas de defensa para delanteros, extremos, mediapuntas y medios */
var SITC_DEF=[
 {t:'Pierdes el balón y el rival sale a la contra.',v:'MC',z:[48,50],anim:'counter',o:[
  {n:'Presión inmediata tras pérdida',sk:['res','ent'],ok:['ctl','pas'],rk:1,ef:'def',anim:'counter'},
  {n:'Falta táctica para cortar la contra',sk:['ent','dec'],ok:['reg','agi'],rk:2,ef:'def'},
  {n:'Replegar y tapar la línea de pase',sk:['pos','vel'],ok:['vis','pas'],rk:0,ef:'def'}]},
 {t:'El lateral rival sube por tu banda y busca el centro.',v:'LAT',z:[34,14],o:[
  {n:'Acompañarle hasta la línea de fondo',sk:['res','mar'],ok:['vel','res'],rk:0,ef:'def'},
  {n:'Anticiparte al pase interior',sk:['ant','ace'],ok:['pas','ctl'],rk:1,ef:'def',anim:'counter',chain:'counter_pass'},
  {n:'Entrada limpia para robar',sk:['ent','fue'],ok:['reg','ctl'],rk:2,ef:'def',anim:'goalline'}]},
 {t:'Córner en contra: el remate se cuela hacia la portería.',v:'DFC',z:[7,45],anim:'goalline',o:[
  {n:'Sacarla bajo palos in extremis',sk:['ant','agi'],ok:['cab','fin'],rk:2,ef:'def',anim:'goalline'},
  {n:'Marcar cuerpo a cuerpo al rematador',sk:['mar','sal'],ok:['cab','sal'],rk:1,ef:'def',anim:'goalline'},
  {n:'Despejar en el primer palo',sk:['pos','cab'],ok:['des','cab'],rk:0,ef:'def'}]},
 {t:'El central rival sale jugando: es tu momento de presionar.',v:'DFC',z:[86,50],o:[
  {n:'Presión asfixiante al central',sk:['res','ace'],ok:['ctl','pas'],rk:1,ef:'att',chain:'finish_1v1'},
  {n:'Lanzarte a por el pase al portero',sk:['ace','fue'],ok:['pas','agi'],vs:'POR',rk:2,ef:'att',shot:1,anim:'1v1',style:'low'},
  {n:'Cerrar la línea de pase',sk:['pos','ant'],ok:['pas','vis'],vs:'MC',rk:0,ef:'def'}]}
];

/* ---------- BLOQUE C · JUGADAS ENCADENADAS (FASE 2), RASGOS Y ÉPICA MINUTO 80+ ---------- */
var CHAIN_SITS={
 finish_1v1:{t:'¡Rompes la línea y te quedas completamente mano a mano con el portero!',v:'POR',z:[87,50],anim:'1v1',o:[
  {n:'Vaselina de lujo por encima del portero',sk:['fin','efe'],ok:['uno','agi'],rk:2,ef:'att',shot:1,anim:'1v1',style:'chip'},
  {n:'Regatear al portero y definir a placer',sk:['reg','agi'],ok:['uno','arr'],rk:2,ef:'att',shot:1,anim:'1v1',style:'round'},
  {n:'Disparo raso cruzado al palo largo',sk:['fin','con'],ok:['ref','uno'],rk:1,ef:'att',shot:1,anim:'1v1',style:'low'}]},
 finish_area:{t:'¡Ya estás pisando área con ventaja! Tienes un segundo para culminar la jugada.',v:'POR',z:[84,48],anim:'longshot',o:[
  {n:'Trallazo cruzado a la escuadra',sk:['tir','pot'],ok:['ref','agi'],rk:2,ef:'att',shot:1,anim:'longshot'},
  {n:'Pase de la muerte al segundo palo',sk:['vis','cen'],ok:['ant','pos'],vs:'DFC',rk:1,ef:'att',anim:'cross2'},
  {n:'Recorte en seco y disparo colocado',sk:['reg','fin'],ok:['ref','uno'],rk:1,ef:'att',shot:1,anim:'1v1',style:'low'}]},
 cross_box:{t:'¡Superas a tu par con metros por delante en la banda! El área está llena.',v:'DFC',z:[88,16],anim:'cross2',o:[
  {n:'Centro medido al segundo palo',sk:['cen','vis'],ok:['cab','pos'],rk:1,ef:'att',anim:'cross2'},
  {n:'Diagonal hacia dentro y latigazo al palo largo',sk:['reg','tir'],ok:['ref','pos'],vs:'POR',rk:2,ef:'att',shot:1,anim:'longshot'},
  {n:'Pase atrás raso a la llegada de segunda línea',sk:['pas','dec'],ok:['ant','mar'],vs:'MCD',rk:0,ef:'att',anim:'wallpass'}]},
 counter_pass:{t:'¡Recuperas y montas la contra 3 contra 2 a campo abierto!',v:'DFC',z:[62,50],anim:'counter',o:[
  {n:'Conducir y soltar el pase de la muerte',sk:['ctl','vis'],ok:['ant','vel'],rk:1,ef:'att',anim:'counter'},
  {n:'Cambio de orientación al compañero libre',sk:['pal','vis'],ok:['ant','pos'],rk:1,ef:'att',anim:'longpass'},
  {n:'Irte solo en carrera hasta el área',sk:['vel','fin'],ok:['uno','ref'],vs:'POR',rk:2,ef:'att',shot:1,anim:'1v1',style:'low'}]}
};

var TRAIT_PLAYS={
 reg:{ef:'att',n:'★ Elástica y caño de crack',sk:['reg','agi'],ok:['ent','agi'],rk:2,shot:0,anim:'dribble',chain:'finish_1v1'},
 tl:{ef:'att',n:'★ Misil teledirigido desde 30 m',sk:['tir','pot'],ok:['ref','agi'],vs:'POR',rk:2,shot:1,anim:'longshot'},
 fk:{ef:'att',n:'★ Folha seca imposible a la escuadra',sk:['bpa','efe'],ok:['ref','agi'],vs:'POR',rk:2,shot:1,anim:'fk25'},
 muro:{ef:'def',n:'★ Corte imperial y salida limpia',sk:['ent','fue'],ok:['ctl','reg'],rk:1,anim:'goalline',chain:'counter_pass'},
 mago:{ef:'att',n:'★ Pase sin mirar entre tres defensas',sk:['vis','pas'],ok:['ant','pos'],rk:1,anim:'wallpass',chain:'finish_1v1'},
 killer:{ef:'att',n:'★ Vaselina con sangre fría de killer',sk:['fin','des'],ok:['uno','ref'],vs:'POR',rk:2,shot:1,anim:'1v1',style:'chip'},
 rayo:{ef:'att',n:'★ Autopase a velocidad supersónica',sk:['ace','vel'],ok:['vel','ant'],rk:1,anim:'counter',chain:'finish_1v1'},
 aereo:{ef:'both',n:'★ Remate imperial por encima de todos',sk:['cab','sal'],ok:['sal','mar'],rk:1,shot:1,anim:'cross2'},
 capi:{ef:'both',n:'★ Tirar del equipo con jerarquía',sk:['lid','con'],ok:['dec','pos'],rk:0,anim:'wallpass'},
 pulmon:{ef:'both',n:'★ Sprint incansable box-to-box',sk:['res','vel'],ok:['res','vel'],rk:1,anim:'counter'},
 pase:{ef:'att',n:'★ Cambio de orientación de 50 metros',sk:['pal','vis'],ok:['ant','pos'],rk:1,anim:'longpass',chain:'cross_box'},
 centr:{ef:'att',n:'★ Centro con música al segundo palo',sk:['cen','efe'],ok:['cab','pos'],rk:1,anim:'cross2'},
 lector:{ef:'def',n:'★ Anticipación de maestro y robo limpio',sk:['ant','pos'],ok:['vis','pas'],rk:1,anim:'counter',chain:'counter_pass'},
 grande:{ef:'both',n:'★ Temple de campeón en momento clave',sk:['cfz','dec'],ok:['cst','pos'],rk:1,anim:'1v1',style:'low'},
 gato:{ef:'gk',n:'★ Mano cambiada milagrosa a la escuadra',sk:['ref','agi'],ok:['tir','fin'],rk:2,anim:'gksave'},
 libero:{ef:'gk',n:'★ Salida de líbero y pase largo a la contra',sk:['sac','pal'],ok:['ant','pos'],rk:1,ef:'att',anim:'longpass'},
 paran:{ef:'gk',n:'★ Aguantar de pie como muro en el 1 contra 1',sk:['uno','ref'],ok:['fin','reg'],rk:1,anim:'gksave'},
 gral:{ef:'gk',n:'★ Ordenar la zaga y blocar con autoridad',sk:['com','pos'],ok:['cab','fin'],rk:0,anim:'gksave'}
};
function traitSpecialOpt(sit,mn,isLate){
 if(typeof S==='undefined'||!S||typeof myRoles!=='function')return null;
 var roles=myRoles(false);if(!roles.length)return null;
 var isGK=S.pos==='POR';
 var attN=sit.o.filter(function(o){return o.ef==='att';}).length;
 var sitEf=attN>=sit.o.length/2?'att':'def';
 var cands=[];
 roles.forEach(function(z){
  var tp=TRAIT_PLAYS[z.id],tr=typeof traitById==='function'?traitById(z.id):null;
  if(!tp||!tr)return;
  if(tp.ef==='gk'&&!isGK)return;
  if(tp.ef!=='gk'&&isGK&&tp.ef!=='both')return;
  if(tp.ef==='att'&&sitEf!=='att')return;
  if(tp.ef==='def'&&sitEf!=='def')return;
  if(z.id==='grande'&&!isLate&&mn<68)return;
  cands.push({z:z,tp:tp,tr:tr});
 });
 if(!cands.length)return null;
 if(!isLate&&Math.random()>0.62)return null;
 var pickC=cands[Math.floor(Math.random()*cands.length)];
 var tp=pickC.tp,ef=tp.ef==='gk'?'def':tp.ef==='both'?sitEf:tp.ef;
 return {
  n:tp.n,sk:tp.sk,ok:tp.ok,vs:tp.vs||sit.v,rk:tp.rk,ef:ef,
  shot:ef==='att'?(tp.shot||0):0,anim:tp.anim,style:tp.style,chain:ef==='att'?tp.chain:null,
  spTrait:pickC.z.id,spTier:pickC.z.t,spName:pickC.tr.n
 };
}
function lateContextSit(M,mn){
 if(typeof S==='undefined'||!S||mn<80)return null;
 var sc=typeof scoreAt==='function'?scoreAt(M,mn):[0,0];
 var diff=M.home?(sc[0]-sc[1]):(sc[1]-sc[0]);
 if(Math.abs(diff)>1)return null;
 if(S.pos==='POR'){
  if(diff>=0)return {t:'¡Minuto '+mn+"' defendiendo el resultado! El rival remata a la escuadra en el descuento.",v:'DC',z:[5,50],anim:'gksave',late:1,o:[
   {n:'Vuelo épico a la escuadra',sk:['ref','agi'],ok:['tir','fin'],rk:2,ef:'def',anim:'gksave'},
   {n:'Achicar con valentía a sus pies',sk:['uno','arr'],ok:['fin','reg'],rk:1,ef:'def',anim:'gksave'},
   {n:'Desviar a córner y ganar segundos',sk:['pos','cap'],ok:['tir','fin'],rk:0,ef:'def',anim:'gksave'}]};
  return {t:'¡Minuto '+mn+"' y vais perdiendo por un gol! Subes a rematar el último córner.",v:'DFC',z:[90,50],anim:'cross2',late:1,o:[
   {n:'Cabezazo heroico al segundo palo',sk:['aer','arr'],ok:['sal','mar'],rk:2,ef:'att',shot:1,anim:'cross2'},
   {n:'Prolongar para tu delantero',sk:['pos','com'],ok:['cab','pos'],rk:1,ef:'att',anim:'cross2'},
   {n:'Atraer a dos defensas',sk:['fue','pos'],ok:['mar','pos'],rk:0,ef:'att'}]};
 }
 if(diff===-1){
  return {t:'¡Minuto '+mn+"' y perdéis por la mínima! El estadio ruge buscando el empate agónico.",v:'DFC',z:[83,50],anim:'1v1',late:1,o:[
   {n:'Atacar el espacio y definir mano a mano',sk:['fin','des'],ok:['uno','ref'],vs:'POR',rk:2,ef:'att',shot:1,anim:'1v1',style:'chip'},
   {n:'Trallazo con el alma desde la frontal',sk:['pot','tir'],ok:['ref','pos'],vs:'POR',rk:2,ef:'att',shot:1,anim:'longshot'},
   {n:'Centro desesperado al segundo palo',sk:['cen','vis'],ok:['cab','pos'],rk:1,ef:'att',anim:'cross2'}]};
 }
 if(diff===0){
  return {t:'¡Minuto '+mn+"' con empate en el marcador! Tienes en tus botas la jugada que puede decidir el partido.",v:'DFC',z:[80,48],anim:'counter',late:1,o:[
   {n:'Falta directa al borde del área',sk:['efe','bpa'],ok:['ref','agi'],vs:'POR',rk:2,ef:'att',shot:1,anim:'fk25'},
   {n:'Pared relámpago para plantarte solo',sk:['pas','des'],ok:['ant','pos'],rk:1,ef:'att',anim:'wallpass',chain:'finish_1v1'},
   {n:'Disparo cruzado con temple',sk:['fin','cfz'],ok:['ref','pos'],vs:'POR',rk:1,ef:'att',shot:1,anim:'1v1',style:'low'}]};
 }
 return {t:'¡Minuto '+mn+"' defendiendo un gol de ventaja! El rival se vuelca con todo sobre vuestra área.",v:'DC',z:[12,50],anim:'goalline',late:1,o:[
  {n:'Lanzarte bajo palos para salvar el partido',sk:['ant','ent'],ok:['fin','tir'],rk:2,ef:'def',anim:'goalline'},
  {n:'Robo limpio y matar el partido a la contra',sk:['ent','res'],ok:['ctl','reg'],rk:1,ef:'def',anim:'counter',chain:'counter_pass'},
  {n:'Despejar lejos y enfriar el reloj',sk:['pos','fue'],ok:['cab','des'],rk:0,ef:'def'}]};
}
/* jugadas propias y de la otra fase según el puesto, sin repetir en el mismo partido */
function sitDeck(key){
 var own=(SITS[key]||[]).concat(SITX[key]||[]).concat(typeof spPools==='function'?spPools(key):[]),cross=[],p=0;
 if(['DC','EXT','MP'].indexOf(key)>=0){cross=SITC_DEF;p=0.3;}
 else if(['DFC','LAT','MCD'].indexOf(key)>=0){cross=SITC_ATT;p=0.3;}
 else if(key==='MC'||key==='INT'){cross=SITC_ATT.concat(SITC_DEF);p=0.3;}
 return {own:shuffle(own.slice()),cross:shuffle(cross.slice()),p:p};
}
function sitDraw(D){var useX=D.cross.length&&(Math.random()<D.p||!D.own.length);var src=useX?D.cross:D.own;if(!src.length)src=D.own.length?D.own:D.cross;var s=src.shift();src.push(s);return s;}
/* zona de la jugada: la de la situación (o una por defecto) con variación; los de banda derecha se reflejan */
function sitZone(sit){
 var line=(POSD[S.pos]||{}).line,att=sit.o.filter(function(o){return o.ef==='att';}).length>=sit.o.length/2;
 var z=sit.z?sit.z.slice():[att?{POR:20,DEF:62,MED:70,DEL:80}[line]:{POR:6,DEF:18,MED:32,DEL:45}[line],50];
 var right=/D$/.test(S.pos)&&S.pos!=='MCD',left=/I$/.test(S.pos);
 if(!sit.z&&(right||left))z[1]=left?22:78;
 else if(right)z[1]=100-z[1];
 z[0]=clamp(z[0]+Math.round(norm()*5),3,92);z[1]=clamp(z[1]+Math.round(norm()*7),6,94);
 return z;
}

/* ---------- motor de animaciones 2D en Canvas estilo retransmisión TV ----------
   60 fps suaves: césped con focos nocturnos, futbolistas cenitales con camiseta/rayas/pelo/dorsal,
   balón con curva Bézier, sombra de altura en el césped, estela, partículas, red vibrante y botón Repetir. */
var ANIM2D_REG={},ANIM2D_SEQ=0,ANIM2D_RAF={};
function oppMatchColors(kit){
 try{
  if(typeof S!=='undefined'&&S&&S.match&&S.match.desc&&!S.match.desc.nat){
   var d=S.match.desc,oid=d.h===S.pl[S.me].c?d.a:d.h,oc=S.clubs[oid];
   if(oc){var ok=clubColors(oc);if(ok.a===kit.a)return {a:ok.b===kit.a?'#d32f2f':ok.b,b:ok.a,st:0};return ok;}
  }
 }catch(e){}
 return {a:'#d32f2f',b:'#ffffff',st:0};
}
function inferAnimMode(P){
 if(!P)return 'play';
 if(P.anim==='pen')return 'pen';
 if(P.anim==='1v1'||P.anim==='fk25'||P.anim==='longshot'||P.anim==='gksave')return P.anim;
 if(P.anim==='counter'||P.anim==='wallpass'||P.anim==='dribble'||P.anim==='cross2'||P.anim==='goalline'||P.anim==='longpass')return P.anim;
 if(P.fk)return 'fk25';
 if(P.anim==='corner'||P.anim==='cross'||P.anim==='fk')return P.anim==='fk'?'fk25':'sp';
 var tx=String(P.n||'')+' '+String(P.res||'');
 if(typeof S!=='undefined'&&S&&S.pos==='POR'&&P.ef==='def')return 'gksave';
 if(/mano a mano|vaselina|regatear al portero/i.test(tx))return '1v1';
 if(/barrera|falta directa|folha/i.test(tx))return 'fk25';
 if(/trallazo|volea|fuera del área|primeras|misil|latigazo|rosca|frontal/i.test(tx)&&P.shot)return 'longshot';
 if(/bajo palos|plancha|en la línea/i.test(tx))return 'goalline';
 if(/contra|superioridad|velocidad/i.test(tx))return 'counter';
 if(/pared|filtrar|filtrado|sin mirar|combinar/i.test(tx))return 'wallpass';
 if(/bicicleta|regate|caño|elástica|recortar|encarar|girarte/i.test(tx))return 'dribble';
 if(/segundo palo|centro|cabeza|cabezazo/i.test(tx))return 'cross2';
 if(/cambio de|pase largo|45|50 metros|orientación/i.test(tx))return 'longpass';
 return 'play';
}
function playAnimSVG(P){
 var m=inferAnimMode(P);
 if(m==='pen')return penAnimSVG(P);
 if(m==='sp')return setPieceSVG(P);
 return mountAnim2D(m,P);
}
function mountAnim2D(mode,P){
 var id='a2d_'+(++ANIM2D_SEQ);
 var kit=typeof clubColors==='function'&&typeof myClub==='function'&&typeof S!=='undefined'&&S?clubColors(myClub()):{a:'#1565c0',b:'#ffffff',st:0};
 var opp=P._oppKit||oppMatchColors(kit);
 var look=(P._look)||(typeof S!=='undefined'&&S&&S.look)||defaultLook('DC');
 ANIM2D_REG[id]={mode:mode,P:P,kit:P._kit||kit,opp:opp,look:look};
 var is25=(mode==='pen'||mode==='1v1'||mode==='fk25'||mode==='longshot'||mode==='gksave');
 var h=is25?210:180;
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(bootAnim2D);
 return '<div class="playanim-wrap'+(is25?' pen':'')+'">'+
  '<canvas class="playanim-cv" data-a2d="'+id+'" width="640" height="'+(h*2)+'" role="img" aria-label="Animación de la jugada"></canvas>'+
  '<button type="button" class="a2d-rep" data-a2d-rep="'+id+'" title="Repetir animación" aria-label="Repetir animación">↺</button></div>';
}
function bootAnim2D(){
 if(typeof document==='undefined')return;
 var list=document.querySelectorAll('canvas[data-a2d]');
 Array.prototype.forEach.call(list,function(cv){
  if(cv.__a2dOn)return;
  var id=cv.getAttribute('data-a2d'),cfg=ANIM2D_REG[id];
  if(!cfg||!cv.getContext)return;
  cv.__a2dOn=1;
  runAnim2D(cv,cfg);
 });
}
if(typeof document!=='undefined'&&!document.__a2dClick){
 document.__a2dClick=1;
 document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('[data-a2d-rep]');
  if(!b)return;
  var id=b.getAttribute('data-a2d-rep'),cfg=ANIM2D_REG[id];
  var cv=document.querySelector('canvas[data-a2d="'+id+'"]');
  if(cv&&cfg)runAnim2D(cv,cfg,true);
 });
}
/* helpers de dibujo del campo y jugadores en Canvas 2D */
function a2dPitch(g,W,H,halfRight){
 /* césped segado profesional */
 var n=10,sw=W/n;
 for(var i=0;i<n;i++){g.fillStyle=i%2?'#1d7843':'#176638';g.fillRect(i*sw,0,sw+1,H);}
 /* foco de estadio suave + viñeta nocturna en bordes */
 var lg=g.createRadialGradient(W*0.5,H*0.45,W*0.1,W*0.5,H*0.5,W*0.65);
 lg.addColorStop(0,'rgba(255,255,235,0.09)');lg.addColorStop(0.65,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(4,12,24,0.42)');
 g.fillStyle=lg;g.fillRect(0,0,W,H);
 /* líneas blancas */
 g.save();g.strokeStyle='rgba(242,248,255,0.82)';g.lineWidth=2.6;g.fillStyle='rgba(242,248,255,0.85)';
 var m=16;
 g.strokeRect(m,m,W-m*2,H-m*2);
 if(!halfRight){
  g.beginPath();g.moveTo(W/2,m);g.lineTo(W/2,H-m);g.stroke();
  g.beginPath();g.arc(W/2,H/2,44,0,Math.PI*2);g.stroke();
  g.beginPath();g.arc(W/2,H/2,3.5,0,Math.PI*2);g.fill();
  /* áreas izq y der */
  g.strokeRect(m,H/2-76,78,152);g.strokeRect(m,H/2-36,28,72);
  g.beginPath();g.arc(m+56,H/2,3,0,Math.PI*2);g.fill();
  g.beginPath();g.arc(m+56,H/2,38,-0.92,0.92);g.stroke();
  g.strokeRect(W-m-78,H/2-76,78,152);g.strokeRect(W-m-28,H/2-36,28,72);
  g.beginPath();g.arc(W-m-56,H/2,3,0,Math.PI*2);g.fill();
  g.beginPath();g.arc(W-m-56,H/2,38,Math.PI-0.92,Math.PI+0.92);g.stroke();
 }else{
  /* vista ampliada de área rival */
  g.strokeRect(W-m-152,H/2-112,152,224);g.strokeRect(W-m-54,H/2-52,54,104);
  g.beginPath();g.arc(W-m-108,H/2,3.5,0,Math.PI*2);g.fill();
  g.beginPath();g.arc(W-m-108,H/2,58,Math.PI-0.72,Math.PI+0.72);g.stroke();
  /* arco de córner */
  g.beginPath();g.arc(W-m,m,14,Math.PI/2,Math.PI);g.stroke();
  g.beginPath();g.arc(W-m,H-m,14,Math.PI,Math.PI*1.5);g.stroke();
 }
 /* porterías con red */
 function drawGoal(x,right){
  var gy=H/2-36,gh=72,gw=12,gx=right?x:x-gw;
  g.fillStyle='rgba(255,255,255,0.12)';g.fillRect(gx,gy,gw,gh);
  g.strokeStyle='rgba(255,255,255,0.35)';g.lineWidth=1;
  for(var y=gy;y<=gy+gh;y+=8){g.beginPath();g.moveTo(gx,y);g.lineTo(gx+gw,y);g.stroke();}
  for(var xx=gx;xx<=gx+gw;xx+=6){g.beginPath();g.moveTo(xx,gy);g.lineTo(xx,gy+gh);g.stroke();}
  g.strokeStyle='#ffffff';g.lineWidth=3.5;g.strokeRect(gx,gy,gw,gh);
 }
 if(!halfRight)drawGoal(m,false);
 drawGoal(W-m,true);
 g.restore();
}
/* jugador cenital estilo retransmisión TV: sombra, hombros con rayas del club, dorsal súper nítido y etiqueta con nombre */
function a2dPlayer(g,x,y,ang,kit,opts){
 opts=opts||{};
 var r=opts.me?18:16,stride=opts.run?Math.sin((opts.t||0)*15)*3.5:0;
 var lumA=(function(hex){if(!hex||hex[0]!=='#')return 0.3;if(hex.length===4)hex='#'+hex[1]+hex[1]+hex[2]+hex[2]+hex[3]+hex[3];var n=parseInt(hex.slice(1),16);return (0.299*(n>>16)+0.587*(n>>8&255)+0.114*(n&255))/255;})(kit.a);
 g.save();g.translate(x,y);
 /* halo dorado pulsante para tu jugador */
 if(opts.me){
  var p=1+Math.sin((opts.t||0)*5.5)*0.07;
  g.beginPath();g.arc(0,0,(r+6.5)*p,0,Math.PI*2);
  g.strokeStyle='rgba(245,197,66,0.8)';g.lineWidth=2.4;g.stroke();
  g.fillStyle='rgba(245,197,66,0.14)';g.fill();
 }
 /* sombra proyectada suave */
 g.fillStyle='rgba(0,0,0,0.38)';
 g.beginPath();g.ellipse(2,5,r*1.08,r*0.76,0,0,Math.PI*2);g.fill();
 /* flecha de dirección + pies en carrera */
 g.save();g.rotate(ang||0);
 g.fillStyle='rgba(255,255,255,0.65)';
 g.beginPath();g.moveTo(r+6,0);g.lineTo(r-1,-4.5);g.lineTo(r-1,4.5);g.closePath();g.fill();
 if(opts.run){
  g.fillStyle='#141926';
  g.beginPath();g.ellipse(stride,-r*0.65,4.2,2.6,0,0,Math.PI*2);g.fill();
  g.beginPath();g.ellipse(-stride,r*0.65,4.2,2.6,0,0,Math.PI*2);g.fill();
 }
 /* ficha atlética circular con rayas y volumen */
 g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.clip();
 g.fillStyle=kit.a;g.fillRect(-r,-r,r*2,r*2);
 if(kit.st){g.fillStyle=kit.b;for(var sy=-r;sy<r;sy+=7)g.fillRect(-r,sy,r*2,3.4);}
 var sh=g.createRadialGradient(-r*0.35,-r*0.35,2,0,0,r*1.1);
 sh.addColorStop(0,'rgba(255,255,255,0.32)');sh.addColorStop(0.55,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,0.42)');
 g.fillStyle=sh;g.fillRect(-r,-r,r*2,r*2);
 g.restore();
 /* borde nítido */
 g.beginPath();g.arc(0,0,r,0,Math.PI*2);
 g.strokeStyle=opts.me?'#f5c542':'rgba(255,255,255,0.9)';g.lineWidth=opts.me?2.8:2;g.stroke();
 /* dorsal perfectamente centrado y legible (nunca tapado) */
 if(opts.num!=null){
  g.font='800 '+(opts.me?16:14)+'px "Barlow Condensed",Arial,sans-serif';
  g.textAlign='center';g.textBaseline='middle';
  g.lineWidth=3.6;g.strokeStyle=lumA>0.72&&!kit.st?'rgba(255,255,255,0.7)':'rgba(0,0,0,0.82)';
  g.strokeText(String(opts.num),0,1);
  g.fillStyle=lumA>0.72&&!kit.st?'#111827':'#ffffff';
  g.fillText(String(opts.num),0,1);
 }
 /* etiqueta de retransmisión con nombre debajo */
 if(opts.label){
  var txt=String(opts.label).slice(0,13);
  g.font='700 11px "Barlow",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';
  var tw=g.measureText(txt).width+12;
  g.fillStyle='rgba(7,13,24,0.82)';
  g.beginPath();g.roundRect(-tw/2,r+4,tw,16,5);g.fill();
  g.strokeStyle=opts.me?'rgba(245,197,66,0.75)':'rgba(255,255,255,0.22)';g.lineWidth=1;g.stroke();
  g.fillStyle=opts.me?'#f5c542':'#e8edf7';g.fillText(txt,0,r+12.5);
 }
 g.restore();
}
/* balón con sombra de altura (2.5D) y estela suave analítica */
function a2dBall(g,x,y,h,trail,trailCol){
 if(trail&&trail.length>1){
  g.save();g.lineCap='round';
  for(var i=1;i<trail.length;i++){
   var a=i/trail.length;
   g.strokeStyle=trailCol||'rgba(245,197,66,'+(a*0.58).toFixed(2)+')';
   g.globalAlpha=a*0.75;
   g.lineWidth=1.8+a*5.2;
   g.beginPath();g.moveTo(trail[i-1][0],trail[i-1][1]-trail[i-1][2]);g.lineTo(trail[i][0],trail[i][1]-trail[i][2]);g.stroke();
  }
  g.restore();
 }
 var lift=h||0,r=6.8*(1+lift*0.011);
 /* sombra suave en el césped */
 var shG=g.createRadialGradient(x+lift*0.2,y+lift*0.14+3,1,x+lift*0.2,y+lift*0.14+3,r*1.3);
 shG.addColorStop(0,'rgba(0,0,0,'+Math.max(0.12,0.5-lift*0.007)+')');shG.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=shG;g.beginPath();g.ellipse(x+lift*0.2,y+lift*0.14+3,r*1.35,r*0.8,0,0,Math.PI*2);g.fill();
 /* esfera del balón con paneles */
 var by=y-lift;
 var gr=g.createRadialGradient(x-r*0.32,by-r*0.32,1,x,by,r);
 gr.addColorStop(0,'#ffffff');gr.addColorStop(0.75,'#e5ecf5');gr.addColorStop(1,'#8c9bb3');
 g.fillStyle=gr;g.beginPath();g.arc(x,by,r,0,Math.PI*2);g.fill();
 g.strokeStyle='#141b2c';g.lineWidth=1.2;g.stroke();
 g.fillStyle='#141b2c';g.beginPath();g.arc(x,by,r*0.32,0,Math.PI*2);g.fill();
}
function a2dBanner(g,W,H,txt,col,prog){
 if(prog<=0)return;
 var p=Math.min(1,prog),sc=0.75+0.25*(1-Math.pow(1-p,3));
 g.save();g.translate(W/2,36);g.scale(sc,sc);g.globalAlpha=p;
 g.font='800 30px "Barlow Condensed",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';
 var tw=g.measureText(txt).width+40;
 g.fillStyle='rgba(7,13,26,0.86)';
 g.beginPath();g.roundRect(-tw/2,-20,tw,40,11);g.fill();
 g.strokeStyle=col||'#f5c542';g.lineWidth=2;g.stroke();
 g.fillStyle=col||'#f5c542';g.fillText(txt,0,1.5);
 g.restore();
}
function lerp(a,b,t){return a+(b-a)*t;}
function qBez(a,c,b,t){var u=1-t;return [u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]];}
function a2dShortName(n,fb){if(!n)return fb||'';var p=String(n).trim().split(/\s+/);return p.length>1?p[p.length-1]:p[0];}
function a2dEaseIO(u){return u<0.5?2*u*u:1-Math.pow(-2*u+2,2)/2;}
function a2dEaseOut(u){return 1-Math.pow(1-u,2.4);}

function runAnim2D(cv,cfg,forcePlay){
 var id=cv.getAttribute('data-a2d');
 if(ANIM2D_RAF[id]){cancelAnimationFrame(ANIM2D_RAF[id]);delete ANIM2D_RAF[id];}
 var g=cv.getContext('2d'),W=cv.width,H=cv.height,P=cfg.P,kit=cfg.kit,opp=cfg.opp,L=cfg.look;
 var reduced=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var key=(cfg.mode||'p')+(P.min||0)+'_'+(P.n||'');
 var still=!forcePlay&&(reduced||(typeof UI!=='undefined'&&UI.animSeen===key));
 if(!still&&typeof UI!=='undefined')setTimeout(function(){UI.animSeen=key;},2800);
 if(cfg.mode==='pen'){runPen2D(cv,g,W,H,P,kit,opp,L,still,id);return;}
 if(cfg.mode==='sp'){runSetPiece2D(cv,g,W,H,P,kit,opp,L,still,id);return;}
 if(cfg.mode==='1v1'&&typeof run1v1_25==='function'){run1v1_25(cv,g,W,H,P,kit,opp,L,still,id);return;}
 if(cfg.mode==='fk25'&&typeof runFK25==='function'){runFK25(cv,g,W,H,P,kit,opp,L,still,id);return;}
 if((cfg.mode==='longshot'||cfg.mode==='gksave')&&typeof runLongShot25==='function'){runLongShot25(cv,g,W,H,P,kit,opp,L,still,id,cfg.mode==='gksave');return;}
 if((cfg.mode==='counter'||cfg.mode==='wallpass'||cfg.mode==='dribble'||cfg.mode==='cross2'||cfg.mode==='goalline'||cfg.mode==='longpass')&&typeof runChoreo2D==='function'){runChoreo2D(cv,g,W,H,P,kit,opp,L,still,id,cfg.mode);return;}

 /* jugada abierta continua: conducción real -> acción -> vuelo limpio -> frenado suave */
 var z=P.z||[78,50],x1=W*clamp(z[0],18,86)/100,y1=H*clamp(z[1],18,82)/100;
 var att=P.ef!=='def',gx=att?W-16:16,gy=H/2;
 var x0=clamp(x1+(att?-72:72),46,W-46),y0=clamp(y1+(y1<H/2?-16:16),40,H-40);
 var rx0=clamp(x1+(att?68:-68),48,W-48),ry0=clamp(y1+(y1<H/2?26:-26),40,H-40);
 var mx0=clamp(x1+(att?76:-76),62,W-62),my0=clamp(y1+(y1<H/2?76:-76),42,H-42);
 var mx1=clamp(mx0+(att?42:-42),56,W-56),my1=clamp(gy+(my0>gy?14:-14),52,H-52);
 var meName=a2dShortName(P.meName||(typeof S!=='undefined'&&S&&S.name),'Tú');
 var oppName=a2dShortName(P.opp,'Rival'),oppNum=P.oppNum||4;
 var mateName=a2dShortName(P.with,'Delantero'),mateNum=P.withNum||9;
 var kind,lbl,lblCol='#2bd47d';
 if(P.gk==='g'||(P.ok&&P.shot&&att&&/Gol/.test(P.res||''))){kind='gol';lbl='¡GOOOL!';lblCol='#f5c542';}
 else if(P.gk==='a'){kind='asis';lbl='¡ASISTENCIA!';lblCol='#3ddc84';}
 else if(P.ok&&att){kind='avanza';lbl='¡GRAN JUGADA!';lblCol='#3ddc84';}
 else if(P.ok){kind='roba';lbl='¡ROBO LIMPIO!';lblCol='#3ddc84';}
 else if(att){kind='pierde';lbl='BALÓN PERDIDO';lblCol='#ff6b6b';}
 else{kind='supera';lbl='TE SUPERA';lblCol='#ff6b6b';}

 var tAct=0.68,tFlight=0.68,tEnd=kind==='asis'?1.92:tAct+tFlight,total=tEnd+1.05;
 var goalY=gy+(y1-gy)*0.22;
 var shotC=[(x1+gx)/2,y1+(goalY-y1)*0.28+(y1<H/2?-24:24)];
 var passC=[(x1+mx1)/2,(y1+my1)/2+(y1<my1?-20:20)];
 var advEnd=[clamp(x1+115,52,W-52),clamp(y1+(y1<H/2?24:-24),42,H-42)];
 var advC=[(x1+advEnd[0])/2,y1+(y1<H/2?-26:26)];
 var clrEnd=[clamp(x1+140,48,W-48),clamp(y1+(y1<H/2?18:-18),42,H-42)];
 var loseEnd=[clamp(rx0-135,42,W-42),clamp(ry0+(ry0<H/2?16:-16),42,H-42)];
 var beatEnd=[clamp(x1-115,42,W-42),clamp(y1+26,42,H-42)];

 /* evaluadores puros sin saltos: posición exacta de balón y jugadores para cualquier instante t */
 function evalMe(t){
  if(kind==='gol'||kind==='asis'){
   var u=a2dEaseIO(Math.min(1,t/tAct));
   var mx=lerp(x0,x1,u),my=lerp(y0,y1,u);
   if(t>tAct){var f=a2dEaseOut(Math.min(1,(t-tAct)/0.45));mx+=att?f*14:-f*14;}
   return {x:mx,y:my,run:t<tAct+0.25,ang:Math.atan2((kind==='asis'?my1:goalY)-my,(kind==='asis'?mx1:gx)-mx)};
  }
  if(kind==='avanza'){
   var u=a2dEaseIO(Math.min(1,t/(tAct+tFlight)));
   var pt=qBez([x0,y0],advC,advEnd,u),pt2=qBez([x0,y0],advC,advEnd,Math.min(1,u+0.03));
   return {x:pt[0],y:pt[1],run:u<0.98,ang:Math.atan2(pt2[1]-pt[1],pt2[0]-pt[0])};
  }
  if(kind==='roba'){
   if(t<tAct){var u=a2dEaseIO(t/tAct);return {x:lerp(x0,x1,u),y:lerp(y0,y1,u),run:true,ang:Math.atan2(ry0-y0,rx0-x0)};}
   var u2=a2dEaseOut(Math.min(1,(t-tAct)/tFlight));
   return {x:lerp(x1,x1+58,u2),y:y1,run:u2<0.95,ang:0};
  }
  var ur=a2dEaseIO(Math.min(1,t/tAct));
  return {x:lerp(x0,x1,ur),y:lerp(y0,y1,ur),run:t<tAct,ang:Math.atan2(ry0-y1,rx0-x1)};
 }
 function evalRv(t){
  if(kind==='gol'||kind==='asis'||kind==='avanza'){
   var u=a2dEaseIO(Math.min(1,t/(tAct+0.45)));
   var rx=lerp(rx0,x1+(att?16:-16),u*0.72),ry=lerp(ry0,y1+(ry0>y1?16:-16),u*0.72);
   return {x:rx,y:ry,run:u<0.9,ang:Math.atan2(y1-ry,x1-rx)};
  }
  if(kind==='roba'){
   var u=a2dEaseIO(Math.min(1,t/tAct));
   var rx=lerp(rx0,x1+14,u),ry=lerp(ry0,y1-4,u);
   if(t>tAct){var f=a2dEaseOut(Math.min(1,(t-tAct)/0.45));rx-=f*18;ry-=f*14;}
   return {x:rx,y:ry,run:t<tAct,ang:Math.atan2(y1-ry,x1-rx)};
  }
  if(kind==='pierde'){
   if(t<tAct){var u=a2dEaseIO(t/tAct);return {x:lerp(rx0,x1+14,u),y:lerp(ry0,y1,u),run:true,ang:Math.PI};}
   var u2=a2dEaseOut(Math.min(1,(t-tAct)/tFlight));
   return {x:lerp(x1+14,loseEnd[0],u2),y:lerp(y1,loseEnd[1],u2),run:u2<0.95,ang:Math.atan2(loseEnd[1]-y1,loseEnd[0]-x1)};
  }
  var us=a2dEaseIO(Math.min(1,t/(tAct+tFlight)));
  var ps=qBez([rx0,ry0],[(rx0+beatEnd[0])/2,y1+32],beatEnd,us),ps2=qBez([rx0,ry0],[(rx0+beatEnd[0])/2,y1+32],beatEnd,Math.min(1,us+0.03));
  return {x:ps[0],y:ps[1],run:us<0.98,ang:Math.atan2(ps2[1]-ps[1],ps2[0]-ps[0])};
 }
 function evalMate(t){
  var u=a2dEaseIO(Math.min(1,t/1.28));
  return {x:lerp(mx0,mx1,u),y:lerp(my0,my1,u),run:u<0.98,ang:Math.atan2(gy-my1,gx-mx1)};
 }
 function evalBall(t){
  if(kind==='gol'){
   if(t<=tAct){var m=evalMe(t);return [m.x+Math.cos(m.ang)*16,m.y+Math.sin(m.ang)*16,0];}
   if(t<=tEnd){var u=a2dEaseOut((t-tAct)/tFlight),pt=qBez([x1+14,y1],shotC,[gx+2,goalY],u);return [pt[0],pt[1],Math.sin(u*Math.PI)*20];}
   var ns=a2dEaseOut(Math.min(1,(t-tEnd)/0.38));return [lerp(gx+2,gx+8,ns),lerp(goalY,goalY+(goalY>gy?-6:6),ns),0];
  }
  if(kind==='asis'){
   if(t<=tAct){var m=evalMe(t);return [m.x+Math.cos(m.ang)*16,m.y+Math.sin(m.ang)*16,0];}
   var tMid=1.32;
   if(t<=tMid){var u=a2dEaseIO((t-tAct)/(tMid-tAct)),pt=qBez([x1+12,y1],passC,[mx1,my1],u);return [pt[0],pt[1],Math.sin(u*Math.PI)*18];}
   if(t<=tEnd){var u2=a2dEaseOut((t-tMid)/(tEnd-tMid)),pt2=qBez([mx1,my1],[(mx1+gx)/2,(my1+gy)/2+10],[gx+2,gy+6],u2);return [pt2[0],pt2[1],Math.sin(u2*Math.PI)*14];}
   var ns=a2dEaseOut(Math.min(1,(t-tEnd)/0.35));return [lerp(gx+2,gx+8,ns),gy+6,0];
  }
  if(kind==='avanza'){var m=evalMe(t);return [m.x+Math.cos(m.ang)*16,m.y+Math.sin(m.ang)*16,Math.abs(Math.sin(t*10))*2.5];}
  if(kind==='roba'){
   if(t<=tAct){var rv=evalRv(t);return [rv.x+Math.cos(rv.ang)*15,rv.y+Math.sin(rv.ang)*15,0];}
   var u=a2dEaseOut(Math.min(1,(t-tAct)/tFlight)),pt=qBez([x1+8,y1],[(x1+clrEnd[0])/2,y1-16],clrEnd,u);
   return [pt[0],pt[1],Math.sin(u*Math.PI)*14];
  }
  if(kind==='pierde'){
   if(t<=tAct){var m=evalMe(t);return [m.x+Math.cos(m.ang)*15,m.y+Math.sin(m.ang)*15,0];}
   var rv=evalRv(t);return [rv.x+Math.cos(rv.ang)*16,rv.y+Math.sin(rv.ang)*16,0];
  }
  var rv=evalRv(t);return [rv.x+Math.cos(rv.ang)*16,rv.y+Math.sin(rv.ang)*16,0];
 }

 var t0=performance.now(),gkX=att?W-28:28;
 function drawFrame(t){
  g.clearRect(0,0,W,H);a2dPitch(g,W,H,false);
  var meP=evalMe(t),rvP=evalRv(t),b=evalBall(t);
  /* línea táctica suave del pase/disparo */
  if(kind==='gol'){
   g.save();g.setLineDash([6,6]);g.strokeStyle='rgba(245,197,66,0.28)';g.lineWidth=2;
   g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(shotC[0],shotC[1],gx+2,goalY);g.stroke();g.restore();
  }else if(kind==='asis'){
   g.save();g.setLineDash([6,6]);g.strokeStyle='rgba(43,212,125,0.28)';g.lineWidth=2;
   g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(passC[0],passC[1],mx1,my1);g.stroke();g.restore();
  }
  /* estela analítica 100% estable (independiente de los Hz del monitor) */
  var trail=[],showTrail=(kind==='gol'&&t>tAct&&t<tEnd+0.25)||(kind==='asis'&&t>tAct&&t<tEnd+0.25)||(kind==='roba'&&t>tAct&&t<tEnd+0.15);
  if(showTrail){
   for(var k=12;k>=0;k--){
    var tk=Math.max(tAct,t-k*0.022);
    trail.push(evalBall(tk));
   }
  }
  /* onda de gol en la red */
  if((kind==='gol'||kind==='asis')&&t>=tEnd){
   var rp=Math.min(1,(t-tEnd)/0.55);
   g.save();g.strokeStyle='rgba(245,197,66,'+(1-rp)*0.85+')';g.lineWidth=3.5;
   g.beginPath();g.arc(gx+4,kind==='asis'?gy+6:goalY,8+rp*42,0,Math.PI*2);g.stroke();g.restore();
  }
  /* portero se lanza de forma suave */
  var gkOff=0;
  if(kind==='gol'&&t>tAct){gkOff=a2dEaseOut(Math.min(1,(t-tAct)/tFlight))*(goalY>gy?24:-24);}
  else if(kind==='asis'&&t>1.32){gkOff=a2dEaseOut(Math.min(1,(t-1.32)/(tEnd-1.32)))*20;}
  /* dibujar todos los jugadores implicados con sus dorsales y etiquetas */
  a2dPlayer(g,gkX,gy+gkOff,att?Math.PI:0,{a:'#f5c542',b:'#111',st:0},{num:1,label:'Portero',t:t});
  if(kind==='asis'){var mp=evalMate(t);a2dPlayer(g,mp.x,mp.y,mp.ang,kit,{num:mateNum,label:mateName,t:t,run:mp.run});}
  a2dPlayer(g,rvP.x,rvP.y,rvP.ang,opp,{num:oppNum,label:oppName,t:t,run:rvP.run});
  a2dPlayer(g,meP.x,meP.y,meP.ang,kit,{me:1,num:L.num||10,label:meName,t:t,run:meP.run});
  a2dBall(g,b[0],b[1],b[2],trail,kind==='gol'||kind==='asis'?'#f5c542':'#3ddc84');
  if(t>=tEnd-0.06)a2dBanner(g,W,H,lbl,lblCol,(t-tEnd+0.06)/0.34);
 }
 if(still){drawFrame(total);return;}
 function step(now){
  var t=(now-t0)/1000;
  drawFrame(Math.min(t,total));
  if(t<total&&cv.isConnected)ANIM2D_RAF[id]=requestAnimationFrame(step);
 }
 ANIM2D_RAF[id]=requestAnimationFrame(step);
}

/* ---------- escenas 3D (js3d/escena.js, se cargan solo al usarlas) ---------- */
function s3dOn(){try{return localStorage.getItem('estrella_3d')!=='0';}catch(e){return true;}}
function s3dKit(){try{return clubColors(myClub()).a;}catch(e){return '#1565c0';}}
function s3dEnrich(o){
 o=Object.assign({},o||{});
 try{
  if(typeof S!=='undefined'&&S){
   var c=typeof myClub==='function'?myClub():null;
   var kc=c&&typeof clubColors==='function'?clubColors(c):{a:'#1565c0',b:'#ffffff',st:0};
   if(!o.kit)o.kit=kc.a;
   if(o.kit2==null)o.kit2=kc.b;
   if(o.st==null)o.st=kc.st?1:0;
   if(!o.look&&S.look)o.look=S.look;
   if(!o.num&&S.look)o.num=S.look.num;
   if(!o.meName&&S.name)o.meName=S.name;
   if(!o.boot&&typeof bootColor==='function')o.boot=bootColor();
   if(S.match){
    var M=S.match,d=M.desc,nat=!!(d&&d.nat);
    var oppId=d?(d.h===(nat?S.pl[S.me].nat:S.pl[S.me].c)?d.a:d.h):null;
    if(!nat&&oppId!=null&&S.clubs&&S.clubs[oppId]){
     var ok=clubColors(S.clubs[oppId]);
     if(!o.oppKit)o.oppKit=ok.a===o.kit?(ok.b===o.kit?'#d32f2f':ok.b):ok.a;
     if(!o.oppKit2)o.oppKit2=ok.b;
     if(o.oppSt==null)o.oppSt=ok.st?1:0;
    }
    if(!o.hud&&typeof scoreAt==='function'){
     var sc=scoreAt(M,M.clock||0);
     o.hud={hn:M.hn,an:M.an,s0:sc[0],s1:sc[1],min:M.clock||0};
    }
   }
  }
 }catch(e){}
 return o;
}
/* qué escena toca tras una jugada: penaltis, goles, asistencias y córners siempre; entradas y regates, a veces */
function s3dFor(d,o,gk){
 if(!s3dOn())return null;var kit=s3dKit();
 if(/expulsado|roja/i.test(d.res||''))return {k:'tarjeta',o:{c:'r',kit:kit}};
 if(/amarilla/i.test(d.res||'')&&Math.random()<0.35)return {k:'tarjeta',o:{c:'y',kit:kit}};
 if(d.anim==='pen')return {k:'pen',o:{aim:d.aim,out:d.pout,gkDir:d.gkDir,kit:kit}};
 if(d.anim==='corner'&&(gk==='g'||gk==='a'))return {k:'corner',o:{kit:kit,out:'gol'}};
 if(S.pos==='POR'&&d.ok&&o.ef==='def'&&Math.random()<0.6)return {k:'parada',o:{kit:kit}};
 if(d.anim==='fk'&&(gk==='g'||Math.random()<0.5))return {k:'falta',o:{kit:kit,out:gk==='g'?'gol':'fallo'}};
 if(gk==='g'&&/volea/i.test(o.n))return {k:'remate',o:{kit:kit,tipo:'volea'}};
 if(gk==='g'&&/cabez|remat/i.test(o.n)&&o.sk.indexOf('cab')>=0)return {k:'remate',o:{kit:kit,tipo:'cabeza'}};
 if(gk==='g'&&Math.random()<0.05)return {k:'remate',o:{kit:kit,tipo:'chilena'}};
 if(!d.ok&&o.shot&&Math.random()<0.4)return {k:'fallo',o:{kit:kit}};
 if(/^(LI|LD)$/.test(S.pos)&&d.ok&&o.ef==='att'&&gk!=='a'&&Math.random()<0.12)return {k:'banda',o:{kit:kit}};
 if(gk==='g')return {k:'gol',o:{kit:kit,dribble:/reg|encar|gir|bicicleta|conduc/i.test(o.n)||Math.random()<0.3}};
 if(gk==='a')return {k:'asis',o:{kit:kit}};
 if(d.ok&&o.ef==='def'&&o.sk.indexOf('ent')>=0&&Math.random()<0.5)return {k:'entrada',o:{kit:kit}};
 return null;
}
function s3dGoal(mine){if(!s3dOn())return null;var kit=s3dKit();return mine?{k:'gol',o:{kit:kit,dribble:Math.random()<0.35}}:{k:'asis',o:{kit:kit}};}
var S3DMOD=null;
function play3D(k,o){
 if(typeof document==='undefined')return Promise.resolve(false);
 var url=new URL('js3d/escena.js',document.baseURI).href;
 var opt=s3dEnrich(o);
 return (S3DMOD?Promise.resolve(S3DMOD):import(url).then(function(m){S3DMOD=m;return m;})).then(function(m){return m.play(k,opt);}).catch(function(){return false;});
}
/* escenas al acabar el partido: tanda de penaltis o lesión */
function penSeq(win){for(var tries=0;tries<60;tries++){var s=[],a=0,b=0;for(var r=0;r<12;r++){var x=Math.random()<0.76,y=Math.random()<0.76;s.push({mine:1,ok:x?1:0});a+=x;s.push({mine:0,ok:y?1:0});b+=y;
 if(r>=4&&a!==b)break;}if((a>b)===!!win)return s;}return [{mine:1,ok:win?1:0},{mine:0,ok:win?0:1}];}
function s3dMatch(rep){if(!s3dOn()||!rep)return null;var kit=s3dKit();
 if(rep.pw&&rep.mins>0)return {k:'tanda',o:{kit:kit,seq:penSeq(rep.win),win:rep.win?1:0}};
 if(rep.inj)return {k:'lesion',o:{kit:kit,grave:rep.inj>=4}};return null;}
/* escenas fuera del partido: se ponen en cola y salen en cuanto no hay otra ventana */
function s3dQueue(k,o,t){if(!s3dOn()||typeof S==='undefined'||!S)return;S.popQ=(S.popQ||[]);S.popQ.push({k:'s3donly',t:t,s3d:{k:k,o:o||{}}});}
function s3dNow(k,o){if(s3dOn()&&typeof UI!=='undefined')play3D(k,o||{});}