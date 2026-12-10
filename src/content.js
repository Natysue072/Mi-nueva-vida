var CATS = {
  salud:{n:'Salud',c:'#2a9d8f',i:'💧'}, fe:{n:'Fe',c:'#8e6cc4',i:'🙏'}, pareja:{n:'Pareja',c:'#e76f8a',i:'💛'},
  comida:{n:'Comida',c:'#e9a23b',i:'🥗'}, trabajo:{n:'Trabajo',c:'#5b7aa8',i:'💼'}, ejercicio:{n:'Ejercicio',c:'#3fa34d',i:'🚶‍♀️'},
  estudio:{n:'Estudio',c:'#3d8bd4',i:'📚'}, ocio:{n:'Hobbies',c:'#f08c4a',i:'🎨'}, autocuidado:{n:'Autocuidado',c:'#d16ba5',i:'🧖‍♀️'},
  hogar:{n:'Hogar',c:'#7f8c6b',i:'🏠'}, finanzas:{n:'Finanzas',c:'#2f7d6d',i:'💰'}, familia:{n:'Familia',c:'#c26a3d',i:'👨‍👩‍👧'}
};

var HABITS = [
  {id:'agua',t:'6 vasos de agua',i:'💧'},
  {id:'mover',t:'Caminé o hice mi ejercicio',i:'🚶‍♀️'},
  {id:'verduras',t:'Verduras en almuerzo y cena',i:'🥦'},
  {id:'azucar',t:'Sin refresco ni dulces',i:'🚫'},
  {id:'devo',t:'Devocional',i:'📖'},
  {id:'gratitud',t:'Gratitud antes de dormir',i:'🙏'},
  {id:'desmaq',t:'Me desmaquillé',i:'🧼'},
  {id:'banio',t:'Me bañé antes de dormir',i:'🚿',from:2},
  {id:'papada',t:'Ejercicios de papada',i:'😊',from:3},
  {id:'dormir',t:'A la cama a tiempo',i:'😴'},
  {id:'pausas',t:'Pausas activas en el trabajo',i:'⏱️'}
];

var REWARDS = [
  {p:30,t:'Un café especial en casa con algo rico (porción pequeña)'},
  {p:60,t:'Una mascarilla nueva o un esmalte bonito'},
  {p:100,t:'Conocer una cafetería nueva ☕'},
  {p:160,t:'Un rompecabezas nuevo'},
  {p:230,t:'Un libro que quieras leer'},
  {p:320,t:'Pinturas o lienzo nuevo 🎨'},
  {p:420,t:'Ropa de ejercicio cómoda o tenis nuevos'},
  {p:550,t:'Una salida especial con tu esposo'},
  {p:700,t:'Un día de spa casero completo o pedicure en salón'}
];

var TIPS = [
  'Pequeños pasos: hoy solo tienes que cumplir lo de hoy.',
  'Si fallas un día, no pasa nada. La regla es: nunca fallar dos días seguidos.',
  'Deja la ropa de caminar lista y a la vista. Lo que ves, lo haces.',
  'Sirve la comida en plato más pequeño: la porción se ve completa.',
  'Antes de comer algo dulce, toma un vaso de agua y espera 10 minutos.',
  'El azúcar sube menos si comes primero las verduras, luego la proteína y al final el arroz.',
  'Cada hora de teletrabajo: levántate, camina 2 minutos y estírate.',
  'Una caminata de 10 minutos después de comer ayuda a controlar el azúcar.',
  'Pon el celular a cargar fuera del cuarto: dormirás mejor.',
  'El estrés sube la presión: 4 respiraciones lentas antes de una reunión difícil.',
  'Bajar 0.5 a 1 kg por semana es un ritmo sano y que se mantiene.',
  'Celebra cada 5 kg menos con una recompensa que no sea comida.',
  'La sal en exceso sube la presión: sazona con limón, ajo, culantro y especias.',
  'Mide tu cintura cada mes: a veces bajan centímetros antes que kilos.',
  'Tu esposo es tu equipo: cuéntale tu meta de la semana.',
  'Duerme 7 horas o más: el cansancio aumenta el hambre al día siguiente.',
  'Los jueves de oficina son tu "día de pasos": sube escaleras cuando puedas.',
  'Agradecer cada noche entrena la mente para ver lo bueno.',
  'Haz la cama al levantarte: es tu primera victoria del día.',
  'Planea la semana el domingo y la semana te va a costar menos.'
];

