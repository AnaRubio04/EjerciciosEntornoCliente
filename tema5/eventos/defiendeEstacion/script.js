// ==========================================
// 1. SELECCIONAR ELEMENTOS DEL HTML
// ==========================================

const tablero = document.getElementById("tablero");
const palabraUsuario = document.getElementById("palabraUsuario");

const puntosHTML = document.getElementById("puntos");
const vidasHTML = document.getElementById("vidas");
const tiempoHTML = document.getElementById("tiempo");
const recordHTML = document.getElementById("record");

const mensajeHTML = document.getElementById("mensaje");

const btnEmpezar = document.getElementById("btnEmpezar");
const btnReiniciar = document.getElementById("btnReiniciar");

// ==========================================
// 2. VARIABLES GLOBALES
// ==========================================

let filas = 10;
let columnas = 10;

let puntos = 0;
let vidas = 3;
let tiempoRestante = 60;

let meteoritos = [];

let jugando = false;

// Temporizadores
let intervaloMovimiento;
let intervaloCreacion;
let intervaloTiempo;

// Velocidades
let velocidadMovimiento = 500;
let frecuenciaCreacion = 2000;

// Palabras disponibles
let palabras = [
  "SOL",
  "LUNA",
  "PLANETA",
  "ESTRELLA",
  "COMETA",
  "GALAXIA",
  "ESPACIO",
  "SATURNO",
  "MARTE",
  "VENUS",
];

// ==========================================
// 3. INICIAR JUEGO
// ==========================================

function iniciarJuego() {
  // Detener intervalos anteriores
  detenerIntervalos();

  // Reiniciar variables
  puntos = 0;
  vidas = 3;
  tiempoRestante = 60;

  meteoritos = [];

  velocidadMovimiento = 500;
  frecuenciaCreacion = 2000;

  jugando = true;

  // Actualizar HTML
  puntosHTML.textContent = puntos;
  vidasHTML.textContent = vidas;
  tiempoHTML.textContent = tiempoRestante;

  mensajeHTML.textContent = "";

  palabraUsuario.value = "";
  palabraUsuario.disabled = false;

  // Dibujar tablero vacío
  crearTablero();

  // Iniciar temporizadores
  iniciarMovimiento();
  iniciarCreacion();
  iniciarTemporizador();

  palabraUsuario.focus();
}

// ==========================================
// 4. CREAR TABLERO
// ==========================================

function crearTablero() {
  // Vaciar tablero
  tablero.innerHTML = "";

  // Establecer columnas
  tablero.style.gridTemplateColumns = `repeat(${columnas}, 40px)`;

  // Recorrer filas
  for (let y = 0; y < filas; y++) {
    // Recorrer columnas
    for (let x = 0; x < columnas; x++) {
      let casilla = document.createElement("div");

      casilla.classList.add("casilla");

      // Comprobar si hay meteoritos en esta posición
      meteoritos.forEach(function (meteorito, indice) {
        if (meteorito.x === x && meteorito.y === y) {
          let elemento = document.createElement("button");

          elemento.textContent = meteorito.palabra;

          elemento.classList.add("meteorito");

          // Guardar posición del meteorito en el array
          elemento.dataset.indice = indice;

          casilla.appendChild(elemento);
        }
      });

      // Añadir casilla al tablero
      tablero.appendChild(casilla);
    }
  }
}

// ==========================================
// 5. CREAR METEORITO
// ==========================================

function crearMeteorito() {
  if (!jugando) {
    return;
  }

  // Elegir palabra aleatoria
  let indicePalabra = Math.floor(Math.random() * palabras.length);

  let palabra = palabras[indicePalabra];

  // Elegir dirección aleatoria: 0, 1, 2 o 3
  let direccion = Math.floor(Math.random() * 4);

  // Crear objeto meteorito
  let meteorito = {
    palabra: palabra,
    x: 0,
    y: 0,
    direccion: "",
  };

  // APARECE ARRIBA
  if (direccion === 0) {
    meteorito.x = Math.floor(Math.random() * columnas);
    meteorito.y = 0;
    meteorito.direccion = "abajo";
  }

  // APARECE ABAJO
  else if (direccion === 1) {
    meteorito.x = Math.floor(Math.random() * columnas);
    meteorito.y = filas - 1;
    meteorito.direccion = "arriba";
  }

  // APARECE A LA IZQUIERDA
  else if (direccion === 2) {
    meteorito.x = 0;
    meteorito.y = Math.floor(Math.random() * filas);
    meteorito.direccion = "derecha";
  }

  // APARECE A LA DERECHA
  else {
    meteorito.x = columnas - 1;
    meteorito.y = Math.floor(Math.random() * filas);
    meteorito.direccion = "izquierda";
  }

  // Añadir meteorito al array
  meteoritos.push(meteorito);

  // Actualizar tablero
  crearTablero();
}

// ==========================================
// 6. MOVER METEORITOS
// ==========================================

function moverMeteoritos() {
  if (!jugando) {
    return;
  }

  // Recorrer todos los meteoritos
  meteoritos.forEach(function (meteorito) {
    if (meteorito.direccion === "abajo") {
      meteorito.y++;
    } else if (meteorito.direccion === "arriba") {
      meteorito.y--;
    } else if (meteorito.direccion === "derecha") {
      meteorito.x++;
    } else if (meteorito.direccion === "izquierda") {
      meteorito.x--;
    }
  });

  // Guardar cantidad anterior
  let cantidadAnterior = meteoritos.length;

  // Eliminar meteoritos que salen del tablero
  meteoritos = meteoritos.filter(function (meteorito) {
    return (
      meteorito.x >= 0 &&
      meteorito.x < columnas &&
      meteorito.y >= 0 &&
      meteorito.y < filas
    );
  });

  // Calcular meteoritos perdidos
  let perdidos = cantidadAnterior - meteoritos.length;

  // Restar vidas
  if (perdidos > 0) {
    vidas -= perdidos;

    actualizarVidas();
  }

  // Dibujar tablero actualizado
  crearTablero();

  // Comprobar si se ha perdido
  if (vidas <= 0) {
    terminarJuego();
  }
}

