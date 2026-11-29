/* Estrella del Balón · ruedas de prensa.
   - Banco grande de preguntas según lo que haya pasado (resultado, goles, tarjetas, racha, clasificación, rival,
     contrato, rumores, pareja, patrocinadores, redes, selección, edad, capitanía…).
   - Normalmente 3 preguntas; 4 en partidos grandes o con algo especial (rival, expulsión, doblete, racha) y 5 en finales;
     2 si no has jugado. No se repiten las preguntas de las últimas ruedas de prensa si hay otras.
   - Cada respuesta tiene un tono (humilde, chulo, crítico con el míster, leal al club…). Lo que provoca depende del
     momento: la misma frase sienta distinto tras ganar que tras perder, con el equipo arriba o abajo, con la relación con
     la prensa, el míster, la directiva o la afición ya rota o muy buena, con el contrato acabando, en una final… Antes de
     responder se ve qué provocará cada respuesta y por qué.
   Cada texto lleva su traducción al inglés (se registra en la capa de idioma). */
var PRESS_TOPICS={};
function PQ(id,tema,w,q,qe,a,gen){return {id:id,tema:tema,w:w,q:q,qe:qe,gen:!!gen,a:a.map(function(x){return {n:x[0],ne:x[1],fx:x[2],t:x[3]};})};}
var PRESS=[
 /* ---- el partido ---- */
 PQ('valora','partido',function(r,c){return c.res==='w'&&(r.g>0||r.r>=7.5);},'¿Cómo valoras tu partido de hoy?',"How do you rate your performance today?",[
  ['El mérito es de todo el equipo',"The credit goes to the whole team",{team:3,press:1,moral:2},'equipo'],
  ['Hoy he demostrado que soy el mejor',"Today I showed I'm the best",{fol:.03,press:2,team:-3,moral:5},'chulo'],
  ['Todavía puedo hacerlo mucho mejor',"I can still do much better",{coach:3,moral:1},'hum']]),
 PQ('fallado','partido',function(r,c){return c.res==='l';},'¿Qué ha fallado hoy?',"What went wrong today?",[
  ['Asumo mi parte de culpa',"I take my share of the blame",{coach:2,fans:2,moral:-2},'hum'],
  ['El árbitro nos ha perjudicado',"The referee hurt us",{press:-2,fans:2,board:-2,fol:.01},'arbitro'],
  ['Hay que mirar hacia delante',"We have to look ahead",{moral:1},'calma']]),
 PQ('igualado','partido',function(r,c){return c.big&&c.res==='d';},'Partido muy igualado. ¿Os veis favoritos para la vuelta o el próximo cruce?',"A very even game. Do you see yourselves as favourites for the next leg or round?",[
  ['Respeto al rival, pero vamos a ganar',"Respect for the opponent, but we'll win",{moral:3,press:2},'ambicion'],
  ['Somos inferiores, toca sufrir',"We're the underdogs, we'll have to suffer",{moral:-2,fans:-1,press:1},'hum'],
  ['Les vamos a pasar por encima',"We're going to steamroll them",{moral:5,press:3,team:-2},'chulo']]),
 PQ('dedica','partido',function(r,c){return c.big&&c.res==='w';},'¡Gran victoria en un partido clave! ¿A quién se la dedicas?',"A great win in a key game! Who do you dedicate it to?",[
  ['A nuestra afición',"To our fans",{fans:6},'afi'],
  ['A mi familia',"To my family",{press:2,moral:3},'calma'],
  ['A los que no creían en mí',"To those who didn't believe in me",{fol:.04,press:-1,moral:4},'chulo']]),
 PQ('clave','partido',function(r,c){return c.res==='w'&&c.played;},'¿Qué ha sido clave en la victoria?',"What was key to the win?",[
  ['El trabajo táctico del míster',"The coach's tactical work",{coach:4,press:1},'mister'],
  ['La afición nos ha llevado en volandas',"The fans carried us",{fans:4},'afi'],
  ['La calidad de mis compañeros',"My teammates' quality",{team:4},'equipo']]),
 PQ('empate','partido',function(r,c){return c.res==='d'&&!c.big;},'¿Sabe a poco el empate?',"Does the draw feel like too little?",[
  ['Un punto es un punto',"A point is a point",{moral:1,coach:1},'calma'],
  ['Hemos dejado escapar dos puntos',"We let two points slip away",{fans:2,moral:2,team:-1},'ambicion'],
  ['El rival también juega',"The opponent plays too",{press:-1},'evasivo']]),
 PQ('goleada','partido',function(r,c){return c.res==='w'&&c.margin>=3;},'¿Esperabais una goleada así?',"Did you expect such a thrashing?",[
  ['No, el rival merece todo el respeto',"No, the opponent deserves every respect",{press:3,moral:1},'hum'],
  ['Cuando jugamos así, nadie nos para',"When we play like this, nobody can stop us",{fans:3,moral:4,press:-1},'chulo'],
  ['Es el fruto del trabajo de la semana',"It's the result of the week's work",{coach:3,team:2},'mister']]),
 PQ('palizarecibida','partido',function(r,c){return c.res==='l'&&c.margin>=3;},'¿Cómo se explica una derrota tan dura?',"How do you explain such a heavy defeat?",[
  ['Hoy no hay excusas: perdón a la afición',"No excuses today: an apology to the fans",{fans:4,press:2,moral:-2},'hum'],
  ['Ha sido un mal día, nada más',"It was a bad day, nothing more",{moral:1,press:-1},'calma'],
  ['Algunos no estaban enchufados',"Some players weren't switched on",{team:-5,fans:2},'contra_eq']]),
 PQ('sufrir','partido',function(r,c){return c.res==='w'&&c.margin===1&&c.big;},'Victoria ajustadísima. ¿Habéis sufrido demasiado?',"A very tight win. Did you suffer too much?",[
  ['Saber sufrir también es de grandes',"Knowing how to suffer is what big teams do",{team:2,moral:2},'equipo'],
  ['Sí, hay que cerrar antes los partidos',"Yes, we need to kill games off sooner",{coach:-1,fans:1,moral:1},'sincero'],
  ['Lo importante son los tres puntos',"What matters is the three points",{coach:1},'calma']]),
 PQ('malanotagana','partido',function(r,c){return c.res==='w'&&c.played&&r.r<6;},'El equipo gana, pero tú no has estado fino. ¿Autocrítica?',"The team won, but you weren't sharp. Any self-criticism?",[
  ['Sí, tengo que dar mucho más',"Yes, I need to give much more",{coach:3,press:2,moral:-1},'hum'],
  ['Mi trabajo no siempre se ve',"My work isn't always visible",{press:-1,moral:1},'evasivo'],
  ['Un mal día lo tiene cualquiera',"Anyone can have a bad day",{moral:2},'calma']]),
 PQ('buennotapierde','partido',function(r,c){return c.res==='l'&&r.r>=7.5;},'Has sido de los mejores en una derrota. ¿Te sirve de algo?',"You were one of the best in a defeat. Does that help at all?",[
  ['De nada: se gana y se pierde juntos',"Not at all: we win and lose together",{team:4,press:1},'equipo'],
  ['Yo he hecho mi parte',"I did my part",{team:-4,fol:.01,moral:2},'contra_eq'],
  ['Merecimos algo más',"We deserved something more",{moral:1,fans:1},'calma']]),
 PQ('penaltis','partido',function(r,c){return !!r.pw;},'Se ha decidido en los penaltis. ¿Cómo se vive eso?',"It was decided on penalties. How does that feel?",[
  ['Con el corazón en la boca',"With my heart in my mouth",{fans:2,press:1},'sincero'],
  ['Los penaltis se entrenan, no es suerte',"Penalties are practised, it's not luck",{coach:3},'mister'],
  ['Ahí se ve quién tiene personalidad',"That's where you see who has character",{moral:3,team:-1},'chulo']]),
 PQ('pitos','aficion',function(r,c){return c.res==='l'&&c.played;},'Se oyeron pitos al final. ¿Te afectan?',"There were whistles at the end. Do they affect you?",[
  ['Entiendo a la gente, toca mejorar',"I understand the people, we must improve",{fans:4,moral:-1},'hum'],
  ['Los que pitan no ayudan',"Those who whistle don't help",{fans:-6,fol:.01,moral:1},'contra_afi'],
  ['Ni los escuché',"I didn't even hear them",{press:-1},'evasivo']]),
 PQ('fuera','aficion',function(r,c){return c.res==='w'&&c.away;},'Ganar fuera con este ambiente, ¿tiene más mérito?',"Winning away in this atmosphere, is it worth more?",[
  ['Mucho, la grada apretaba de verdad',"Very much, the crowd really pushed",{press:2,moral:1},'calma'],
  ['Hemos callado el estadio',"We silenced the stadium",{fans:3,press:-1,moral:3},'chulo'],
  ['Gracias a los nuestros que vinieron',"Thanks to our fans who travelled",{fans:5},'afi']]),
 PQ('casa','aficion',function(r,c){return c.res==='l'&&!c.away&&!c.nat;},'Perder en casa duele más. ¿Qué le dices a tu gente?',"Losing at home hurts more. What do you say to your people?",[
  ['Perdón, no se repetirá',"Sorry, it won't happen again",{fans:4,moral:-1},'hum'],
  ['Que nos apoyen también en las malas',"Support us in the bad times too",{fans:-2,team:2},'contra_afi'],
  ['Hay que pasar página rápido',"We have to turn the page quickly",{moral:1},'calma']]),
 /* ---- tu actuación ---- */
 PQ('critican','personal',function(r,c){return c.played&&r.r<5.5;},'La prensa critica tu nivel. ¿Qué respondes?',"The press criticise your level. What's your answer?",[
  ['Tienen razón, debo mejorar',"They're right, I must improve",{press:3,moral:-1},'hum'],
  ['No leo lo que se dice de mí',"I don't read what's said about me",{moral:2,press:-2},'evasivo'],
  ['Que esperen al próximo partido',"Wait for the next game",{moral:4,press:1,fol:.01},'chulo']]),
 PQ('mejores','personal',function(r,c){return r.g>=2;},'¡Qué partido! ¿Te ves entre los mejores?',"What a game! Do you see yourself among the best?",[
  ['Me queda mucho por aprender',"I still have a lot to learn",{press:3,team:2},'hum'],
  ['Ya estoy entre los mejores',"I'm already among the best",{fol:.04,team:-3,moral:4},'chulo'],
  ['Lo dirán los títulos',"The trophies will tell",{press:1,moral:2,board:1},'calma']]),
 PQ('hattrick','personal',function(r,c){return r.g>=3;},'¡Hat-trick! ¿Te llevas el balón a casa?',"Hat-trick! Are you taking the ball home?",[
  ['Firmado por todos mis compañeros',"Signed by all my teammates",{team:5,press:1},'equipo'],
  ['A la vitrina, con los que vendrán',"To the trophy cabinet, with the ones to come",{fol:.04,moral:4,team:-2},'chulo'],
  ['Se lo regalo a un niño de la grada',"I'll give it to a kid in the stands",{fans:6,fol:.03},'afi']]),
 PQ('asist','personal',function(r,c){return r.a>=2;},'¿Disfrutas más dando goles que marcándolos?',"Do you enjoy assisting more than scoring?",[
  ['Sí, el gol es del equipo',"Yes, the goal belongs to the team",{team:4},'equipo'],
  ['Prefiero marcar, no voy a mentir',"I prefer scoring, I won't lie",{press:2,team:-1,fol:.01},'sincero'],
  ['Lo que pida el partido',"Whatever the game needs",{coach:3},'calma']]),
 PQ('sequia','personal',function(r,c){return c.att&&c.played&&r.g===0&&c.dry>=3;},'Llevas varios partidos sin marcar. ¿Te preocupa?',"You've gone several games without scoring. Does it worry you?",[
  ['Llegarán; ayudo de otras formas',"They'll come; I help in other ways",{moral:1,coach:2},'calma'],
  ['Me faltan balones en buenas condiciones',"I'm not getting the ball in good positions",{team:-4,press:1},'contra_eq'],
  ['Me obsesiona: voy a entrenar el doble',"It obsesses me: I'll train twice as hard",{coach:3,moral:-1,press:1},'hum']]),
 PQ('amarilla','arbitro',function(r,c){return c.played&&r.yc>0&&!r.rc;},'Te sacaron una amarilla. ¿Te condicionó?',"You were booked. Did it affect you?",[
  ['Tuve que jugar con cabeza',"I had to play smart",{coach:2},'calma'],
  ['Fue muy rigurosa',"It was very harsh",{press:-1,fans:1},'arbitro'],
  ['Soy así, voy a todas',"That's me, I go for every ball",{fans:2,coach:-2,moral:2},'chulo']]),
 PQ('roja','arbitro',function(r,c){return r.rc>0;},'¿Qué pasó en la jugada de tu expulsión?',"What happened in the play that got you sent off?",[
  ['Me equivoqué, pido perdón al equipo',"I made a mistake, I apologise to the team",{team:4,coach:2,fans:2},'hum'],
  ['El árbitro se ha precipitado',"The referee rushed it",{press:-3,fans:2,coach:-1},'arbitro'],
  ['No voy a hablar del árbitro',"I won't talk about the referee",{press:1},'calma']]),
 PQ('arbitraje','arbitro',function(r,c){return c.res==='l'&&c.margin<=1&&!r.rc;},'Hay quejas por el arbitraje. ¿Qué opinas?',"There are complaints about the refereeing. What do you think?",[
  ['No hablo de árbitros',"I don't talk about referees",{press:2,coach:1},'calma'],
  ['Hoy nos han robado',"We were robbed today",{fans:3,press:-3,board:-1,fol:.02},'arbitro'],
  ['Mejor preguntad a los que deciden',"Better ask those in charge",{press:-1},'evasivo']]),
 PQ('cambio','mister',function(r,c){return !!r.sub&&c.played;},'¿Te molestó que te cambiaran?',"Were you upset about being substituted?",[
  ['El míster sabe lo que hace',"The coach knows what he's doing",{coach:4},'mister'],
  ['Me encontraba bien, no lo entendí',"I felt fine, I didn't understand it",{coach:-5,fans:1,moral:1},'contra_mister'],
  ['Lo importante es el equipo',"What matters is the team",{team:3},'equipo']]),
 PQ('minutos','mister',function(r,c){return c.bench&&c.played;},'¿Estás contento con tus minutos?',"Are you happy with your minutes?",[
  ['Respeto las decisiones del míster',"I respect the coach's decisions",{coach:4},'mister'],
  ['Merezco jugar más, y lo sabe todo el mundo',"I deserve to play more, and everyone knows it",{coach:-5,fans:2,moral:2},'contra_mister'],
  ['Trabajaré para ganarme el puesto',"I'll work to earn my place",{coach:2,team:1,moral:1},'hum']]),
 PQ('sinjugar','mister',function(r,c){return !c.played;},'¿Te esperabas quedarte sin jugar?',"Did you expect not to play?",[
  ['Estaré listo cuando me necesiten',"I'll be ready when they need me",{coach:4,moral:-1},'mister'],
  ['Es difícil de entender',"It's hard to understand",{coach:-4,fans:1,moral:1},'contra_mister'],
  ['Animar también es ayudar',"Cheering on is helping too",{team:3,fans:1},'equipo']]),
 PQ('cansado','personal',function(r,c){return c.played&&c.tired;},'Se te ve cansado. ¿Pides descanso?',"You look tired. Are you asking for a rest?",[
  ['Estoy para jugarlo todo',"I'm fit to play every game",{coach:1,moral:2,fans:1},'ambicion'],
  ['Si el míster lo ve, descansaré',"If the coach sees it, I'll rest",{coach:3},'mister'],
  ['El calendario es una locura',"The fixture list is madness",{board:-3,press:1,fans:1},'contra_dir']]),
 PQ('posicion','mister',function(r,c){return c.played;},'¿Te sientes cómodo en tu posición?',"Are you comfortable in your position?",[
  ['Juego donde el míster me pida',"I play wherever the coach asks",{coach:4},'mister'],
  ['Rindo mejor en otra zona',"I perform better elsewhere",{coach:-3,press:1},'contra_mister'],
  ['Me adapto: es una de mis virtudes',"I adapt: it's one of my strengths",{coach:2,moral:1},'calma']],1),
 /* ---- racha y clasificación ---- */
 PQ('lider','clasificacion',function(r,c){return c.lead&&c.res==='w';},'Sois líderes. ¿Candidatos al título?',"You're top of the league. Title contenders?",[
  ['Ni pensarlo: partido a partido',"Not a chance: one game at a time",{coach:3,press:1},'calma'],
  ['Vamos a por la liga, sin miedo',"We're going for the league, fearless",{fans:4,moral:3},'ambicion'],
  ['Los candidatos son otros',"Others are the contenders",{press:-1,fans:-1},'evasivo']]),
 PQ('descenso','clasificacion',function(r,c){return c.bottom;},'Estáis abajo. ¿Hay miedo al descenso?',"You're near the bottom. Is there fear of relegation?",[
  ['Confío en este grupo para salir',"I trust this group to get out of it",{team:4,moral:1},'equipo'],
  ['Hay que hacer autocrítica, empezando por mí',"We need self-criticism, starting with me",{fans:3,press:2,moral:-1},'hum'],
  ['El club tiene que reaccionar ya',"The club has to react now",{board:-5,fans:3},'contra_dir']]),
 PQ('crisis','clasificacion',function(r,c){return c.streak<=-3;},'Varias derrotas seguidas. ¿Está en duda el entrenador?',"Several defeats in a row. Is the coach under threat?",[
  ['El míster tiene todo nuestro apoyo',"The coach has our full support",{coach:6,team:1},'mister'],
  ['Eso lo decide la directiva',"That's for the board to decide",{coach:-2,press:-1},'evasivo'],
  ['Los resultados mandan',"Results are what count",{coach:-6,press:2,board:1},'contra_mister']]),
 PQ('racha','clasificacion',function(r,c){return c.streak>=3;},'Lleváis una racha increíble. ¿Cuál es el secreto?',"You're on an incredible run. What's the secret?",[
  ['Trabajo y humildad',"Hard work and humility",{press:2,coach:2},'hum'],
  ['Somos el mejor equipo de la liga',"We're the best team in the league",{fans:4,moral:3,press:-2},'chulo'],
  ['El míster ha dado con la tecla',"The coach has found the key",{coach:5},'mister']]),
 PQ('refuerzos','directiva',function(r,c){return c.top&&!c.nat;},'Estáis arriba. ¿Pedirías refuerzos en invierno?',"You're near the top. Would you ask for reinforcements in winter?",[
  ['Con este grupo nos sobra',"This group is more than enough",{team:5,board:1},'equipo'],
  ['Un par de fichajes nos harían campeones',"A couple of signings would make us champions",{board:-2,fans:3,moral:1},'ambicion'],
  ['Eso es cosa del director deportivo',"That's the sporting director's job",{press:-1},'evasivo']]),
 PQ('prioridad','partido',function(r,c){return c.ko&&!c.final&&c.res==='w';},'Seguís vivos en la eliminatoria. ¿Qué competición priorizáis?',"You're still alive in the knockouts. Which competition comes first?",[
  ['Todas: somos ambiciosos',"All of them: we're ambitious",{fans:3,moral:2,coach:-1},'ambicion'],
  ['La liga es lo primero',"The league comes first",{coach:2,board:1},'calma'],
  ['Esta copa la queremos ganar',"We want to win this cup",{fans:4},'afi']]),
 PQ('campeones','partido',function(r,c){return c.final&&c.res==='w';},'¡Campeones! ¿Qué se siente?',"Champions! How does it feel?",[
  ['Es el día más feliz de mi vida',"It's the happiest day of my life",{fans:5,press:2,moral:5},'afi'],
  ['Esto es solo el principio',"This is only the beginning",{board:3,moral:4,fol:.03},'ambicion'],
  ['Para los que nos criticaron',"For those who criticised us",{fol:.04,press:-3,moral:4},'chulo']]),
 PQ('finalperdida','partido',function(r,c){return c.final&&c.res==='l';},'Perder una final duele. ¿Qué os ha faltado?',"Losing a final hurts. What was missing?",[
  ['Felicitar al rival y volver más fuertes',"Congratulate the opponent and come back stronger",{press:4,fans:2,moral:-2},'calma'],
  ['El árbitro ha decidido la final',"The referee decided the final",{fans:3,press:-4,board:-2},'arbitro'],
  ['Nos ha faltado ambición desde el banquillo',"We lacked ambition from the bench",{coach:-7,fans:2,press:2},'contra_mister']]),
 /* ---- vestuario y entrenador ---- */
 PQ('vestuario','vestuario',function(r,c){return c.played;},'¿Cómo ves al vestuario en este momento?',"How do you see the dressing room right now?",[
  ['Somos una familia, vamos todos a una',"We're a family, all pulling together",{team:4,press:1},'equipo'],
  ['Algunos tienen que dar más',"Some have to give more",{team:-5,fans:2,moral:1},'contra_eq'],
  ['Eso se queda dentro',"That stays inside",{team:2,press:-1},'evasivo']],1),
 PQ('fallocomp','vestuario',function(r,c){return c.res==='l'&&c.played&&c.margin<=2;},'Un compañero tuvo un error clave. ¿Le defiendes?',"A teammate made a key mistake. Do you defend him?",[
  ['Se gana y se pierde juntos',"We win and lose together",{team:5},'equipo'],
  ['Tiene que estar más concentrado',"He needs to be more focused",{team:-5,fans:1},'contra_eq'],
  ['Ya hablaremos dentro',"We'll talk about it inside",{team:1,press:-1},'evasivo']]),
 PQ('capitan','vestuario',function(r,c){return c.cap;},'Como capitán, ¿qué mensaje le das al vestuario?',"As captain, what's your message to the dressing room?",[
  ['Que nadie se rinda: vamos juntos',"Nobody gives up: we go together",{team:5,fans:1},'equipo'],
  ['Que el que no corra, no juega',"Whoever doesn't run, doesn't play",{team:-3,coach:2,fans:2},'contra_eq'],
  ['Los mensajes se dan dentro',"Messages are given inside",{team:2,press:-1},'evasivo']]),
 PQ('mister','mister',function(r,c){return true;},'¿Qué relación tienes con el entrenador?',"What's your relationship with the coach like?",[
  ['Le debo mucho, confío en él',"I owe him a lot, I trust him",{coach:5,press:1},'mister'],
  ['Es profesional, sin más',"It's professional, nothing more",{coach:-1},'calma'],
  ['Hay cosas que no comparto',"There are things I don't agree with",{coach:-6,press:3,fol:.01},'contra_mister']],1),
 /* ---- directiva, club y futuro ---- */
 PQ('directiva','directiva',function(r,c){return !c.nat;},'¿La directiva está haciendo lo suficiente?',"Is the board doing enough?",[
  ['Tenemos el apoyo del club',"We have the club's support",{board:5},'club'],
  ['Hacen falta fichajes para pelear arriba',"We need signings to fight at the top",{board:-4,fans:3},'contra_dir'],
  ['No me corresponde opinar',"It's not my place to say",{board:1,press:-1},'evasivo']],1),
 PQ('presidente','directiva',function(r,c){return !c.nat;},'¿Cómo es tu relación con el presidente?',"How is your relationship with the president?",[
  ['Excelente: me lo ha dado todo',"Excellent: he's given me everything",{board:5,fans:1},'club'],
  ['Correcta, cada uno en su sitio',"Correct, everyone in their place",{board:1},'calma'],
  ['Hablamos poco, y debería ser más',"We talk little, and it should be more",{board:-4,press:2},'contra_dir']],1),
 PQ('interes','futuro',function(r,c){return !c.nat&&c.better;},'Se habla del interés de clubes más grandes. ¿Te vas a quedar?',"There's talk of interest from bigger clubs. Are you staying?",[
  ['Estoy feliz aquí',"I'm happy here",{fans:4,board:3},'club'],
  ['Nunca se sabe en el fútbol',"You never know in football",{fol:.02,board:-3,fans:-2,rumor:1},'negocio'],
  ['Eso lo lleva mi representante',"My agent handles that",{press:1},'evasivo']]),
 PQ('rumor','futuro',function(r,c){return !c.nat&&c.rumor;},'Tu nombre suena para un grande. ¿Hay algo?',"Your name is linked with a big club. Is there anything in it?",[
  ['Solo pienso en mi club',"I only think about my club",{fans:4,board:2},'club'],
  ['Me halaga, pero estoy centrado',"I'm flattered, but I'm focused",{press:2},'calma'],
  ['Me gustaría jugar en un grande algún día',"I'd like to play for a big club one day",{fans:-4,board:-3,fol:.02,rumor:1},'ambicion']]),
 PQ('contrato','futuro',function(r,c){return !c.nat&&c.ctrY<=1;},'Tu contrato acaba pronto. ¿Vas a renovar?',"Your contract ends soon. Will you renew?",[
  ['Quiero quedarme muchos años',"I want to stay for many years",{board:4,fans:4},'club'],
  ['Depende de lo que ofrezca el club',"It depends on what the club offers",{board:-3,press:1},'negocio'],
  ['Escucharé todas las ofertas',"I'll listen to every offer",{fans:-4,board:-4,fol:.02,rumor:1},'ambicion']]),
 PQ('dinero','futuro',function(r,c){return !c.nat;},'¿Te motiva más el dinero o los títulos?',"Are you more motivated by money or trophies?",[
  ['Los títulos, sin duda',"Trophies, without a doubt",{fans:3,board:1},'club'],
  ['Ser profesional también es cobrar lo justo',"Being a pro also means being paid fairly",{board:-2,press:1},'negocio'],
  ['Las dos cosas, para qué engañar',"Both, why lie",{press:3,fans:-1},'sincero']],1),
 PQ('cantera','futuro',function(r,c){return !c.nat&&c.home;},'¿Qué significa jugar en el club de tu vida?',"What does it mean to play for your boyhood club?",[
  ['Todo: aquí me hice futbolista',"Everything: this is where I became a footballer",{fans:6,board:2},'club'],
  ['Es especial, pero quiero crecer',"It's special, but I want to grow",{fans:-2,fol:.01,rumor:1},'ambicion'],
  ['Es un club más',"It's just another club",{fans:-7,board:-2},'contra_afi']]),
 PQ('objetivo','futuro',function(r,c){return true;},'¿Cuál es tu objetivo para lo que queda de temporada?',"What's your goal for the rest of the season?",[
  ['Ganar títulos',"Win trophies",{moral:2,board:2,press:1},'ambicion'],
  ['Ser titular indiscutible',"Be an undisputed starter",{coach:1,moral:2},'sincero'],
  ['Ir partido a partido',"Take it one game at a time",{coach:2},'calma']],1),
 PQ('balon','futuro',function(r,c){return c.star;},'¿Te ves ganando el Balón de Oro?',"Can you see yourself winning the Ballon d'Or?",[
  ['Es un sueño y trabajo por ello',"It's a dream and I work for it",{press:3,moral:2},'hum'],
  ['Lo merezco, y lo sabe todo el mundo',"I deserve it, and everyone knows it",{fol:.04,press:-2,team:-2,moral:4},'chulo'],
  ['Primero, los títulos del equipo',"The team's trophies come first",{team:4,coach:1},'equipo']]),
 PQ('joven','personal',function(r,c){return c.young&&c.played;},'Con tu edad, ¿te pesa tanta atención?',"At your age, is all this attention a burden?",[
  ['Tengo los pies en el suelo',"I keep my feet on the ground",{press:3,coach:2},'hum'],
  ['Estoy preparado para lo que venga',"I'm ready for whatever comes",{moral:3,fol:.02,press:-1},'chulo'],
  ['Mi familia me ayuda mucho',"My family helps me a lot",{press:2,moral:1},'calma']]),
 PQ('retirada','personal',function(r,c){return c.vet;},'¿Piensas ya en la retirada?',"Are you thinking about retirement yet?",[
  ['Mientras disfrute, seguiré',"As long as I enjoy it, I'll carry on",{fans:2,moral:2},'calma'],
  ['Aún puedo enseñar mucho a los jóvenes',"I can still teach the youngsters a lot",{team:4,coach:2},'equipo'],
  ['Lo decidirán mis piernas',"My legs will decide",{press:1},'evasivo']]),
 /* ---- afición ---- */
 PQ('aficion','aficion',function(r,c){return true;},'¿Qué le dices a la afición?',"What do you say to the fans?",[
  ['Que sigan empujando, los necesitamos',"Keep pushing, we need you",{fans:5},'afi'],
  ['Les pido paciencia',"I ask for patience",{fans:1,board:1},'calma'],
  ['Que confíen: vienen cosas grandes',"Trust us: big things are coming",{fans:3,moral:2,press:1},'ambicion']],1),
 /* ---- selección ---- */
 PQ('seleccion','seleccion',function(r,c){return c.nat;},'¿Qué significa para ti jugar con tu selección?',"What does playing for your country mean to you?",[
  ['Es un orgullo enorme',"It's a huge honour",{fans:3,press:2},'afi'],
  ['Quiero ser el líder de este equipo',"I want to be this team's leader",{moral:3,press:1,fol:.02},'ambicion'],
  ['Ahora mismo mi cabeza está en mi club',"Right now my mind is on my club",{board:3,press:-2},'club']]),
 PQ('selderrota','seleccion',function(r,c){return c.nat&&c.res==='l';},'¿Qué le ha pasado hoy a la selección?',"What happened to the national team today?",[
  ['Toca levantarse: el país lo merece',"Time to get up: the country deserves it",{fans:3,press:2},'afi'],
  ['Hay poca preparación y pocas concentraciones',"Too little preparation and too few camps",{press:-2,fol:.01},'contra_dir'],
  ['Hay que hablarlo dentro',"It has to be discussed inside",{press:-1},'evasivo']]),
 PQ('llamada','seleccion',function(r,c){return !c.nat&&c.ntHope;},'¿Esperas la llamada de la selección?',"Are you expecting a call-up to the national team?",[
  ['Trabajo para que llegue',"I'm working for it to come",{press:3,moral:1},'hum'],
  ['Si no me llaman, es un error del seleccionador',"If they don't call me, it's the manager's mistake",{fol:.03,press:-3,moral:2},'chulo'],
  ['Ahora mi cabeza está en el club',"Right now my mind is on the club",{board:3,coach:1},'club']]),
 /* ---- rival personal ---- */
 PQ('rival','rival',function(r,c){return c.rival;},'Hoy jugabas contra tu gran rival. ¿Hay pique entre vosotros?',"Today you faced your big rival. Is there needle between you?",[
  ['Respeto máximo: es un gran jugador',"Maximum respect: he's a great player",{press:4},'calma'],
  ['Que se prepare: esto no ha hecho más que empezar',"He'd better get ready: this has only just begun",{fol:.04,fans:3,press:-1,moral:3},'chulo'],
  ['Yo compito contra mí mismo',"I compete against myself",{moral:2},'evasivo']]),
 /* ---- pareja, marcas y redes ---- */
 PQ('pareja','pareja',function(r,c){return c.pair;},'Te vimos con tu pareja en la grada. ¿Cómo lleváis la vida de futbolista?',"We saw you with your partner in the stands. How do you cope with a footballer's life?",[
  ['Es mi mayor apoyo, sin ella no estaría aquí',"My biggest support, I wouldn't be here without them",{pair:6,press:2,moral:2},'pareja'],
  ['Mi vida privada es privada',"My private life is private",{pair:2,press:-2},'privado'],
  ['Ahora mismo solo pienso en el fútbol',"Right now I only think about football",{pair:-6,coach:2},'ambicion']]),
 PQ('dedicagol','pareja',function(r,c){return c.pair&&(r.g>0||r.a>0);},'¿A quién va dedicado tu gol?',"Who is your goal dedicated to?",[
  ['A mi pareja, que está siempre ahí',"To my partner, who's always there",{pair:5,fol:.01},'pareja'],
  ['Al equipo entero',"To the whole team",{team:3},'equipo'],
  ['A mí mismo, me lo he ganado',"To myself, I earned it",{pair:-3,team:-2,moral:3,fol:.02},'chulo']]),
 PQ('crisispareja','pareja',function(r,c){return c.pair&&c.pairMood<40;},'Se rumorea que hay problemas en tu relación. ¿Es cierto?',"There are rumours of problems in your relationship. Is it true?",[
  ['Estamos mejor que nunca',"We're better than ever",{pair:5,press:-1},'pareja'],
  ['No hablo de mi vida privada',"I don't talk about my private life",{press:-2},'privado'],
  ['Hemos pasado una mala racha',"We've been through a rough patch",{pair:-2,press:3,fans:1},'sincero']]),
 PQ('botas','marca',function(r,c){return c.spon;},'Llevas unas botas nuevas. ¿Qué tal te van?',"You're wearing new boots. How are they?",[
  ['Increíbles, gracias a mi marca',"Amazing, thanks to my brand",{spon:6,press:-1},'marca'],
  ['Lo importante es el partido',"What matters is the game",{spon:-2,press:1},'calma'],
  ['Mejor pregúntaselo a la marca',"Better ask the brand",{spon:-4,fol:.01},'evasivo']]),
 PQ('anuncios','marca',function(r,c){return c.spon&&c.res==='l';},'Hay quien dice que piensas más en tus anuncios que en jugar. ¿Qué respondes?',"Some say you think more about your adverts than playing. Your answer?",[
  ['Mi prioridad es el club, siempre',"My priority is the club, always",{fans:3,spon:-3},'club'],
  ['Puedo hacer las dos cosas',"I can do both",{spon:3,fans:-3},'marca'],
  ['No voy a entrar en eso',"I won't get into that",{press:-2},'evasivo']]),
 PQ('patrocinador','marca',function(r,c){return c.spon&&c.sponSat<50;},'Tu patrocinador parece descontento. ¿Hay problemas?',"Your sponsor seems unhappy. Are there problems?",[
  ['Mi compromiso con la marca es total',"My commitment to the brand is total",{spon:6},'marca'],
  ['Ahora toca fútbol',"Now it's about football",{coach:2,spon:-2},'calma'],
  ['Si no están contentos, que lo digan',"If they're not happy, let them say so",{spon:-6,fol:.01,moral:1},'chulo']]),
 PQ('redes','redes',function(r,c){return true;},'¿Cómo llevas la presión de las redes sociales?',"How do you handle the pressure of social media?",[
  ['Me ayuda a estar cerca de la gente',"It helps me stay close to people",{fol:.02,fans:2},'afi'],
  ['Intento no leer nada',"I try not to read anything",{moral:2,fol:-.01},'evasivo'],
  ['A veces cuesta, soy humano',"Sometimes it's hard, I'm human",{press:3,fans:2,moral:-1},'sincero']],1),
 PQ('publicacion','redes',function(r,c){return c.pol;},'Se habla mucho de tu última publicación. ¿Te arrepientes?',"There's a lot of talk about your latest post. Any regrets?",[
  ['Me equivoqué y pido disculpas',"I got it wrong and I apologise",{press:3,fans:2,fol:-.01},'hum'],
  ['Es mi vida: publico lo que quiero',"It's my life: I post what I want",{fol:.04,press:-3,board:-2},'chulo'],
  ['Se ha sacado de contexto',"It's been taken out of context",{press:-1},'evasivo']]),
 PQ('ejemplo','redes',function(r,c){return c.famous;},'Eres de los futbolistas más seguidos. ¿Lo vives como una responsabilidad?',"You're one of the most followed footballers. Do you feel responsible?",[
  ['Intento ser un ejemplo para los niños',"I try to be an example for kids",{fans:4,press:2},'afi'],
  ['Es parte del negocio',"It's part of the business",{spon:3,fans:-2},'marca'],
  ['No me fijo en eso',"I don't pay attention to that",{moral:1},'calma']])
];
PRESS.forEach(function(q,i){q.i=i;});
/* ---------- el momento: de qué depende lo que provoca cada respuesta ---------- */
function pressCtx(rep){
 var me=S.pl[S.me],cl=S.clubs[me.c],nat=!!rep.nat,c={};
 c.res=rep.win?'w':rep.lose?'l':'d';c.played=rep.mins>0;c.nat=nat;c.margin=Math.abs((rep.gf||0)-(rep.gc||0));
 c.big=(rep.imp||1)>=1.6;c.final=(rep.imp||1)>=2.1;c.ko=(rep.imp||1)>=1.4;
 c.bench=rep.role==='banquillo'||rep.role==='suplente';c.away=!nat&&cl&&rep.away===cl.n;c.cap=typeof isCaptain==='function'&&isCaptain();
 c.att=/^(MP|SD|DC|EI|ED)$/.test(S.pos);c.young=S.age<=19;c.vet=S.age>=32;c.tired=(S.energy||100)<40;
 c.rel={};['coach','team','press','fans','board'].forEach(function(k){c.rel[k]=S.rel[k]==null?50:S.rel[k];});
 c.pair=!!(S.fam&&S.fam.p);c.pairMood=c.pair?(S.fam.mood==null?60:S.fam.mood):60;
 c.spon=!!(S.spons&&S.spons.length);c.sponSat=c.spon?S.spons.reduce(function(a,s){return a+(s.sat==null?60:s.sat);},0)/S.spons.length:60;
 c.ctrY=S.contract?S.contract.years:9;c.rumor=!!S.rumor;c.pol=!!S.pol;c.famous=(S.fol||0)>=1000000;
 c.star=overall()>=82;c.better=!nat&&cl&&overall()>cl.str+4;c.ntHope=!(S.nt&&S.nt.calls)&&overall()>=72;c.home=!nat&&cl&&cl.id===S.cantera;
 c.lead=false;c.top=false;c.bottom=false;
 if(!nat&&cl&&typeof lgOf==='function'){try{var tb=table(lgOf(cl.id)),p=tb.indexOf(cl)+1,n=tb.length;if(p&&cl.pj>=4){c.lead=p===1;c.top=p<=3;c.bottom=p>n-3;}}catch(e){}}
 /* racha del equipo (club) contando este partido; partidos seguidos sin marcar tú */
 var reps=[rep].concat((S.reports||[]).filter(function(x){return x!==rep&&!x.nat;}));if(nat)reps=[rep];
 var s=0;for(var i=0;i<reps.length;i++){var x=reps[i];var v=x.win?1:x.lose?-1:0;if(!v)break;if(i===0)s=v;else if(v!==Math.sign(s))break;else s+=v;}
 c.streak=s;c.dry=0;for(var j=0;j<reps.length;j++){if(!(reps[j].mins>0))continue;if(reps[j].g>0)break;c.dry++;}
 var R=typeof rivalP==='function'?rivalP():null;c.rival=!!(R&&!nat&&S.clubs[R.c]&&(rep.home===S.clubs[R.c].n||rep.away===S.clubs[R.c].n)&&R.c!==me.c);
 return c;
}
/* motivos: cada uno con su traducción */
var PRESS_WHY={
 humL:['Tras la derrota, la gente valora que des la cara',"After the defeat, people value you facing up to it"],
 humTop:['Humilde en tu mejor día: cae bien',"Humble on your best day: it goes down well"],
 cap:['Como capitán, das ejemplo',"As captain, you set an example"],
 chuloOk:['Lo respaldas con tu partido',"You back it up with your performance"],
 chuloMal:['Después de un mal partido suena a soberbia',"After a poor game it sounds arrogant"],
 chuloJoven:['Tan joven, se toma como falta de humildad',"So young, it's taken as a lack of humility"],
 eqNeed:['El vestuario lo necesitaba',"The dressing room needed it"],
 ceqL:['La grada piensa lo mismo',"The fans think the same"],
 ceqW:['Criticar tras ganar sienta fatal dentro',"Criticising after a win goes down badly inside"],
 ceqCap:['Un capitán no señala en público',"A captain doesn't point fingers in public"],
 misterMano:['Tiendes la mano al míster',"You reach out to the coach"],
 misterCrisis:['Con tantas derrotas, la grada no lo entiende',"With so many defeats, the fans don't get it"],
 cmRota:['La relación ya estaba rota: esto la empeora',"The relationship was already broken: this makes it worse"],
 cmCrisis:['La afición también duda del míster',"The fans also doubt the coach"],
 cmBien:['Con el equipo ganando, no se entiende',"With the team winning, nobody understands it"],
 clubCtr:['Con el contrato acabando, la directiva lo agradece',"With your contract ending, the board appreciates it"],
 clubRumor:['Calma los rumores',"It calms the rumours"],
 cdMal:['La afición comparte tu enfado',"The fans share your anger"],
 cdBien:['Con el equipo arriba, parece un capricho',"With the team near the top, it looks like a whim"],
 cdCtr:['Con el contrato acabando, la directiva toma nota',"With your contract ending, the board takes note"],
 afiRec:['Te ayuda a reconciliarte con la grada',"It helps you make peace with the fans"],
 afiL:['Tras perder, la grada lo agradece',"After losing, the fans appreciate it"],
 caL:['Tras perder, la grada no lo perdona',"After losing, the fans won't forgive it"],
 caQuiere:['La grada te quiere: te lo perdona a medias',"The fans love you: they half forgive it"],
 arbRoja:['Con tu expulsión, suena a excusa',"After your red card, it sounds like an excuse"],
 arbCaliente:['La afición está caliente con el arbitraje',"The fans are angry about the refereeing"],
 arbW:['Quejarse tras ganar no se entiende',"Complaining after a win makes no sense"],
 evMal:['La prensa ya te tenía ganas',"The press already had it in for you"],
 evBien:['Con buena relación, te lo dejan pasar',"With a good relationship, they let it go"],
 calmaBig:['Serenidad en un partido grande',"Composure in a big game"],
 ambTop:['Con el equipo arriba, ilusiona',"With the team near the top, it excites people"],
 ambBottom:['Con el equipo abajo, suena irreal',"With the team near the bottom, it sounds unrealistic"],
 parNeed:['Tu pareja lo necesitaba oír',"Your partner needed to hear it"],
 privMal:['Tu pareja esperaba otra cosa',"Your partner expected something else"],
 marcaNeed:['Tu patrocinador lo agradece',"Your sponsor appreciates it"],
 marcaL:['Tras perder, hablar de marcas sienta mal',"After losing, talking about brands goes down badly"],
 sinc:['La prensa valora la sinceridad',"The press value honesty"],
 negCtr:['La directiva entiende que quieres irte',"The board understands you want to leave"],
 big:['Partido grande: todo pesa más',"Big game: everything carries more weight"],
 final:['Una final: todo pesa el doble',"A final: everything counts double"],
 rachaMal:['Con la mala racha, la grada está sensible',"After the bad run, the fans are touchy"],
 espiral_coach:["La relación con el míster ya era mala: se rompe más fácil","Your relationship with the coach was already bad: it breaks more easily"],
 espiral_team:["La relación con el vestuario ya era mala: se rompe más fácil","Your relationship with the dressing room was already bad: it breaks more easily"],
 espiral_press:["La relación con la prensa ya era mala: se rompe más fácil","Your relationship with the press was already bad: it breaks more easily"],
 espiral_fans:["La relación con la afición ya era mala: se rompe más fácil","Your relationship with the fans was already bad: it breaks more easily"],
 espiral_board:["La relación con la directiva ya era mala: se rompe más fácil","Your relationship with the board was already bad: it breaks more easily"],
 techo_coach:["La relación con el míster ya es muy buena: sube poco","Your relationship with the coach is already very good: it rises little"],
 techo_team:["La relación con el vestuario ya es muy buena: sube poco","Your relationship with the dressing room is already very good: it rises little"],
 techo_press:["La relación con la prensa ya es muy buena: sube poco","Your relationship with the press is already very good: it rises little"],
 techo_fans:["La relación con la afición ya es muy buena: sube poco","Your relationship with the fans is already very good: it rises little"],
 techo_board:["La relación con la directiva ya es muy buena: sube poco","Your relationship with the board is already very good: it rises little"]
};
function pressWhy(k){var w=PRESS_WHY[k];return w?w[0]:k;}
function pressMods(t,c,r){
 var m=[],add=function(fx,k){m.push([fx,k]);},L=c.res==='l',W=c.res==='w';
 if(t==='hum'){if(L)add({fans:2,coach:1},'humL');else if(W&&r.r>=8)add({press:1},'humTop');if(c.cap)add({team:1},'cap');}
 if(t==='chulo'){if(W&&r.r>=7.5)add({fans:2,fol:.01},'chuloOk');else if(L||(c.played&&r.r<6))add({press:-3,fans:-3,team:-2},'chuloMal');if(c.young)add({press:-1},'chuloJoven');}
 if(t==='equipo'){if(c.rel.team<40)add({team:2},'eqNeed');if(c.cap)add({team:1},'cap');}
 if(t==='contra_eq'){if(L)add({fans:1},'ceqL');else if(W)add({team:-2},'ceqW');if(c.cap)add({team:-2,coach:-1},'ceqCap');}
 if(t==='mister'){if(c.rel.coach<40)add({coach:2},'misterMano');if(c.streak<=-3)add({fans:-2,board:-1},'misterCrisis');}
 if(t==='contra_mister'){if(c.rel.coach<40)add({coach:-3,board:-1},'cmRota');if(c.streak<=-3||c.bottom)add({fans:3},'cmCrisis');else if(c.top||c.streak>=3)add({fans:-2,team:-2},'cmBien');}
 if(t==='club'){if(c.ctrY<=1&&!c.nat)add({board:3},'clubCtr');if(c.rumor)add({fans:2},'clubRumor');}
 if(t==='contra_dir'){if(c.bottom||L)add({fans:3},'cdMal');else if(c.top)add({board:-2,fans:-1},'cdBien');if(c.ctrY<=1&&!c.nat)add({board:-3},'cdCtr');}
 if(t==='afi'){if(c.rel.fans<40)add({fans:2},'afiRec');else if(L)add({fans:1},'afiL');}
 if(t==='contra_afi'){if(L)add({fans:-3},'caL');else if(c.rel.fans>=70)add({fans:1},'caQuiere');}
 if(t==='arbitro'){if(r.rc>0)add({press:-2,coach:-1},'arbRoja');else if(L&&c.margin<=1)add({fans:2},'arbCaliente');else if(W)add({press:-2},'arbW');}
 if(t==='evasivo'){if(c.rel.press<40)add({press:-2},'evMal');else if(c.rel.press>=70)add({press:1},'evBien');}
 if(t==='calma'&&c.big)add({press:1},'calmaBig');
 if(t==='ambicion'){if(c.top)add({board:2,fans:2},'ambTop');else if(c.bottom)add({press:-2,fans:-1},'ambBottom');}
 if(t==='pareja'&&c.pair&&c.pairMood<40)add({pair:3},'parNeed');
 if(t==='privado'&&c.pair&&c.pairMood<40)add({pair:-2},'privMal');
 if(t==='marca'){if(c.spon&&c.sponSat<50)add({spon:3},'marcaNeed');if(L)add({fans:-2},'marcaL');}
 if(t==='sincero'&&c.rel.press>=50)add({press:1},'sinc');
 if(t==='negocio'&&c.ctrY<=1&&!c.nat)add({board:-2,rumor:1},'negCtr');
 return m;
}
var PRESS_REL=['coach','team','press','fans','board'];
/* efecto final de una respuesta en este momento: {fx, why[]} */
function pressEff(q,a,c,r){
 var fx={},why=[];Object.keys(a.fx).forEach(function(k){fx[k]=a.fx[k];});
 pressMods(a.t,c,r).forEach(function(x){Object.keys(x[0]).forEach(function(k){fx[k]=k==='rumor'?1:(fx[k]||0)+x[0][k];});why.push(x[1]);});
 var mult=c.final?1.5:c.big?1.25:1;if(mult>1)why.push(c.final?'final':'big');
 var esp=[],tec=[],rm=0;
 Object.keys(fx).forEach(function(k){if(k==='rumor')return;var v=fx[k]*mult;
  if(k==='fans'&&v<0&&c.streak<=-3){v*=1.3;rm=1;}
  if(PRESS_REL.indexOf(k)>=0){if(v<0&&c.rel[k]<30){v*=1.3;esp.push("espiral_"+k);}else if(v>0&&c.rel[k]>80){v*=0.6;tec.push("techo_"+k);}}
  fx[k]=k==='fol'?Math.round(v*1000)/1000:Math.round(v);if(!fx[k])delete fx[k];});
 if(rm)why.push("rachaMal");why=why.concat(esp,tec);
 if(fx.pair&&!c.pair)delete fx.pair;if(fx.spon&&!c.spon)delete fx.spon;
 return {fx:fx,why:why};
}
var PRESS_FX={fol:'Seguidores',moral:'Moral',rumor:'Atrae ofertas',pair:'Pareja',spon:'Patrocinadores'};
function pressFxTxt(k,v){
 if(k==='fol')return 'Seguidores '+(v>0?'+':'')+Math.round(v*100)+'%';
 if(k==='moral')return 'Moral '+(v>0?'+':'')+v*2;
 if(k==='rumor')return 'Atrae ofertas';
 if(k==='pair')return 'Pareja '+(v>0?'+':'')+v;
 if(k==='spon')return 'Patrocinadores '+(v>0?'+':'')+v;
 return REL_INFO[k][0]+' '+(v>0?'+':'')+v;
}
function pressFxList(fx){return Object.keys(fx).map(function(k){return pressFxTxt(k,fx[k]);}).join(' · ');}
/* cuántas preguntas y cuáles */
function pressAfter(rep,interactive){
 if(!rep||!interactive||S.press)return;
 if(rep.role==='lesionado'||rep.role==='sancionado'||rep.role==='fuera')return;
 S.pressLast=null;var c=pressCtx(rep);
 var n=!c.played?2:3;if(c.played&&(c.big||c.rival||rep.rc||rep.g>=2||Math.abs(c.streak)>=3))n++;if(c.final)n++;n=Math.min(5,n);
 var seen=S.pressSeen||[],cand=[];
 PRESS.forEach(function(q){var ok=false;try{ok=q.w(rep,c);}catch(e){}if(!ok)return;
  cand.push({q:q,s:(q.gen?0:3)+Math.random()*2-(seen.indexOf(q.id)>=0?4:0)});});
 cand.sort(function(a,b){return b.s-a.s;});
 var qs=[],temas={};
 cand.forEach(function(x){if(qs.length<n&&!temas[x.q.tema]){qs.push(x.q.i);temas[x.q.tema]=1;}});
 cand.forEach(function(x){if(qs.length<n&&qs.indexOf(x.q.i)<0)qs.push(x.q.i);});
 if(!qs.length)return;
 S.press={qs:qs,i:0,ctx:rep.comp,ans:[],c:c,r:{r:rep.r,g:rep.g,a:rep.a,rc:rep.rc||0,yc:rep.yc||0,mins:rep.mins}};
 if(typeof s3dNow==='function'&&Math.random()<0.3)setTimeout(function(){s3dNow('prensa',{kit:s3dKit()});},1500);
}
/* contexto guardado (o recalculado para partidas antiguas) */
function pressCur(){var P=S.press;if(!P)return null;if(!P.c&&S.last){P.c=pressCtx(S.last);P.r={r:S.last.r,g:S.last.g,a:S.last.a,rc:S.last.rc||0,yc:S.last.yc||0,mins:S.last.mins};}
 if(!P.c)P.c=pressCtx({win:0,lose:0,mins:0,imp:1});return P;}
