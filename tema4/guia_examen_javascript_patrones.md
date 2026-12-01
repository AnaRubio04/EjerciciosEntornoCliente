# GUÍA DE EXAMEN --- JAVASCRIPT, POO Y PATRONES DE DISEÑO

> Guía de estudio basada en el PDF **«Funciones, arrays y objetos
> definidos»**. Incluye una explicación práctica para reconocer qué
> patrón utilizar, cómo estructurarlo y cómo aplicarlo en ejercicios.
> Los ejemplos están escritos en JavaScript con módulos ES.

------------------------------------------------------------------------

## 1. Qué es un patrón de diseño

Un patrón de diseño es una solución reutilizable y probada para un
problema habitual del desarrollo de software.

Sirve para: - Organizar mejor el código. - Reducir dependencias y
complejidad. - Facilitar el mantenimiento y las ampliaciones. - Repartir
responsabilidades entre clases.

### Familias principales

  -----------------------------------------------------------------------
  Familia                 Qué resuelve            Pregunta que debes
                                                  hacerte
  ----------------------- ----------------------- -----------------------
  Creacionales            Cómo crear objetos      ¿Cómo y quién crea los
                                                  objetos?

  Estructurales           Cómo se relacionan o    ¿Cómo conecto o
                          componen objetos        simplifico varias
                                                  clases?

  Comportamentales        Cómo colaboran y se     ¿Cómo se comunican o
                          comunican objetos       cambian su
                                                  comportamiento?
  -----------------------------------------------------------------------

**Regla para el examen:** no se trata de poner patrones por poner. Elige
el que resuelve el problema descrito en el enunciado y justifica por
qué.

------------------------------------------------------------------------

# PARTE I. PATRONES CREACIONALES

Se centran en crear objetos de forma flexible y desacoplada.

## 2. Singleton

### ¿Qué problema resuelve?

Necesitamos que exista una única instancia de una clase durante la
ejecución de la aplicación y que las distintas partes puedan acceder a
ella.

### ¿Cuándo utilizarlo?

-   Un registro único de pedidos.
-   Una configuración compartida.
-   Un logger que centraliza mensajes.
-   Un gestor compartido.

### Estructura típica

``` javascript
export class Registro {

    static instancia;

    constructor() {
        if (Registro.instancia) {
            return Registro.instancia;
        }

        this.datos = [];
        Registro.instancia = this;
    }

    agregar(dato) {
        this.datos.push(dato);
    }

    obtenerTodos() {
        return [...this.datos];
    }

    vaciar() {
        this.datos = [];
    }
}

// Se crea y exporta la instancia compartida
export const registro = new Registro();
```

### Cómo se utiliza desde otro archivo

``` javascript
import { registro } from "./Registro.js";

registro.agregar("Pedido 1");
console.log(registro.obtenerTodos());
```

### Cómo reconocerlo en un enunciado

Busca expresiones como: - «Una única instancia». - «Un único registro
para toda la aplicación». - «Todos los módulos deben compartir los
mismos datos». - «Un punto único de acceso».

### Qué debes recordar

-   `static instancia` guarda la instancia de la clase.
-   El constructor comprueba si ya existe.
-   Si existe, devuelve la instancia existente.
-   Si no existe, inicializa los datos y la guarda.
-   Se exporta una instancia para compartirla.

**Error típico:** crear un array independiente en cada módulo. Entonces
cada parte trabajaría con datos distintos.

------------------------------------------------------------------------

## 3. Factory Method / Factory

### ¿Qué problema resuelve?

Centraliza la creación de objetos cuando existen diferentes tipos y no
queremos que el código principal tenga que conocer todas las clases
concretas.

### ¿Cuándo utilizarlo?

-   Crear distintos tipos de productos.
-   Crear distintos tipos de usuarios.
-   Crear vehículos según su tipo.
-   Crear figuras geométricas según una opción.

### Ejemplo

Clases de producto:

``` javascript
export class Portatil {
    constructor(nombre, precio, ram) {
        this.nombre = nombre;
        this.precio = Number(precio);
        this.ram = Number(ram);
        this.categoria = "portatil";
    }
}

export class Monitor {
    constructor(nombre, precio, pulgadas) {
        this.nombre = nombre;
        this.precio = Number(precio);
        this.pulgadas = Number(pulgadas);
        this.categoria = "monitor";
    }
}
```

Factory:

``` javascript
import { Portatil } from "../modelos/Portatil.js";
import { Monitor } from "../modelos/Monitor.js";

export class ProductoFactory {

    static crearProducto(tipo, nombre, precio, extra) {

        if (tipo === "portatil") {
            return new Portatil(nombre, precio, extra);
        }

        if (tipo === "monitor") {
            return new Monitor(nombre, precio, extra);
        }

        throw new Error("Tipo no válido");
    }
}
```

Uso:

``` javascript
let producto = ProductoFactory.crearProducto(
    "portatil",
    "HP",
    750,
    16
);
```