// ==========================================
// 7. INICIAR MOVIMIENTO AUTOMÁTICO
// ==========================================

function iniciarMovimiento() {
  clearInterval(intervaloMovimiento);

  intervaloMovimiento = setInterval(moverMeteoritos, velocidadMovimiento);
}

// ==========================================
// 8. INICIAR APARICIÓN AUTOMÁTICA
// ==========================================

function iniciarCreacion() {
  clearInterval(intervaloCreacion);

  intervaloCreacion = setInterval(crearMeteorito, frecuenciaCreacion);
}

// ==========================================
// 9. CAPTURAR METEORITO CON TECLADO
// ==========================================

palabraUsuario.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    evento.preventDefault();

    if (!jugando) {
      return;
    }

    capturarMeteorito();
  }
});

function capturarMeteorito() {
  // Recuperar palabra escrita
  let palabra = palabraUsuario.value.trim().toUpperCase();

  // Buscar palabra en el array
  let indice = meteoritos.findIndex(function (meteorito) {
    return meteorito.palabra === palabra;
  });

  // Si existe
  if (indice !== -1) {
    // Eliminar meteorito
    meteoritos.splice(indice, 1);

    // Sumar un punto
    puntos++;

    actualizarPuntos();

    crearTablero();
  }

  // Limpiar input
  palabraUsuario.value = "";
}

// ==========================================
// 10. CAPTURAR METEORITO CON RATÓN
// ==========================================

tablero.addEventListener("click", function (evento) {
  if (!jugando) {
    return;
  }

  // Comprobar si se ha pulsado un meteorito
  if (evento.target.classList.contains("meteorito")) {
    let indice = Number(evento.target.dataset.indice);

    // Comprobar que el índice sigue siendo válido
    if (indice >= 0 && indice < meteoritos.length) {
      // Eliminar meteorito
      meteoritos.splice(indice, 1);

      // Sumar dos puntos
      puntos += 2;

      actualizarPuntos();

      crearTablero();
    }
  }
});

// ==========================================
// 11. ACTUALIZAR PUNTUACIÓN
// ==========================================

function actualizarPuntos() {
  puntosHTML.textContent = puntos;
}

// ==========================================
// 12. ACTUALIZAR VIDAS
// ==========================================

function actualizarVidas() {
  vidasHTML.textContent = vidas;
}

// ==========================================
// 13. INICIAR TEMPORIZADOR
// ==========================================

function iniciarTemporizador() {
  clearInterval(intervaloTiempo);

  intervaloTiempo = setInterval(function () {
    if (!jugando) {
      return;
    }

    tiempoRestante--;

    tiempoHTML.textContent = tiempoRestante;

    // Aumentar dificultad cada 10 segundos
    if (tiempoRestante > 0 && tiempoRestante % 10 === 0) {
      aumentarDificultad();
    }

    // Comprobar si se ha terminado el tiempo
    if (tiempoRestante <= 0) {
      terminarJuego();
    }
  }, 1000);
}

// ==========================================
// 14. AUMENTAR DIFICULTAD
// ==========================================

function aumentarDificultad() {
  // Aumentar frecuencia de aparición
  frecuenciaCreacion -= 200;

  if (frecuenciaCreacion < 600) {
    frecuenciaCreacion = 600;
  }

  // Aumentar velocidad de movimiento
  velocidadMovimiento -= 50;

  if (velocidadMovimiento < 150) {
    velocidadMovimiento = 150;
  }

  // Reiniciar intervalos con las nuevas velocidades
  iniciarCreacion();

  iniciarMovimiento();
}

// ==========================================
// 15. TERMINAR JUEGO
// ==========================================

function terminarJuego() {
  if (!jugando) {
    return;
  }

  jugando = false;

  // Detener temporizadores
  detenerIntervalos();

  palabraUsuario.disabled = true;

  // Guardar última puntuación
  localStorage.setItem("lastScore", puntos);

  // Recuperar récord anterior
  let mejorPuntuacion = Number(localStorage.getItem("bestScore")) || 0;

  // Comprobar si hay nuevo récord
  if (puntos > mejorPuntuacion) {
    mejorPuntuacion = puntos;

    localStorage.setItem("bestScore", mejorPuntuacion);
  }

  // Mostrar récord
  recordHTML.textContent = mejorPuntuacion;

  // Mostrar resultado
  mensajeHTML.textContent =
    "Partida terminada. Puntuación: " +
    puntos +
    " | Récord: " +
    mejorPuntuacion;
}

// ==========================================
// 16. DETENER TODOS LOS INTERVALOS
// ==========================================

function detenerIntervalos() {
  clearInterval(intervaloMovimiento);

  clearInterval(intervaloCreacion);

  clearInterval(intervaloTiempo);
}

// ==========================================
// 17. REINICIAR JUEGO
// ==========================================

function reiniciarJuego() {
  iniciarJuego();
}

// ==========================================
// 18. EVENTOS DE LOS BOTONES
// ==========================================

btnEmpezar.addEventListener("click", function () {
  iniciarJuego();
});

btnReiniciar.addEventListener("click", function () {
  reiniciarJuego();
});

// ==========================================
// 19. MOSTRAR RÉCORD AL CARGAR
// ==========================================

recordHTML.textContent = localStorage.getItem("bestScore") || 0;
