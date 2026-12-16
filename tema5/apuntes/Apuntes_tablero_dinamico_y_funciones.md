# Apuntes: tablero dinámico y funciones de JavaScript

Apuntes para practicar ejercicios como Snake en JavaScript, usando HTML,
CSS y JavaScript sin clases.

------------------------------------------------------------------------

## 1. ¿Qué es un tablero dinámico?

Un tablero dinámico se crea desde JavaScript, en lugar de escribir todas
sus casillas manualmente en HTML. Podemos pedir al usuario el número de
filas y columnas mediante un formulario y crear las casillas
automáticamente.

Por ejemplo, 8 filas y 10 columnas generan 80 casillas.

## 2. HTML: formulario y contenedor

``` html
<form id="formulario">
    <label for="filas">Filas:</label>
    <input type="number" id="filas" min="5" max="20" required>

    <label for="columnas">Columnas:</label>
    <input type="number" id="columnas" min="5" max="20" required>

    <button type="submit">Crear tablero</button>
</form>

<div id="tablero"></div>
```

El formulario recoge el tamaño. El `div` con id `tablero` será el lugar
donde JavaScript dibujará las casillas.

## 3. CSS: preparar el tablero

``` css
#tablero {
    display: grid;
    gap: 2px;
    width: max-content;
}

.casilla {
    width: 30px;
    height: 30px;
    background-color: lightgray;
    border: 1px solid gray;
}
```

`display: grid` organiza las casillas en filas y columnas.

## 4. JavaScript: recoger los elementos

``` javascript
const formulario = document.getElementById("formulario");
const inputFilas = document.getElementById("filas");
const inputColumnas = document.getElementById("columnas");
const tablero = document.getElementById("tablero");

let filas = 0;
let columnas = 0;
```

-   `getElementById()` busca un elemento HTML por su id.
-   `filas` y `columnas` guardan el tamaño del tablero.

## 5. Recoger el envío del formulario

``` javascript
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    filas = Number(inputFilas.value);
    columnas = Number(inputColumnas.value);

    crearTablero();
});
```

1.  `addEventListener("submit", ...)` espera al envío del formulario.
2.  `evento.preventDefault()` evita que la página se recargue.
3.  `.value` obtiene lo que ha escrito el usuario.
4.  `Number()` convierte el texto en número.
5.  `crearTablero()` llama a la función que construye las casillas.

## 6. Crear las casillas con dos bucles

``` javascript
function crearTablero() {
    tablero.innerHTML = "";

    tablero.style.gridTemplateColumns = `repeat(${columnas}, 30px)`;

    for (let fila = 0; fila < filas; fila++) {
        for (let columna = 0; columna < columnas; columna++) {
            let casilla = document.createElement("div");

            casilla.classList.add("casilla");

            tablero.appendChild(casilla);
        }
    }
}
```

Explicación:

-   `tablero.innerHTML = ""`: vacía el tablero antes de volver a
    crearlo, para que no se acumulen casillas.
-   `gridTemplateColumns`: indica cuántas columnas tendrá la cuadrícula.
    Por ejemplo, `repeat(10, 30px)` crea 10 columnas de 30 píxeles.
-   El primer `for` recorre las filas.
-   El segundo `for` recorre las columnas de cada fila.
-   `document.createElement("div")` crea una casilla nueva.
-   `classList.add("casilla")` le añade la clase CSS.
-   `appendChild(casilla)` introduce la casilla dentro del tablero.

Usamos dos bucles porque recorremos dos dimensiones: filas y columnas.
Por cada fila se crean todas sus columnas.

------------------------------------------------------------------------

## 7. Funciones y métodos útiles

### `createElement()`

Crea un elemento HTML desde JavaScript.

``` javascript
let casilla = document.createElement("div");
```

Lo crea, pero todavía no lo añade a la página.

### `appendChild()`

Añade un elemento dentro de otro.

``` javascript
tablero.appendChild(casilla);
```

### `innerHTML`

Permite consultar o cambiar el contenido HTML de un elemento.

``` javascript
tablero.innerHTML = "";
```

Deja vacío el contenido del tablero.

### `classList.add()`

Añade una clase CSS a un elemento.

``` javascript
casilla.classList.add("serpiente");
```

También existen:

``` javascript
casilla.classList.remove("serpiente"); // Quita una clase
casilla.classList.toggle("serpiente"); // La añade o la quita
casilla.classList.contains("serpiente"); // Devuelve true o false
```

### `some()`

Comprueba si al menos un elemento de un array cumple una condición.
Devuelve `true` o `false`.

``` javascript
let numeros = [2, 4, 6, 8];

let hayMayor = numeros.some(function(numero) {
    return numero > 5;
});

console.log(hayMayor); // true
```

