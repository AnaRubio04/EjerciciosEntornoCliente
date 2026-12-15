let zonaJuego = document.getElementById("zonaJuego");
let puntosHTML = document.getElementById("puntos");
let vidasHTML = document.getElementById("vidas");
let rondaHTML = document.getElementById("ronda");
let mensaje = document.getElementById("mensaje");
let botonIniciar = document.getElementById("iniciar");

let puntos = 0;
let vidas = 3;
let ronda = 0;

let tiemposReaccion = [];

let temporizador;
let momentoVerde = 0;

let estado = "esperando";
let jugando = false;

botonIniciar.addEventListener("click", iniciarJuego);

// Evento para pulsar la zona de juego
zonaJuego.addEventListener("click", comprobarClick);

function iniciarJuego() {
  clearTimeout(temporizador);

  puntos = 0;
  vidas = 3;
  ronda = 0;

  tiemposReaccion = [];

  jugando = true;
  estado = "esperando";

  puntosHTML.textContent = puntos;
  vidasHTML.textContent = vidas;
  rondaHTML.textContent = ronda;

  mensaje.textContent = "Prepárate...";
  zonaJuego.textContent = "Espera...";
  zonaJuego.className = "";

  siguienteRonda();
}

// Preparamos una nueva ronda
function siguienteRonda() {
  if (!jugando) {
    return;
  }

  if (ronda >= 10) {
    terminarJuego();
    return;
  }

  ronda++;
  rondaHTML.textContent = ronda;

  estado = "esperando";

  zonaJuego.className = "";
  zonaJuego.textContent = "Espera...";

  // Espera aleatoria entre 1 y 4 segundos
  let espera = Math.floor(Math.random() * 3000) + 1000;

  temporizador = setTimeout(function () {
    // Elegimos rojo o verde
    let numero = Math.floor(Math.random() * 2);

    if (numero === 0) {
      estado = "verde";

      zonaJuego.className = "verde";
      zonaJuego.textContent = "¡PULSA!";

      // Guardamos el momento en que aparece el verde
      momentoVerde = Date.now();
    } else {
      estado = "rojo";

      zonaJuego.className = "rojo";
      zonaJuego.textContent = "¡NO PULSES!";

      // Si no pulsa, pasa a la siguiente ronda
      temporizador = setTimeout(function () {
        if (estado === "rojo") {
          siguienteRonda();
        }
      }, 1200);
    }
  }, espera);
}

// Comprobar si el jugador pulsa
function comprobarClick() {
  if (!jugando) {
    return;
  }

  if (estado === "verde") {
    // Calculamos el tiempo de reacción
    let tiempoReaccion = Date.now() - momentoVerde;

    tiemposReaccion.push(tiempoReaccion);

    puntos++;

    puntosHTML.textContent = puntos;

    estado = "respondido";

    clearTimeout(temporizador);

    zonaJuego.textContent = "¡Correcto!";
    zonaJuego.className = "";

    setTimeout(siguienteRonda, 800);
  } else if (estado === "rojo") {
    // Ha pulsado cuando no debía
    vidas--;

    vidasHTML.textContent = vidas;

    estado = "respondido";

    clearTimeout(temporizador);

    zonaJuego.textContent = "¡No debías pulsar!";
    zonaJuego.className = "";

    if (vidas <= 0) {
      terminarJuego();
    } else {
      setTimeout(siguienteRonda, 800);
    }
  } else if (estado === "esperando") {
    // Ha pulsado antes de que aparezca el color
    vidas--;

    vidasHTML.textContent = vidas;

    estado = "respondido";

    clearTimeout(temporizador);

    zonaJuego.textContent = "¡Demasiado pronto!";
    zonaJuego.className = "";

    if (vidas <= 0) {
      terminarJuego();
    } else {
      setTimeout(siguienteRonda, 800);
    }
  }
}

function terminarJuego() {
  jugando = false;

  clearTimeout(temporizador);

  zonaJuego.className = "";

  // Calculamos la media de reacción
  let media = 0;

  if (tiemposReaccion.length > 0) {
    let suma = 0;

    tiemposReaccion.forEach(function (tiempo) {
      suma += tiempo;
    });

    media = suma / tiemposReaccion.length;
  }

  zonaJuego.textContent = "Partida terminada";

  mensaje.textContent =
    "Puntos: " +
    puntos +
    " | Vidas restantes: " +
    vidas +
    " | Tiempo medio de reacción: " +
    Math.round(media) +
    " ms";
}
