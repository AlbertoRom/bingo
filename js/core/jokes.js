/**
 * Chascarrillos que canta la voz después de cada número.
 * Hay uno para cada bola, pero en cada partida solo suenan los de unas cuantas.
 */

import { JOKES_PER_GAME, TOTAL_BALLS } from '../config.js';
import { randomInt } from './utils.js';

/** En orden, del 1 al 90. */
const JOKES = [
  // 1 - 10
  'Vaya desayuno', 'Cuidado con esa tos', 'Del derecho y del revés', 'Hoy hay función de teatro',
  'Choca esos cinco', '¿Ya lo tenéis?', 'Vaya juguete', 'Me como un bizcocho',
  'Abre el paraguas, que llueve', 'Que me toque otra vez',
  // 11 - 20
  '¿Lo tiene alguno?', 'Canta con buena voz', 'Cruza los dedos esta vez', '¿Quién ha perdido un zapato?',
  'La niña bonita', 'A mí no me miréis', 'Que suene el clarinete', 'Mayor de edad, y no trasnocho',
  'A ver quién se atreve', 'Se me vuela el sombrero',
  // 21 - 30
  'Directo desde Neptuno', 'Los dos patitos, cua, cua', 'Quien lo tenga, que hable inglés',
  'En Nochebuena, doble plato', 'Fum, fum, fum', 'San Esteban, canelones', 'Saca el billete',
  'Inocente, inocente', 'Solo si el año es bisiesto', 'Saluda al panadero',
  // 31 - 40
  'Que cante el tuno', 'Que viene el lobo feroz', 'Diga treinta y tres, y respire hondo',
  'Se ha escapado el gato', 'Tacha con ahínco', '¿A qué esperáis, que no lo veis?',
  'Corre como un cohete', 'Hoy me siento algo pocho', 'Qué frío, parece que nieve',
  'Que alguien llame al cartero',
  // 41 - 50
  'Qué momento tan oportuno', 'Nos comemos un arroz', 'Ni lo sueñes, que no es',
  'Dos sillas para sentarse un rato', 'Descanso, y al vestuario', 'A ver si os movéis',
  '¿Dónde está el cacahuete?', 'Mentiroso como Pinocho', 'Un turrón, aunque sea breve',
  'Medio siglo entero',
  // 51 - 60
  'Después del turrón, ayuno', 'Dile a la suerte adiós', 'Cómo me duelen los pies',
  'Esto va para rato', 'El que no salte, no canta', 'Luego no os quejéis',
  'Que alguien traiga un filete', 'Pásame el mocho', 'Un minuto más y en punto',
  'Aquí huele a puchero',
  // 61 - 70
  'No se me escapa ninguno', 'Tacha, tacha, veloz', 'Se nos pasa el mes', 'El que repite plato',
  'Hora de la jubilación', 'La ruta, si la conocéis', 'Reserva el banquete',
  'Otro trozo de bizcocho', 'Boca abajo se lee igual', '¿Quién ha visto el salero?',
  // 71 - 80
  'Otro café en el desayuno', 'A la una y a las dos', 'Mueve esos pies', 'Me ha salido muy barato',
  'Tres cuartos y un cafelito', '¿Y vosotros qué tenéis?', 'Dos bastones de paseo',
  'Vale por un bizcocho', 'Que la suerte nos lleve', 'Esto suena a bolero',
  // 81 - 90
  'Como este no hay ninguno', 'Si lo tienes, somos dos', 'No mires el cartón del revés',
  'Anda como un pato', 'Cinco minutos más, mamá', 'Si os portáis bien, ganaréis',
  '¿Quién tiene el chupete?', 'Dos muñecos de nieve', 'El abuelo ya se mueve', 'El abuelo',
];

export const getJoke = (number) => JOKES[number - 1];

/** Elige al azar las bolas que llevarán chascarrillo en una partida. */
export function pickJokeNumbers() {
  const numbers = Array.from({ length: TOTAL_BALLS }, (_, i) => i + 1);
  return Array.from({ length: JOKES_PER_GAME }, () => numbers.splice(randomInt(numbers.length), 1)[0]);
}
