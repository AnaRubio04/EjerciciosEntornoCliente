// ====================================
// VARIABLES DEL JUEGO
// ====================================

// Puntuación inicial
let puntos = 0;

// Vidas iniciales
let vidas = 3;

// Tiempo de la partida
let tiempo = 30;

// Tiempo entre la aparición de círculos
let velocidad = 1200;

// Identificadores de los temporizadores
let intervaloCrear;
let intervaloTiempo;

// Guardamos los temporizadores individuales
let temporizadores = [];

// Comprobamos si el juego está activo
let jugando = false;

// ====================================
// ELEMENTOS HTML
// ====================================

const tablero = document.getElementById("tablero");

const textoPuntos = document.getElementById("puntos");

const textoVidas = document.getElementById("vidas");

const textoTiempo = document.getElementById("tiempo");

const botonIniciar = document.getElementById("iniciar");

const mensaje = document.getElementById("mensaje");

// ====================================
// FUNCIÓN PARA CREAR CÍRCULOS
// ====================================

function crearCirculo() {
  // Si el juego ha terminado, no creamos más círculos
  if (!jugando) {
    return;
  }

  // Creamos un nuevo div
  let circulo = document.createElement("div");

  // Añadimos la clase CSS
  circulo.classList.add("circulo");

  // Elegimos un número aleatorio entre 0 y 2
  let numero = Math.floor(Math.random() * 3);

  // Asignamos un color y su puntuación
  if (numero === 0) {
    // Verde: suma 1
    circulo.style.backgroundColor = "green";

    circulo.dataset.puntos = 1;
  } else if (numero === 1) {
    // Azul: suma 2
    circulo.style.backgroundColor = "blue";

    circulo.dataset.puntos = 2;
  } else {
    // Rojo: pierde una vida
    circulo.style.backgroundColor = "red";

    circulo.dataset.puntos = -1;
  }

  // Calculamos una posición aleatoria
  let x = Math.random() * (tablero.clientWidth - 50);

  let y = Math.random() * (tablero.clientHeight - 50);

  // Colocamos el círculo
  circulo.style.left = x + "px";

  circulo.style.top = y + "px";

  // Añadimos el círculo al tablero
  tablero.appendChild(circulo);

  // ====================================
  // EVENTO CLICK DEL CÍRCULO
  // ====================================

  circulo.addEventListener("click", function () {
    // Comprobamos que el juego sigue activo
    if (!jugando) {
      return;
    }

    // Obtenemos los puntos del círculo
    let valor = Number(circulo.dataset.puntos);

    // Si es rojo, perdemos una vida
    if (valor === -1) {
      vidas--;

      textoVidas.textContent = "Vidas: " + vidas;
    } else {
      // Si es verde o azul, sumamos puntos
      puntos += valor;

      textoPuntos.textContent = "Puntos: " + puntos;
    }

    // Eliminamos el círculo pulsado
    eliminarCirculo(circulo);

    // Comprobamos si nos hemos quedado sin vidas
    if (vidas <= 0) {
      finalizarJuego("¡Te has quedado sin vidas!");

      return;
    }

    // Cada vez que llegamos a un múltiplo de 5
    // aumentamos la velocidad de aparición
    if (puntos > 0 && puntos % 5 === 0) {
      aumentarVelocidad();
    }

    // Si llegamos a 20 puntos, ganamos
    if (puntos >= 20) {
      finalizarJuego("¡Has ganado!");
    }
  });

  // ====================================
  // DESAPARICIÓN AUTOMÁTICA
  // ====================================

  // Guardamos el temporizador para poder cancelarlo
  let temporizador = setTimeout(function () {
    eliminarCirculo(circulo);
  }, 3000);

  temporizadores.push(temporizador);
}

// ====================================
// FUNCIÓN PARA ELIMINAR CÍRCULOS
// ====================================

function eliminarCirculo(circulo) {
  // Eliminamos el elemento si sigue en el tablero
  if (circulo.parentElement === tablero) {
    circulo.remove();
  }
}

// ====================================
// FUNCIÓN PARA AUMENTAR LA VELOCIDAD
// ====================================

function aumentarVelocidad() {
  // Detenemos el intervalo anterior
  clearInterval(intervaloCrear);

  // Reducimos el tiempo de aparición
  velocidad -= 150;

  // Establecemos una velocidad mínima
  if (velocidad < 300) {
    velocidad = 300;
  }

  // Creamos un nuevo intervalo con la velocidad actual
  iniciarCreacion();
}

// ====================================
// FUNCIÓN PARA INICIAR LA CREACIÓN
// ====================================

function iniciarCreacion() {
  intervaloCrear = setInterval(function () {
    crearCirculo();
  }, velocidad);
}

// ====================================
// FUNCIÓN PARA INICIAR EL JUEGO
// ====================================

function iniciarJuego() {
  // Evitamos iniciar varias partidas a la vez
  if (jugando) {
    return;
  }

  // Reiniciamos las variables
  puntos = 0;

  vidas = 3;

  tiempo = 30;

  velocidad = 1200;

  jugando = true;

  // Actualizamos la información
  textoPuntos.textContent = "Puntos: 0";

  textoVidas.textContent = "Vidas: 3";

  textoTiempo.textContent = "Tiempo: 30";

  mensaje.textContent = "";

  // Limpiamos los círculos anteriores
  tablero.innerHTML = "";

  // Cancelamos temporizadores de partidas anteriores
  temporizadores.forEach(function (id) {
    clearTimeout(id);
  });

  temporizadores = [];

  // Desactivamos el botón de inicio
  botonIniciar.disabled = true;

  // Creamos el primer círculo
  crearCirculo();

  // Empezamos a crear círculos automáticamente
  iniciarCreacion();

  // ====================================
  // CUENTA ATRÁS
  // ====================================

  intervaloTiempo = setInterval(function () {
    tiempo--;

    textoTiempo.textContent = "Tiempo: " + tiempo;

    // Cuando llega a cero termina el juego
    if (tiempo <= 0) {
      finalizarJuego("¡Se acabó el tiempo!");
    }
  }, 1000);
}

// ====================================
// FUNCIÓN PARA FINALIZAR EL JUEGO
// ====================================

function finalizarJuego(texto) {
  // Cambiamos el estado del juego
  jugando = false;

  // Detenemos los intervalos
  clearInterval(intervaloCrear);

  clearInterval(intervaloTiempo);

  // Cancelamos los temporizadores pendientes
  temporizadores.forEach(function (id) {
    clearTimeout(id);
  });

  temporizadores = [];

  // Eliminamos todos los círculos
  tablero.innerHTML = "";

  // Mostramos el resultado
  mensaje.textContent = texto + " Puntuación final: " + puntos;

  // Volvemos a activar el botón
  botonIniciar.disabled = false;
}

// ====================================
// EVENTO DEL BOTÓN INICIAR
// ====================================

botonIniciar.addEventListener("click", iniciarJuego);