var EX_LIB = [
  {n:'Sentadilla a silla',d:'Siéntate y levántate de una silla sin usar las manos (o con ayuda al inicio). Rodillas hacia afuera, peso en talones.'},
  {n:'Flexiones en pared',d:'Manos en la pared a la altura del pecho, dobla codos y empuja. Cuando sea fácil, usa una mesa firme.'},
  {n:'Elevación de talones',d:'De pie, apoyada en una silla, sube a puntillas y baja lento. Fortalece pantorrillas y circulación.'},
  {n:'Marcha sentada',d:'Sentada, sube rodillas alternando 1 minuto. Ideal entre reuniones.'},
  {n:'Puente de glúteos',d:'Acostada boca arriba, rodillas dobladas, sube la cadera apretando glúteos 2 s y baja.'},
  {n:'Remo con botellas',d:'Botellas de agua o galones con un poco de agua. Inclínate un poco y lleva los codos hacia atrás.'},
  {n:'Plancha en pared',d:'Antebrazos en la pared, cuerpo recto, abdomen firme 20 a 30 s.'},
  {n:'Papada 1: mirar al techo',d:'Sentada, mira al techo y lleva el labio inferior sobre el superior. 10 s x 10.'},
  {n:'Papada 2: beso al techo',d:'Mira al techo y haz como si dieras un beso. 10 s x 10.'},
  {n:'Papada 3: lengua al paladar',d:'Presiona la lengua contra el paladar 10 s mientras mantienes la boca cerrada. x 10.'},
  {n:'Estiramientos de la mañana',d:'Cuello en círculos, hombros atrás, brazos arriba, inclinaciones laterales, tocar rodillas. 5 min.'},
  {n:'¿Y la cuerda?',d:'Saltar cuerda tiene alto impacto en rodillas. La dejamos para el mes 4, cuando tu cuerpo ya tenga fuerza y hayas bajado peso. Antes probamos saltitos suaves sin cuerda.'}
];

var MENU = {
  idea:'Plato del método: mitad verduras, un cuarto proteína, un cuarto carbohidrato. Agua, café sin azúcar o té.',
  desayunos:['Huevos revueltos con tomate y cebolla + 1 tortilla o pan integral + fruta','Avena cocida con canela y banano (sin azúcar)','Yogur natural con fruta picada y un puñito de maní','Gallo pinto (porción de 1 taza) + huevo + aguacate','Tostada integral con queso blanco y tomate + papaya'],
  almuerzos:['Pollo a la plancha + arroz (½ taza) + ensalada grande','Carne en salsa de tomate + frijoles + vegetales salteados','Pescado al horno con limón + puré de papa pequeño + ensalada','Picadillo de chayote o papa con carne molida + tortilla','Sopa de pollo con verduras (más verdura que papa)'],
  cenas:['Omelette de espinaca y queso + ensalada','Tortilla con pollo desmechado y repollo (tipo taco)','Atún con limón, tomate, pepino y aguacate','Sopa de verduras + huevo duro','Pollo con vegetales al sartén'],
  meriendas:['Fruta','Maní o almendras (un puñito)','Yogur natural','Zanahoria y pepino con limón','Huevo duro']
};

