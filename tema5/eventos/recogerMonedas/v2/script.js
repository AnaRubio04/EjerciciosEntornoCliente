/* =====================================================
   1. RECOGER LOS ELEMENTOS DEL HTML
===================================================== */

// Obtenemos el formulario para detectar cuándo se inicia el juego.
const formulario = document.getElementById("formulario");

// Obtenemos los campos donde el usuario introduce filas y columnas.
const inputFilas = document.getElementById("filas");
const inputColumnas = document.getElementById("columnas");

// Obtenemos los elementos donde mostraremos los datos del juego.
const puntosHTML = document.getElementById("puntos");
const vidasHTML = document.getElementById("vidas");
const tiempoHTML = document.getElementById("tiempo");

// Obtenemos el tablero, el mensaje final y el botón de reinicio.
const tablero = document.getElementById("tablero");
const mensaje = document.getElementById("mensaje");
const reiniciar = document.getElementById("reiniciar");

/* =====================================================
   2. VARIABLES DEL JUEGO
===================================================== */

// Guardan el número de filas y columnas del tablero.
let filas = 0;
let columnas = 0;

// Guardan las coordenadas X (columna) e Y (fila).
let jugador = { x: 0, y: 0 };
let moneda = { x: 0, y: 0 };
let peligro = { x: 0, y: 0 };

// Variables que controlan la partida.
let puntos = 0;
let vidas = 3;
let tiempoRestante = 30;

// Guardan los identificadores de los temporizadores.
let intervalo;
let intervaloPeligro;

// Velocidad inicial del peligro en milisegundos (2000 = 2 segundos).
let velocidadPeligro = 2000;

// Indica si la partida está activa.
let jugando = false;

/* =====================================================
   3. EVENTO DEL FORMULARIO
===================================================== */

// Se ejecuta cuando el usuario pulsa el botón de empezar.
formulario.addEventListener("submit", function (evento) {
  // Evita que el formulario recargue la página.
  evento.preventDefault();

  // Convertimos los valores de los inputs a números.
  filas = Number(inputFilas.value);
  columnas = Number(inputColumnas.value);

  // Llamamos a la función que inicia la partida.
  iniciarJuego();
});

/* =====================================================
   4. INICIAR JUEGO
===================================================== */

function iniciarJuego() {
  // Detenemos los temporizadores anteriores para evitar duplicados.
  clearInterval(intervalo);
  clearInterval(intervaloPeligro);

  // Reiniciamos los puntos, vidas y tiempo.
  puntos = 0;
  vidas = 3;
  tiempoRestante = 30;

  // Reiniciamos la velocidad del peligro.
  velocidadPeligro = 2000;

  // Colocamos al jugador en la primera casilla.
  jugador = { x: 0, y: 0 };

  // Actualizamos los datos que aparecen en el HTML.
  puntosHTML.textContent = puntos;
  vidasHTML.textContent = vidas;
  tiempoHTML.textContent = tiempoRestante;

  // Limpiamos el mensaje de la partida anterior.
  mensaje.textContent = "";

  // Colocamos la moneda y el peligro aleatoriamente.
  colocarMoneda();
  colocarPeligro();

  // Dibujamos el tablero con todos sus elementos.
  crearTablero();

  // Indicamos que la partida está activa.
  jugando = true;

  // Iniciamos los dos temporizadores.
  iniciarTemporizador();
  iniciarMovimientoPeligro();
}

/* =====================================================
   5. CREAR TABLERO DINÁMICO
===================================================== */

