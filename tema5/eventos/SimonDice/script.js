let botones = document.querySelectorAll(".color");
let nivelHTML = document.getElementById("nivel");
let mensaje = document.getElementById("mensaje");
let botonIniciar = document.getElementById("iniciar");

// Array con los colores disponibles
let colores = ["rojo", "azul", "verde", "amarillo"];

// Aquí guardamos la secuencia del juego
let secuencia = [];

// Posición que debe pulsar el usuario
let posicion = 0;

let nivel = 0;
let jugando = false;

botonIniciar.addEventListener("click", iniciarJuego);

// Añadimos un evento a cada botón
botones.forEach(function (boton) {

    boton.addEventListener("click", function () {

        if (!jugando) {
            return;
        }

        let colorPulsado = boton.dataset.color;

        comprobarColor(colorPulsado);

    });

});

function iniciarJuego() {

    secuencia = [];
    posicion = 0;
    nivel = 0;
    jugando = true;

    nivelHTML.textContent = nivel;
    mensaje.textContent = "Observa la secuencia.";

    siguienteNivel();
}

// Añade un color y muestra la secuencia
function siguienteNivel() {

    nivel++;

    nivelHTML.textContent = nivel;

    // Elegimos un color aleatorio
    let aleatorio = Math.floor(Math.random() * colores.length);

    secuencia.push(colores[aleatorio]);

    posicion = 0;

    jugando = false;

    mostrarSecuencia(0);
}

// Iluminamos los colores uno por uno
function mostrarSecuencia(indice) {

    if (indice >= secuencia.length) {

        jugando = true;
        mensaje.textContent = "¡Ahora repite la secuencia!";
        return;
    }

    let color = secuencia[indice];

    let boton = document.getElementById(color);

    boton.classList.add("iluminado");

    setTimeout(function () {

        boton.classList.remove("iluminado");

        // Esperamos un poco antes del siguiente color
        setTimeout(function () {
            mostrarSecuencia(indice + 1);
        }, 300);

    }, 600);
}

// Comprobamos el color pulsado
function comprobarColor(color) {

    if (color === secuencia[posicion]) {

        posicion++;

        // Si ha repetido toda la secuencia
        if (posicion === secuencia.length) {

            jugando = false;

            mensaje.textContent = "¡Correcto! Preparando siguiente nivel...";

            setTimeout(function () {
                siguienteNivel();
            }, 1000);
        }

    } else {

        // Ha pulsado un color incorrecto
        jugando = false;

        mensaje.textContent =
            "¡Has perdido! Has llegado al nivel " + nivel;
    }
}