En Snake, sirve para comprobar si una casilla ya está ocupada por una
parte de la serpiente:

``` javascript
let chocaConCuerpo = serpiente.some(function(segmento) {
    return segmento.x === nuevaCabeza.x &&
           segmento.y === nuevaCabeza.y;
});
```

-   `serpiente` es el array que contiene los segmentos.
-   `segmento` representa cada parte que se está comprobando.
-   Comparamos sus coordenadas `x` e `y` con las de `nuevaCabeza`.
-   Si encuentra una coincidencia, devuelve `true`.
-   `&&` significa Y: las dos comparaciones deben ser verdaderas.

### `unshift()`

Añade un elemento al principio de un array.

``` javascript
let numeros = [2, 3, 4];

numeros.unshift(1);

console.log(numeros); // [1, 2, 3, 4]
```

En Snake añade la nueva cabeza al principio:

``` javascript
serpiente.unshift(nuevaCabeza);
```

### `pop()`

Elimina el último elemento de un array.

``` javascript
let numeros = [1, 2, 3];

numeros.pop();

console.log(numeros); // [1, 2]
```

En Snake elimina la cola cuando la serpiente se mueve normalmente:

``` javascript
serpiente.unshift(nuevaCabeza);
serpiente.pop();
```

Primero se añade la cabeza y después se elimina la cola. Así avanza sin
cambiar de longitud.

**Cuando come una manzana, no eliminamos la cola**, por lo que la
serpiente crece.

### `push()`

Añade un elemento al final de un array.

``` javascript
let numeros = [1, 2];

numeros.push(3);

console.log(numeros); // [1, 2, 3]
```

### `forEach()`

Recorre todos los elementos de un array y ejecuta una función para cada
uno.

``` javascript
let frutas = ["manzana", "pera", "plátano"];

frutas.forEach(function(fruta) {
    console.log(fruta);
});
```

### `find()`

Busca el primer elemento que cumple una condición y lo devuelve. Si no
encuentra ninguno, devuelve `undefined`.

``` javascript
let numeros = [3, 7, 10, 15];

let encontrado = numeros.find(function(numero) {
    return numero > 8;
});

console.log(encontrado); // 10
```

### `filter()`

Devuelve un array nuevo con todos los elementos que cumplen una
condición.

``` javascript
let numeros = [2, 5, 8, 11];

let mayores = numeros.filter(function(numero) {
    return numero > 5;
});

console.log(mayores); // [8, 11]
```

## 8. Diferencias entre los métodos

  Método        ¿Qué hace?                    ¿Qué devuelve o modifica?
  ------------- ----------------------------- ---------------------------
  `some()`      Comprueba si alguno cumple    `true` o `false`
  `forEach()`   Recorre todos los elementos   No crea un array nuevo
  `find()`      Busca el primero que cumple   Elemento o `undefined`
  `filter()`    Busca todos los que cumplen   Un array nuevo
  `unshift()`   Añade al principio            Modifica el array
  `push()`      Añade al final                Modifica el array
  `pop()`       Elimina el último             Modifica el array

## 9. Coordenadas del tablero

Podemos representar una posición con dos coordenadas:

``` javascript
let posicion = {
    x: 3,
    y: 2
};
```

-   `x` representa la columna.
-   `y` representa la fila.

Mover una casilla:

``` javascript
posicion.x++; // Derecha
posicion.x--; // Izquierda
posicion.y++; // Abajo
posicion.y--; // Arriba
```

Mantén el mismo criterio durante todo el ejercicio: aquí `x` es la
columna e `y` es la fila.

## 10. Chuleta para el examen

``` javascript
// Obtener un elemento HTML
document.getElementById("tablero");

// Crear un elemento
document.createElement("div");

// Añadirlo dentro de otro
tablero.appendChild(casilla);

// Vaciar un elemento
tablero.innerHTML = "";

// Añadir una clase CSS
casilla.classList.add("casilla");

// Comprobar si algún elemento cumple una condición
array.some(function(elemento) {
    return condicion;
});

// Añadir al principio
array.unshift(elemento);

// Añadir al final
array.push(elemento);

// Eliminar el último
array.pop();

// Convertir texto en número
Number(input.value);

// Evitar el comportamiento predeterminado del formulario
evento.preventDefault();
```

## 11. Ejercicio para practicar

Crea un tablero dinámico que:

1.  Pida al usuario el número de filas y columnas.
2.  Cree las casillas con dos bucles `for`.
3.  Cada casilla tenga la clase CSS `casilla`.
4.  Al enviar el formulario otra vez, vacíe el tablero anterior y cree
    uno nuevo con el tamaño elegido.

**Consejo:** escribe primero el HTML, después el CSS y finalmente el
JavaScript. No necesitas utilizar clases de JavaScript para resolver
este ejercicio.
