# Elementos que aparecen desde todas las direcciones

En un tablero, cada casilla tiene dos coordenadas:

- `x`: indica la columna. Aumenta hacia la derecha.
- `y`: indica la fila. Aumenta hacia abajo.

La esquina superior izquierda es `(0, 0)`.

```text
          x →
       0   1   2   3   4
    ┌───┬───┬───┬───┬───┐
 y 0│   │   │   │   │   │  ← arriba
 ↓  ├───┼───┼───┼───┼───┤
   1│   │   │   │   │   │
    ├───┼───┼───┼───┼───┤
   2│   │   │   │   │   │
    ├───┼───┼───┼───┼───┤
   3│   │   │   │   │   │  ← abajo
    └───┴───┴───┴───┴───┘
```

## 1. Aparecer desde arriba

El elemento aparece en una columna aleatoria y en la primera fila.

```javascript
let elemento = {
    x: Math.floor(Math.random() * columnas),
    y: 0
};
```

Para que baje, aumentamos `y`:

```javascript
elemento.y++;
```

Ejemplo: empieza en `(2, 0)` y después baja a `(2, 1)`, `(2, 2)`, etc.

## 2. Aparecer desde abajo

El elemento aparece en una fila aleatoria y en la última fila.

```javascript
let elemento = {
    x: Math.floor(Math.random() * columnas),
    y: filas - 1
};
```

Para que suba, reducimos `y`:

```javascript
elemento.y--;
```

Ejemplo: empieza en `(2, 4)` y después sube a `(2, 3)`, `(2, 2)`, etc.

## 3. Aparecer desde la izquierda

El elemento aparece en la primera columna y en una fila aleatoria.

```javascript
let elemento = {
    x: 0,
    y: Math.floor(Math.random() * filas)
};
```

Para que avance hacia la derecha, aumentamos `x`:

```javascript
elemento.x++;
```

Ejemplo: empieza en `(0, 2)` y avanza a `(1, 2)`, `(2, 2)`, etc.

## 4. Aparecer desde la derecha

El elemento aparece en la última columna y en una fila aleatoria.

```javascript
let elemento = {
    x: columnas - 1,
    y: Math.floor(Math.random() * filas)
};
```

Para que avance hacia la izquierda, reducimos `x`:

```javascript
elemento.x--;
```

Ejemplo: empieza en `(4, 2)` y avanza a `(3, 2)`, `(2, 2)`, etc.

## Resumen rápido

| Dirección de aparición | Coordenada inicial | Movimiento |
|---|---|---|
| Desde arriba | `x` aleatoria, `y = 0` | `y++` |
| Desde abajo | `x` aleatoria, `y = filas - 1` | `y--` |
| Desde la izquierda | `x = 0`, `y` aleatoria | `x++` |
| Desde la derecha | `x = columnas - 1`, `y` aleatoria | `x--` |

**Truco para recordar:** `x` mueve a izquierda/derecha y `y` mueve arriba/abajo. En una cuadrícula HTML, `y++` baja y `y--` sube.

---

# Ejemplo completo: elementos que aparecen desde las cuatro direcciones

Este ejemplo crea elementos que aparecen desde un borde aleatorio y se mueven hacia el borde contrario. Se guardan en un array de objetos.

```javascript
let filas = 8;
let columnas = 8;

let elementos = [];

// Crea un elemento desde una dirección aleatoria
function crearElemento() {
    let direccion = Math.floor(Math.random() * 4);
    let elemento = {};

    if (direccion === 0) {
        // Aparece arriba y baja
        elemento.x = Math.floor(Math.random() * columnas);
        elemento.y = 0;
        elemento.direccion = "abajo";

    } else if (direccion === 1) {
        // Aparece abajo y sube
        elemento.x = Math.floor(Math.random() * columnas);
        elemento.y = filas - 1;
        elemento.direccion = "arriba";

    } else if (direccion === 2) {
        // Aparece a la izquierda y va a la derecha
        elemento.x = 0;
        elemento.y = Math.floor(Math.random() * filas);
        elemento.direccion = "derecha";

    } else {
        // Aparece a la derecha y va a la izquierda
        elemento.x = columnas - 1;
        elemento.y = Math.floor(Math.random() * filas);
        elemento.direccion = "izquierda";
    }

    elementos.push(elemento);
}

// Mueve todos los elementos según su dirección
function moverElementos() {
    elementos.forEach(function(elemento) {
        if (elemento.direccion === "abajo") {
            elemento.y++;
        } else if (elemento.direccion === "arriba") {
            elemento.y--;
        } else if (elemento.direccion === "derecha") {
            elemento.x++;
        } else if (elemento.direccion === "izquierda") {
            elemento.x--;
        }
    });

    // Elimina los elementos que ya han salido del tablero
    elementos = elementos.filter(function(elemento) {
        return elemento.x >= 0 &&
               elemento.x < columnas &&
               elemento.y >= 0 &&
               elemento.y < filas;
    });
}

// Crea un elemento cada segundo
let intervaloCreacion = setInterval(crearElemento, 1000);

// Mueve los elementos cada medio segundo
let intervaloMovimiento = setInterval(moverElementos, 500);
```

## ¿Qué hace cada parte?

1. `elementos` es un array porque puede haber varios elementos al mismo tiempo.
2. Cada elemento es un objeto con `x`, `y` y `direccion`.
3. `Math.floor(Math.random() * 4)` genera un número entre `0` y `3` para elegir el borde.
4. `push()` añade el nuevo objeto al array.
5. `forEach()` recorre todos los elementos para moverlos.
6. `filter()` conserva solamente los elementos que siguen dentro del tablero.
7. `setInterval()` repite una función cada cierto tiempo.

## Dibujarlos en el tablero

Dentro de la función que crea las casillas, puedes comprobar si algún elemento está en la posición actual:

```javascript
elementos.forEach(function(elemento) {
    if (elemento.x === x && elemento.y === y) {
        casilla.textContent = "☄️";
    }
});
```

Este fragmento se coloca después de crear la casilla y antes de añadirla al tablero con `appendChild(casilla)`. Las variables `x` e `y` son las coordenadas de la casilla que estás creando en los bucles.

## Detener los intervalos

Cuando termine el juego, hay que detener los dos intervalos para que los elementos dejen de aparecer y moverse:

```javascript
clearInterval(intervaloCreacion);
clearInterval(intervaloMovimiento);
```

Si reinicias el juego, también debes detener los intervalos anteriores antes de crear otros nuevos. Así evitas que se acumulen varios temporizadores.

## Errores habituales

- Para aparecer arriba, no uses `y = filas - 1`: eso es abajo.
- Para aparecer a la izquierda, usa `x = 0`.
- Para aparecer a la derecha, usa `x = columnas - 1`.
- Recuerda que `y++` baja, no sube.
- Si hay varios elementos, guarda los objetos en un array.
- No olvides eliminar los elementos que salen del tablero.
