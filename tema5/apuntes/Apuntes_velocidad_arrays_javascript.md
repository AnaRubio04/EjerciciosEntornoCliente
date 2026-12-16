# Apuntes de JavaScript: velocidad con setInterval() y uso de arrays

## 1. Cómo hacer que un elemento se mueva cada vez más rápido

En el juego, la X se mueve automáticamente usando `setInterval()`.

```javascript
let velocidadPeligro = 2000;

function iniciarMovimientoPeligro() {
    intervaloPeligro = setInterval(function() {
        colocarPeligro();
        crearTablero();
    }, velocidadPeligro);
}
```

- `setInterval()` repite una función cada cierto tiempo.
- El tiempo se indica en milisegundos.
- `2000` significa 2 segundos.
- Cuanto menor sea el número, más a menudo se ejecuta la función y más rápido parece moverse el peligro.

### Cambiar la velocidad mientras el intervalo está funcionando

Cambiar la variable no modifica un intervalo que ya está creado. Por eso hay que detenerlo y crearlo de nuevo:

```javascript
function aumentarVelocidad() {
    // Detiene el intervalo anterior.
    clearInterval(intervaloPeligro);

    // Reduce el tiempo entre movimientos.
    velocidadPeligro = velocidadPeligro - 200;

    // Evita que se mueva más rápido que cada medio segundo.
    if (velocidadPeligro < 500) {
        velocidadPeligro = 500;
    }

    // Crea otro intervalo con la nueva velocidad.
    iniciarMovimientoPeligro();
}
```

### Aumentar la velocidad cada 10 segundos

Dentro del intervalo del temporizador:

```javascript
if (tiempoRestante > 0 && tiempoRestante % 10 === 0) {
    aumentarVelocidad();
}
```

- `%` obtiene el resto de una división.
- Si `tiempoRestante % 10` da `0`, el número es múltiplo de 10.
- `tiempoRestante > 0` evita cambiar la velocidad cuando la partida llega a cero.

Ejemplo con una partida de 30 segundos:

| Tiempo restante | Intervalo entre movimientos |
|---:|---:|
| 30 segundos | 2000 ms (2 s) |
| 20 segundos | 1800 ms (1,8 s) |
| 10 segundos | 1600 ms (1,6 s) |
| 0 segundos | La partida termina |

**Recuerda:** `clearInterval()` detiene el intervalo anterior; `setInterval()` crea el nuevo.

---

## 2. ¿Cuándo tengo que utilizar un array?

Un array sirve para guardar varios elementos dentro de una misma variable.

Por ejemplo, si necesito guardar las posiciones de todos los segmentos de una serpiente, puedo utilizar un array:

```javascript
let serpiente = [
    { x: 2, y: 3 },
    { x: 1, y: 3 },
    { x: 0, y: 3 }
];
```

Cada elemento del array representa un segmento de la serpiente y cada segmento tiene sus coordenadas.

Puedo acceder a ellos mediante su posición:

```javascript
serpiente[0]; // Primer segmento (la cabeza).
serpiente[1]; // Segundo segmento.
serpiente[2]; // Tercer segmento.
```

### ¿Por qué la serpiente necesita un array?

Porque está formada por varios segmentos y su cantidad puede cambiar mientras jugamos.

```javascript
// Añadir una nueva cabeza al principio.
serpiente.unshift(nuevaCabeza);

// Quitar el último segmento.
serpiente.pop();
```

- `unshift()` añade un elemento al principio.
- `pop()` elimina el último elemento.
- Si la serpiente come, añadimos la cabeza pero no quitamos la cola: así crece.

También podemos recorrer todos sus segmentos:

```javascript
serpiente.forEach(function(segmento) {
    console.log(segmento.x, segmento.y);
});
```

### ¿Por qué el juego de las monedas no necesita un array?

Porque tenemos un único jugador, una única moneda y un único peligro.

```javascript
let jugador = { x: 0, y: 0 };
let moneda = { x: 3, y: 2 };
let peligro = { x: 5, y: 4 };
```

Cada variable guarda un solo objeto con dos propiedades: `x` e `y`.

No necesitamos una colección de monedas ni una colección de peligros, así que no hace falta un array.

---

## 3. Diferencia entre objeto y array

### Objeto: representa un elemento con propiedades

```javascript
let jugador = {
    x: 2,
    y: 4
};
```

Se utiliza cuando quiero representar una cosa concreta con varios datos relacionados.

Accedo a sus propiedades así:

```javascript
jugador.x;
jugador.y;
```

### Array: guarda una colección de elementos

```javascript
let monedas = [
    { x: 2, y: 4 },
    { x: 5, y: 1 },
    { x: 3, y: 6 }
];
```

Se utiliza cuando necesito guardar varios elementos del mismo tipo o una lista que voy a recorrer, añadir o eliminar.

Accedo a sus elementos por índice:

```javascript
monedas[0]; // Primera moneda.
monedas[1]; // Segunda moneda.
```

Y puedo recorrerlos:

```javascript
monedas.forEach(function(moneda) {
    console.log(moneda.x, moneda.y);
});
```

---

## 4. ¿Cómo sé qué tengo que utilizar en un ejercicio?

| Situación del ejercicio | Qué utilizar |
|---|---|
| Un jugador con posición X e Y | Objeto |
| Una moneda con posición X e Y | Objeto |
| Un peligro con posición X e Y | Objeto |
| Una serpiente con muchos segmentos | Array de objetos |
| Varias monedas repartidas por el tablero | Array de objetos |
| Una lista de nombres | Array |
| Un único usuario con nombre y edad | Objeto |
| Varias tareas que hay que mostrar o filtrar | Array de objetos |

### Truco para el examen

Pregúntate:

1. ¿Estoy guardando un único elemento con varias propiedades? Usa un **objeto**.
2. ¿Estoy guardando varios elementos que necesito recorrer, añadir o eliminar? Usa un **array**.
3. ¿Necesito varias propiedades para cada elemento? Puedes guardar **objetos dentro de un array**.

Por ejemplo, una lista de jugadores:

```javascript
let jugadores = [
    { nombre: "Ana", puntos: 10 },
    { nombre: "Luis", puntos: 15 },
    { nombre: "Marta", puntos: 8 }
];
```

Aquí hay un array porque tenemos varios jugadores, y cada jugador es un objeto porque tiene nombre y puntos.

**Idea clave:** un array guarda una colección; un objeto describe un elemento mediante sus propiedades.
