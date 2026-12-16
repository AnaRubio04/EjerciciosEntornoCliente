# Apuntes de JavaScript: eventos, temporizadores y juegos

Estos apuntes están pensados para practicar juegos sencillos en
**JavaScript nativo**, manipulando el HTML y CSS desde JavaScript.

------------------------------------------------------------------------

## 1. Seleccionar elementos del HTML

``` javascript
const tablero = document.getElementById("tablero");
const jugador = document.getElementById("jugador");
const boton = document.getElementById("iniciar");
```

-   `getElementById("...")`: obtiene un elemento por su `id`.
-   `querySelector("...")`: obtiene el primer elemento que coincide con
    un selector CSS.
-   `querySelectorAll("...")`: obtiene todos los elementos que
    coinciden.

## 2. Eventos

Los eventos permiten ejecutar código cuando el usuario hace algo.

### Clic

``` javascript
boton.addEventListener("click", function () {
    console.log("Has pulsado el botón");
});
```

### Teclado

``` javascript
document.addEventListener("keydown", function (evento) {
    console.log(evento.key);

    if (evento.key === "ArrowRight") {
        console.log("Mover a la derecha");
    }

    if (evento.key === " ") {
        console.log("Has pulsado espacio");
    }
});
```

-   `keydown`: cuando se pulsa una tecla.
-   `keyup`: cuando se suelta una tecla.
-   `evento.key`: indica qué tecla se ha pulsado.

### Formulario

``` javascript
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    console.log("Formulario procesado sin recargar la página");
});
```

`preventDefault()` evita la acción predeterminada del navegador, como
recargar la página al enviar un formulario.

## 3. Temporizadores

### setInterval: repetir una acción

``` javascript
let intervalo;

function iniciar() {
    intervalo = setInterval(function () {
        console.log("Esto se repite cada segundo");
    }, 1000);
}
```

La estructura es:

``` javascript
let identificador = setInterval(funcion, milisegundos);
```

### clearInterval: detener un intervalo

``` javascript
clearInterval(intervalo);
```

Hay que guardar el identificador que devuelve `setInterval` para poder
detenerlo.

### setTimeout: ejecutar una sola vez después de esperar

``` javascript
let temporizador = setTimeout(function () {
    console.log("Han pasado tres segundos");
}, 3000);
```

### clearTimeout: cancelar un timeout pendiente

``` javascript
clearTimeout(temporizador);
```

**Regla rápida:** - Algo que se repite: `setInterval`. - Algo que sucede
una sola vez después de esperar: `setTimeout`. - Parar un intervalo:
`clearInterval`. - Cancelar un timeout: `clearTimeout`.

## 4. Crear un tablero con tamaño definido

El tablero es un elemento HTML que actúa como zona de juego. Lo habitual
es establecer sus dimensiones en CSS.

### HTML

``` html
<div id="tablero"></div>
```

### CSS

``` css
#tablero {
    width: 600px;
    height: 400px;
    border: 2px solid black;
    position: relative;
    overflow: hidden;
    background-color: #eeeeee;
}
```

Propiedades importantes:

-   `width`: anchura del tablero.
-   `height`: altura del tablero.
-   `position: relative`: hace que los elementos posicionados
    absolutamente dentro del tablero tomen el tablero como referencia.
-   `overflow: hidden`: oculta las partes de los elementos que
    sobresalen visualmente del tablero.

Para colocar un objeto dentro del tablero:

``` css
.objeto {
    width: 30px;
    height: 30px;
    position: absolute;
}
```

**Importante:** `overflow: hidden` solo recorta visualmente lo que
sobresale. No impide por sí solo que JavaScript coloque un objeto fuera.
Para mantenerlo dentro hay que comprobar sus coordenadas.

## 5. Obtener el tamaño del tablero desde JavaScript

En lugar de repetir las medidas a mano, podemos leerlas del elemento:

``` javascript
const tablero = document.getElementById("tablero");

const anchoTablero = tablero.clientWidth;
const altoTablero = tablero.clientHeight;

console.log(anchoTablero);
console.log(altoTablero);
```

`clientWidth` y `clientHeight` devuelven las dimensiones interiores del
elemento, sin contar el borde.

Para conocer el tamaño de un objeto:

``` javascript
const anchoObjeto = 30;
const altoObjeto = 30;
```

Si el objeto mide 30 píxeles y el tablero mide 600, su coordenada
izquierda máxima será 570:

``` javascript
const xMaxima = anchoTablero - anchoObjeto;
```

La fórmula general es:

``` text
coordenada máxima = tamaño del tablero - tamaño del objeto
```

## 6. Generar posiciones aleatorias dentro del tablero

`Math.random()` devuelve un número aleatorio mayor o igual que 0 y menor
que 1.

