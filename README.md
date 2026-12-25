# Bingo en directo

Bingo de 90 bolas con generador de cartones en PDF. HTML, CSS y JavaScript, sin framework ni compilación.

## Ponerlo en marcha

Los módulos de JavaScript necesitan un servidor, así que no funciona abriendo `index.html` con doble clic.

```bash
npm start   # sirve la carpeta con "serve"
npm test    # comprueba el generador de cartones (Node 20 o superior)
```

También vale la extensión Live Server de VS Code o subir la carpeta a cualquier hosting estático.

## Estructura

```
bingo-web/
├── index.html            Página
├── css/
│   ├── base.css          Variables, tema y etiquetas
│   ├── layout.css        Cabecera, pestañas y contenedor
│   ├── components.css    Botones, campos, cartón y diálogos
│   ├── partida.css       Sección Partida
│   ├── cartones.css      Sección Cartones
│   ├── enviar.css        Diálogo para mandar cartones
│   └── jugador.css       Cartón en el móvil
├── js/
│   ├── main.js           Punto de entrada
│   ├── config.js         Constantes
│   ├── core/             Lógica
│   │   ├── state.js      Estado y suscripciones
│   │   ├── game.js       Acciones de la partida
│   │   ├── cards.js      Generador de cartones
│   │   ├── jokes.js      Chascarrillos de cada bola
│   │   ├── card-link.js  Dirección de cada cartón
│   │   ├── storage.js    Guardado en el navegador
│   │   └── utils.js      Utilidades
│   ├── services/         Voz, PDF, QR, descargas y partida compartida
│   └── views/            Lo que se ve en cada sección y el router
└── tests/                Pruebas
```

## Cómo fluye

1. Un botón llama a una acción de `game.js`.
2. La acción cambia el estado con `update()`.
3. `state.js` lo guarda y avisa a las vistas, que se vuelven a pintar.

La partida compartida entre dispositivos (`services/sync.js`) usa la base de datos de Claude. En otro hosting no se activa y el resto funciona igual. Para tenerla allí, basta con cambiar ese archivo.

## Cartones en el móvil

Cada cartón tiene su dirección: `#carton-SEMILLA-POSICIÓN`. Al abrirla se genera el mismo cartón, sin base de datos, y lo tachado se guarda en ese móvil. No hay marcas ni avisos automáticos.

Los enlaces usan la dirección en la que esté publicada la web, así que en local solo se abren en tu ordenador. Dentro de Claude usan `CLAUDE_URL`, en `js/config.js`.

jsPDF, qrcode-generator y la tipografía Rubik se cargan de internet.
