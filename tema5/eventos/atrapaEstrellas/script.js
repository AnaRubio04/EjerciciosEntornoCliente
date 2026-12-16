const formulario = document.getElementById("formulario");
const inputFilas = document.getElementById("filas");
const inputColumnas = document.getElementById("columnas");
const puntosHTML = document.getElementById("puntos");
const tiempoHTML = document.getElementById("tiempo");
const tablero = document.getElementById("tablero");
const mensaje = document.getElementById("mensaje");
const botonReiniciar = document.getElementById("reiniciar");

const duracionPartida = 30;

let filas = 0;
let columnas = 0;
let jugador = { x: 0, y: 0 };
let estrella = { x: 0, y: 0 };
let puntos = 0;
let tiempoRestante = duracionPartida;
let intervaloTiempo;
let jugando = false;

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  iniciarJuego();
});

botonReiniciar.addEventListener("click", iniciarJuego);

document.addEventListener("keydown", function (evento) {
  if (!jugando || evento.target instanceof HTMLInputElement) {
    return;
  }

  const tecla = evento.key.toLowerCase();
  let nuevaX = jugador.x;
  let nuevaY = jugador.y;

  if (evento.key === "ArrowRight" || tecla === "d") {
    nuevaX++;
  } else if (evento.key === "ArrowLeft" || tecla === "a") {
    nuevaX--;
  } else if (evento.key === "ArrowDown" || tecla === "s") {
    nuevaY++;
  } else if (evento.key === "ArrowUp" || tecla === "w") {
    nuevaY--;
  } else {
    return;
  }

  evento.preventDefault();

  if (nuevaX < 0 || nuevaX >= columnas || nuevaY < 0 || nuevaY >= filas) {
    return;
  }

  jugador = { x: nuevaX, y: nuevaY };

  if (jugador.x === estrella.x && jugador.y === estrella.y) {
    puntos++;
    puntosHTML.textContent = puntos;
    colocarEstrella();
  }

  dibujarTablero();
});

function iniciarJuego() {
  const filasElegidas = Number(inputFilas.value);
  const columnasElegidas = Number(inputColumnas.value);
  const minimoFilas = Number(inputFilas.min);
  const maximoFilas = Number(inputFilas.max);
  const minimoColumnas = Number(inputColumnas.min);
  const maximoColumnas = Number(inputColumnas.max);

  if (
    !Number.isInteger(filasElegidas) ||
    filasElegidas < minimoFilas ||
    filasElegidas > maximoFilas ||
    !Number.isInteger(columnasElegidas) ||
    columnasElegidas < minimoColumnas ||
    columnasElegidas > maximoColumnas
  ) {
    mensaje.textContent = "Elige entre 5 y 10 filas y columnas.";
    return;
  }

  clearInterval(intervaloTiempo);

  filas = filasElegidas;
  columnas = columnasElegidas;
  puntos = 0;
  tiempoRestante = duracionPartida;
  jugador = {
    x: Math.floor(columnas / 2),
    y: Math.floor(filas / 2),
  };
  jugando = true;

  puntosHTML.textContent = puntos;
  tiempoHTML.textContent = tiempoRestante;
  mensaje.textContent = "Usa las flechas o W, A, S, D para recoger estrellas.";

  colocarEstrella();
  dibujarTablero();
  intervaloTiempo = setInterval(actualizarTiempo, 1000);
}

function colocarEstrella() {
  do {
    estrella = {
      x: Math.floor(Math.random() * columnas),
      y: Math.floor(Math.random() * filas),
    };
  } while (estrella.x === jugador.x && estrella.y === jugador.y);
}

function dibujarTablero() {
  tablero.innerHTML = "";
  tablero.style.gridTemplateColumns = `repeat(${columnas}, 40px)`;

  for (let y = 0; y < filas; y++) {
    for (let x = 0; x < columnas; x++) {
      const casilla = document.createElement("div");
      casilla.classList.add("casilla");

      if (jugador.x === x && jugador.y === y) {
        casilla.textContent = "🚀";
        casilla.classList.add("jugador");
      } else if (estrella.x === x && estrella.y === y) {
        casilla.textContent = "⭐";
        casilla.classList.add("estrella");
      }

      tablero.appendChild(casilla);
    }
  }
}

function actualizarTiempo() {
  tiempoRestante--;
  tiempoHTML.textContent = tiempoRestante;

  if (tiempoRestante <= 0) {
    clearInterval(intervaloTiempo);
    jugando = false;
    mensaje.textContent = `¡Tiempo! Has conseguido ${puntos} puntos.`;
  }
}