``` javascript
console.log(Math.random());
```

Para obtener un entero entre 0 y 99:

``` javascript
let numero = Math.floor(Math.random() * 100);
```

Para obtener una posición horizontal válida:

``` javascript
const x = Math.floor(Math.random() * (anchoTablero - anchoObjeto + 1));
```

Para obtener una posición vertical válida:

``` javascript
const y = Math.floor(Math.random() * (altoTablero - altoObjeto + 1));
```

El `+ 1` permite incluir también la última posición válida.

## 7. Crear un objeto aleatorio dentro del tablero

### HTML

``` html
<div id="tablero"></div>
<button id="crear">Crear objeto</button>
```

### CSS

``` css
#tablero {
    width: 600px;
    height: 400px;
    border: 2px solid black;
    position: relative;
    overflow: hidden;
}

.objeto {
    width: 30px;
    height: 30px;
    background-color: tomato;
    position: absolute;
}
```

### JavaScript

``` javascript
const tablero = document.getElementById("tablero");
const boton = document.getElementById("crear");

boton.addEventListener("click", crearObjeto);

function crearObjeto() {
    const objeto = document.createElement("div");
    objeto.classList.add("objeto");

    const anchoObjeto = 30;
    const altoObjeto = 30;

    const anchoTablero = tablero.clientWidth;
    const altoTablero = tablero.clientHeight;

    const x = Math.floor(
        Math.random() * (anchoTablero - anchoObjeto + 1)
    );

    const y = Math.floor(
        Math.random() * (altoTablero - altoObjeto + 1)
    );

    objeto.style.left = x + "px";
    objeto.style.top = y + "px";

    tablero.appendChild(objeto);
}
```

**Qué ocurre paso a paso:**

1.  Se crea un `div` nuevo con `createElement`.
2.  Se le asigna la clase CSS `objeto`.
3.  Se obtiene el tamaño interior del tablero.
4.  Se calcula una coordenada aleatoria válida para X y para Y.
5.  Se aplican las coordenadas con `left` y `top`.
6.  Se introduce el objeto dentro del tablero con `appendChild`.

## 8. Crear objetos automáticamente cada cierto tiempo

``` javascript
let intervalo;

function iniciarJuego() {
    intervalo = setInterval(function () {
        crearObjeto();
    }, 2000);
}

function pararJuego() {
    clearInterval(intervalo);
}
```

Cada dos segundos se ejecuta `crearObjeto`. Al llamar a `pararJuego`,
dejan de generarse objetos.

Para evitar iniciar varios intervalos accidentalmente:

``` javascript
let intervalo = null;

function iniciarJuego() {
    if (intervalo !== null) {
        return;
    }

    intervalo = setInterval(crearObjeto, 2000);
}

function pararJuego() {
    clearInterval(intervalo);
    intervalo = null;
}
```

## 9. Arrays para almacenar objetos del juego

Un array permite guardar todos los objetos que están activos.

``` javascript
let objetos = [];
```

Para guardar un objeto:

``` javascript
let objeto = {
    x: 100,
    y: 50,
    velocidad: 5
};

objetos.push(objeto);
```

Para recorrerlos:

``` javascript
for (let i = 0; i < objetos.length; i++) {
    console.log(objetos[i].x);
    console.log(objetos[i].y);
}
```

Propiedades útiles:

  -----------------------------------------------------------------------
  Método                              Uso
  ----------------------------------- -----------------------------------
  `push(elemento)`                    Añade al final

  `pop()`                             Elimina el último

  `shift()`                           Elimina el primero

  `unshift(elemento)`                 Añade al principio

  `splice(posicion, cantidad)`        Elimina o sustituye elementos

  `slice()`                           Devuelve una copia parcial

  `filter(funcion)`                   Crea un array con los elementos que
                                      cumplen una condición

  `includes(valor)`                   Comprueba si existe un valor
  -----------------------------------------------------------------------

## 10. Eliminar elementos mientras recorremos un array

Si eliminamos con `splice` mientras recorremos de izquierda a derecha,
los elementos siguientes se desplazan una posición. Podemos saltarnos
uno sin querer.

Una solución sencilla es recorrer desde el final:

``` javascript
for (let i = objetos.length - 1; i >= 0; i--) {
    if (objetos[i].y > 400) {
        objetos.splice(i, 1);
    }
}
```

También podemos crear otro array con `filter`:

``` javascript
let objetosActivos = objetos.filter(objeto => objeto.y <= 400);
```

`filter` no elimina elementos del array original: devuelve otro array.

## 11. Copiar arrays: cuidado con las referencias

### Esto NO crea una copia independiente

``` javascript
let original = [1, 2, 3];
let copia = original;
```

Las dos variables apuntan al mismo array. Si modificamos una, cambia lo
que vemos desde la otra.