function crearTablero() {
  // Eliminamos las casillas anteriores para dibujarlas de nuevo.
  tablero.innerHTML = "";

  // Indicamos mediante CSS cuántas columnas tendrá el tablero.
  tablero.style.gridTemplateColumns = `repeat(${columnas}, 40px)`;

  // Recorremos todas las filas.
  for (let i = 0; i < filas; i++) {
    // Recorremos todas las columnas.
    for (let j = 0; j < columnas; j++) {
      // Creamos una nueva casilla HTML.
      let casilla = document.createElement("div");

      // Añadimos la clase CSS básica.
      casilla.classList.add("casilla");

      // Comprobamos si en esta posición está el jugador.
      if (jugador.x === j && jugador.y === i) {
        // Mostramos el muñeco.
        casilla.textContent = "🧍";

        // Añadimos su clase CSS.
        casilla.classList.add("jugador");
      }

      // Comprobamos si en esta posición está la moneda.
      if (moneda.x === j && moneda.y === i) {
        // Mostramos la moneda.
        casilla.textContent = "🪙";

        // Añadimos su clase CSS.
        casilla.classList.add("moneda");
      }

      // Comprobamos si en esta posición está el peligro.
      if (peligro.x === j && peligro.y === i) {
        // Mostramos la X.
        casilla.textContent = "❌";

        // Añadimos su clase CSS.
        casilla.classList.add("peligro");
      }

      // Añadimos la casilla creada al tablero.
      tablero.appendChild(casilla);
    }
  }
}

/* =====================================================
   6. COLOCAR MONEDA ALEATORIAMENTE
===================================================== */

function colocarMoneda() {
  // Generamos coordenadas aleatorias hasta encontrar
  // una posición que no esté ocupada por el jugador ni el peligro.
  do {
    // Math.random() genera un número aleatorio entre 0 y 1.
    // Math.floor() redondea hacia abajo.
    moneda.x = Math.floor(Math.random() * columnas);
    moneda.y = Math.floor(Math.random() * filas);
  } while (
    // Repetimos si la moneda coincide con el jugador.
    (moneda.x === jugador.x && moneda.y === jugador.y) ||
    // O si coincide con el peligro.
    (moneda.x === peligro.x && moneda.y === peligro.y)
  );
}

/* =====================================================
   7. COLOCAR PELIGRO ALEATORIAMENTE
===================================================== */

function colocarPeligro() {
  // Buscamos una posición que no esté ocupada.
  do {
    // Generamos una columna y una fila aleatorias.
    peligro.x = Math.floor(Math.random() * columnas);
    peligro.y = Math.floor(Math.random() * filas);
  } while (
    // No puede coincidir con el jugador.
    (peligro.x === jugador.x && peligro.y === jugador.y) ||
    // Tampoco puede coincidir con la moneda.
    (peligro.x === moneda.x && peligro.y === moneda.y)
  );
}

/* =====================================================
   8. MOVIMIENTO DEL JUGADOR
===================================================== */

// Detectamos cuando se pulsa una tecla del teclado.
document.addEventListener("keydown", function (evento) {
  // Si la partida no está activa, no hacemos nada.
  if (!jugando) {
    return;
  }

  // Esta variable indica si el jugador se ha movido.
  let movido = false;

  // MOVIMIENTO A LA DERECHA: flecha derecha o D.
  if (
    (evento.key === "ArrowRight" || evento.key.toLowerCase() === "d") &&
    jugador.x < columnas - 1
  ) {
    jugador.x++;
    movido = true;
  }

  // MOVIMIENTO A LA IZQUIERDA: flecha izquierda o A.
  if (
    (evento.key === "ArrowLeft" || evento.key.toLowerCase() === "a") &&
    jugador.x > 0
  ) {
    jugador.x--;
    movido = true;
  }

  // MOVIMIENTO HACIA ARRIBA: flecha arriba o W.
  if (
    (evento.key === "ArrowUp" || evento.key.toLowerCase() === "w") &&
    jugador.y > 0
  ) {
    jugador.y--;
    movido = true;
  }

  // MOVIMIENTO HACIA ABAJO: flecha abajo o S.
  if (
    (evento.key === "ArrowDown" || evento.key.toLowerCase() === "s") &&
    jugador.y < filas - 1
  ) {
    jugador.y++;
    movido = true;
  }

  // Si no se ha movido, no seguimos comprobando.
  if (!movido) {
    return;
  }

  // COMPROBAR SI EL JUGADOR HA RECOGIDO LA MONEDA.
  if (jugador.x === moneda.x && jugador.y === moneda.y) {
    // Sumamos un punto.
    puntos++;

    // Actualizamos los puntos en el HTML.
    puntosHTML.textContent = puntos;

    // Colocamos una moneda nueva.
    colocarMoneda();
  }

  // COMPROBAR SI EL JUGADOR HA PISADO EL PELIGRO.
  if (jugador.x === peligro.x && jugador.y === peligro.y) {
    // Llamamos a la función para perder una vida.
    perderVida();
  }

  // Dibujamos de nuevo el tablero con las nuevas posiciones.
  crearTablero();
});