### Cómo reconocerlo

-   «Hay varios tipos de objetos».
-   «Según la opción elegida, se crea una clase diferente».
-   «Centralizar la creación».
-   «No quiero instanciar directamente las clases desde el programa
    principal».

### Qué debes recordar

-   Cada tipo tiene su propia clase.
-   Factory recibe un identificador o tipo.
-   Usa `if`, `else if` o `switch` para decidir.
-   Devuelve un objeto con `new`.
-   Conviene lanzar un error si el tipo no existe.

**Error típico:** poner toda la lógica de creación en el formulario o en
`app.js`. La idea es que Factory se encargue de crear.

------------------------------------------------------------------------

## 4. Builder

### ¿Qué problema resuelve?

Permite construir un objeto paso a paso cuando tiene varios datos,
algunos obligatorios y otros opcionales.

### ¿Cuándo utilizarlo?

-   Pedidos con cantidad, prioridad, observaciones y opciones.
-   Reservas con servicios adicionales.
-   Usuarios con configuraciones opcionales.
-   Productos configurables.

### Ejemplo

Clase final:

``` javascript
export class Pedido {
    constructor(nombre, producto, cantidad, prioridad, garantia) {
        this.nombre = nombre;
        this.producto = producto;
        this.cantidad = cantidad;
        this.prioridad = prioridad;
        this.garantia = garantia;
    }
}
```

Builder:

``` javascript
import { Pedido } from "../modelos/Pedido.js";

export class PedidoBuilder {

    constructor(nombre, producto) {
        // Datos obligatorios
        this.nombre = nombre;
        this.producto = producto;

        // Valores por defecto
        this.cantidad = 1;
        this.prioridad = "normal";
        this.garantia = false;
    }

    conCantidad(cantidad) {
        this.cantidad = Number(cantidad);
        return this;
    }

    conPrioridad(prioridad) {
        this.prioridad = prioridad;
        return this;
    }

    conGarantia(garantia) {
        this.garantia = garantia;
        return this;
    }

    build() {
        if (!this.nombre.trim()) {
            throw new Error("El nombre es obligatorio");
        }

        if (!this.producto) {
            throw new Error("El producto es obligatorio");
        }

        if (this.cantidad <= 0) {
            throw new Error("Cantidad incorrecta");
        }

        return new Pedido(
            this.nombre,
            this.producto,
            this.cantidad,
            this.prioridad,
            this.garantia
        );
    }
}
```

Uso:

``` javascript
let pedido = new PedidoBuilder("Ana", producto)
    .conCantidad(2)
    .conPrioridad("alta")
    .conGarantia(true)
    .build();
```

### Cómo reconocerlo

-   «Objeto con muchos parámetros».
-   «Hay datos obligatorios y opcionales».
-   «Se configura paso a paso».
-   «Quiero encadenar métodos».
-   «Debe tener valores por defecto».

### Qué debes recordar

-   El `constructor` del Builder recibe los datos obligatorios.
-   Los opcionales se inicializan con valores por defecto.
-   Cada método `con...()` modifica una propiedad y devuelve `this`.
-   `build()` valida y devuelve el objeto final con `new`.

**¿Por qué `return this`?** Devuelve el propio Builder para poder
encadenar llamadas.

**¿Por qué `build()`?** Es el método que termina la construcción y
devuelve el objeto definitivo.

**Error típico:** olvidar `return this` en uno de los métodos. Se rompe
el encadenamiento.

------------------------------------------------------------------------

## 5. Prototype

### ¿Qué problema resuelve?

Permite crear objetos nuevos a partir de un objeto existente,
reutilizando sus propiedades y comportamiento mediante el prototipo.

### ¿Cuándo utilizarlo?

-   Cuando quieres crear objetos basados en un modelo existente.
-   Cuando necesitas clonar o reutilizar una configuración inicial.
-   Cuando varios objetos comparten una estructura de partida.

### Ejemplo con `Object.create()`

``` javascript
const persona = {
    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
};

const ana = Object.create(persona);
ana.nombre = "Ana";

console.log(ana.saludar());
```

`ana` tiene como prototipo a `persona`, por eso puede utilizar
`saludar()`.

### Cómo reconocerlo

-   «Crear objetos a partir de otro objeto».
-   «Clonar un objeto existente».
-   «Reutilizar un prototipo».

------------------------------------------------------------------------

## 6. Comparación de patrones creacionales

  Si el enunciado dice...                   Patrón
  ----------------------------------------- -----------
  Una única instancia compartida            Singleton
  Crear diferentes tipos según una opción   Factory
  Construir un objeto con muchas opciones   Builder
  Crear objetos basados en otro objeto      Prototype

### Diferencia fundamental entre Factory y Builder

-   **Factory:** decide QUÉ clase de objeto crear.
-   **Builder:** decide CÓMO configurar y construir un objeto.

