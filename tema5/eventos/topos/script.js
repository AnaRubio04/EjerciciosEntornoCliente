let tablero = document.getElementById("tablero");
let puntosHTML = document.getElementById("puntos");
let tiempoHTML = document.getElementById("tiempo");
let mensaje = document.getElementById("mensaje");
let botonIniciar = document.getElementById("iniciar");

let puntos = 0;
let tiempo = 30;
let intervaloTopo;
let intervaloTiempo;
let velocidad = 1000;
let jugando = false;

// Creamos los 9 agujeros
for (let i = 0; i < 9; i++) {
  let agujero = document.createElement("button");

  agujero.classList.add("agujero");
  agujero.dataset.topo = "false";

  // Evento de clic en cada agujero
  agujero.addEventListener("click", function () {
    if (!jugando) {
      return;
    }

    // Comprobamos si tiene un topo
    if (agujero.dataset.topo === "true") {
      puntos++;
      puntosHTML.textContent = puntos;

      agujero.textContent = "";
      agujero.dataset.topo = "false";
      agujero.classList.remove("topo");

      // Cada 5 puntos aumenta la velocidad
      if (puntos % 5 === 0) {
        aumentarVelocidad();
      }
    }
  });

  tablero.appendChild(agujero);
}

let agujeros = document.querySelectorAll(".agujero");

botonIniciar.addEventListener("click", iniciarJuego);

function iniciarJuego() {
  if (jugando) {
    return;
  }

  puntos = 0;
  tiempo = 30;
  velocidad = 1000;
  jugando = true;

  puntosHTML.textContent = puntos;
  tiempoHTML.textContent = tiempo;
  mensaje.textContent = "¡Atrapa al topo!";

  // Mostrar el topo periódicamente
  intervaloTopo = setInterval(mostrarTopo, velocidad);

  // Controlar el tiempo
  intervaloTiempo = setInterval(function () {
    tiempo--;

    tiempoHTML.textContent = tiempo;

    if (tiempo <= 0) {
      terminarJuego();
    }
  }, 1000);
}

// Elegimos un agujero aleatorio
function mostrarTopo() {
  // Quitamos el topo anterior
  agujeros.forEach(function (agujero) {
    agujero.textContent = "";
    agujero.dataset.topo = "false";
    agujero.classList.remove("topo");
  });

  let aleatorio = Math.floor(Math.random() * agujeros.length);

  let agujeroElegido = agujeros[aleatorio];

  agujeroElegido.textContent = "🐹";
  agujeroElegido.dataset.topo = "true";
  agujeroElegido.classList.add("topo");
}

// Aumentamos la velocidad
function aumentarVelocidad() {
  velocidad = Math.max(300, velocidad - 150);

  clearInterval(intervaloTopo);

  intervaloTopo = setInterval(mostrarTopo, velocidad);
}

function terminarJuego() {
  jugando = false;

  clearInterval(intervaloTopo);
  clearInterval(intervaloTiempo);

  agujeros.forEach(function (agujero) {
    agujero.textContent = "";
    agujero.dataset.topo = "false";
    agujero.classList.remove("topo");
  });

  mensaje.textContent = "Fin del juego. Puntos conseguidos: " + puntos;
}
