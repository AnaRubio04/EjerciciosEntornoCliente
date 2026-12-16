// VARIABLES DEL JUEGO

let filas = 10;
let columnas = 10;

let puntos = 0;
let vidas = 3;
let tiempoRestante = 60;

let cesta = {
  x: 4,
  y: 9,
};

let frutas = [];

let jugando = false;

let intervaloMovimiento;
let intervaloCreacion;
let intervaloTiempo;

let velocidadCaida = 500;
let frecuenciaCreacion = 1200;

let tiposFrutas = ["🍎", "🍌", "🍇", "🍊", "🍓"];

// INICIAR JUEGO

function iniciarJuego() {
  detenerIntervalos();

  puntos = 0;
  vidas = 3;
  tiempoRestante = 60;

  cesta.x = 4;
  cesta.y = 9;

  frutas = [];

  velocidadCaida = 500;
  frecuenciaCreacion = 1200;

  jugando = true;

  document.getElementById("mensaje").textContent = "¡Atrapa las frutas!";

  document.getElementById("puntos").textContent = puntos;
  document.getElementById("vidas").textContent = vidas;
  document.getElementById("tiempo").textContent = tiempoRestante;

  document.getElementById("record").textContent =
    localStorage.getItem("record") || 0;

  crearTablero();

  iniciarMovimiento();
  iniciarCreacion();
  iniciarTemporizador();
}

// CREAR TABLERO

function crearTablero() {
  let tablero = document.getElementById("tablero");

  tablero.innerHTML = "";

  tablero.style.gridTemplateColumns = `repeat(${columnas}, 45px)`;

  for (let y = 0; y < filas; y++) {
    for (let x = 0; x < columnas; x++) {
      let casilla = document.createElement("div");

      casilla.classList.add("casilla");

      // COLOCAR FRUTAS

      frutas.forEach(function (fruta) {
        if (fruta.x === x && fruta.y === y) {
          let elementoFruta = document.createElement("span");

          elementoFruta.classList.add("fruta");

          elementoFruta.textContent = fruta.tipo;

          casilla.appendChild(elementoFruta);
        }
      });

      // COLOCAR CESTA

      if (cesta.x === x && cesta.y === y) {
        let elementoCesta = document.createElement("span");

        elementoCesta.classList.add("cesta");

        elementoCesta.textContent = "🧺";

        casilla.appendChild(elementoCesta);
      }

      tablero.appendChild(casilla);
    }
  }
}

// CREAR FRUTA

function crearFruta() {
  if (!jugando) return;

  let posicionX = Math.floor(Math.random() * columnas);

  let posicionY = 0;

  let tipoAleatorio = Math.floor(Math.random() * tiposFrutas.length);

  let fruta = {
    tipo: tiposFrutas[tipoAleatorio],
    x: posicionX,
    y: posicionY,
  };

  frutas.push(fruta);

  crearTablero();
}

// MOVER FRUTAS

function moverFrutas() {
  if (!jugando) return;

  frutas.forEach(function (fruta) {
    fruta.y++;

    // COMPROBAR SI LLEGA A LA CESTA

    if (fruta.y === filas - 1) {
      if (fruta.x === cesta.x) {
        // FRUTA RECOGIDA

        puntos++;

        document.getElementById("puntos").textContent = puntos;
      } else {
        // FRUTA PERDIDA

        vidas--;

        document.getElementById("vidas").textContent = vidas;
      }

      // MARCAR FRUTA PARA ELIMINARLA

      fruta.y = filas;
    }
  });

  // ELIMINAR FRUTAS QUE YA HAN LLEGADO ABAJO

  frutas = frutas.filter(function (fruta) {
    return fruta.y < filas;
  });

  crearTablero();

  if (vidas <= 0) {
    terminarJuego();
  }
}

// MOVER LA CESTA CON EL TECLADO

document.addEventListener("keydown", function (evento) {
  if (!jugando) return;

  if (evento.key === "ArrowLeft") {
    evento.preventDefault();

    if (cesta.x > 0) {
      cesta.x--;
    }
  }

  if (evento.key === "ArrowRight") {
    evento.preventDefault();

    if (cesta.x < columnas - 1) {
      cesta.x++;
    }
  }

  crearTablero();
});

// INICIAR MOVIMIENTO DE FRUTAS

function iniciarMovimiento() {
  clearInterval(intervaloMovimiento);

  intervaloMovimiento = setInterval(function () {
    moverFrutas();
  }, velocidadCaida);
}

// INICIAR CREACIÓN DE FRUTAS

function iniciarCreacion() {
  clearInterval(intervaloCreacion);

  intervaloCreacion = setInterval(function () {
    crearFruta();
  }, frecuenciaCreacion);
}

// INICIAR TEMPORIZADOR

function iniciarTemporizador() {
  intervaloTiempo = setInterval(function () {
    if (!jugando) return;

    tiempoRestante--;

    document.getElementById("tiempo").textContent = tiempoRestante;

    // AUMENTAR DIFICULTAD CADA 10 SEGUNDOS

    if (tiempoRestante % 10 === 0 && tiempoRestante > 0) {
      aumentarDificultad();
    }

    if (tiempoRestante <= 0) {
      terminarJuego();
    }
  }, 1000);
}

// AUMENTAR DIFICULTAD

function aumentarDificultad() {
  velocidadCaida = Math.max(150, velocidadCaida - 50);

  frecuenciaCreacion = Math.max(600, frecuenciaCreacion - 100);

  iniciarMovimiento();

  iniciarCreacion();
}

// TERMINAR JUEGO

function terminarJuego() {
  if (!jugando) return;

  jugando = false;

  detenerIntervalos();

  // GUARDAR ÚLTIMA PUNTUACIÓN

  localStorage.setItem("lastScore", puntos);

  // COMPROBAR RÉCORD

  let record = Number(localStorage.getItem("record")) || 0;

  if (puntos > record) {
    record = puntos;

    localStorage.setItem("record", record);
  }

  document.getElementById("record").textContent = record;

  document.getElementById("mensaje").textContent =
    "¡Fin del juego! Has conseguido " + puntos + " puntos.";
}

// DETENER TEMPORIZADORES

function detenerIntervalos() {
  clearInterval(intervaloMovimiento);
  clearInterval(intervaloCreacion);
  clearInterval(intervaloTiempo);
}

// REINICIAR JUEGO

function reiniciarJuego() {
  iniciarJuego();
}

// EVENTOS DE LOS BOTONES

document.getElementById("btnEmpezar").addEventListener("click", function () {
  iniciarJuego();
});

document.getElementById("btnReiniciar").addEventListener("click", function () {
  reiniciarJuego();
});

// MOSTRAR RÉCORD AL CARGAR LA PÁGINA

document.getElementById("record").textContent =
  localStorage.getItem("record") || 0;