Ejemplo combinado: 1. Factory crea un portátil. 2. Builder crea un
pedido que contiene ese portátil. 3. Singleton guarda el pedido.

------------------------------------------------------------------------

# PARTE II. PATRONES ESTRUCTURALES

Se centran en la composición de clases y objetos y en cómo se
relacionan.

## 7. Adapter

### ¿Qué problema resuelve?

Permite que dos clases con interfaces diferentes puedan trabajar juntas.

### ¿Cuándo utilizarlo?

-   Una clase externa tiene métodos con nombres distintos.
-   Un sistema antiguo debe conectarse con uno nuevo.
-   Dos servicios devuelven datos con formatos diferentes.

### Ejemplo

``` javascript
// Sistema que ya existe
class ServicioAntiguo {
    obtenerDatosAntiguos() {
        return "Datos del sistema antiguo";
    }
}

// Adaptador
class AdaptadorServicio {
    constructor(servicio) {
        this.servicio = servicio;
    }

    obtenerDatos() {
        return this.servicio.obtenerDatosAntiguos();
    }
}

let servicio = new AdaptadorServicio(new ServicioAntiguo());

console.log(servicio.obtenerDatos());
```

**Idea clave:** Adapter adapta una interfaz a otra que el código cliente
espera.

------------------------------------------------------------------------

## 8. Decorator

### ¿Qué problema resuelve?

Añade o modifica comportamientos dinámicamente sin tener que modificar
la clase original.

### ¿Cuándo utilizarlo?

-   Añadir funcionalidades opcionales.
-   Añadir logs o caché.
-   Ampliar una tarea con características adicionales.
-   Combinar funcionalidades sin crear muchas subclases.

### Ejemplo sencillo

``` javascript
class Tarea {
    ejecutar() {
        console.log("Ejecutando tarea");
    }
}

class TareaUrgente {
    constructor(tarea) {
        this.tarea = tarea;
    }

    ejecutar() {
        console.log("Prioridad urgente");
        this.tarea.ejecutar();
    }
}

let tarea = new TareaUrgente(new Tarea());
tarea.ejecutar();
```

**Idea clave:** envolver un objeto para añadirle comportamiento.

------------------------------------------------------------------------

## 9. Proxy

### ¿Qué problema resuelve?

Coloca un objeto intermediario que controla el acceso a otro objeto.

### ¿Cuándo utilizarlo?

-   Comprobar permisos.
-   Validar accesos.
-   Registrar operaciones.
-   Cargar recursos solo cuando se necesitan.

### Ejemplo

``` javascript
const usuario = {
    nombre: "Ana"
};

const proxy = new Proxy(usuario, {
    get(objeto, propiedad) {
        console.log("Accediendo a:", propiedad);
        return objeto[propiedad];
    }
});

console.log(proxy.nombre);
```

**Idea clave:** Proxy controla el acceso al objeto real.

------------------------------------------------------------------------

## 10. Facade (Fachada)

### ¿Qué problema resuelve?

Simplifica el uso de un sistema complejo ofreciendo una interfaz
sencilla.

### ¿Cuándo utilizarlo?

-   Hay muchas clases que deben coordinarse.
-   El código cliente no debería conocer todos los detalles.
-   Quieres ofrecer una única operación sencilla.

### Ejemplo

``` javascript
class Audio {
    iniciar() {
        console.log("Audio iniciado");
    }
}

class Video {
    iniciar() {
        console.log("Vídeo iniciado");
    }
}

class ReproductorFacade {
    constructor() {
        this.audio = new Audio();
        this.video = new Video();
    }

    reproducir() {
        this.audio.iniciar();
        this.video.iniciar();
    }
}

let reproductor = new ReproductorFacade();
reproductor.reproducir();
```

**Idea clave:** Facade simplifica varias operaciones detrás de un único
método.

------------------------------------------------------------------------

## 11. Composite

### ¿Qué problema resuelve?

Permite tratar de la misma manera objetos individuales y grupos de
objetos dentro de una estructura jerárquica.

### ¿Cuándo utilizarlo?

-   Carpetas y archivos.
-   Departamentos y empleados.
-   Componentes organizados en árbol.
-   Estructuras parte-todo.

### Ejemplo sencillo

``` javascript
class Archivo {
    constructor(nombre) {
        this.nombre = nombre;
    }

    mostrar() {
        console.log(this.nombre);
    }
}

class Carpeta {
    constructor(nombre) {
        this.nombre = nombre;
        this.elementos = [];
    }

    agregar(elemento) {
        this.elementos.push(elemento);
    }

    mostrar() {
        console.log(this.nombre);

        this.elementos.forEach(elemento => {
            elemento.mostrar();
        });
    }
}

let carpeta = new Carpeta("Documentos");
carpeta.agregar(new Archivo("examen.pdf"));
carpeta.agregar(new Archivo("apuntes.pdf"));

carpeta.mostrar();
```

**Idea clave:** tratar un elemento individual y un conjunto de elementos
de forma uniforme.

