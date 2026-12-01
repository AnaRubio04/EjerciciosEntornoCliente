# Apuntes de JavaScript: ordenar arrays con `sort()`

## 1. ¿Para qué sirve `sort()`?

El método `sort()` ordena los elementos de un array.

``` js
const numeros = [8, 2, 5, 1, 10];

numeros.sort();

console.log(numeros);
```

**Importante:** si no se le pasa una función comparadora, `sort()`
convierte los elementos a texto y los ordena según el orden de los
caracteres. Por eso, con números puede dar un resultado inesperado.

``` js
const numeros = [1, 20, 3, 100];

numeros.sort();

console.log(numeros); // [1, 100, 20, 3]
```

Para ordenar números correctamente, utiliza una función comparadora.

------------------------------------------------------------------------

## 2. Ordenar números

### Ascendente: de menor a mayor

``` js
const numeros = [8, 2, 5, 1, 10];

numeros.sort((a, b) => a - b);

console.log(numeros); // [1, 2, 5, 8, 10]
```

### Descendente: de mayor a menor

``` js
const numeros = [8, 2, 5, 1, 10];

numeros.sort((a, b) => b - a);

console.log(numeros); // [10, 8, 5, 2, 1]
```

**Truco para memorizar:**

  Orden           Comparador
  --------------- ------------
  Menor a mayor   `a - b`
  Mayor a menor   `b - a`

------------------------------------------------------------------------

## 3. ¿Qué son `a` y `b`?

En `sort((a, b) => ...)`, JavaScript compara dos elementos cada vez:

-   `a`: uno de los elementos que se están comparando.
-   `b`: el otro elemento.

La función debe devolver un número:

  Resultado       Qué significa
  --------------- ------------------------------------------
  Menor que `0`   `a` debe ir antes que `b`.
  Mayor que `0`   `b` debe ir antes que `a`.
  Igual a `0`     Se consideran iguales para ese criterio.

Ejemplo:

``` js
const numeros = [7, 3, 5];

numeros.sort((a, b) => a - b);
```

Si se compara `3` con `7`, `3 - 7` da `-4`. Como es negativo, el `3`
debe ir antes.

No necesitas memorizar qué parejas compara internamente JavaScript: lo
importante es saber qué devuelve el comparador.

------------------------------------------------------------------------

## 4. Ordenar cadenas de texto

Para ordenar palabras puedes utilizar `localeCompare()`.

### Orden alfabético

``` js
const nombres = ["Laura", "Ana", "Carlos"];

nombres.sort((a, b) => a.localeCompare(b));

console.log(nombres); // Ana, Carlos, Laura
```

### Orden alfabético inverso

``` js
const nombres = ["Laura", "Ana", "Carlos"];

nombres.sort((a, b) => b.localeCompare(a));

console.log(nombres); // Laura, Carlos, Ana
```

`localeCompare()` compara textos teniendo en cuenta las reglas del
idioma.

------------------------------------------------------------------------

## 5. Ordenar fechas

Para ordenar fechas de más antigua a más reciente:

``` js
const fechas = [
    new Date("2026-10-08"),
    new Date("2026-10-01"),
    new Date("2026-10-05")
];

fechas.sort((a, b) => a - b);

console.log(fechas);
```

También puedes convertir las fechas dentro del comparador:

``` js
incidencias.sort((a, b) => {
    return new Date(a.createdAt) - new Date(b.createdAt);
});
```

-   `a - b`: más antigua primero.
-   `b - a`: más reciente primero.

------------------------------------------------------------------------

## 6. Ordenar objetos por una propiedad

Cuando tenemos un array de objetos, accedemos a la propiedad que
queremos ordenar.

### Ejemplo: ordenar personas por edad

``` js
const personas = [
    { nombre: "Ana", edad: 22 },
    { nombre: "Luis", edad: 18 },
    { nombre: "Marta", edad: 25 }
];

personas.sort((a, b) => a.edad - b.edad);

console.log(personas);
```

De menor a mayor edad.

Para mayor a menor:

``` js
personas.sort((a, b) => b.edad - a.edad);
```

### Ordenar objetos por nombre

``` js
personas.sort((a, b) => a.nombre.localeCompare(b.nombre));
```

**Regla:** utiliza la propiedad después de `a` y `b`:

-   Números: `a.edad - b.edad`.
-   Texto: `a.nombre.localeCompare(b.nombre)`.
-   Fechas: `new Date(a.fecha) - new Date(b.fecha)`.

------------------------------------------------------------------------

## 7. Ordenar por varias condiciones

A veces hay que ordenar primero por un criterio y, si hay empate, por
otro.

### Ejemplo: prioridad y fecha de creación

Queremos: 1. Primero las incidencias de mayor prioridad. 2. Si tienen la
misma prioridad, primero la más antigua.

``` js
const PESOS = {
    critical: 4,
    high: 3,
    normal: 2,
    low: 1
};

incidencias.sort((a, b) => {
    // Primer criterio: prioridad
    const diferencia = PESOS[b.priority] - PESOS[a.priority];

    if (diferencia !== 0) {
        return diferencia;
    }

    // Segundo criterio: fecha más antigua
    return new Date(a.createdAt) - new Date(b.createdAt);
});
```

**Cómo funciona:** - Si las prioridades son diferentes, se ordenan por
prioridad. - Si tienen la misma prioridad, se comparan las fechas.

### Ejemplo: poner primero una categoría concreta

``` js
incidencias.sort((a, b) => {
    if (a.category === "network" && b.category !== "network") {
        return -1;
    }

    if (b.category === "network" && a.category !== "network") {
        return 1;
    }

    return 0;
});
```

