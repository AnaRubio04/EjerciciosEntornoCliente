/* =====================================================
   1. RECOGER ELEMENTOS HTML
===================================================== */

// Seleccionamos el formulario.
const formulario = document.getElementById("formulario");

// Seleccionamos los inputs de filas y columnas.
const inputFilas = document.getElementById("filas");
const inputColumnas = document.getElementById("columnas");

// Seleccionamos los elementos de información.
const puntosHTML = document.getElementById("puntos");
const tiempoHTML = document.getElementById("tiempo");

// Seleccionamos el tablero y los mensajes.
const tablero = document.getElementById("tablero");
const mensaje = document.getElementById("mensaje");

// Seleccionamos el botón de reiniciar.
const reiniciar = document.getElementById("reiniciar");

/* =====================================================
   2. VARIABLES DEL JUEGO
===================================================== */

// Dimensiones del tablero.
let filas = 0;
let columnas = 0;

// Objeto: solo tenemos un jugador.
let jugador = {
  x: 0,
  y: 0,
};

// ARRAY DE OBJETOS:
// Guardará las cinco estrellas con sus coordenadas.
let estrellas = [];

// ARRAY:
// Guardará las estrellas que haya recogido el jugador.
let recogidas = [];

// Puntos conseguidos.
let puntos = 0;

// Tiempo de la partida.
let tiempoRestante = 30;

// Identificador del temporizador.
let intervalo;

// Indica si la partida está activa.
let jugando = false;

/* =====================================================
   3. EVENTO DEL FORMULARIO
===================================================== */

// Detectamos cuando se envía el formulario.
formulario.addEventListener("submit", function (evento) {
  // Evitamos que se recargue la página.
  evento.preventDefault();

  // Convertimos los valores de los inputs a números.
  filas = Number(inputFilas.value);
  columnas = Number(inputColumnas.value);

  // Iniciamos la partida.
  iniciarJuego();
});

/* =====================================================
   4. INICIAR JUEGO
===================================================== */

function iniciarJuego() {
  // Detenemos el temporizador anterior.
  clearInterval(intervalo);

  // Reiniciamos los puntos y el tiempo.
  puntos = 0;
  tiempoRestante = 30;

  // Vaciamos los arrays.
  estrellas = [];
  recogidas = [];

  // Colocamos al jugador en la primera casilla.
  jugador = {
    x: 0,
    y: 0,
  };

  // Actualizamos la información del HTML.
  puntosHTML.textContent = puntos;
  tiempoHTML.textContent = tiempoRestante;

  // Limpiamos el mensaje anterior.
  mensaje.textContent = "";

  // Generamos las cinco estrellas.
  generarEstrellas();

  // Dibujamos el tablero.
  crearTablero();

  // Activamos la partida.
  jugando = true;

  // Iniciamos el temporizador.
  iniciarTemporizador();
}

/* =====================================================
   5. GENERAR ESTRELLAS
===================================================== */

function generarEstrellas() {
  // Repetimos cinco veces para crear cinco estrellas.
  for (let i = 0; i < 5; i++) {
    // Creamos un objeto con coordenadas aleatorias.
    let estrella = {
      x: Math.floor(Math.random() * columnas),
      y: Math.floor(Math.random() * filas),
    };

    // Comprobamos que no coincida con el jugador.
    while (estrella.x === jugador.x && estrella.y === jugador.y) {
      // Si coincide, generamos otra posición.
      estrella.x = Math.floor(Math.random() * columnas);
      estrella.y = Math.floor(Math.random() * filas);
    }

    // Añadimos el objeto al array de estrellas.
    estrellas.push(estrella);
  }
}

/* =====================================================
   6. CREAR TABLERO DINÁMICO
===================================================== */

