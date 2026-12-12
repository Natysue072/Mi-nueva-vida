// ===== Motor del plan de Naty =====
var START = '2026-12-10';            // inicio del plan (jueves)
var CLASSES_END = '2026-12-18';      // última clase
var HOBBIES_FROM = '2026-12-19';
var PAYDAYS = [15, 30];

// Horario laboral real (documento). s/e en horas; routes: 'both' | 'am' | null
var SHIFTS = {
  '2026-12-07':{s:8,e:18},'2026-12-08':{s:7,e:16},'2026-12-09':{s:8,e:18},'2026-12-10':{s:8,e:18},'2026-12-11':{s:7,e:16},
  '2026-12-14':{s:8,e:18},'2026-12-15':{s:7,e:16},'2026-12-16':{s:8,e:18},'2026-12-17':{s:9,e:18},'2026-12-18':{s:7,e:14},
  '2026-12-20':{s:8,e:11,short:true},
  '2026-12-21':{s:8,e:18},'2026-12-22':{s:7,e:16},'2026-12-23':{s:8,e:18},'2026-12-24':{routesOnly:true},'2026-12-25':{holiday:'Feriado'},
  '2026-12-28':{s:7,e:16},'2026-12-29':{s:8,e:18},'2026-12-30':{s:7,e:17},'2026-12-31':{routesOnly:true},
  '2027-01-03':{s:8,e:11,short:true}
};
var KNOWN_UNTIL = '2027-01-03';
var DEFAULT_WEEK = {1:{s:8,e:18},2:{s:7,e:16},3:{s:8,e:18},4:{s:8,e:18},5:{s:7,e:16}}; // estimado