------------------------------------------------------------------------

## 12. Comparación de patrones estructurales

  Si el enunciado dice...                Patrón
  -------------------------------------- -----------
  Adaptar una interfaz incompatible      Adapter
  Añadir funcionalidades a un objeto     Decorator
  Controlar el acceso a otro objeto      Proxy
  Simplificar un sistema complejo        Facade
  Trabajar con estructuras jerárquicas   Composite

------------------------------------------------------------------------

# PARTE III. PATRONES COMPORTAMENTALES

Definen cómo los objetos se comunican y colaboran entre sí.

## 13. Observer

### ¿Qué problema resuelve?

Permite que varios objetos reciban notificaciones automáticamente cuando
cambia otro objeto.

### ¿Cuándo utilizarlo?

-   Actualizar la interfaz cuando cambian los datos.
-   Notificar a varios módulos.
-   Sistemas basados en eventos.
-   Suscripciones a cambios.

### Ejemplo

``` javascript
class Observador {
    actualizar(mensaje) {
        console.log("Notificación:", mensaje);
    }
}

class Emisor {
    constructor() {
        this.observadores = [];
    }

    suscribir(observador) {
        this.observadores.push(observador);
    }

    notificar(mensaje) {
        this.observadores.forEach(obs => {
            obs.actualizar(mensaje);
        });
    }
}

let emisor = new Emisor();

let usuario1 = new Observador();
let usuario2 = new Observador();

emisor.suscribir(usuario1);
emisor.suscribir(usuario2);

emisor.notificar("Hay nuevos datos");
```

**Idea clave:** un objeto cambia y notifica a sus suscriptores.

------------------------------------------------------------------------

## 14. Strategy

### ¿Qué problema resuelve?

Permite intercambiar diferentes algoritmos o formas de realizar una
tarea sin llenar el programa de condicionales.

### ¿Cuándo utilizarlo?

-   Diferentes formas de calcular un precio.
-   Distintos métodos de pago.
-   Algoritmos de ordenación.
-   Diferentes validaciones.

### Ejemplo

``` javascript
class PagoTarjeta {
    pagar(cantidad) {
        console.log("Pago con tarjeta:", cantidad);
    }
}

class PagoPaypal {
    pagar(cantidad) {
        console.log("Pago con PayPal:", cantidad);
    }
}

class ProcesadorPago {
    constructor(estrategia) {
        this.estrategia = estrategia;
    }

    realizarPago(cantidad) {
        this.estrategia.pagar(cantidad);
    }
}

let pago = new ProcesadorPago(new PagoTarjeta());
pago.realizarPago(100);

pago = new ProcesadorPago(new PagoPaypal());
pago.realizarPago(100);
```

**Idea clave:** varias estrategias intercambiables para realizar la
misma operación.

------------------------------------------------------------------------

## 15. Command

### ¿Qué problema resuelve?

Encapsula una acción en un objeto para poder ejecutarla, guardarla o
deshacerla.

### ¿Cuándo utilizarlo?

-   Deshacer y rehacer.
-   Botones que ejecutan acciones.
-   Historial de acciones.
-   Programar acciones para ejecutarlas posteriormente.

### Ejemplo

``` javascript
class Luz {
    encender() {
        console.log("Luz encendida");
    }
}

class EncenderLuzCommand {
    constructor(luz) {
        this.luz = luz;
    }

    ejecutar() {
        this.luz.encender();
    }
}

class Boton {
    constructor(comando) {
        this.comando = comando;
    }

    pulsar() {
        this.comando.ejecutar();
    }
}

let luz = new Luz();
let comando = new EncenderLuzCommand(luz);
let boton = new Boton(comando);

boton.pulsar();
```

**Idea clave:** convertir una acción en un objeto independiente.

------------------------------------------------------------------------

## 16. Mediator

### ¿Qué problema resuelve?

Centraliza la comunicación entre varios objetos para evitar que tengan
que conocerse directamente entre sí.

### ¿Cuándo utilizarlo?

-   Muchos componentes se comunican entre sí.
-   Un formulario tiene campos relacionados.
-   Un chat con varios usuarios.
-   Quieres centralizar los eventos.

### Ejemplo

``` javascript
class Mediador {
    constructor() {
        this.componentes = [];
    }

    registrar(componente) {
        this.componentes.push(componente);
    }

    enviar(mensaje, emisor) {
        this.componentes.forEach(componente => {
            if (componente !== emisor) {
                componente.recibir(mensaje);
            }
        });
    }
}

class Usuario {
    constructor(nombre, mediador) {
        this.nombre = nombre;
        this.mediador = mediador;
        mediador.registrar(this);
    }

    enviar(mensaje) {
        this.mediador.enviar(mensaje, this);
    }

    recibir(mensaje) {
        console.log(this.nombre + " recibe: " + mensaje);
    }
}

let mediador = new Mediador();

let ana = new Usuario("Ana", mediador);
let carlos = new Usuario("Carlos", mediador);

ana.enviar("Hola");
```

