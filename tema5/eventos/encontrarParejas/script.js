let tablero = document.getElementById("tablero");
let intentosHTML = document.getElementById("intentos");
let parejasHTML = document.getElementById("parejas");
let mensaje = document.getElementById("mensaje");
let botonIniciar = document.getElementById("iniciar");

// Array con los 8 símbolos
let simbolos = ["🍎", "🍌", "🍇", "🍓", "🍒", "🍉", "🍍", "🥝"];

// Variables de la partida
let tarjetas = [];
let seleccionadas = [];

let intentos = 0;
let parejas = 0;

let bloqueado = false;
let jugando = false;

botonIniciar.addEventListener("click", iniciarJuego);

function iniciarJuego() {
  // Reiniciamos las variables
  intentos = 0;
  parejas = 0;

  seleccionadas = [];
  tarjetas = [];

  bloqueado = false;
  jugando = true;

  intentosHTML.textContent = intentos;
  parejasHTML.textContent = parejas;

  mensaje.textContent = "";

  tablero.innerHTML = "";

  // Duplicamos los símbolos para tener parejas
  simbolos.forEach(function (simbolo) {
    tarjetas.push(simbolo);
    tarjetas.push(simbolo);
  });

  // Mezclamos las tarjetas
  tarjetas.sort(function () {
    return Math.random() - 0.5;
  });

  // Creamos los botones
  tarjetas.forEach(function (simbolo, indice) {
    let tarjeta = document.createElement("button");

    tarjeta.classList.add("tarjeta");

    tarjeta.textContent = "?";

    // Guardamos el símbolo y la posición
    tarjeta.dataset.simbolo = simbolo;
    tarjeta.dataset.indice = indice;

    // Evento de clic
    tarjeta.addEventListener("click", function () {
      descubrirTarjeta(tarjeta);
    });

    tablero.appendChild(tarjeta);
  });
}

// Descubrir una tarjeta
function descubrirTarjeta(tarjeta) {
  // Evitamos pulsaciones cuando no se puede jugar
  if (!jugando || bloqueado) {
    return;
  }

  // No permitir descubrir una tarjeta ya descubierta
  if (
    tarjeta.classList.contains("descubierta") ||
    tarjeta.classList.contains("encontrada")
  ) {
    return;
  }

  // Mostramos el símbolo
  tarjeta.textContent = tarjeta.dataset.simbolo;

  tarjeta.classList.add("descubierta");

  // Guardamos la tarjeta seleccionada
  seleccionadas.push(tarjeta);

  // Cuando tenemos dos tarjetas, comprobamos
  if (seleccionadas.length === 2) {
    intentos++;

    intentosHTML.textContent = intentos;

    comprobarPareja();
  }
}

// Comprobar si las dos tarjetas coinciden
function comprobarPareja() {
  let tarjeta1 = seleccionadas[0];
  let tarjeta2 = seleccionadas[1];

  if (tarjeta1.dataset.simbolo === tarjeta2.dataset.simbolo) {
    // Son iguales
    tarjeta1.classList.add("encontrada");
    tarjeta2.classList.add("encontrada");

    parejas++;

    parejasHTML.textContent = parejas;

    seleccionadas = [];

    // Comprobamos si ha terminado
    if (parejas === 8) {
      jugando = false;

      mensaje.textContent =
        "¡Has encontrado todas las parejas en " + intentos + " intentos!";
    }
  } else {
    // Son diferentes: bloqueamos temporalmente el tablero
    bloqueado = true;

    setTimeout(function () {
      // Volvemos a ocultar las dos tarjetas
      tarjeta1.textContent = "?";
      tarjeta2.textContent = "?";

      tarjeta1.classList.remove("descubierta");
      tarjeta2.classList.remove("descubierta");

      seleccionadas = [];

      bloqueado = false;
    }, 1000);
  }
}