function crearTablero() {
  // Eliminamos las casillas anteriores.
  tablero.innerHTML = "";

  // Indicamos cuántas columnas tendrá el tablero.
  tablero.style.gridTemplateColumns = `repeat(${columnas}, 40px)`;

  // Recorremos todas las filas.
  for (let i = 0; i < filas; i++) {
    // Recorremos todas las columnas.
    for (let j = 0; j < columnas; j++) {
      // Creamos una casilla.
      let casilla = document.createElement("div");

      // Añadimos su clase CSS.
      casilla.classList.add("casilla");

      // Comprobamos si está el jugador.
      if (jugador.x === j && jugador.y === i) {
        casilla.textContent = "🧍";

        casilla.classList.add("jugador");
      }

      // Recorremos el array de estrellas.
      estrellas.forEach(function (estrella) {
        // Comprobamos si una estrella está en esta casilla.
        if (estrella.x === j && estrella.y === i) {
          casilla.textContent = "⭐";

          casilla.classList.add("estrella");
        }
      });

      // Añadimos la casilla al tablero.
      tablero.appendChild(casilla);
    }
  }
}

/* =====================================================
   7. MOVIMIENTO DEL JUGADOR
===================================================== */

// Detectamos las pulsaciones del teclado.
document.addEventListener("keydown", function (evento) {
  // Si la partida no está activa, no hacemos nada.
  if (!jugando) {
    return;
  }

  // Indicamos si el jugador se ha movido.
  let movido = false;

  // DERECHA
  if (evento.key === "ArrowRight" && jugador.x < columnas - 1) {
    jugador.x++;
    movido = true;
  }

  // IZQUIERDA
  if (evento.key === "ArrowLeft" && jugador.x > 0) {
    jugador.x--;
    movido = true;
  }

  // ARRIBA
  if (evento.key === "ArrowUp" && jugador.y > 0) {
    jugador.y--;
    movido = true;
  }

  // ABAJO
  if (evento.key === "ArrowDown" && jugador.y < filas - 1) {
    jugador.y++;
    movido = true;
  }

  // Si no se ha movido, salimos.
  if (!movido) {
    return;
  }

  // Comprobamos si ha recogido una estrella.
  recogerEstrella();

  // Dibujamos de nuevo el tablero.
  crearTablero();
});

/* =====================================================
   8. RECOGER ESTRELLAS
===================================================== */

function recogerEstrella() {
  // Buscamos el índice de una estrella que coincida
  // con la posición actual del jugador.
  let indice = estrellas.findIndex(function (estrella) {
    return estrella.x === jugador.x && estrella.y === jugador.y;
  });

  // Si el índice es distinto de -1, hemos encontrado una.
  if (indice !== -1) {
    // Eliminamos esa estrella del array.
    estrellas.splice(indice, 1);

    // Guardamos la estrella en el array de recogidas.
    recogidas.push({
      x: jugador.x,
      y: jugador.y,
    });

    // Sumamos un punto.
    puntos++;

    // Actualizamos los puntos en el HTML.
    puntosHTML.textContent = puntos;

    // Comprobamos si se han recogido todas.
    if (estrellas.length === 0) {
      terminarJuego(true);
    }
  }
}

/* =====================================================
   9. TEMPORIZADOR
===================================================== */

function iniciarTemporizador() {
  // Ejecutamos esta función cada segundo.
  intervalo = setInterval(function () {
    // Restamos un segundo.
    tiempoRestante--;

    // Actualizamos el tiempo en el HTML.
    tiempoHTML.textContent = tiempoRestante;

    // Si llega a cero, termina la partida.
    if (tiempoRestante <= 0) {
      terminarJuego(false);
    }
  }, 1000);
}

/* =====================================================
   10. TERMINAR JUEGO
===================================================== */

function terminarJuego(ganado) {
  // Desactivamos la partida.
  jugando = false;

  // Detenemos el temporizador.
  clearInterval(intervalo);

  // Comprobamos si ha ganado o perdido.
  if (ganado) {
    mensaje.textContent = "¡Has ganado! Has recogido todas las estrellas.";
  } else {
    mensaje.textContent = "¡Se acabó el tiempo! Puntos conseguidos: " + puntos;
  }
}

/* =====================================================
   11. REINICIAR JUEGO
===================================================== */

// Detectamos el clic en el botón de reiniciar.
reiniciar.addEventListener("click", function () {
  // Volvemos a iniciar la partida.
  iniciarJuego();
});
