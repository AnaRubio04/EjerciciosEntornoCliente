// ====================================
// VARIABLES DEL JUEGO
// ====================================

// Puntuación
let puntos = 0;

// Ronda actual
let ronda = 0;

// Tiempo de cada ronda
let tiempo = 10;

// Color que hay que buscar
let colorActual = "";

// Temporizador de la cuenta atrás
let intervaloTiempo;

// Comprobar si el juego está activo
let jugando = false;

// Número máximo de rondas
const MAX_RONDAS = 5;

// ====================================
// COLORES DISPONIBLES
// ====================================

const colores = [
  { nombre: "Rojo", codigo: "#e74c3c" },
  { nombre: "Verde", codigo: "#28a745" },
  { nombre: "Azul", codigo: "#3498db" },
  { nombre: "Amarillo", codigo: "#f1c40f" },
  { nombre: "Morado", codigo: "#9b59b6" },
];

// ====================================
// ELEMENTOS HTML
// ====================================

const tablero = document.getElementById("tablero");

const textoPuntos = document.getElementById("puntos");

const textoRonda = document.getElementById("ronda");

const textoTiempo = document.getElementById("tiempo");

const textoColor = document.getElementById("colorObjetivo");

const botonIniciar = document.getElementById("iniciar");

const mensaje = document.getElementById("mensaje");

// ====================================
// FUNCIÓN PARA ELEGIR UN COLOR
// ====================================

function elegirColor() {
  // Generamos un número aleatorio
  let numero = Math.floor(Math.random() * colores.length);

  // Devolvemos un color del array
  return colores[numero];
}

// ====================================
// FUNCIÓN PARA CREAR FAROLILLOS
// ====================================

function crearFarolillos() {
  // Limpiamos los farolillos anteriores
  tablero.innerHTML = "";

  // Número de farolillos según la ronda
  let cantidad = 8 + ronda * 3;

  // Creamos los farolillos
  for (let i = 0; i < cantidad; i++) {
    // Creamos un div
    let farolillo = document.createElement("div");

    // Añadimos su clase
    farolillo.classList.add("farolillo");

    // Elegimos un color aleatorio
    let color = elegirColor();

    // Aplicamos el color al farolillo
    farolillo.style.backgroundColor = color.codigo;

    // Guardamos el nombre del color
    farolillo.dataset.color = color.nombre;

    // Añadimos el farolillo al tablero
    tablero.appendChild(farolillo);

    // ====================================
    // EVENTO CLICK DEL FAROLILLO
    // ====================================

    farolillo.addEventListener("click", function () {
      // Comprobamos que el juego está activo
      if (!jugando) {
        return;
      }

      // Comprobamos si el color coincide
      if (farolillo.dataset.color === colorActual) {
        // Si coincide, sumamos un punto
        puntos++;

        // Actualizamos la puntuación
        textoPuntos.textContent = "Puntos: " + puntos;

        // Eliminamos el farolillo pulsado
        farolillo.remove();
      } else {
        // Si no coincide, restamos un punto
        puntos--;

        // Evitamos tener puntuación negativa
        if (puntos < 0) {
          puntos = 0;
        }

        textoPuntos.textContent = "Puntos: " + puntos;
      }
    });
  }
}

// ====================================
// FUNCIÓN PARA INICIAR UNA RONDA
// ====================================

function iniciarRonda() {
  // Comprobamos si hemos terminado las rondas
  if (ronda >= MAX_RONDAS) {
    finalizarJuego();

    return;
  }

  // Aumentamos la ronda
  ronda++;

  // Actualizamos el texto
  textoRonda.textContent = "Ronda: " + ronda + "/" + MAX_RONDAS;

  // Calculamos el tiempo de la ronda
  // Cada ronda dura 1 segundo menos
  tiempo = 11 - ronda;

  textoTiempo.textContent = "Tiempo: " + tiempo;

  // Elegimos el color que debemos buscar
  let color = elegirColor();

  colorActual = color.nombre;

  // Mostramos el color en pantalla
  textoColor.textContent = color.nombre;

  textoColor.style.color = color.codigo;

  // Creamos los farolillos
  crearFarolillos();

  // Iniciamos la cuenta atrás
  iniciarTemporizador();
}

// ====================================
// FUNCIÓN PARA EL TEMPORIZADOR
// ====================================

function iniciarTemporizador() {
  // Creamos un intervalo que se ejecuta cada segundo
  intervaloTiempo = setInterval(function () {
    // Restamos un segundo
    tiempo--;

    // Actualizamos el texto
    textoTiempo.textContent = "Tiempo: " + tiempo;

    // Si el tiempo llega a cero
    if (tiempo <= 0) {
      // Detenemos el intervalo
      clearInterval(intervaloTiempo);

      // Iniciamos la siguiente ronda
      iniciarRonda();
    }
  }, 1000);
}

// ====================================
// FUNCIÓN PARA INICIAR EL JUEGO
// ====================================

function iniciarJuego() {
  // Evitamos iniciar dos partidas a la vez
  if (jugando) {
    return;
  }

  // Reiniciamos los valores
  puntos = 0;

  ronda = 0;

  tiempo = 10;

  jugando = true;

  // Actualizamos la información
  textoPuntos.textContent = "Puntos: 0";

  textoRonda.textContent = "Ronda: 0/5";

  textoTiempo.textContent = "Tiempo: 10";

  mensaje.textContent = "";

  // Desactivamos el botón
  botonIniciar.disabled = true;

  // Iniciamos la primera ronda
  iniciarRonda();
}

// ====================================
// FUNCIÓN PARA FINALIZAR EL JUEGO
// ====================================

function finalizarJuego() {
  // Desactivamos el juego
  jugando = false;

  // Detenemos el temporizador
  clearInterval(intervaloTiempo);

  // Eliminamos los farolillos
  tablero.innerHTML = "";

  // Mostramos el resultado
  mensaje.textContent = "¡Juego terminado! Puntuación final: " + puntos;

  // Volvemos a activar el botón
  botonIniciar.disabled = false;
}

// ====================================
// EVENTO DEL BOTÓN INICIAR
// ====================================

botonIniciar.addEventListener("click", iniciarJuego);
