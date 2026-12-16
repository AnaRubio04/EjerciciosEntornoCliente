// ======================================
// 1. RECUPERAR ELEMENTOS DEL HTML
// ======================================

let formulario = document.getElementById("formulario");

let inputFilas = document.getElementById("filas");
let inputColumnas = document.getElementById("columnas");

let tablero = document.getElementById("tablero");

let puntosHTML = document.getElementById("puntos");
let mensaje = document.getElementById("mensaje");

let botonReiniciar = document.getElementById("reiniciar");

// ======================================
// 2. VARIABLES DEL JUEGO
// ======================================

// Tamaño del tablero
let filas = 10;
let columnas = 12;

// Array que contiene las posiciones de la serpiente
let serpiente = [];

// Posición de la manzana
let manzana = { x: 0, y: 0 };

// Dirección de movimiento
let direccion = { x: 1, y: 0 };
let direccionSiguiente = { x: 1, y: 0 };

// Puntuación
let puntos = 0;

// Temporizador del movimiento
let intervalo;

// Control del juego
let jugando = false;

// Indica si ya hemos cambiado de dirección en este movimiento
let cambioDireccion = false;

// Indica si la cabeza debe reproducir la animación de comer
let animarComida = false;

// ======================================
// 3. EVENTO DEL FORMULARIO
// ======================================

formulario.addEventListener("submit", function (evento) {
  // Evitamos que se recargue la página
  evento.preventDefault();

  // Recogemos los valores del formulario
  filas = Number(inputFilas.value);
  columnas = Number(inputColumnas.value);

  // Comprobamos los valores
  if (filas < 8 || filas > 20 || columnas < 8 || columnas > 20) {
    mensaje.textContent = "Introduce valores entre 8 y 20.";
    return;
  }

  // Empezamos una partida nueva
  iniciarJuego();
});

// ======================================
// 4. BOTÓN DE REINICIAR
// ======================================

botonReiniciar.addEventListener("click", iniciarJuego);

// ======================================
// 5. DETECTAR LAS FLECHAS DEL TECLADO
// ======================================

document.addEventListener("keydown", function (evento) {
  let tecla = evento.key;

  // Evitamos que las flechas muevan la página
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(tecla)) {
    evento.preventDefault();
  }

  // Si la partida ha terminado, no hacemos nada
  if (!jugando) {
    return;
  }

  // Evitamos hacer dos giros antes del siguiente movimiento
  if (cambioDireccion) {
    return;
  }

  // Movimiento hacia arriba
  if (tecla === "ArrowUp" && direccion.y !== 1) {
    direccionSiguiente = { x: 0, y: -1 };
    cambioDireccion = true;
  }

  // Movimiento hacia abajo
  else if (tecla === "ArrowDown" && direccion.y !== -1) {
    direccionSiguiente = { x: 0, y: 1 };
    cambioDireccion = true;
  }

  // Movimiento hacia la izquierda
  else if (tecla === "ArrowLeft" && direccion.x !== 1) {
    direccionSiguiente = { x: -1, y: 0 };
    cambioDireccion = true;
  }

  // Movimiento hacia la derecha
  else if (tecla === "ArrowRight" && direccion.x !== -1) {
    direccionSiguiente = { x: 1, y: 0 };
    cambioDireccion = true;
  }
});

// ======================================
// 6. INICIAR EL JUEGO
// ======================================

function iniciarJuego() {
  // Detenemos el intervalo anterior
  clearInterval(intervalo);

  // Reiniciamos la puntuación
  puntos = 0;
  puntosHTML.textContent = puntos;

  // Calculamos el centro del tablero
  let centroX = Math.floor(columnas / 2);
  let centroY = Math.floor(filas / 2);

  // Creamos la serpiente con tres segmentos
  serpiente = [
    { x: centroX, y: centroY },

    { x: centroX - 1, y: centroY },

    { x: centroX - 2, y: centroY },
  ];

  // Empieza moviéndose hacia la derecha
  direccion = { x: 1, y: 0 };
  direccionSiguiente = { x: 1, y: 0 };

  cambioDireccion = false;
  animarComida = false;

  jugando = true;

  botonReiniciar.disabled = false;

  mensaje.textContent = "¡Utiliza las flechas para moverte!";

  // Creamos la primera manzana
  colocarManzana();

  // Dibujamos el tablero
  dibujarTablero();

  // Movemos la serpiente cada 250 milisegundos
  intervalo = setInterval(moverSerpiente, 250);
}

// ======================================
// 7. COLOCAR UNA MANZANA ALEATORIA
// ======================================