var RECETAS = [
  {n:'Pollo desmechado de la semana',t:'Base del meal prep',ing:'1 kg pechuga, cebolla, chile dulce, ajo, tomate, culantro, sal',p:'Cocina el pollo con cebolla y ajo 25 min. Desmecha. Sofríe tomate, chile y cebolla, agrega el pollo y culantro. Dura 4 días en refri. Sirve en tacos, con arroz o en ensalada.'},
  {n:'Picadillo de chayote',t:'Barato y ligero',ing:'3 chayotes, 300 g carne molida, cebolla, ajo, chile dulce, culantro',p:'Dora la carne con cebolla y ajo, agrega chayote en cubitos y chile, tapa 15 min. Culantro al final.'},
  {n:'Bowl de atún',t:'Cena en 5 minutos',ing:'1 lata de atún en agua, tomate, pepino, aguacate, limón',p:'Pica todo, mezcla con limón, sal y pimienta. Come sola o con 1 tortilla.'},
  {n:'Omelette de espinaca',t:'Desayuno o cena',ing:'2 huevos, espinaca, cebolla, queso blanco',p:'Saltea espinaca y cebolla, agrega huevos batidos, queso y dobla.'},
  {n:'Sopa de verduras rendidora',t:'Para 4 días',ing:'Zanahoria, ayote, chayote, repollo, apio, 1 papa, consomé bajo en sal o hueso de pollo',p:'Hierve todo 30 min. Guarda en porciones. Agrégale huevo o pollo al servir.'},
  {n:'Avena overnight',t:'Desayuno listo',ing:'½ taza avena, ½ taza leche, ½ taza yogur, canela, fruta',p:'Mezcla en un frasco la noche anterior. En la mañana agrega fruta.'},
  {n:'Pollo al horno con limón',t:'Domingo especial',ing:'Muslos sin piel, limón, ajo, orégano, vegetales',p:'Marina 30 min. Hornea 40 min a 200°C con vegetales alrededor.'},
  {n:'Ensalada base de la semana',t:'Meal prep',ing:'Repollo, lechuga, zanahoria rallada, pepino, tomate (aparte)',p:'Lava y corta todo, guarda en recipiente con papel toalla. Dura 5 días. El tomate córtalo el día.'}
];

var COMPRAS = ['Huevos (30)','Pechuga de pollo 1-1.5 kg','Carne molida 500 g','Atún en agua (3 latas)','Queso blanco','Yogur natural','Leche','Avena','Frijoles','Arroz','Tortillas o pan integral','Papa (pocas)','Chayote','Zanahoria','Repollo','Lechuga o espinaca','Tomate','Pepino','Cebolla, ajo, chile dulce, culantro','Limones','Banano','Papaya o piña','Manzanas','Aguacate','Maní natural','Café / té'];

var PAREJA = {
  casa:['Noche de cine con palomitas caseras y cobija','Cocinar juntos una receta nueva','Cena con velas en la mesa (sin celulares)','Noche de juegos de mesa o cartas','Pintar juntos (cada uno pinta al otro 😄)','Armar un rompecabezas juntos','Karaoke en casa con YouTube','Picnic en la sala o en el balcón','Preguntas para conocerse más (36 preguntas)','Escribirse una carta y leerla en voz alta','Ver fotos viejas y contar recuerdos','Masajes de pies con música relajante','Orar juntos y escribir metas de pareja','Bailar en la cocina su canción favorita'],
  fuera:['Caminata al atardecer por el barrio','Conocer una cafetería nueva cerca','Ir a un parque con un termo de café','Ir juntos a la feria del agricultor','Helado o batido en un lugar nuevo','Visitar un museo o galería gratuita','Ver un amanecer juntos','Paseo en bus a un centro o pueblo cercano'],
  intermedio:['Cena en un restaurante especial (Uber corto)','Cine en sala','Clase de cocina o de baile para parejas','Concierto o evento de la iglesia','Pasar un día en un hotel o termal cercano','Tour de un día en bus a la playa o montaña']
};