Las incidencias de categoría `network` aparecen primero. Las demás
quedan detrás.

------------------------------------------------------------------------

## 8. `reverse()`: invertir un array

`reverse()` invierte el orden actual de los elementos.

``` js
const numeros = [1, 2, 3, 4];

numeros.reverse();

console.log(numeros); // [4, 3, 2, 1]
```

También modifica el array original.

Puedes combinarlo con `sort()`:

``` js
const numeros = [8, 2, 5, 1];

numeros.sort((a, b) => a - b);
numeros.reverse();

console.log(numeros); // [8, 5, 2, 1]
```

Para ordenar directamente de mayor a menor, normalmente es más sencillo
usar `b - a`.

------------------------------------------------------------------------

## 9. ¿`sort()` modifica el array original?

Sí. `sort()` ordena el propio array.

``` js
const numeros = [5, 1, 3];

const ordenados = numeros.sort((a, b) => a - b);

console.log(numeros);  // [1, 3, 5]
console.log(ordenados); // [1, 3, 5]
```

Si quieres conservar el original, crea una copia:

``` js
const numeros = [5, 1, 3];

const ordenados = [...numeros].sort((a, b) => a - b);

console.log(numeros);   // [5, 1, 3]
console.log(ordenados); // [1, 3, 5]
```

También puedes usar:

``` js
const ordenados = numeros.slice().sort((a, b) => a - b);
```

------------------------------------------------------------------------

## 10. Ejemplos completos para practicar

### Ejemplo 1: productos por precio

``` js
const productos = [
    { nombre: "Teclado", precio: 30 },
    { nombre: "Ratón", precio: 15 },
    { nombre: "Monitor", precio: 120 }
];

// Más barato primero
productos.sort((a, b) => a.precio - b.precio);

console.table(productos);
```

### Ejemplo 2: alumnos por nota, de mayor a menor

``` js
const alumnos = [
    { nombre: "Ana", nota: 8 },
    { nombre: "Luis", nota: 6 },
    { nombre: "Marta", nota: 9 }
];

alumnos.sort((a, b) => b.nota - a.nota);

console.table(alumnos);
```

### Ejemplo 3: incidencias por prioridad

``` js
const PESOS = {
    critical: 4,
    high: 3,
    normal: 2,
    low: 1
};

const incidencias = [
    { id: 1, priority: "normal" },
    { id: 2, priority: "critical" },
    { id: 3, priority: "high" }
];

incidencias.sort((a, b) => {
    return (PESOS[b.priority] ?? 0) - (PESOS[a.priority] ?? 0);
});

console.table(incidencias);
```

------------------------------------------------------------------------

## 11. Errores habituales

1.  **Ordenar números sin comparador.**\
    `sort()` sin función comparadora ordena como texto.

2.  **Confundir ascendente y descendente.**

    -   `a - b`: ascendente.
    -   `b - a`: descendente.

3.  **Olvidar que se trabaja con objetos.**\
    Para ordenar por edad hay que escribir `a.edad - b.edad`, no
    `a - b`.

4.  **No copiar el array cuando se quiere conservar el original.**\
    `sort()` modifica el array sobre el que se ejecuta.

5.  **No tener en cuenta los empates.**\
    Si hay un segundo criterio, hay que comprobar si el primer
    comparador ha devuelto `0`.

------------------------------------------------------------------------

## 12. Chuleta rápida

  ----------------------------------------------------------------------------------------------------
  Quiero ordenar...                   Código
  ----------------------------------- ----------------------------------------------------------------
  Números de menor a mayor            `array.sort((a, b) => a - b)`

  Números de mayor a menor            `array.sort((a, b) => b - a)`

  Texto alfabéticamente               `array.sort((a, b) => a.localeCompare(b))`

  Texto al revés                      `array.sort((a, b) => b.localeCompare(a))`

  Objetos por número                  `array.sort((a, b) => a.propiedad - b.propiedad)`

  Objetos por texto                   `array.sort((a, b) => a.propiedad.localeCompare(b.propiedad))`

  Fechas, antigua primero             `array.sort((a, b) => new Date(a.fecha) - new Date(b.fecha))`

  Fechas, reciente primero            `array.sort((a, b) => new Date(b.fecha) - new Date(a.fecha))`

  No modificar el original            `[...array].sort((a, b) => a - b)`

  Invertir el orden actual            `array.reverse()`
  ----------------------------------------------------------------------------------------------------

------------------------------------------------------------------------

## 13. Mini ejercicios

Intenta resolverlos utilizando `sort()`:

1.  Ordena `[9, 2, 7, 1, 5]` de menor a mayor.
2.  Ordena `[9, 2, 7, 1, 5]` de mayor a menor.
3.  Ordena `["Pedro", "Ana", "Luis"]` alfabéticamente.
4.  Ordena un array de alumnos por su nota, de mayor a menor.
5.  Ordena un array de incidencias por fecha, de más antigua a más
    reciente.
6.  Ordena incidencias primero por prioridad y, en caso de empate, por
    fecha.

### Soluciones

``` js
// 1
numeros.sort((a, b) => a - b);

// 2
numeros.sort((a, b) => b - a);

// 3
nombres.sort((a, b) => a.localeCompare(b));

// 4
alumnos.sort((a, b) => b.nota - a.nota);

// 5
incidencias.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

// 6
incidencias.sort((a, b) => {
    const diferencia = PESOS[b.priority] - PESOS[a.priority];

    if (diferencia !== 0) {
        return diferencia;
    }

    return new Date(a.createdAt) - new Date(b.createdAt);
});
```