/* =====================================================
   9. PERDER UNA VIDA
===================================================== */

function perderVida() {
  // Restamos una vida.
  vidas--;

  // Actualizamos las vidas en el HTML.
  vidasHTML.textContent = vidas;

  // Si ya no quedan vidas, terminamos la partida.
  if (vidas <= 0) {
    terminarJuego();
  } else {
    // Si quedan vidas, colocamos el peligro en otra posición.
    colocarPeligro();
  }
}

/* =====================================================
   10. MOVIMIENTO AUTOMÁTICO DEL PELIGRO
===================================================== */

function iniciarMovimientoPeligro() {
  // setInterval ejecuta una función repetidamente.
  // El tiempo entre movimientos depende de velocidadPeligro.
  intervaloPeligro = setInterval(function () {
    // Si la partida ha terminado, no hacemos nada.
    if (!jugando) {
      return;
    }

    // Colocamos el peligro en otra posición aleatoria.
    colocarPeligro();

    // Actualizamos el tablero para mostrar su nueva posición.
    crearTablero();
  }, velocidadPeligro);
}

/* =====================================================
   11. AUMENTAR VELOCIDAD DEL PELIGRO
===================================================== */

function aumentarVelocidad() {
  // Detenemos el intervalo que estaba funcionando.
  clearInterval(intervaloPeligro);

  // Reducimos 200 milisegundos el tiempo entre movimientos.
  // Cuantos menos milisegundos, más rápido se mueve.
  velocidadPeligro = velocidadPeligro - 200;

  // Establecemos una velocidad mínima de medio segundo.
  if (velocidadPeligro < 500) {
    velocidadPeligro = 500;
  }

  // Creamos un nuevo intervalo con la velocidad actualizada.
  iniciarMovimientoPeligro();
}

/* =====================================================
   12. TEMPORIZADOR DE LA PARTIDA
===================================================== */

function iniciarTemporizador() {
  // Ejecutamos esta función cada segundo.
  intervalo = setInterval(function () {
    // Restamos un segundo.
    tiempoRestante--;

    // Mostramos el tiempo actualizado.
    tiempoHTML.textContent = tiempoRestante;

    // Cada vez que quedan 20, 10 o 0 segundos,
    // aumentamos la velocidad del peligro.
    if (tiempoRestante % 10 === 0) {
      aumentarVelocidad();
    }

    // Si el tiempo llega a cero, termina la partida.
    if (tiempoRestante <= 0) {
      terminarJuego();
    }
  }, 1000);
}

/* =====================================================
   13. TERMINAR JUEGO
===================================================== */

function terminarJuego() {
  // Indicamos que ya no se puede jugar.
  jugando = false;

  // Detenemos los dos temporizadores.
  clearInterval(intervalo);
  clearInterval(intervaloPeligro);

  // Mostramos el mensaje final con los puntos conseguidos.
  mensaje.textContent = "¡Partida terminada! Puntos conseguidos: " + puntos;
}

/* =====================================================
   14. REINICIAR JUEGO
===================================================== */

// Detectamos el clic en el botón de reiniciar.
reiniciar.addEventListener("click", function () {
  // Volvemos a iniciar el juego desde cero.
  iniciarJuego();
});
