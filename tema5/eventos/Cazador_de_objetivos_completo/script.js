"use strict";

const VIDAS_INICIALES = 3;
const INTERVALO_GENERACION = 1500;
const DURACION_INICIAL = 3000;
const DURACION_MINIMA = 1000;
const INTERVALO_DIFICULTAD = 10000;
const REDUCCION_DURACION = 250;
const LETRAS = ["A", "S", "D", "F"];
const TIPOS = ["normal", "teclado", "bonus", "trampa"];
const INTERVALO_ACTUALIZACION = 50;
const PUNTOS = { normal: 1, teclado: 2, bonus: 3 };

let objetivosActivos = [];
let puntuacion = 0;
let vidas = VIDAS_INICIALES;
let aciertos = 0;
let fallos = 0;
let duracionObjetivo = DURACION_INICIAL;
let partidaActiva = false;
let pausada = false;
let siguienteId = 1;

let temporizadorActualizacion = null;
let ultimaActualizacion = 0;
let tiempoGeneracion = 0;
let tiempoDificultad = 0;

const zonaJuego = document.getElementById("game-area");
const btnIniciar = document.getElementById("start-game");
const btnReiniciar = document.getElementById("restart-game");
const marcadorPuntuacion = document.getElementById("score");
const marcadorVidas = document.getElementById("lives");
const marcadorAciertos = document.getElementById("hits");
const marcadorFallos = document.getElementById("misses");
const marcadorRecord = document.getElementById("best-score");
const estadoJuego = document.getElementById("game-status");
const panelFinal = document.getElementById("game-over");
const puntuacionFinal = document.getElementById("final-score");
const recordFinal = document.getElementById("final-best-score");

function obtenerTipoAleatorio() {
    let indice = Math.floor(Math.random() * TIPOS.length);
    return TIPOS[indice];
}

function obtenerLetraAleatoria() {
    let indice = Math.floor(Math.random() * LETRAS.length);
    return LETRAS[indice];
}

function iniciarPartida() {
    detenerTemporizadores();

    for (let objetivo of objetivosActivos) {
        objetivo.elemento.remove();
    }

    objetivosActivos = [];
    puntuacion = 0;
    vidas = VIDAS_INICIALES;
    aciertos = 0;
    fallos = 0;
    duracionObjetivo = DURACION_INICIAL;
    siguienteId = 1;
    partidaActiva = true;
    pausada = false;

    panelFinal.classList.add("hidden");
    panelFinal.hidden = true;
    panelFinal.style.display = "none";
    estadoJuego.textContent = "Partida en curso";

    actualizarMarcadores();
    generarObjetivo();

    ultimaActualizacion = performance.now();

    temporizadorActualizacion = setInterval(function () {
        let ahora = performance.now();
        let delta = ahora - ultimaActualizacion;
        ultimaActualizacion = ahora;

        if (partidaActiva && !pausada) {
            avanzarTiempo(delta);
        }
    }, INTERVALO_ACTUALIZACION);
}

function avanzarTiempo(delta) {
    if (!partidaActiva || pausada) {
        return;
    }

    actualizarTiempoObjetivos(delta);

    if (!partidaActiva) {
        return;
    }

    tiempoGeneracion += delta;
    tiempoDificultad += delta;

    while (tiempoDificultad >= INTERVALO_DIFICULTAD) {
        aumentarDificultad();
        tiempoDificultad -= INTERVALO_DIFICULTAD;
    }

    while (tiempoGeneracion >= INTERVALO_GENERACION) {
        generarObjetivo();
        tiempoGeneracion -= INTERVALO_GENERACION;
    }
}

function generarObjetivo() {
    if (!partidaActiva || pausada) {
        return;
    }

    let tipo = obtenerTipoAleatorio();
    let letra = null;
    let id = siguienteId;
    siguienteId++;

    let elemento = document.createElement("div");
    elemento.classList.add("target", tipo);
    elemento.dataset.id = id;

    if (tipo === "teclado") {
        letra = obtenerLetraAleatoria();
        elemento.textContent = letra;
    } else if (tipo === "bonus") {
        elemento.textContent = "BONUS";
    } else if (tipo === "trampa") {
        elemento.textContent = "X";
    } else {
        elemento.textContent = "CLICK";
    }

    zonaJuego.appendChild(elemento);

    let maxX = Math.max(0, zonaJuego.clientWidth - elemento.offsetWidth);
    let maxY = Math.max(0, zonaJuego.clientHeight - elemento.offsetHeight);

    elemento.style.left = Math.floor(Math.random() * (maxX + 1)) + "px";
    elemento.style.top = Math.floor(Math.random() * (maxY + 1)) + "px";

    elemento.addEventListener("click", function () {
        gestionarClick(id);
    });

    elemento.addEventListener("dblclick", function () {
        gestionarDobleClick(id);
    });

    elemento.addEventListener("mouseenter", function () {
        if (partidaActiva && !pausada) {
            elemento.classList.add("highlight");
        }
    });

    elemento.addEventListener("mouseleave", function () {
        elemento.classList.remove("highlight");
    });

    objetivosActivos.push({
        id: id,
        tipo: tipo,
        letra: letra,
        elemento: elemento,
        tiempoRestante: duracionObjetivo
    });
}