**Idea clave:** los objetos se comunican a través de un intermediario
común.

------------------------------------------------------------------------

## 17. State

### ¿Qué problema resuelve?

Permite cambiar el comportamiento de un objeto dependiendo de su estado
interno.

### ¿Cuándo utilizarlo?

-   Un pedido puede estar pendiente, enviado o entregado.
-   Un reproductor puede estar reproduciendo o pausado.
-   Un semáforo cambia de estado.
-   Un formulario tiene distintas fases.

### Ejemplo

``` javascript
class Pendiente {
    ejecutar() {
        console.log("El pedido está pendiente");
    }
}

class Enviado {
    ejecutar() {
        console.log("El pedido está enviado");
    }
}

class Pedido {
    constructor() {
        this.estado = new Pendiente();
    }

    cambiarEstado(estado) {
        this.estado = estado;
    }

    ejecutar() {
        this.estado.ejecutar();
    }
}

let pedido = new Pedido();

pedido.ejecutar();

pedido.cambiarEstado(new Enviado());

pedido.ejecutar();
```

**Idea clave:** el comportamiento cambia según el estado actual.

------------------------------------------------------------------------

## 18. Comparación de patrones comportamentales

  Si el enunciado dice...                              Patrón
  ---------------------------------------------------- ----------
  Notificar automáticamente cuando algo cambia         Observer
  Varias formas de hacer una misma tarea               Strategy
  Encapsular una acción para ejecutarla o deshacerla   Command
  Centralizar la comunicación entre objetos            Mediator
  Comportamiento distinto según el estado              State

------------------------------------------------------------------------

# PARTE IV. JAVASCRIPT QUE NECESITAS PARA IMPLEMENTARLOS

## 19. Funciones

Una función agrupa instrucciones que se ejecutan cuando se invoca.

``` javascript
function sumar(a, b) {
    return a + b;
}

let resultado = sumar(3, 5);
```

-   `function`: declara la función.
-   `sumar`: nombre.
-   `a` y `b`: parámetros.
-   `return`: devuelve el resultado.
-   `sumar(3, 5)`: llamada o invocación.

### Expresión de función

``` javascript
let saludar = function(nombre) {
    return "Hola " + nombre;
};

console.log(saludar("Ana"));
```

La función se almacena en una variable.

### Función flecha

``` javascript
let sumar = (a, b) => {
    return a + b;
};
```

Si solo hay una expresión:

``` javascript
let sumar = (a, b) => a + b;
```

Si hay un único parámetro:

``` javascript
let doble = numero => numero * 2;
```

Sin parámetros:

``` javascript
let saludar = () => "Hola";
```

### Valores por defecto

``` javascript
function multiplicar(a, b = 1) {
    return a * b;
}

multiplicar(5);    // 5
multiplicar(5, 2); // 10
```

### Pasar argumentos

-   Si pasas más argumentos que parámetros, los adicionales no se
    asignan a parámetros declarados (pueden consultarse con `...rest`).
-   Si pasas menos, los parámetros que faltan reciben `undefined`, salvo
    que tengan valor por defecto.
-   `null` es un valor explícito; `undefined` indica que no se ha
    proporcionado valor.

------------------------------------------------------------------------

## 20. Arrays y métodos habituales

Un array almacena varios elementos en una misma variable.

``` javascript
let nombres = ["Ana", "Carlos", "María"];
```

### Recorrer con forEach

``` javascript
nombres.forEach((nombre, indice) => {
    console.log(indice, nombre);
});
```

Parámetros habituales: - `elemento`: valor actual. - `indice`:
posición. - `array`: array completo.

### Métodos que debes reconocer

``` javascript
let numeros = [1, 2, 3, 4];

numeros.push(5);       // Añade al final
numeros.pop();         // Elimina el último
numeros.includes(2);   // Comprueba si existe
numeros.indexOf(3);    // Busca posición
numeros.forEach(x => console.log(x));
```

Otros métodos muy útiles:

``` javascript
let dobles = numeros.map(x => x * 2);
let pares = numeros.filter(x => x % 2 === 0);
let encontrado = numeros.find(x => x === 3);
let existe = numeros.some(x => x > 3);
let todos = numeros.every(x => x > 0);
```

-   `map`: crea otro array transformando elementos.
-   `filter`: crea otro array con los elementos que cumplen.
-   `find`: devuelve el primer elemento que cumple.
-   `some`: comprueba si al menos uno cumple.
-   `every`: comprueba si todos cumplen.

------------------------------------------------------------------------

## 21. Objetos

Un objeto almacena propiedades mediante pares clave-valor.

``` javascript
let usuario = {
    nombre: "Ana",
    edad: 22
};
```

Acceder a sus propiedades:

``` javascript
console.log(usuario.nombre);
console.log(usuario["edad"]);
```

Modificar:

``` javascript
usuario.edad = 23;
```

Añadir:

``` javascript
usuario.email = "ana@email.com";
```

Eliminar:

``` javascript
delete usuario.email;
```

### Referencias y valores

Los valores primitivos se copian por valor:

``` javascript
let a = 5;
let b = a;

b = 10;

console.log(a); // 5
```

Los objetos se asignan mediante referencias:

``` javascript
let coche1 = { modelo: "Ford" };
let coche2 = coche1;

coche2.modelo = "Fiesta";

console.log(coche1.modelo); // Fiesta
```

Ambas variables hacen referencia al mismo objeto.

### Crear objetos

``` javascript
let objeto1 = {};
let objeto2 = new Object();
```

También existe:

``` javascript
const base = {
    saludar() {
        return "Hola";
    }
};

const nuevo = Object.create(base);
```

------------------------------------------------------------------------

## 22. Clases y objetos

Una clase es una plantilla para crear objetos.

``` javascript
class Persona {

    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}

let persona = new Persona("Ana", 22);

console.log(persona.saludar());
```

### Conceptos fundamentales

  Concepto        Significado
  --------------- --------------------------------------
  `class`         Declara una clase
  `constructor`   Inicializa el objeto
  `this`          Hace referencia al objeto actual
  `new`           Crea una instancia
  Método          Función definida dentro de una clase
  Instancia       Objeto creado a partir de una clase

### Herencia

Permite que una clase hija herede propiedades y métodos de una clase
padre.

``` javascript
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    hablar() {
        console.log("El animal hace un sonido");
    }
}

class Perro extends Animal {

    ladrar() {
        console.log("Guau");
    }
}

let perro = new Perro("Toby");

perro.hablar();
perro.ladrar();
```

-   `extends`: indica la clase padre.
-   La clase hija hereda sus métodos y propiedades.

### Constructor de una clase hija y super

Si la clase hija tiene constructor propio, debe llamar a `super()` antes
de utilizar `this`.

``` javascript
class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza;
    }
}
```

`super()` llama al constructor padre.

### Métodos estáticos

Pertenecen a la clase, no a las instancias.

``` javascript
class Calculadora {
    static sumar(a, b) {
        return a + b;
    }
}

Calculadora.sumar(2, 3);
```

Se llaman con el nombre de la clase.

### Override (sobrescritura)

Una clase hija puede redefinir un método heredado.

``` javascript
class Animal {
    hablar() {
        console.log("Sonido genérico");
    }
}

class Perro extends Animal {
    hablar() {
        console.log("Guau");
    }
}
```

Si se quiere ejecutar también el método del padre:

``` javascript
hablar() {
    super.hablar();
    console.log("Guau");
}
```

------------------------------------------------------------------------

## 23. Módulos ES: import y export

Permiten separar el código en diferentes archivos.

### Exportar una clase

``` javascript
export class Producto {
}
```

### Importar una clase

``` javascript
import { Producto } from "./Producto.js";
```

### Exportar una instancia

``` javascript
export const registro = new Registro();
```

### Importar una instancia

``` javascript
import { registro } from "./Registro.js";
```

**Recuerda:** - Las rutas deben ser correctas. - En el navegador utiliza
normalmente la extensión `.js`. - En HTML carga el archivo principal con
`type="module"`.

``` html
<script type="module" src="app.js"></script>
```

------------------------------------------------------------------------

## 24. JSON

JSON es un formato de texto para almacenar e intercambiar datos.

Características: - Pares clave-valor. - Texto entre comillas dobles. -
Números sin comillas. - Arrays entre `[]`. - Objetos entre `{}`. - Los
datos se separan mediante comas.

Ejemplo:

``` json
{
    "nombre": "Ana",
    "edad": 22,
    "aficiones": ["leer", "programar"]
}
```

### JSON.stringify()

Convierte un objeto JavaScript en una cadena JSON.

``` javascript
let usuario = {
    nombre: "Ana",
    edad: 22
};

let texto = JSON.stringify(usuario);
```

### JSON.parse()

Convierte una cadena JSON en un objeto JavaScript.

``` javascript
let objeto = JSON.parse(texto);

console.log(objeto.nombre);
```

**Truco para memorizar:** - `stringify`: objeto → texto. - `parse`:
texto → objeto.

------------------------------------------------------------------------

# PARTE V. CÓMO RESOLVER CUALQUIER EJERCICIO DE PATRONES

## 25. Método de trabajo paso a paso

Cuando te den un enunciado, no empieces directamente a escribir código.
Sigue este orden.

### Paso 1. Leer y detectar las necesidades

Subraya: - Qué objetos hay que crear. - Qué tipos diferentes existen. -
Qué datos son obligatorios. - Qué datos son opcionales. - Si debe
existir una instancia única. - Si hay comportamientos intercambiables. -
Si hay notificaciones o comunicación entre objetos.

### Paso 2. Identificar los patrones

Hazte estas preguntas:

1.  ¿Necesito una sola instancia compartida? → Singleton.
2.  ¿Tengo varios tipos de objetos y debo elegir cuál crear? → Factory.
3.  ¿Tengo un objeto con muchas opciones? → Builder.
4.  ¿Debo crear objetos a partir de otros? → Prototype.
5.  ¿Necesito adaptar interfaces? → Adapter.
6.  ¿Quiero añadir comportamiento sin modificar la clase? → Decorator.
7.  ¿Quiero controlar el acceso? → Proxy.
8.  ¿Quiero simplificar varias clases? → Facade.
9.  ¿Tengo estructuras de árbol? → Composite.
10. ¿Debo notificar cambios? → Observer.
11. ¿Tengo varios algoritmos intercambiables? → Strategy.
12. ¿Quiero encapsular acciones? → Command.
13. ¿Necesito centralizar comunicaciones? → Mediator.
14. ¿El comportamiento depende del estado? → State.

### Paso 3. Crear las clases de los modelos

Primero crea las clases que representan los elementos del problema.

Ejemplo:

``` javascript
export class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = Number(precio);
    }
}
```

No mezcles en estas clases la interfaz HTML ni toda la lógica de la
aplicación.

### Paso 4. Crear las clases de los patrones

Separa cada responsabilidad en su archivo:

``` text
modelos/
    Producto.js
    Pedido.js

patrones/
    ProductoFactory.js
    PedidoBuilder.js
    Registro.js

app.js
```

### Paso 5. Conectar los patrones

Un ejemplo de flujo:

``` javascript
// Crear el producto
let producto = ProductoFactory.crearProducto(
    "portatil",
    "HP",
    750,
    16
);

// Construir el pedido
let pedido = new PedidoBuilder("Ana", producto)
    .conCantidad(2)
    .conPrioridad("alta")
    .build();

// Guardar el pedido
registro.agregar(pedido);
```

### Paso 6. Validar

Valida: - Campos obligatorios. - Números y cantidades. - Tipos
admitidos. - Objetos necesarios. - Valores que no pueden ser negativos o
vacíos.

Puedes lanzar errores:

``` javascript
if (!nombre.trim()) {
    throw new Error("El nombre es obligatorio");
}
```

Y capturarlos:

``` javascript
try {
    // Código que puede fallar
} catch (error) {
    console.log(error.message);
}
```

### Paso 7. Probar cada parte por separado

Antes de conectar el formulario, comprueba los patrones con datos de
prueba:

``` javascript
console.log(producto);
console.log(pedido);
console.log(registro.obtenerTodos());
```

------------------------------------------------------------------------

# PARTE VI. PLANTILLA MENTAL PARA UN EXAMEN

## 26. Estructura de carpetas habitual

``` text
proyecto/
│
├── index.html
├── app.js
├── estilos.css
│
├── modelos/
│   ├── Producto.js
│   └── Pedido.js
│
└── patrones/
    ├── Factory.js
    ├── Builder.js
    └── Registro.js
```

## 27. Plantillas rápidas de código

### Clase normal

``` javascript
export class NombreClase {
    constructor(dato1, dato2) {
        this.dato1 = dato1;
        this.dato2 = dato2;
    }

    metodo() {
        return this.dato1;
    }
}
```

### Factory

``` javascript
export class Factory {

    static crear(tipo, datos) {

        if (tipo === "tipo1") {
            return new Clase1(datos);
        }

        if (tipo === "tipo2") {
            return new Clase2(datos);
        }

        throw new Error("Tipo no válido");
    }
}
```

### Builder

``` javascript
export class Builder {

    constructor(obligatorio) {
        this.obligatorio = obligatorio;
        this.opcional = false;
    }

    conOpcional(valor) {
        this.opcional = valor;
        return this;
    }

    build() {
        if (!this.obligatorio) {
            throw new Error("Falta un dato");
        }

        return new ClaseFinal(
            this.obligatorio,
            this.opcional
        );
    }
}
```

### Singleton

``` javascript
export class Registro {

    static instancia;

    constructor() {
        if (Registro.instancia) {
            return Registro.instancia;
        }

        this.datos = [];
        Registro.instancia = this;
    }

    agregar(dato) {
        this.datos.push(dato);
    }

    obtenerTodos() {
        return [...this.datos];
    }

    vaciar() {
        this.datos = [];
    }
}

export const registro = new Registro();
```

### Observer

``` javascript
class Emisor {
    constructor() {
        this.observadores = [];
    }

    suscribir(obs) {
        this.observadores.push(obs);
    }

    notificar(dato) {
        this.observadores.forEach(obs => obs.actualizar(dato));
    }
}
```

### Strategy

``` javascript
class Estrategia1 {
    ejecutar() {
        console.log("Estrategia 1");
    }
}

class Contexto {
    constructor(estrategia) {
        this.estrategia = estrategia;
    }

    ejecutar() {
        this.estrategia.ejecutar();
    }
}
```

------------------------------------------------------------------------

# PARTE VII. ERRORES FRECUENTES

