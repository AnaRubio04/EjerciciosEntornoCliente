// Recuperamos los elementos del HTML
let puntosHTML = document.getElementById("puntos");
let tiempoHTML = document.getElementById("tiempo");
let zonaJuego = document.getElementById("zonaJuego");
let mensaje = document.getElementById("mensaje");

let botonIniciar = document.getElementById("iniciar");
let botonReiniciar = document.getElementById("reiniciar");

// Variables del juego
let puntos = 0;
let tiempo = 45;
let velocidad = 1200;
let intervalo;
let contadorTiempo;
let temporizadores = [];
let jugando = false;

// Colores y puntuaciones
let objetivos = [
    { color: "green", puntos: 2 },
    { color: "blue", puntos: 1 },
    { color: "red", puntos: -2 }
];

// Iniciar el juego
botonIniciar.addEventListener("click", iniciarJuego);
botonReiniciar.addEventListener("click", reiniciarJuego);

function iniciarJuego() {

    if (jugando) {
        return;
    }

    jugando = true;
    mensaje.textContent = "¡Atrapa los círculos!";

    // Crear objetivos periódicamente
    intervalo = setInterval(crearObjetivo, velocidad);

    // Controlar el tiempo
    contadorTiempo = setInterval(function () {

        tiempo--;
        tiempoHTML.textContent = tiempo;

        if (tiempo <= 0) {
            terminarJuego();
        }

    }, 1000);
}

// Crear un círculo aleatorio
function crearObjetivo() {

    let aleatorio = Math.floor(Math.random() * objetivos.length);
    let objetivo = objetivos[aleatorio];

    let circulo = document.createElement("div");

    circulo.classList.add("objetivo");
    circulo.style.backgroundColor = objetivo.color;

    // Posición aleatoria dentro de la zona
    let x = Math.random() * (zonaJuego.clientWidth - 45);
    let y = Math.random() * (zonaJuego.clientHeight - 45);

    circulo.style.left = x + "px";
    circulo.style.top = y + "px";

    // Guardamos los puntos en un atributo
    circulo.dataset.puntos = objetivo.puntos;

    // Evento al pulsar el círculo
    circulo.addEventListener("click", function () {

        puntos += Number(circulo.dataset.puntos);

        if (puntos < 0) {
            puntos = 0;
        }

        puntosHTML.textContent = puntos;

        circulo.remove();

        // Cada 10 puntos aumenta la velocidad
        if (puntos > 0 && puntos % 10 === 0) {
            aumentarVelocidad();
        }

    });

    zonaJuego.appendChild(circulo);

    // El círculo desaparece después de 4 segundos
    let temporizador = setTimeout(function () {
        circulo.remove();
    }, 4000);

    temporizadores.push(temporizador);
}

// Aumentar la velocidad de aparición
function aumentarVelocidad() {

    velocidad = Math.max(300, velocidad - 200);

    clearInterval(intervalo);

    intervalo = setInterval(crearObjetivo, velocidad);
}

// Terminar el juego
function terminarJuego() {

    jugando = false;

    clearInterval(intervalo);
    clearInterval(contadorTiempo);

    // Cancelar los temporizadores pendientes
    temporizadores.forEach(function (id) {
        clearTimeout(id);
    });

    temporizadores = [];

    zonaJuego.innerHTML = "";

    mensaje.textContent = "Juego terminado. Puntuación: " + puntos;
}

// Reiniciar todas las variables
function reiniciarJuego() {

    clearInterval(intervalo);
    clearInterval(contadorTiempo);

    temporizadores.forEach(function (id) {
        clearTimeout(id);
    });

    temporizadores = [];

    puntos = 0;
    tiempo = 45;
    velocidad = 1200;
    jugando = false;

    puntosHTML.textContent = puntos;
    tiempoHTML.textContent = tiempo;

    zonaJuego.innerHTML = "";
    mensaje.textContent = "Pulsa iniciar para jugar.";
}