### Copia superficial de un array

``` javascript
let copia1 = [...original];
let copia2 = original.slice();
```

Se crea otro array, pero si contiene objetos, los objetos internos
siguen siendo compartidos.

### Copia profunda para datos compatibles

``` javascript
let copiaProfunda = structuredClone(original);
```

Esto permite copiar también los objetos y arrays internos.

## 12. Mantener al jugador dentro del tablero

Supongamos:

-   Tablero: 600 × 400.
-   Jugador: 40 × 40.
-   Coordenadas iniciales: `x = 0`, `y = 0`.

``` javascript
let x = 0;
let y = 0;

const anchoJugador = 40;
const altoJugador = 40;

document.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowRight") {
        x += 10;
    }

    if (evento.key === "ArrowLeft") {
        x -= 10;
    }

    if (evento.key === "ArrowDown") {
        y += 10;
    }

    if (evento.key === "ArrowUp") {
        y -= 10;
    }

    // Corregir los límites.
    x = Math.max(0, Math.min(x, tablero.clientWidth - anchoJugador));
    y = Math.max(0, Math.min(y, tablero.clientHeight - altoJugador));

    jugador.style.left = x + "px";
    jugador.style.top = y + "px";
});
```

La expresión:

``` javascript
Math.max(0, Math.min(x, limite))
```

mantiene `x` entre 0 y el límite máximo.

## 13. Estado del juego: iniciar y terminar

Es útil tener una variable que indique si la partida está activa.

``` javascript
let jugando = false;
let intervaloGeneracion = null;

function iniciarJuego() {
    if (jugando) {
        return;
    }

    jugando = true;

    intervaloGeneracion = setInterval(function () {
        crearObjeto();
    }, 2000);
}

function terminarJuego() {
    jugando = false;

    clearInterval(intervaloGeneracion);
    intervaloGeneracion = null;
}
```

Si el juego utiliza varios intervalos, hay que guardar y detener cada
uno.

Antes de realizar una acción también se puede comprobar el estado:

``` javascript
if (!jugando) {
    return;
}
```

## 14. Resumen de fórmulas y patrones

  ----------------------------------------------------------------------------------------------------
  Necesidad                           Código
  ----------------------------------- ----------------------------------------------------------------
  Número aleatorio entre 0 y 9        `Math.floor(Math.random() * 10)`

  Posición X aleatoria válida         `Math.floor(Math.random() * (anchoTablero - anchoObjeto + 1))`

  Posición Y aleatoria válida         `Math.floor(Math.random() * (altoTablero - altoObjeto + 1))`

  Añadir elemento                     `array.push(elemento)`

  Eliminar posición                   `array.splice(i, 1)`

  Recorrer desde el final             `for (let i = array.length - 1; i >= 0; i--)`

  Copiar array                        `[...array]`

  Filtrar array                       `array.filter(condicion)`

  Detener intervalo                   `clearInterval(id)`

  Detener timeout                     `clearTimeout(id)`
  ----------------------------------------------------------------------------------------------------

------------------------------------------------------------------------

# 15. Ejercicios para practicar

## Ejercicio 1. Crear círculos aleatorios

Crea un tablero de 500 × 350 píxeles.

-   Al pulsar un botón debe aparecer un círculo.
-   Cada círculo tendrá 30 × 30 píxeles.
-   Su posición será aleatoria.
-   Ningún círculo debe sobresalir del tablero.

## Ejercicio 2. Generación automática

Partiendo del ejercicio anterior:

-   Los círculos aparecerán automáticamente cada segundo.
-   Guarda todos los círculos en un array.
-   Añade un botón para detener la generación.
-   Añade otro botón para eliminar todos los círculos.

## Ejercicio 3. Atrapar objetos

-   Los objetos aparecen aleatoriamente.
-   Al pulsar uno, desaparece.
-   Cada clic suma un punto.
-   La partida dura 20 segundos.
-   Al finalizar, deja de generar objetos.

## Ejercicio 4. Jugador y obstáculos

-   Crea un jugador dentro del tablero.
-   Muévelo con las flechas.
-   Genera obstáculos aleatoriamente.
-   El jugador no puede salir del tablero.
-   Guarda los obstáculos en un array.

## Ejercicio 5. Mini juego completo

Combina los ejercicios anteriores:

-   Inicio de partida.
-   Objetos aleatorios.
-   Movimiento del jugador.
-   Puntuación.
-   Vidas.
-   Temporizador.
-   Fin de partida y reinicio.

**Consejo para el examen:** intenta identificar primero qué elementos
necesitas guardar, qué eventos deben escucharse, qué acciones se repiten
y qué condiciones hacen terminar el juego. Después programa cada parte
en una función.