var PRESS_HEAD={chulo:' se viste de estrella ante la prensa',contra_mister:' deja un recado al entrenador',contra_dir:' critica a la directiva',contra_eq:' señala a sus compañeros',contra_afi:' responde a la grada',arbitro:' carga contra el árbitro'};
function pressAnswer(ai){
 var P=pressCur();if(!P)return;var q=PRESS[P.qs[P.i]];if(!q){S.press=null;save();render();return;}var a=q.a[ai];if(!a)return;
 var E=pressEff(q,a,P.c,P.r||{}),fx=E.fx,parts=[];
 Object.keys(fx).forEach(function(k){var v=fx[k];
  if(k==='fol')S.fol=Math.max(100,Math.round(S.fol*(1+v)));
  else if(k==='moral')moral(v*2);
  else if(k==='rumor')S.rumor=1;
  else if(k==='pair'){if(!(S.fam&&S.fam.p))return;S.fam.mood=clamp((S.fam.mood==null?60:S.fam.mood)+v*2,0,100);moral(v>0?1:-1);}
  else if(k==='spon'){(S.spons||[]).forEach(function(s){s.sat=clamp((s.sat==null?60:s.sat)+v*2,0,100);});}
  else rel(k,v);
  parts.push(pressFxTxt(k,v).toLowerCase());});
 P.ans.push({q:q.q,a:a.n,fx:parts.join(', '),why:E.why.map(pressWhy).join(' · '),t:a.t});
 S.pressSeen=(S.pressSeen||[]).filter(function(x){return x!==q.id;});S.pressSeen.push(q.id);if(S.pressSeen.length>24)S.pressSeen.shift();
 P.i++;
 if(P.i>=P.qs.length){
  logm('Rueda de prensa: «'+a.n+'».');
  var hot=P.ans.filter(function(x){return PRESS_HEAD[x.t];})[0];
  if(hot&&typeof newsAdd==='function'&&Math.random()<0.7)newsAdd(S.name+PRESS_HEAD[hot.t],'yo');
  delete P.c;delete P.r;S.pressLast=P;S.press=null;}
 save();render();
}
function pressSkip(){if(!S.press)return;var big=S.press.c&&S.press.c.big;rel('press',big?-4:-2);logm('Te niegas a hablar con la prensa.');S.press=null;save();render();}
/* traducciones al inglés para la capa de idioma */
(function(){var L=[];PRESS.forEach(function(q){L.push(q.q+'|'+q.qe);q.a.forEach(function(a){L.push(a.n+'|'+a.ne);});});
 Object.keys(PRESS_WHY).forEach(function(k){L.push(PRESS_WHY[k][0]+'|'+PRESS_WHY[k][1]);});
 L.push(' se viste de estrella ante la prensa| acts like a star in front of the press',' deja un recado al entrenador| sends a message to the coach',' critica a la directiva| criticises the board',' señala a sus compañeros| points the finger at his teammates',' responde a la grada| hits back at the fans',' carga contra el árbitro| lashes out at the referee','Atrae ofertas|Attracts offers','Patrocinadores|Sponsors','Por qué:|Why:','Depende del momento|Depends on the moment','No hablar con la prensa (−4 prensa)|Don\x27t talk to the press (−4 press)','Sin efecto|No effect','Pregunta |Question ','partido grande|big game','arriba en la tabla|near the top of the table','abajo en la tabla|near the bottom of the table','líderes|top of the league',' victorias seguidas| wins in a row',' derrotas seguidas| defeats in a row','mala relación con el míster|bad relationship with the coach','mala relación con el vestuario|bad relationship with the dressing room','mala relación con la prensa|bad relationship with the press','mala relación con la afición|bad relationship with the fans','mala relación con la directiva|bad relationship with the board','contrato acabando|contract ending','Victoria|Win','Derrota|Defeat','Empate|Draw');
 window.EN_PEND=(window.EN_PEND||[]).concat(L);})();
