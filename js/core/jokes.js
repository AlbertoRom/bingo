/**
 * Chascarrillos que canta la voz después de cada número.
 * Cada bola tiene cinco. En cada partida se sortea qué bolas llevan uno y cuál les toca.
 */

import { JOKES_PER_GAME, TOTAL_BALLS } from '../config.js';
import { randomInt } from './utils.js';

const JOKES = {
  1: ['Vaya desayuno', 'El primero de la clase', 'Más solo que la una', 'Por algo se empieza', 'Como este no hay ninguno'],
  2: ['Cuidado con esa tos', 'Mejor en compañía', 'Hola y adiós', 'La parejita', 'Uno para cada uno'],
  3: ['Del derecho y del revés', 'A la tercera va la vencida', 'Los Reyes Magos', 'Otra vez, otra vez', 'Un trío muy cortés'],
  4: ['Hoy hay función de teatro', 'Las patas del gato', 'Siéntate un rato', 'Las esquinas del cuarto', 'Se me rompió el plato'],
  5: ['Choca esos cinco', 'Pega un buen brinco', 'Los dedos de la mano', 'Tacha con ahínco', 'Aprobado por los pelos'],
  6: ['¿Ya lo tenéis?', 'A mí no me miréis', 'Media docena de huevos', 'No os despistéis', 'Avisad cuando lo tachéis'],
  7: ['Vaya juguete', 'El de la buena suerte', 'Las vidas del gato', 'Me subo al taburete', 'Un día de cada semana'],
  8: ['Me como un bizcocho', 'Hoy me quedo y no trasnocho', 'Quien lo tenga, que invite a un bizcocho', 'Mentiroso como Pinocho', 'Con este frío me quedo pocho'],
  9: ['Abre el paraguas, que llueve', 'El que canta no se mueve', 'Los meses de espera', 'A ver quién se atreve', 'Que la suerte nos lleve'],
  10: ['Que me toque otra vez', 'Matrícula de honor', 'Todos los dedos de los pies', 'Sobresaliente, y sin estudiar', 'Contadlo hasta el revés'],

  11: ['¿Lo tiene alguno?', 'Un equipo de fútbol', 'Las dos velas del pastel', 'Dos palillos muy finos', 'Uno detrás de otro uno'],
  12: ['Las uvas, de una en una', 'Canta con buena voz', 'Una docena de churros', 'Los meses del calendario', 'Medianoche en punto'],
  13: ['Cruza los dedos esta vez', 'Ni te cases ni te embarques', 'Aquí no somos supersticiosos', 'Quien lo tenga, que toque madera', 'Martes trece, otra vez'],
  14: ['¿Quién ha perdido un zapato?', 'Dos semanas de vacaciones', 'Hoy ceno en un rato', 'El día de los enamorados', 'Que alguien ponga otro plato'],
  15: ['La niña bonita', 'Quince días y vuelvo', 'La quinceañera de la fiesta', 'Un cuarto de hora de descanso', 'La más guapa del bombo'],
  16: ['Tacha y no os paréis', 'Los dulces dieciséis', 'Cuatro por cuatro, si no lo sabéis', 'Esperad a que lo encontréis', 'Callados, que ya lo veis'],
  17: ['Que suene el clarinete', 'Mañana ya puede votar', 'Aún le falta un añito', 'Que alguien me lo sujete', 'Se ha perdido el otro calcetín'],
  18: ['Mayor de edad, y no trasnocho', 'Ya se saca el carné', 'Que enseñe el DNI', 'Los hoyos del campo de golf', 'Hoy pago yo el bizcocho'],
  19: ['A ver quién se levanta y se mueve', 'Casi en la veintena', 'Coge impulso, que se mueve', 'El último antes de la decena', 'Con abrigo, por si llueve'],
  20: ['Se me vuela el sombrero', 'No es nada, decía el tango', 'Las dos decenas enteras', 'Un pato y un cero', 'Quien lo tenga, que tache el primero'],

  21: ['Directo desde Neptuno', 'Empieza el invierno', 'El siglo en el que estamos', 'Quien lo tenga, que no presuma', 'La primavera llega en marzo'],
  22: ['Los dos patitos', 'La lotería de Navidad', 'Dos cisnes en el estanque', 'Mamá pata y su patito', 'Gemelos y con corbata'],
  23: ['Quien lo tenga, que hable inglés', 'La camiseta del baloncesto', 'El día del libro y la rosa', 'Resaca de lotería', 'San Jorge y el dragón, otra vez'],
  24: ['En Nochebuena, doble plato', 'Un día entero, hora por hora', 'Que alguien saque el turrón', 'La cena es para rato', 'Hoy se canta el villancico'],
  25: ['Feliz Navidad', 'Un cuarto de cien', 'Los regalos bajo el árbol', 'Las bodas de plata', 'La sopa de galets en la mesa'],
  26: ['San Esteban, canelones', 'Las sobras del día anterior', 'Aflojaos el cinturón, si podéis', 'Media baraja francesa', 'Dejad sitio, que aún coméis'],
  27: ['Saca el billete', 'Quien lo tenga, que se siente', 'La pandereta y el clarinete', 'Tres veces nueve, si no me engaño', 'Que nadie esconda el juguete'],
  28: ['Inocente, inocente', 'Hoy no te creas nada', 'El muñeco de papel en la espalda', 'Febrero se queda corto', 'Una broma y un bizcocho'],
  29: ['Solo si el año es bisiesto', 'El día que falta en febrero', 'Quien lo tenga, que lo celebre', 'Un año más y cambia de década', 'Un día de más que febrero nos debe'],
  30: ['Saluda al panadero', 'Días trae noviembre', 'La crisis de los treinta', 'El mes está casi entero', 'Ya no cuela el carné joven'],

  31: ['Que cante el tuno', 'Nochevieja y las campanadas', 'El último del mes', 'Preparad las uvas', 'Propósito de año nuevo'],
  32: ['Que viene el lobo feroz', 'Todos los dientes de la boca', 'Las piezas del ajedrez', 'A repartir entre los dos', 'Con las muelas del juicio'],
  33: ['Diga treinta y tres, y respire hondo', 'El número del médico', 'Dos treses que hablan francés', 'Saque la lengua, por favor', 'La edad de Cristo'],
  34: ['Se ha escapado el gato', 'El número de la suerte de mi tía', 'Este se ha hecho esperar un rato', 'Dentro del otro zapato', 'Pasaba por aquí un pato'],
  35: ['Las horas de la jornada soñada', 'A mitad de todo y con ganas', 'Que alguien pegue un respingo', 'Media vida, según se mire', 'Siete veces cinco'],
  36: ['¿A qué esperáis, que no lo veis?', 'Tres docenas de rosas', 'Seis por seis, si os acordáis', 'Sin fiebre, ya lo veis', 'La temperatura ideal, ya veréis'],
  37: ['Corre como un cohete', 'Unas décimas de fiebre', 'Ponle el termómetro al abuelo', 'Que alguien llame al cadete', 'Con un ramillete'],
  38: ['Hoy me siento algo pocho', 'Un pie muy bien plantado', 'La talla que me gustaría', 'A la cama con treinta y ocho', 'Con fiebre no hay bizcocho'],
  39: ['Qué frío, parece que nieve', 'Los escalones del cine', 'Aún se siente joven, ojo', 'El año que viene, crisis', 'Se quita años quien se atreve'],
  40: ['Que alguien llame al cartero', 'Los ladrones de Alí Babá', 'La crisis del compañero', 'Hasta el cuarenta de mayo no te quites el sayo', 'Los nuevos treinta'],

  41: ['Qué momento tan oportuno', 'Uno más que los ladrones', 'Abrígate, que refresca', 'Mi número de zapato', 'Calcetín solo hay uno'],
  42: ['Nos comemos un arroz', 'Los kilómetros de la maratón', 'La respuesta a todo', 'Llego a la meta sin voz', 'Un poco más y me da la tos'],
  43: ['Ni lo sueñes, que no es', 'El pie de mi cuñado', 'Zapatos que aprietan los pies', 'A este no lo esperaba nadie', 'Con este no contabas, ya ves'],
  44: ['Dos sillas para sentarse un rato', 'Pares por partida doble', 'Los gemelos del segundo', 'Dos gatos en un tejado', 'Cuatro y cuatro, menudo trato'],
  45: ['Descanso, y al vestuario', 'Media parte, que salga el bocadillo', 'El árbitro mira el reloj', 'Tres cuartos de hora de siesta', 'La mitad de las bolas del bombo'],
  46: ['A ver si os movéis', 'El que se duerma, no gana', 'El primero de la segunda mitad', 'Empieza el segundo tiempo, ya sabéis', 'Con calma, que lo encontraréis'],
  47: ['¿Dónde está el cacahuete?', 'Este nunca sale cuando lo pides', 'Con el gorro y el chupete', 'Quien lo tenga, que levante la ceja', 'Lo he dejado en el casete'],
  48: ['Quien lo tenga, un beso a su suegra', 'Dos días enteros sin dormir', 'Cuatro docenas de croquetas', 'Lo tengo escrito en el tocho', 'Un fin de semana completo'],
  49: ['Un turrón, aunque sea breve', 'Las casillas de siete por siete', 'La última antes del medio siglo', 'Quien se queda, no se mueve', 'Lo celebro el año que viene'],
  50: ['Medio siglo entero', 'Las bodas de oro', 'La mitad del dinero', 'Medio camino hasta cien', 'Un billete en el monedero'],

  51: ['Después del turrón, ayuno', 'Una más que el medio siglo', 'Recién salido del bombo', 'Más vale tarde que nunca', 'Otra ronda y ninguno'],
  52: ['Dile a la suerte adiós', 'Las semanas del año', 'Las cartas de la baraja francesa', 'Un lunes detrás de otro', 'Otro año que se nos va, y van dos'],
  53: ['Cómo me duelen los pies', 'La semana que sobra', 'Este no lo esperaba el inglés', 'Quien lo tenga, que baile después', 'Este vino andando desde Jerez'],
  54: ['Esto va para rato', 'La baraja con sus comodines', 'Voy a por café, y vuelvo en un rato', 'No arrastres los pies, ni el zapato', 'Que alguien despierte al abuelo'],
  55: ['El que no salte, no canta', 'Dos cincos que chocan la mano', 'Capicúa y bien peinado', 'Los cinco lobitos y sus primos', 'Pareja de aprobados'],
  56: ['Luego no os quejéis', 'Siete por ocho, la más difícil', 'La tabla que nadie se sabe', 'Repasad, que no os la sabéis', 'Con chuleta no aprobaréis'],
  57: ['Que alguien traiga un filete', 'Mi tío dice que tiene menos', 'Quien lo tacha, promete', 'Con patatas y en un banquete', 'Se le notan las canas al jinete'],
  58: ['Pásame el mocho', 'Mejor friega quien pierda', 'Faltan dos minutos para la hora', 'Quien pierda, recoge la mesa', 'Un café y otro bizcocho'],
  59: ['Un minuto más y en punto', 'Los segundos corren', 'El último minuto del partido', 'Casi una hora, y se hace breve', 'Corre, que se va el tren y llueve'],
  60: ['Aquí huele a puchero', 'Una hora de reloj', 'Un minuto, ni más ni menos', 'Los sesenta, y con salero', 'En la hora justa, caballero'],

  61: ['No se me escapa ninguno', 'Mi abuela lo pide siempre', 'Quien lo tenga, que invite al desayuno', 'Como una rosa, y sin café', 'Un segundo de regalo'],
  62: ['Tacha, tacha, veloz', 'Este se ha escondido en el fondo', 'Lo repito solo una vez', 'Que alguien suba la voz', 'La paella, con mucho arroz'],
  63: ['Se nos pasa el mes', 'Nueve por siete, en un momento', 'Se acerca el retiro, ya ves', 'Paciencia, que ya os toca después', 'Esto se anima, por lo que ves'],
  64: ['El que repite plato', 'Las casillas del ajedrez', 'Jaque mate, y para rato', 'Ocho por ocho, ese es el trato', 'La reina se ha comido al caballo'],
  65: ['Hora de la jubilación', 'Al Imserso con la maleta', 'A ver las obras, con las manos atrás', 'Quien lo tenga, a jugar a la petanca', 'Benidorm me espera'],
  66: ['La ruta, si la conocéis', 'En moto por el desierto', 'Dos seises bien puestos', 'Carretera y manta, no tardéis', 'Capicúa, por si no lo veis'],
  67: ['Reserva el banquete', 'Todavía no me he jubilado', 'La jubilación se retrasa', 'Trae otra silla y un taburete', 'Este se hace el remolón'],
  68: ['Otro trozo de bizcocho', 'El año que cambió París', 'Un verano de guitarras', 'Las flores en el pelo', 'De merienda, pan y otro bizcocho'],
  69: ['Boca abajo se lee igual', 'El año que llegaron a la Luna', 'Un pequeño paso para el hombre', 'Gira el cartón y lo verás igual', 'Ni del derecho ni del revés cambia'],
  70: ['¿Quién ha visto el salero?', 'Los pantalones de campana', 'Quien lo tenga, que baile el primero', 'La bola de espejos en el techo', 'Siete decenas y un cero'],

  71: ['Otro café en el desayuno', 'Quien lo tenga, que no haga ayuno', 'Este ha venido sin avisar', 'Se lo guardaba el tuno', 'Ya vamos cogiendo carrerilla'],
  72: ['A la una y a las dos', 'Seis docenas, que se dice pronto', 'Tres días sin parar', 'El paquete llega veloz', 'Quien lo tenga, que alce la voz'],
  73: ['Mueve esos pies', 'Quien lo tenga, que aplauda después', 'Este baila mejor que yo', 'Un paso al frente y otro al revés', 'Ya me lo pedía mi primo, el marqués'],
  74: ['Me ha salido muy barato', 'De rebajas en enero', 'Dos por uno, qué buen trato', 'Con ticket regalo, por si acaso', 'Lo cambio por otro zapato'],
  75: ['Tres cuartos y un cafelito', 'Una vida entera de baile', 'Tres cuartas partes del camino', 'Quien lo tenga, que saque pecho', 'Este ya no corre, pasea'],
  76: ['¿Y vosotros qué tenéis?', 'El que se rinda, que lo diga', 'No vale copiar del vecino', 'Mirad bien, que lo tenéis', 'Más suerte la próxima, ya veréis'],
  77: ['Dos bastones de paseo', 'Las dos hachas del leñador', 'Doble de suerte', 'Capicúa y con flequillo', 'Dos banderas al viento'],
  78: ['Vale por un bizcocho', 'Los discos de mi padre', 'Dale la vuelta al vinilo', 'Quien lo tenga, que ponga música', 'La aguja salta otra vez'],
  79: ['A punto de cambiar de decena', 'Del sitio nadie se mueve', 'Uno menos que la abuela', 'La partida se pone seria', 'Bufanda, por si nieva'],
  80: ['Esto suena a bolero', 'La vuelta al mundo en ochenta días', 'Hombreras y laca en el pelo', 'La década del casete', 'La abuela sopla con esmero'],

  81: ['Nueve por nueve, y no me pillas', 'Quien lo tenga, que se coma otro polvorón', 'Un sudoku bien completo', 'Llega más tarde que el tuno', 'Por fin, qué oportuno'],
  82: ['Si lo tienes, somos dos', 'Naranjito y su mundial', 'Un balón para los dos', 'Quien lo tenga, que pida perdón', 'Un aplauso, y luego otros dos'],
  83: ['No mires el cartón del revés', 'Quien lo tenga, que no se calle', 'Este se ha dormido en el bombo', 'Despacito y con buenos pies', 'Ya queda menos, ya lo ves'],
  84: ['Anda como un pato', 'Siete docenas, y me quedo corto', 'El Gran Hermano te vigila', 'Cuidado, que mira el gato', 'Descansa en el sofá un rato'],
  85: ['Cinco minutos más, mamá', 'Regreso al futuro', 'Quien no lo tenga, que respire', 'La música de mis padres', 'Apaga ya el despertador'],
  86: ['Si os portáis bien, ganaréis', 'Quien lo tenga, que haga la ola', 'Aún hay tiempo, no lloréis', 'Recoged la mesa, que os veo venir', 'El premio, si lo merecéis'],
  87: ['¿Quién tiene el chupete?', 'Este no lo pedía ni su madre', 'Quien lo tenga, que se apriete el cinturón', 'De propina, un sorbete', 'Agárrate, que esto promete'],
  88: ['Dos muñecos de nieve', 'Las teclas del piano', 'Capicúa y de cuerpo entero', 'Dos rosquillas, una encima de otra', 'Ocho y ocho, doble de bizcocho'],
  89: ['El abuelo ya se mueve', 'El penúltimo de la fila', 'Ya casi no cabe en el panel', 'Solo le gana el abuelo', 'Quien lo tenga, que se lo lleve'],
  90: ['El abuelo', 'El último de la fila', 'Aquí se acaba el panel', 'Que alguien apague la luz al salir', 'El más viejo, y el más sincero'],
};

export const JOKES_PER_NUMBER = 5;

export const getJoke = (number, option) => JOKES[number]?.[option];

/** Sortea los chascarrillos de una partida: { número: opción }. */
export function pickJokes() {
  const numbers = Array.from({ length: TOTAL_BALLS }, (_, i) => i + 1);
  const chosen = Array.from({ length: JOKES_PER_GAME }, () => numbers.splice(randomInt(numbers.length), 1)[0]);
  return Object.fromEntries(chosen.map((number) => [number, randomInt(JOKES_PER_NUMBER)]));
}

/** Comprueba que un sorteo guardado sirve para esta versión. */
export function isValidPick(pick) {
  if (!pick || typeof pick !== 'object' || Array.isArray(pick)) return false;
  const entries = Object.entries(pick);
  return entries.length === JOKES_PER_GAME
    && entries.every(([number, option]) => typeof getJoke(number, option) === 'string');
}
