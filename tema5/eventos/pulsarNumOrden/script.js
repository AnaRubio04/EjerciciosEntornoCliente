let tablero = document.getElementById("tablero");
let puntosHTML = document.getElementById("puntos");
let siguienteHTML = document.getElementById("siguiente");
let tiempoHTML = document.getElementById("tiempo");
let mensaje = document.getElementById("mensaje");

let botonIniciar = document.getElementById("iniciar");

let numeros = [];
let siguiente = 1;
let puntos = 0;
let tiempo = 0;
let intervalo;
let jugando = false;

botonIniciar.addEventListener("click", iniciarJuego);

function iniciarJuego() {
  // Reiniciamos las variables
  numeros = [];
  siguiente = 1;
  puntos = 0;
  tiempo = 0;
  jugando = true;

  // Creamos los números del 1 al 12
  for (let i = 1; i <= 12; i++) {
    numeros.push(i);
  }

  // Desordenamos el array
  numeros.sort(function () {
    return Math.random() - 0.5;
  });

  // Actualizamos la pantalla
  puntosHTML.textContent = puntos;
  siguienteHTML.textContent = siguiente;
  tiempoHTML.textContent = tiempo;

  tablero.innerHTML = "";
  mensaje.textContent = "";

  // Creamos los botones
  numeros.forEach(function (numero) {
    let boton = document.createElement("button");

    boton.textContent = numero;
    boton.classList.add("numero");

    boton.addEventListener("click", function () {
      comprobarNumero(numero, boton);
    });

    tablero.appendChild(boton);
  });

  // Iniciamos el cronómetro
  clearInterval(intervalo);

  intervalo = setInterval(function () {
    tiempo++;
    tiempoHTML.textContent = tiempo;
  }, 1000);
}

function comprobarNumero(numero, boton) {
  if (!jugando) {
    return;
  }

  if (numero === siguiente) {
    // Número correcto
    puntos += 2;
    siguiente++;

    boton.classList.add("correcto");
    boton.disabled = true;

    siguienteHTML.textContent = siguiente;
    puntosHTML.textContent = puntos;

    // Comprobamos si ha terminado
    if (siguiente > 12) {
      terminarJuego();
    }
  } else {
    // Número incorrecto
    puntos--;

    if (puntos < 0) {
      puntos = 0;
    }

    puntosHTML.textContent = puntos;

    boton.classList.add("incorrecto");

    setTimeout(function () {
      boton.classList.remove("incorrecto");
    }, 500);
  }
}

function terminarJuego() {
  jugando = false;

  clearInterval(intervalo);

  mensaje.textContent =
    "¡Has ganado! Puntos: " +
    puntos +
    ". Tiempo empleado: " +
    tiempo +
    " segundos.";
}