var HOBBIES = [
  {n:'Pintar',i:'🎨',ideas:['Acuarela: 15 min de pintura libre','Pinta una taza de café de alguna cafetería que visitaste','Reto de 30 días: un dibujo pequeño diario','Tutoriales de pintura para principiantes en YouTube']},
  {n:'Rompecabezas',i:'🧩',ideas:['Ten uno "en curso" en una mesa','Empieza por los bordes, 20 min por noche','Hazlo con tu esposo los miércoles']},
  {n:'Lectura',i:'📚',ideas:['Psicología y crecimiento personal: 20 min, 3 veces por semana','Ideas: "Hábitos atómicos" (James Clear), "Los 5 lenguajes del amor" (Gary Chapman), "Inteligencia emocional" (Daniel Goleman), "El poder del ahora" (Eckhart Tolle)','Anota una frase que te guste de cada capítulo']},
  {n:'Crucigramas y sudoku',i:'🔢',ideas:['Uno en vez de redes sociales antes de dormir','Mantienen la mente activa']},
  {n:'Cafeterías nuevas',i:'☕',ideas:['Una al mes, de recompensa','Lleva libro o cuaderno de dibujo','Pide algo sin azúcar o compártelo']},
  {n:'Canto',i:'🎤',ideas:['15 min, 2 veces por semana','Busca en YouTube: "clases de canto para principiantes", "respiración diafragmática", "calentamiento vocal"','Grábate una vez al mes para ver tu avance']}
];

var FINANZAS = ['Anotar lo que gasté esta semana','Comparar con el presupuesto','Revisar pagos que vienen (servicios, tarjetas, préstamos)','Separar el ahorro primero en la quincena','Definir el monto para comida de la semana','Definir el monto para salidas y transporte (Uber/bus)','Ver si este mes toca visita a familia y apartar el dinero','Una meta de ahorro a la vista: ¿cuánto llevo?'];

var HOGAR = {
  semanal:['Lavar y tender ropa','Barrer y trapear','Limpiar baño','Limpiar cocina y refri por encima','Cambiar sábanas','Sacar basura y reciclaje','Ordenar 10 minutos el cuarto'],
  diario:['Hacer la cama','Lavar los platos de la cena','5 minutos de orden antes de dormir'],
  profunda:['Closets y ropa que ya no uso','Refri y despensa por dentro','Ventanas y cortinas','Debajo de los muebles','Colchón y almohadas','Paredes, puertas y apagadores','Organizar papeles y documentos']
};

var AREAS = [
  ['Cuidado personal y salud física','Ejercicio progresivo, comida, sueño de 7 h, rutina de noche, chequeo médico de glucosa y presión.'],
  ['Bienestar emocional y salud mental','Gratitud diaria, lectura de crecimiento personal, respiración ante el estrés, recompensas.'],
  ['Pareja y vida amorosa','Desayuno mar y vie, noche de miércoles, tiempo el fin de semana, banco de ideas.'],
  ['Familia','Visita a familia en el fin de semana de quincena, una vez al mes.'],
  ['Vida social y amistades','Amigos en la visita mensual, cafeterías nuevas, comunidad de la iglesia.'],
  ['Trabajo y desarrollo profesional','Turnos claros, rutas con hora de cierre a las 7 pm, pausas activas.'],
  ['Educación y crecimiento intelectual','Terminar el periodo el 18 dic, Open English 3 h por semana, retomo en mayo.'],
  ['Recreación y hobbies','Pintar, rompecabezas, canto, sudoku y cafeterías desde el 19 dic.'],
  ['Finanzas','Presupuesto cada domingo, ahorro primero en quincena (15 y 30).'],
  ['Espiritualidad y propósito','Devocional, gratitud, culto los domingos libres.'],
  ['Hogar y entorno','Limpieza y ropa los sábados, limpieza profunda cada 3 meses.'],
  ['Desarrollo personal e identidad','Metas del mes, disciplina con pequeños pasos, diario de logros.']
];
