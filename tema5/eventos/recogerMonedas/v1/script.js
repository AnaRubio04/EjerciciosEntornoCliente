let inputFilas = document.getElementById("filas");
let inputColumnas = document.getElementById("columnas");
let puntosHTML = document.getElementById("puntos");
let tiempoHTML = document.getElementById("tiempo");
let tablero = document.getElementById("tablero");
let mensaje = document.getElementById("mensaje");
let reiniciar = document.getElementById("reiniciar");

let filas = 0;
let columnas = 0;

let jugador = { x: 0, y: 0 };
let moneda = { x: 0, y: 0 };

let puntos = 0;
let tiempoRestante = 30;

let intervalo;
let jugando = false;

let formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  filas = Number(inputFilas.value);
  columnas = Number(inputColumnas.value);

  iniciarJuego();
});

function iniciarJuego() {
  puntos = 0;
  tiempoRestante = 30;

  jugador = { x: 0, y: 0 };

  // Actualizar puntos y tiempo en el HTML
  puntosHTML.textContent = puntos;
  tiempoHTML.textContent = tiempoRestante;

  // Crear el tablero

  colocarMoneda();
  crearTablero();

  // Indicar que estamos jugando
  jugando = true;
  iniciarTemporizador();
}

function crearTablero() {
  // Vaciar el tablero anterior
  tablero.innerHTML = "";

  // Indicar cuántas columnas tendrá
  tablero.style.gridTemplateColumns = `repeat(${columnas}, 30px)`;

  // Recorrer las filas
  for (let i = 0; i < filas; i++) {
    // Recorrer las columnas
    for (let j = 0; j < columnas; j++) {
      // Crear una casilla
      let casilla = document.createElement("div");

      // Añadirle la clase CSS
      casilla.classList.add("casilla");

      // Comprobar si está el jugador
      if (jugador.x === j && jugador.y === i) {
        casilla.textContent = "🧍";
        casilla.classList.add("jugador");
      }

      // Comprobar si está la moneda
      if (moneda.x === j && moneda.y === i) {
        casilla.textContent = "🪙";
        casilla.classList.add("moneda");
      }
      // Introducirla en el tablero
      tablero.appendChild(casilla);
    }
  }
}
function colocarMoneda() {
  do {
    moneda.x = Math.floor(Math.random() * columnas);

    // Generar una fila aleatoria
    moneda.y = Math.floor(Math.random() * filas);
  } while (moneda.x === jugador.x && moneda.y === jugador.y);

  // Generar una columna aleatoria
}

document.addEventListener("keydown", function (evento) {
  if (!jugando) {
    return;
  }

  let movido = false;

  if (evento.key === "ArrowRight" && jugador.x < columnas - 1) {
    jugador.x++;
    movido = true;
  }

  if (evento.key === "ArrowLeft" && jugador.x > 0) {
    jugador.x--;
    movido = true;
  }

  if (evento.key === "ArrowUp" && jugador.y > 0) {
    jugador.y--;
    movido = true;
  }

  if (evento.key === "ArrowDown" && jugador.y < filas - 1) {
    jugador.y++;
    movido = true;
  }

  if (!movido) {
    return;
  }

  if (jugador.x === moneda.x && jugador.y === moneda.y) {
    puntos++;

    puntosHTML.textContent = puntos;

    colocarMoneda();
  }

  crearTablero();
});

function iniciarTemporizador() {
  intervalo = setInterval(function () {
    tiempoRestante--;

    tiempoHTML.textContent = tiempoRestante;

    if (tiempoRestante <= 0) {
      clearInterval(intervalo);

      jugando = false;

      mensaje.textContent =
        "¡Se acabó el tiempo! Has conseguido " + puntos + " puntos.";
    }
  }, 1000);
}
reiniciar.addEventListener("click", function () {
  iniciarJuego();
});