function pad(n){return (n<10?'0':'')+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function parse(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function addDays(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
function hm(h){var H=Math.floor(h),M=Math.round((h-H)*60);return pad(H)+':'+pad(M)}
function fmt12(h){var H=Math.floor(h),M=Math.round((h-H)*60);var ap=H>=12?'pm':'am';var h12=H%12||12;return h12+':'+pad(M)+' '+ap}
function weekNum(ds){return Math.floor((parse(ds)-parse(START))/864e5/7)+1}

function shiftFor(ds){
  if (SHIFTS[ds]) return Object.assign({}, SHIFTS[ds]);
  if (ds <= KNOWN_UNTIL) return {off:true};
  var dow=parse(ds).getDay();
  if (DEFAULT_WEEK[dow]) return Object.assign({estimated:true}, DEFAULT_WEEK[dow]);
  return {off:true};
}

var EX_PLAN = [
  {weeks:[1,2], title:'Despertar el cuerpo', walk:10, desc:'Caminata suave de 10 min (en casa, pasillo o alrededor de la cuadra) + 5 min de estiramientos.', strength:null},
  {weeks:[3,4], title:'Crear base', walk:15, desc:'Caminata de 15 min a paso cómodo.', strength:'Fuerza en casa (2 series x 8): sentadilla a silla, flexiones en pared, elevación de talones, marcha sentada.'},
  {weeks:[5,8], title:'Más fuerza', walk:25, desc:'Caminata de 25 min; si puedes hablar pero no cantar, vas bien.', strength:'Fuerza (3 series x 10): sentadilla a silla, flexiones en pared o mesa, puente de glúteos, remo con botellas de agua, plancha en pared 20 s.'},
  {weeks:[9,12], title:'Quemar grasa', walk:30, desc:'Caminata de 30 min con intervalos: 2 min normal + 1 min rápido.', strength:'Fuerza (3 series x 12) + 1 min de "cuerda sin cuerda" (saltitos suaves sin cuerda) si las rodillas se sienten bien.'},
  {weeks:[13,999], title:'Nuevo nivel', walk:35, desc:'Caminata de 35 min con intervalos. Si ya bajaste peso y no te duelen las rodillas, prueba cuerda real: 10 x 20 s con descansos.', strength:'Fuerza (3 series x 12-15) con banda elástica o mancuernas livianas.'}
];
function exFor(w){for(var i=0;i<EX_PLAN.length;i++){var p=EX_PLAN[i];if(w>=p.weeks[0]&&w<=p.weeks[1])return p}return EX_PLAN[0]}

var RECREO = ['Pintar 🎨','Rompecabezas 🧩','Crucigrama o sudoku 🔢','Canto con YouTube 🎤','Leer por placer 📖','Película en casa con tu esposo 🎬','Juego de mesa o cartas con tu esposo 🃏','Caminar a una cafetería o parque cerca ☕'];
function recreo(ds,k){var n=Math.floor(parse(ds)/864e5)+k;return RECREO[((n%RECREO.length)+RECREO.length)%RECREO.length]}
function firstSatOfMonth(y,m){var d=new Date(y,m,1);while(d.getDay()!==6)d=addDays(d,1);return iso(d)}
function firstSatAfterPay(ds){ // sábado de quincena del mes: primer sábado desde el día 15
  var d=parse(ds); var x=new Date(d.getFullYear(),d.getMonth(),PAYDAYS[0]); while(x.getDay()!==6)x=addDays(x,1); return iso(x);
}

// Genera la agenda de un día: [{id,t,end,title,cat,note,alert}]
function dayPlan(ds){
  var d=parse(ds), dow=d.getDay(), weekend=(dow===0||dow===6);
  var w=weekNum(ds), sh=shiftFor(ds), ev=[];
  var classes = (dow===2||dow===5) && ds<=CLASSES_END;
  var hob = ds>=HOBBIES_FROM;
  var working = sh.s!==undefined && !sh.short;
  var add=function(id,t,end,title,cat,note,alert){ev.push({id:id,t:t,end:end,title:title,cat:cat,note:note||'',alert:alert!==false})};
  var ex=exFor(w);
  var sundayChurch = dow===0 && !sh.s;

  // --- Mañana ---
  var wake = weekend?7:5;
  if (!weekend && !working && !sh.routesOnly) wake=6.5; // feriados entre semana
  add('wake',wake,null,'Despertar: vaso de agua y abrir cortinas','salud','Tómate un vaso de agua antes del café.');
  add('devo',wake+0.17,wake+0.42,'Devocional','fe','Lectura bíblica corta + oración. 15 min.');
  if (!weekend && (dow===2||dow===5) && (working||sh.routesOnly)) add('desayuno-esposo',5.83,6.33,'Desayuno con mi esposo 💛','pareja','Él sale a las 6:20. Sin celular en la mesa.');
  else add('desayuno',weekend?7.5:6,null,'Desayuno','comida','Proteína + fruta: huevo, queso o yogur, y una fruta.');
  if (working || sh.routesOnly) add('rutas-am',6.5,7,'Revisar rutas del día','trabajo','Revisa que no falte nada en la ruta.');

  // --- Trabajo ---
  if (sh.holiday) add('feriado',9,null,sh.holiday+': descanso','ocio','Día libre: descansa sin culpa.',false);
  if (sh.s!==undefined){
    add('trabajo',sh.s,sh.e,(sh.short?'Trabajo (3 h, confirma la hora)':'Turno de trabajo')+(dow===4&&!sh.short?' · oficina':'')+(sh.estimated?' (estimado)':''),'trabajo',
      dow===4?'Día de oficina: los pasos del traslado cuentan como tu caminata.':'Cada hora: levántate 2 min, estira y toma agua.',true);
    if (!sh.short){
      add('almuerzo',12.5,13,'Almuerzo lejos de la pantalla','comida','Mitad verduras, un cuarto proteína, un cuarto arroz/papa/tortilla.');
      add('agua-1',10,null,'Agua: segundo vaso','salud','',false);
      add('merienda',15.5,null,'Merienda + agua','comida','Fruta, maní (un puñito) o yogur.',false);
    }
  }
  if (sh.routesOnly) add('rutas-revision',7,9,'Revisión de rutas (solo mañana)','trabajo','');

  // --- Ejercicio ---
  if (working && dow!==4){
    var et = sh.e<=16 ? sh.e+0.25 : (classes? 17 : 18.08);
    if (classes) et = sh.e+0.25;
    add('caminar',et,et+ex.walk/60,'Caminar '+ex.walk+' min','ejercicio',ex.desc);
    if (ex.strength && (dow===1||dow===3||dow===5)) add('fuerza',et+ex.walk/60,et+ex.walk/60+0.25,'Fuerza 15 min','ejercicio',ex.strength,false);
  } else if (dow===4 && working){
    add('caminar',sh.e+0.1,null,'Caminata del traslado (oficina)','ejercicio','Bájate una parada antes o camina 10 min extra si puedes.',false);
  } else if (dow===6){
    add('caminar',8,8+ex.walk/60,'Caminata de sábado ('+ex.walk+' min)','ejercicio',ex.desc);
    if (ex.strength) add('fuerza',8+ex.walk/60,8+ex.walk/60+0.25,'Fuerza 15 min','ejercicio',ex.strength,false);
  } else if (!weekend || (dow===0 && !sundayChurch)){
    var wt = sh.short ? sh.e+0.25 : (sh.routesOnly ? 9.5 : 9);
    add('caminar',wt,wt+ex.walk/60,'Caminar '+ex.walk+' min','ejercicio',ex.desc);
  }

  // --- Tarde/noche entre semana ---
  if (!weekend){
    if (classes){
      add('cena-temprano',17.25,17.6,'Cena ligera antes de clase','comida','Algo listo del meal prep.');
      if (working) add('rutas-pm',17.6,18,'Ordenar ruta (antes de clase)','trabajo','Hoy hazlo antes de clase.');
      add('clase',18,21,'Clase','estudio','¡Ya casi terminas! Última clase: 18 de diciembre.');
    } else {
      if (working) add('rutas-pm',18.5,19,'Hacer y ordenar la ruta','trabajo','Pon alarma de cierre: a las 7:00 pm se apaga la compu.');
      if (dow===3){
        add('pareja-miercoles',19.25,21,'Noche de pareja 💛','pareja','Cena juntos. Busca una idea en la sección Pareja.');
      } else {
        add('cena',19,19.5,'Cena','comida','Ligera: proteína + verduras.');
        if (hob && (dow===1||dow===4)) add('ingles',19.5,20.5,'Open English (1 h)','estudio','Clase o lección del día.');
        else if (hob && (dow===2||dow===5)) add('hobby',19.5,20.5,'Hobby: '+(dow===2?'pintar o rompecabezas':'canto por YouTube o sudoku'),'ocio','Tiempo para ti, sin trabajo.');
        else if (!hob) add('repaso',19.5,20.25,'Repasar / tareas de la U','estudio','Recta final.',false);
        add('lectura',20.5,20.83,'Lectura 20 min (crecimiento personal)','estudio','Un capítulo corto de tu libro.',false);
      }
    }
  }

  // --- Fin de semana ---
  if (dow===6){
    var deep = ['2027-03','2027-06','2027-09','2027-12'].indexOf(ds.slice(0,7))>=0 && firstSatOfMonth(d.getFullYear(),d.getMonth())===ds;
    if (deep) add('limpieza-profunda',9,13,'Limpieza profunda trimestral','hogar','Closets, refri, ventanas, debajo de muebles, colchón. Pide ayuda a tu esposo.');
    else add('limpieza',9,11,'Limpieza de casa + lavar ropa','hogar','Pon una lavadora al empezar. Música alegre.');
    if (hob) add('ingles',11.25,12.25,'Open English (1 h)','estudio','');
    add('almuerzo',12.5,13.25,'Almuerzo','comida','');
    add('mealprep',14,16,'Compras + preparar comida de la semana','comida','Usa la lista de compras de la app. Cocina proteínas, arroz/granos y corta verduras.');
    if (!hob) add('repaso',11.25,12.25,'Repaso de la U (recta final)','estudio','',false);
    var fam = ds===firstSatAfterPay(ds);
    if (fam) add('familia',16.5,20,'Visita a familia o amigos (quincena)','familia','Mamá, papá o amigos. Ya cobraste: puedes salir tranquila.');
    else {
      add('hobby',16.5,18.5,'Recreación: '+recreo(ds,0),'ocio','O conoce una cafetería nueva. Tiempo para ti.');
      add('cena',19,19.75,'Cena','comida','');
      add('recreo-noche',20,21.25,'Noche divertida: '+recreo(ds,3),'ocio','Sin trabajo ni pendientes. Disfruta.');
    }
  }
  if (dow===0){
    if (sundayChurch){
      add('iglesia-salir',8,null,'Salir a la iglesia (bus)','fe','Prepara la ropa desde el sábado en la noche.');
      add('iglesia',10,13,'Culto','fe','');
      add('pareja-domingo',13.5,17,'Tiempo en pareja 💛','pareja','Almuerzo juntos y una actividad de la sección Pareja.');
    } else {
      add('almuerzo',12.5,13.25,'Almuerzo','comida','');
      add('pareja-domingo',14,17,'Tiempo en pareja 💛','pareja','Hoy trabajas: aprovechen la tarde.');
    }
    add('finanzas',17.5,18.5,'Finanzas: presupuesto de la semana','finanzas','Revisa gastos, ordena pagos y define el presupuesto de la próxima semana.');
    add('recreo-domingo',18.75,19.75,'Rato libre: '+recreo(ds,5),'ocio','Cena ligera y algo que disfrutes.');
    add('lectura',20,20.33,'Lectura 20 min','estudio','',false);
    add('planear',20.5,20.75,'Revisar la semana en la app','salud','Mira tu calendario y prepara la ropa del lunes.',false);
  }

  // --- Autocuidado progresivo ---
  var nightStart = weekend ? 21.5 : (classes ? 21.15 : 21);
  var rutina = 'Desmaquillarme';
  if (w>=2) rutina='Desmaquillarme y bañarme';
  if (w>=3) rutina+=' + 3 min de papada';
  add('noche-cuidado',nightStart,nightStart+0.4,rutina,'autocuidado','Deja el desmaquillante junto al lavamanos: así no hay excusa.');
  if (w>=4 && dow===0) add('mascarilla',20.75,21.08,'Mascarilla facial','autocuidado','Mientras lees o ves algo.',false);
  if (w>=5 && dow===6 && w%2===1) add('depilacion',18.5,19,'Depilar piernas','autocuidado','',false);
  if (w>=6 && dow===0 && d.getDate()<=7) add('pedicure',16,17,'Pedicure en casa','autocuidado','Remojar, limar, hidratar y pintar.',false);
  var sleep = weekend?23:22;
  add('gratitud',sleep-0.25,null,'Gratitud a Dios: 3 cosas buenas de hoy','fe','');
  add('dormir',sleep,null,'A dormir 😴 (celular lejos de la cama)','salud','Dormir bien baja el antojo de azúcar.');

  // Pago
  if (PAYDAYS.indexOf(d.getDate())>=0 || (d.getMonth()===1 && d.getDate()===28 && PAYDAYS.indexOf(30)>=0))
    add('quincena',12,null,'Quincena: separa ahorro y pagos primero','finanzas','Ahorra antes de gastar, aunque sea poquito.');

  ev.sort(function(a,b){return a.t-b.t});
  return ev;
}

if (typeof module!=='undefined') module.exports={dayPlan:dayPlan,iso:iso,parse:parse,addDays:addDays,hm:hm,weekNum:weekNum,shiftFor:shiftFor};