## 28. Errores que debes revisar siempre

  -----------------------------------------------------------------------
  Error                               Cómo evitarlo
  ----------------------------------- -----------------------------------
  Olvidar `return this` en Builder    Todos los métodos encadenables
                                      deben devolver `this`

  Olvidar `build()`                   El objeto final se obtiene con
                                      `build()`

  Crear otra instancia del Singleton  Importar la instancia compartida

  No devolver un objeto en Factory    Usar `return new Clase(...)`

  No controlar tipos desconocidos     Añadir un error por defecto

  Importar una ruta incorrecta        Revisar ruta y extensión `.js`

  Usar `this` sin inicializar         Revisar el constructor y `super()`

  Llamar un método estático desde una Usar `NombreClase.metodo()`
  instancia                           

  Olvidar `super()` en una clase hija Llamarlo antes de utilizar `this`
  con constructor                     

  Confundir `parse` y `stringify`     Recordar texto ↔ objeto
  -----------------------------------------------------------------------

## 29. Cómo justificar los patrones en una pregunta teórica

Utiliza esta estructura:

**Patrón elegido:** nombre.

**Problema que resuelve:** explica qué necesidad existe.

**Aplicación:** indica qué clase lo implementa y cómo funciona.

**Ventaja:** explica qué mejora aporta.

Ejemplo:

> He utilizado Singleton para garantizar que toda la aplicación trabaje
> con un único registro de pedidos. La clase comprueba si ya existe una
> instancia y, si existe, la devuelve. Así todas las partes de la
> aplicación comparten los mismos datos y no se crean registros
> independientes.

------------------------------------------------------------------------

# PARTE VIII. REPASO RÁPIDO ANTES DE ENTRAR

## 30. Chuleta de una página

  Concepto             Qué recordar
  -------------------- ------------------------------
  Singleton            Una única instancia
  Factory              Crea diferentes tipos
  Builder              Construye paso a paso
  Prototype            Crea a partir de otro objeto
  Adapter              Adapta interfaces
  Decorator            Añade comportamiento
  Proxy                Controla el acceso
  Facade               Simplifica un sistema
  Composite            Estructura parte-todo
  Observer             Notifica cambios
  Strategy             Cambia algoritmos
  Command              Encapsula acciones
  Mediator             Centraliza comunicación
  State                Cambia según estado
  `return this`        Permite encadenar
  `build()`            Devuelve el objeto final
  `static`             Pertenece a la clase
  `extends`            Herencia
  `super()`            Constructor padre
  `super.metodo()`     Método padre
  `JSON.stringify()`   Objeto a texto
  `JSON.parse()`       Texto a objeto
  `forEach()`          Recorrer array
  `map()`              Transformar array
  `filter()`           Filtrar array
  `find()`             Buscar primer elemento

## 31. Mini examen de autoevaluación

1.  Necesito que todos los módulos compartan el mismo array. ¿Qué patrón
    utilizo?
2.  Tengo tres tipos de productos y quiero centralizar su creación. ¿Qué
    patrón utilizo?
3.  Tengo un pedido con datos obligatorios y muchas opciones. ¿Qué
    patrón utilizo?
4.  Quiero añadir una funcionalidad a un objeto sin modificar su clase.
    ¿Qué patrón utilizo?
5.  Necesito notificar a varios objetos cuando cambien los datos. ¿Qué
    patrón utilizo?
6.  Tengo varias formas de calcular un descuento. ¿Qué patrón utilizo?
7.  ¿Para qué sirve `return this`?
8.  ¿Qué diferencia hay entre `build()` y `conCantidad()`?
9.  ¿Qué diferencia hay entre un método estático y uno de instancia?
10. ¿Qué hacen `JSON.parse()` y `JSON.stringify()`?

### Soluciones

1.  Singleton.
2.  Factory.
3.  Builder.
4.  Decorator.
5.  Observer.
6.  Strategy.
7.  Devuelve el propio objeto para encadenar métodos.
8.  `conCantidad()` configura el Builder; `build()` crea el objeto
    final.
9.  El estático pertenece a la clase; el de instancia se utiliza desde
    un objeto creado.
10. `parse()` convierte texto JSON en objeto; `stringify()` convierte un
    objeto en texto JSON.

------------------------------------------------------------------------

## 32. Consejo final

En un ejercicio práctico, identifica primero la responsabilidad de cada
clase:

-   **Modelo:** representa los datos.
-   **Factory:** crea el objeto adecuado.
-   **Builder:** configura un objeto complejo.
-   **Singleton:** comparte una única instancia.
-   **app.js:** conecta los elementos y coordina el funcionamiento.

No necesitas utilizar todos los patrones en todos los ejercicios.
Utiliza únicamente los que resuelvan una necesidad real y explica por
qué los has elegido.

**Prioridad de estudio:** domina especialmente Singleton, Factory y
Builder, y aprende a reconocer los demás por el problema que resuelven.