function gestionarClick(id) {
    if (!partidaActiva || pausada) {
        return;
    }

    let objetivo = objetivosActivos.find(function (objetivo) {
        return objetivo.id === id;
    });

    if (!objetivo) {
        return;
    }

    if (objetivo.tipo === "normal") {
        capturarObjetivo(id);
    } else if (objetivo.tipo === "trampa") {
        eliminarObjetivo(id);
        perderVida();
    }
}

function gestionarDobleClick(id) {
    if (!partidaActiva || pausada) {
        return;
    }

    let objetivo = objetivosActivos.find(function (objetivo) {
        return objetivo.id === id;
    });

    if (objetivo && objetivo.tipo === "bonus") {
        capturarObjetivo(id);
    }
}

function gestionarTeclado(event) {
    if (event.repeat || !partidaActiva) {
        return;
    }

    if (event.key === "Escape") {
        alternarPausa();
        return;
    }

    if (pausada) {
        return;
    }

    let letra = event.key.toUpperCase();

    if (!LETRAS.includes(letra)) {
        return;
    }

    let objetivo = objetivosActivos.find(function (objetivo) {
        return objetivo.tipo === "teclado" && objetivo.letra === letra;
    });

    if (objetivo) {
        capturarObjetivo(objetivo.id);
    }
}

function capturarObjetivo(id) {
    if (!partidaActiva || pausada) {
        return;
    }

    let objetivo = objetivosActivos.find(function (objetivo) {
        return objetivo.id === id;
    });

    if (!objetivo || objetivo.tipo === "trampa") {
        return;
    }

    puntuacion += PUNTOS[objetivo.tipo];
    aciertos++;
    eliminarObjetivo(id);
    actualizarMarcadores();
}

function eliminarObjetivo(id) {
    let indice = objetivosActivos.findIndex(function (objetivo) {
        return objetivo.id === id;
    });

    if (indice === -1) {
        return null;
    }

    let objetivo = objetivosActivos[indice];
    objetivo.elemento.remove();
    objetivosActivos.splice(indice, 1);

    return objetivo;
}

function actualizarTiempoObjetivos(delta) {
    if (!partidaActiva || pausada) {
        return;
    }

    let copia = [...objetivosActivos];

    for (let objetivo of copia) {
        if (!partidaActiva) {
            break;
        }

        objetivo.tiempoRestante -= delta;

        if (objetivo.tiempoRestante <= 0) {
            eliminarObjetivo(objetivo.id);

            if (objetivo.tipo !== "trampa") {
                perderVida();
            }
        }
    }
}

function perderVida() {
    if (!partidaActiva || pausada || vidas <= 0) {
        return;
    }

    vidas--;
    fallos++;
    actualizarMarcadores();

    if (vidas === 0) {
        finalizarPartida();
    }
}

function aumentarDificultad() {
    if (!partidaActiva || pausada) {
        return;
    }

    duracionObjetivo = Math.max(DURACION_MINIMA, duracionObjetivo - REDUCCION_DURACION);
}

function alternarPausa() {
    if (!partidaActiva) {
        return;
    }

    if (!pausada) {
        let ahora = performance.now();
        avanzarTiempo(ahora - ultimaActualizacion);
        ultimaActualizacion = ahora;

        if (!partidaActiva) {
            return;
        }

        pausada = true;
        estadoJuego.textContent = "Partida pausada";
    } else {
        pausada = false;
        ultimaActualizacion = performance.now();
        estadoJuego.textContent = "Partida en curso";
    }
}

function actualizarMarcadores() {
    marcadorPuntuacion.textContent = puntuacion;
    marcadorVidas.textContent = vidas;
    marcadorAciertos.textContent = aciertos;
    marcadorFallos.textContent = fallos;
    marcadorRecord.textContent = obtenerRecord();
}

function obtenerRecord() {
    let record = Number(localStorage.getItem("bestScore"));

    if (!Number.isFinite(record) || record < 0) {
        return 0;
    }

    return record;
}

function guardarPuntuaciones() {
    localStorage.setItem("lastScore", String(puntuacion));

    if (puntuacion > obtenerRecord()) {
        localStorage.setItem("bestScore", String(puntuacion));
    }
}

function detenerTemporizadores() {
    clearInterval(temporizadorActualizacion);
    temporizadorActualizacion = null;
    ultimaActualizacion = 0;
    tiempoGeneracion = 0;
    tiempoDificultad = 0;
}

function finalizarPartida() {
    if (!partidaActiva) {
        return;
    }

    partidaActiva = false;
    pausada = false;
    detenerTemporizadores();

    for (let objetivo of [...objetivosActivos]) {
        eliminarObjetivo(objetivo.id);
    }

    guardarPuntuaciones();
    actualizarMarcadores();

    puntuacionFinal.textContent = puntuacion;
    recordFinal.textContent = obtenerRecord();
    estadoJuego.textContent = "Partida finalizada";
    panelFinal.hidden = false;
    panelFinal.style.display = "";
    panelFinal.classList.remove("hidden");
}

function reiniciarPartida() {
    iniciarPartida();
}

btnIniciar.addEventListener("click", iniciarPartida);
btnReiniciar.addEventListener("click", reiniciarPartida);
document.addEventListener("keydown", gestionarTeclado);

actualizarMarcadores();
