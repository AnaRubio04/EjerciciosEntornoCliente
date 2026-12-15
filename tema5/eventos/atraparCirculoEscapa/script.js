let puntos = 0;
let tiempo = 30;

let velocidad = 1000;

let intervaloMovimiento;
let intervaloTiempo;

let jugando = false;

// Elementos HTML
const tablero = document.getElementById("tablero");
const objetivo = document.getElementById("objetivo");

const textoPuntos = document.getElementById("puntos");
const textoTiempo = document.getElementById("tiempo");

const botonIniciar = document.getElementById("iniciar");

// Mover el círculo a una posición aleatoria
function moverObjetivo() {
  let x = Math.random() * (tablero.clientWidth - 55);
  let y = Math.random() * (tablero.clientHeight - 55);

  objetivo.style.left = x + "px";
  objetivo.style.top = y + "px";
}

// Actualizar velocidad
function actualizarVelocidad() {
  clearInterval(intervaloMovimiento);

  intervaloMovimiento = setInterval(function () {
    moverObjetivo();
  }, velocidad);
}

// Evento al pulsar el círculo
objetivo.addEventListener("click", function () {
  if (!jugando) {
    return;
  }

  puntos++;

  textoPuntos.textContent = "Puntos: " + puntos;

  // Cada 5 puntos aumenta la velocidad
  if (puntos % 5 === 0) {
    velocidad -= 150;

    if (velocidad < 250) {
      velocidad = 250;
    }

    actualizarVelocidad();
  }

  moverObjetivo();
});

// Botón iniciar
botonIniciar.addEventListener("click", function () {
  if (jugando) {
    return;
  }

  jugando = true;

  puntos = 0;
  tiempo = 30;
  velocidad = 1000;

  textoPuntos.textContent = "Puntos: 0";
  textoTiempo.textContent = "Tiempo: 30";

  moverObjetivo();

  actualizarVelocidad();

  // Cuenta atrás
  intervaloTiempo = setInterval(function () {
    tiempo--;

    textoTiempo.textContent = "Tiempo: " + tiempo;

    // Cuando llega a cero termina el juego
    if (tiempo <= 0) {
      clearInterval(intervaloTiempo);
      clearInterval(intervaloMovimiento);

      jugando = false;

      alert("Fin del juego. Puntos: " + puntos);
    }
  }, 1000);
});