function colocarManzana() {
  // Array para guardar las casillas libres
  let casillasLibres = [];

  // Recorremos todas las filas
  for (let y = 0; y < filas; y++) {
    // Recorremos todas las columnas
    for (let x = 0; x < columnas; x++) {
      // Comprobamos si la serpiente ocupa esta casilla
      let ocupada = serpiente.some(function (segmento) {
        return segmento.x === x && segmento.y === y;
      });

      // Si no está ocupada, la guardamos
      if (!ocupada) {
        casillasLibres.push({ x: x, y: y });
      }
    }
  }

  // Elegimos una posición aleatoria
  let aleatorio = Math.floor(Math.random() * casillasLibres.length);

  // Guardamos la posición de la manzana
  manzana = casillasLibres[aleatorio];
}

// ======================================
// 8. MOVER LA SERPIENTE
// ======================================

function moverSerpiente() {
  // Aplicamos la dirección elegida
  direccion = { ...direccionSiguiente };

  cambioDireccion = false;

  // Recuperamos la cabeza actual
  let cabezaActual = serpiente[0];

  // Calculamos la nueva posición de la cabeza
  let nuevaCabeza = {
    x: cabezaActual.x + direccion.x,

    y: cabezaActual.y + direccion.y,
  };

  // ----------------------------------
  // COMPROBAR SI CHOCA CON LA PARED
  // ----------------------------------

  if (
    nuevaCabeza.x < 0 ||
    nuevaCabeza.x >= columnas ||
    nuevaCabeza.y < 0 ||
    nuevaCabeza.y >= filas
  ) {
    terminarJuego("¡Has chocado contra la pared!");

    return;
  }

  // ----------------------------------
  // COMPROBAR SI HA COMIDO LA MANZANA
  // ----------------------------------

  let haComido = nuevaCabeza.x === manzana.x && nuevaCabeza.y === manzana.y;

  // Si no ha comido, eliminamos la cola
  if (!haComido) {
    serpiente.pop();
  }

  // ----------------------------------
  // COMPROBAR SI CHOCA CON SU CUERPO
  // ----------------------------------

  let chocaConCuerpo = serpiente.some(function (segmento) {
    return segmento.x === nuevaCabeza.x && segmento.y === nuevaCabeza.y;
  });

  if (chocaConCuerpo) {
    terminarJuego("¡Has chocado contigo mismo!");

    return;
  }

  // ----------------------------------
  // AÑADIR LA NUEVA CABEZA
  // ----------------------------------

  serpiente.unshift(nuevaCabeza);

  // ----------------------------------
  // SI HA COMIDO, SUMAMOS UN PUNTO
  // ----------------------------------

  if (haComido) {
    // Sumamos un punto
    puntos++;

    // Actualizamos el marcador
    puntosHTML.textContent = puntos;

    // Activamos la animación de comer
    animarComida = true;

    // Activamos también la animación del marcador
    puntosHTML.classList.remove("sumar");

    // Forzamos que el navegador reinicie la animación
    void puntosHTML.offsetWidth;

    puntosHTML.classList.add("sumar");

    // Quitamos la clase después de la animación
    setTimeout(function () {
      puntosHTML.classList.remove("sumar");
    }, 300);

    // Colocamos una manzana nueva
    colocarManzana();
  }

  // Volvemos a dibujar el tablero
  dibujarTablero();

  // La animación solo se aplica a este movimiento
  animarComida = false;
}

// ======================================
// 9. DIBUJAR EL TABLERO
// ======================================

function dibujarTablero() {
  // Eliminamos las casillas anteriores
  tablero.innerHTML = "";

  // Indicamos cuántas columnas tendrá
  tablero.style.gridTemplateColumns = `repeat(${columnas}, 30px)`;

  // Recorremos todas las filas
  for (let y = 0; y < filas; y++) {
    // Recorremos todas las columnas
    for (let x = 0; x < columnas; x++) {
      // Creamos una casilla
      let casilla = document.createElement("div");

      casilla.classList.add("casilla");

      // Comprobamos si es la cabeza
      if (serpiente[0].x === x && serpiente[0].y === y) {
        casilla.classList.add("cabeza");

        // Si ha comido, añadimos la animación
        if (animarComida) {
          casilla.classList.add("comiendo");
        }
      } else {
        // Comprobamos si pertenece al cuerpo
        let esCuerpo = serpiente.some(function (segmento) {
          return segmento.x === x && segmento.y === y;
        });

        if (esCuerpo) {
          casilla.classList.add("serpiente");
        }
      }

      // Comprobamos si aquí está la manzana
      if (manzana.x === x && manzana.y === y) {
        casilla.classList.add("manzana");
      }

      // Añadimos la casilla al tablero
      tablero.appendChild(casilla);
    }
  }
}

// ======================================
// 10. TERMINAR EL JUEGO
// ======================================

function terminarJuego(texto) {
  jugando = false;

  // Detenemos el movimiento
  clearInterval(intervalo);

  // Mostramos el mensaje y los puntos
  mensaje.textContent = texto + " Puntuación final: " + puntos;
}
