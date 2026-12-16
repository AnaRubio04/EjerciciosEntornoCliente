// VARIABLES DEL JUEGO

let puntos = 0;
let vidas = 3;
let tiempoRestante = 60;

let globos = [];

let jugando = false;

let intervaloMovimiento;
let intervaloCreacion;
let intervaloTiempo;

let velocidadGlobo = 2;
let frecuenciaCreacion = 900;

let colores = ["red", "blue", "green", "purple", "orange", "pink"];

// INICIAR JUEGO

function iniciarJuego() {
  detenerIntervalos();

  puntos = 0;
  vidas = 3;
  tiempoRestante = 60;

  globos = [];

  velocidadGlobo = 2;
  frecuenciaCreacion = 900;

  jugando = true;

  document.getElementById("zonaJuego").innerHTML = "";

  document.getElementById("puntos").textContent = puntos;
  document.getElementById("vidas").textContent = vidas;
  document.getElementById("tiempo").textContent = tiempoRestante;

  document.getElementById("mensaje").textContent = "¡Atrapa los globos!";

  actualizarRecord();

  iniciarMovimiento();
  iniciarCreacion();
  iniciarTemporizador();
}

// CREAR GLOBOS

function crearGlobo() {
  if (!jugando) return;

  let zona = document.getElementById("zonaJuego");

  let globo = document.createElement("div");

  globo.classList.add("globo");

  // POSICIÓN ALEATORIA

  let posicionX = Math.random() * (zona.clientWidth - 50);

  let posicionY = zona.clientHeight - 65;

  // COLOR ALEATORIO

  let indiceColor = Math.floor(Math.random() * colores.length);

  let colorAleatorio = colores[indiceColor];

  globo.style.left = posicionX + "px";
  globo.style.top = posicionY + "px";
  globo.style.backgroundColor = colorAleatorio;

  // OBJETO GLOBO

  let nuevoGlobo = {
    elemento: globo,
    x: posicionX,
    y: posicionY,
    velocidad: velocidadGlobo,
  };

  globos.push(nuevoGlobo);

  zona.appendChild(globo);
}

// MOVER LOS GLOBOS

function moverGlobos() {
  if (!jugando) return;

  // RECORRER LOS GLOBOS

  for (let i = globos.length - 1; i >= 0; i--) {
    let globo = globos[i];

    // SUBIR EL GLOBO

    globo.y -= globo.velocidad;

    globo.elemento.style.top = globo.y + "px";

    // COMPROBAR SI HA SALIDO DE LA PANTALLA

    if (globo.y + 65 < 0) {
      globo.elemento.remove();

      globos.splice(i, 1);

      vidas--;

      document.getElementById("vidas").textContent = vidas;
    }
  }

  if (vidas <= 0) {
    terminarJuego();
  }
}

// DETECTAR CLICS CON TARGET

document
  .getElementById("zonaJuego")
  .addEventListener("click", function (evento) {
    if (!jugando) return;

    // COMPROBAR SI SE HA PULSADO UN GLOBO

    if (evento.target.classList.contains("globo")) {
      // SUMAR PUNTO

      puntos++;

      document.getElementById("puntos").textContent = puntos;

      // ELIMINAR EL GLOBO PULSADO

      evento.target.remove();

      // BUSCAR EL GLOBO EN EL ARRAY

      let indice = globos.findIndex(function (globo) {
        return globo.elemento === evento.target;
      });

      // ELIMINARLO DEL ARRAY

      if (indice !== -1) {
        globos.splice(indice, 1);
      }
    }
  });

// INICIAR MOVIMIENTO

function iniciarMovimiento() {
  clearInterval(intervaloMovimiento);

  intervaloMovimiento = setInterval(function () {
    moverGlobos();
  }, 30);
}

// INICIAR CREACIÓN DE GLOBOS

function iniciarCreacion() {
  clearInterval(intervaloCreacion);

  intervaloCreacion = setInterval(function () {
    crearGlobo();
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
  velocidadGlobo += 0.5;

  frecuenciaCreacion = Math.max(300, frecuenciaCreacion - 100);

  // AUMENTAR TAMBIÉN LA VELOCIDAD DE LOS GLOBOS EXISTENTES

  globos.forEach(function (globo) {
    globo.velocidad += 0.5;
  });

  iniciarCreacion();
}

// ACTUALIZAR RÉCORD

function actualizarRecord() {
  let record = Number(localStorage.getItem("record")) || 0;

  document.getElementById("record").textContent = record;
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

// DETENER INTERVALOS

function detenerIntervalos() {
  clearInterval(intervaloMovimiento);
  clearInterval(intervaloCreacion);
  clearInterval(intervaloTiempo);
}

// REINICIAR JUEGO

function reiniciarJuego() {
  iniciarJuego();
}

// EVENTO BOTÓN EMPEZAR

document.getElementById("btnEmpezar").addEventListener("click", function () {
  iniciarJuego();
});

// EVENTO BOTÓN REINICIAR

document.getElementById("btnReiniciar").addEventListener("click", function () {
  reiniciarJuego();
});

// MOSTRAR RÉCORD AL CARGAR LA PÁGINA

actualizarRecord();
