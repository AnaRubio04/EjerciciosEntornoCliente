# Ejercicios avanzados resueltos -- Patrones de diseño en JavaScript

En esta guía tienes los cuatro ejercicios resueltos. El objetivo no es
memorizar el código, sino entender **qué responsabilidad tiene cada
clase**, cómo se conectan y cómo se utilizan desde `app.js`.

## Antes de empezar

-   Cada archivo que usa `export` puede ser importado desde otro
    archivo.
-   `this.propiedad` guarda información dentro de cada objeto.
-   `static` permite llamar a un método desde la propia clase:
    `MiClase.metodo()`.
-   En los métodos de un Builder suele devolverse `this` para poder
    encadenarlos.
-   Los ejemplos usan módulos ES. En Node.js configura
    `"type": "module"` en `package.json`.

------------------------------------------------------------------------

# Ejercicio 1. Tienda online

**Patrones:** Factory + Builder + Singleton + Observer.

## 1. Estructura de carpetas

``` text
tienda/
├── package.json
├── app.js
├── modelos/
│   ├── ProductoElectronico.js
│   ├── ProductoRopa.js
│   ├── ProductoAlimentacion.js
│   └── Pedido.js
└── patrones/
    ├── ProductoFactory.js
    ├── PedidoBuilder.js
    ├── RegistroPedidos.js
    └── Notificador.js
```

`package.json`:

``` json
{
  "type": "module"
}
```

## 2. Clases de productos

`modelos/ProductoElectronico.js`

``` javascript
export class ProductoElectronico {
    constructor(nombre, precio, stock) {
        this.nombre = nombre;
        this.precio = Number(precio);
        this.stock = Number(stock);
        this.categoria = "Electrónica";
    }
}
```

`modelos/ProductoRopa.js`

``` javascript
export class ProductoRopa {
    constructor(nombre, precio, stock, talla) {
        this.nombre = nombre;
        this.precio = Number(precio);
        this.stock = Number(stock);
        this.talla = talla;
        this.categoria = "Ropa";
    }
}
```

`modelos/ProductoAlimentacion.js`

``` javascript
export class ProductoAlimentacion {
    constructor(nombre, precio, stock, caducidad) {
        this.nombre = nombre;
        this.precio = Number(precio);
        this.stock = Number(stock);
        this.caducidad = caducidad;
        this.categoria = "Alimentación";
    }
}
```

Cada clase representa un tipo concreto de producto. Tienen datos
comunes, pero también pueden tener propiedades específicas.

## 3. Factory: decidir qué producto crear

`patrones/ProductoFactory.js`

``` javascript
import { ProductoElectronico } from "../modelos/ProductoElectronico.js";
import { ProductoRopa } from "../modelos/ProductoRopa.js";
import { ProductoAlimentacion } from "../modelos/ProductoAlimentacion.js";

export class ProductoFactory {
    static crearProducto(tipo, datos) {
        switch (tipo.toLowerCase()) {
            case "electronico":
                return new ProductoElectronico(
                    datos.nombre, datos.precio, datos.stock
                );

            case "ropa":
                return new ProductoRopa(
                    datos.nombre, datos.precio, datos.stock, datos.talla
                );

            case "alimentacion":
                return new ProductoAlimentacion(
                    datos.nombre, datos.precio, datos.stock, datos.caducidad
                );

            default:
                throw new Error("Tipo de producto no válido");
        }
    }
}
```

**Por qué es Factory:** el código que solicita un producto no necesita
conocer todos los constructores. Solo indica el tipo y recibe el objeto
creado.

## 4. Clase Pedido

`modelos/Pedido.js`

``` javascript
export class Pedido {
    constructor(numero, cliente, productos, direccion) {
        this.numero = numero;
        this.cliente = cliente;
        this.productos = productos;
        this.direccion = direccion;

        this.total = productos.reduce(
            (acumulado, producto) => acumulado + producto.precio,
            0
        );
    }

    mostrarPedido() {
        console.log(`Pedido: ${this.numero}`);
        console.log(`Cliente: ${this.cliente}`);
        console.log(`Dirección: ${this.direccion}`);
        console.log(`Total: ${this.total.toFixed(2)} €`);
    }
}
```

`reduce()` recorre el array de productos y suma sus precios.

## 5. Builder: construir el pedido por pasos

`patrones/PedidoBuilder.js`

``` javascript
import { Pedido } from "../modelos/Pedido.js";

export class PedidoBuilder {
    constructor() {
        this.cliente = "";
        this.productos = [];
        this.direccion = "";
    }

    agregarCliente(cliente) {
        this.cliente = cliente;
        return this;
    }

    agregarProducto(producto) {
        this.productos.push(producto);
        return this;
    }

    establecerDireccion(direccion) {
        this.direccion = direccion;
        return this;
    }

    construir() {
        if (!this.cliente || !this.direccion || this.productos.length === 0) {
            throw new Error("Faltan datos para construir el pedido");
        }

        const numero = Date.now();

        return new Pedido(
            numero,
            this.cliente,
            this.productos,
            this.direccion
        );
    }
}
```

**Por qué es Builder:** el pedido se prepara mediante varias llamadas.
Cada método configura una parte y devuelve `this`. `construir()` crea el
objeto final.

## 6. Observer: avisar cuando se registra un pedido

`patrones/Notificador.js`

``` javascript
export class Notificador {
    constructor() {
        this.observadores = [];
    }

    suscribir(observador) {
        this.observadores.push(observador);
    }

    notificar(mensaje) {
        this.observadores.forEach(observador => {
            observador(mensaje);
        });
    }
}
```

El observador es una función. Cuando se produce un evento, se ejecutan
todas las funciones suscritas.

## 7. Singleton: registro único de pedidos

`patrones/RegistroPedidos.js`

``` javascript
import { Notificador } from "./Notificador.js";

export class RegistroPedidos {
    static instancia;

    constructor() {
        if (RegistroPedidos.instancia) {
            return RegistroPedidos.instancia;
        }

        this.pedidos = [];
        this.notificador = new Notificador();

        RegistroPedidos.instancia = this;
    }

    registrar(pedido) {
        this.pedidos.push(pedido);
        this.notificador.notificar(
            `Se ha registrado el pedido ${pedido.numero}`
        );
    }

    obtenerTodos() {
        return this.pedidos;
    }

    buscarPorNumero(numero) {
        return this.pedidos.find(pedido => pedido.numero === numero);
    }
}
```

**Por qué es Singleton:** si se ejecuta `new RegistroPedidos()` varias
veces, el constructor devuelve la instancia que ya existe. Así se
comparte el mismo array de pedidos.

## 8. Programa principal

`app.js`

``` javascript
import { ProductoFactory } from "./patrones/ProductoFactory.js";
import { PedidoBuilder } from "./patrones/PedidoBuilder.js";
import { RegistroPedidos } from "./patrones/RegistroPedidos.js";

// Crear productos con Factory
const portatil = ProductoFactory.crearProducto("electronico", {
    nombre: "Portátil",
    precio: 800,
    stock: 5
});

const camiseta = ProductoFactory.crearProducto("ropa", {
    nombre: "Camiseta",
    precio: 20,
    stock: 10,
    talla: "M"
});

const manzanas = ProductoFactory.crearProducto("alimentacion", {
    nombre: "Manzanas",
    precio: 3,
    stock: 30,
    caducidad: "2027-01-15"
});

// Construir pedido con Builder
const pedido = new PedidoBuilder()
    .agregarCliente("Laura")
    .agregarProducto(portatil)
    .agregarProducto(camiseta)
    .agregarProducto(manzanas)
    .establecerDireccion("Calle Mayor 10")
    .construir();

// Obtener registro Singleton
const registro = new RegistroPedidos();

// Suscribir una función al Observer
registro.notificador.suscribir(mensaje => {
    console.log("NOTIFICACIÓN:", mensaje);
});

// Registrar y consultar
registro.registrar(pedido);

pedido.mostrarPedido();

console.log("Todos los pedidos:", registro.obtenerTodos());

// Comprobar que es la misma instancia
const otroRegistro = new RegistroPedidos();
console.log(registro === otroRegistro); // true
```

### Qué debes entender de este ejercicio

  -----------------------------------------------------------------------
  Patrón                  Clase                   Responsabilidad
  ----------------------- ----------------------- -----------------------
  Factory                 `ProductoFactory`       Crear el tipo de
                                                  producto adecuado

  Builder                 `PedidoBuilder`         Construir el pedido
                                                  paso a paso

  Singleton               `RegistroPedidos`       Mantener un único
                                                  registro compartido

  Observer                `Notificador`           Avisar a los
                                                  suscriptores cuando
                                                  ocurre un evento
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# Ejercicio 2. Plataforma de reservas de viajes

**Patrones:** Factory + Strategy + State + Singleton.

## 1. Estructura

``` text
reservas/
├── package.json
├── app.js
├── modelos/
│   └── Reserva.js
└── patrones/
    ├── TransporteFactory.js
    ├── estrategias/
    │   ├── PrecioAvion.js
    │   ├── PrecioTren.js
    │   └── PrecioAutobus.js
    ├── estados/
    │   ├── Pendiente.js
    │   ├── Confirmada.js
    │   └── Cancelada.js
    └── GestorReservas.js
```

## 2. Strategy: distintas formas de calcular el precio

`patrones/estrategias/PrecioAvion.js`

``` javascript
export class PrecioAvion {
    calcular(precioBase) {
        return precioBase * 1.30;
    }
}
```

`patrones/estrategias/PrecioTren.js`

``` javascript
export class PrecioTren {
    calcular(precioBase) {
        return precioBase * 1.10;
    }
}
```

`patrones/estrategias/PrecioAutobus.js`

``` javascript
export class PrecioAutobus {
    calcular(precioBase) {
        return precioBase * 1.05;
    }
}
```

Cada estrategia implementa el mismo método `calcular()`, pero utiliza
una fórmula diferente.

## 3. State: clases que representan los estados

`patrones/estados/Pendiente.js`

``` javascript
import { Confirmada } from "./Confirmada.js";
import { Cancelada } from "./Cancelada.js";

export class Pendiente {
    confirmar(reserva) {
        reserva.cambiarEstado(new Confirmada());
        console.log("Reserva confirmada");
    }

    cancelar(reserva) {
        reserva.cambiarEstado(new Cancelada());
        console.log("Reserva cancelada");
    }

    nombre() {
        return "Pendiente";
    }
}
```

`patrones/estados/Confirmada.js`

``` javascript
import { Cancelada } from "./Cancelada.js";

export class Confirmada {
    confirmar() {
        console.log("La reserva ya está confirmada");
    }

    cancelar(reserva) {
        reserva.cambiarEstado(new Cancelada());
        console.log("Reserva cancelada");
    }

    nombre() {
        return "Confirmada";
    }
}
```

`patrones/estados/Cancelada.js`

``` javascript
export class Cancelada {
    confirmar() {
        console.log("No se puede confirmar una reserva cancelada");
    }

    cancelar() {
        console.log("La reserva ya está cancelada");
    }

    nombre() {
        return "Cancelada";
    }
}
```

Observa que las clases de estado tienen los mismos métodos, pero cada
una responde de forma diferente.

## 4. Reserva: utiliza Strategy y State

`modelos/Reserva.js`

``` javascript
import { Pendiente } from "../patrones/estados/Pendiente.js";

export class Reserva {
    constructor(codigo, cliente, destino, precioBase, estrategiaPrecio) {
        this.codigo = codigo;
        this.cliente = cliente;
        this.destino = destino;
        this.precioBase = Number(precioBase);
        this.estrategiaPrecio = estrategiaPrecio;

        this.precio = this.estrategiaPrecio.calcular(this.precioBase);
        this.estado = new Pendiente();
    }

    cambiarEstado(nuevoEstado) {
        this.estado = nuevoEstado;
    }

    confirmar() {
        this.estado.confirmar(this);
    }

    cancelar() {
        this.estado.cancelar(this);
    }

    mostrar() {
        console.log(
            `${this.codigo} - ${this.cliente} - ${this.destino} - ` +
            `${this.precio.toFixed(2)} € - ${this.estado.nombre()}`
        );
    }
}
```

La reserva no calcula directamente el precio ni decide por sí misma las
reglas de cada estado: delega esas responsabilidades.

## 5. Factory: crear la reserva adecuada

`patrones/TransporteFactory.js`

``` javascript
import { Reserva } from "../modelos/Reserva.js";
import { PrecioAvion } from "./estrategias/PrecioAvion.js";
import { PrecioTren } from "./estrategias/PrecioTren.js";
import { PrecioAutobus } from "./estrategias/PrecioAutobus.js";

export class TransporteFactory {
    static crearReserva(tipo, datos) {
        let estrategia;

        switch (tipo.toLowerCase()) {
            case "avion":
                estrategia = new PrecioAvion();
                break;

            case "tren":
                estrategia = new PrecioTren();
                break;

            case "autobus":
                estrategia = new PrecioAutobus();
                break;

            default:
                throw new Error("Transporte no válido");
        }

        return new Reserva(
            datos.codigo,
            datos.cliente,
            datos.destino,
            datos.precioBase,
            estrategia
        );
    }
}
```

La Factory selecciona la estrategia correspondiente y construye la
reserva.

## 6. Singleton: gestor de reservas

`patrones/GestorReservas.js`

``` javascript
export class GestorReservas {
    static instancia;

    constructor() {
        if (GestorReservas.instancia) {
            return GestorReservas.instancia;
        }

        this.reservas = [];
        GestorReservas.instancia = this;
    }

    registrar(reserva) {
        this.reservas.push(reserva);
    }

    obtenerTodas() {
        return this.reservas;
    }

    buscarPorCliente(cliente) {
        return this.reservas.filter(
            reserva => reserva.cliente === cliente
        );
    }
}
```

## 7. Programa principal

`app.js`

``` javascript
import { TransporteFactory } from "./patrones/TransporteFactory.js";
import { GestorReservas } from "./patrones/GestorReservas.js";

const gestor = new GestorReservas();

const reserva1 = TransporteFactory.crearReserva("avion", {
    codigo: "R001",
    cliente: "Lucía",
    destino: "Roma",
    precioBase: 100
});

const reserva2 = TransporteFactory.crearReserva("tren", {
    codigo: "R002",
    cliente: "Marcos",
    destino: "Madrid",
    precioBase: 50
});

const reserva3 = TransporteFactory.crearReserva("autobus", {
    codigo: "R003",
    cliente: "Lucía",
    destino: "Bilbao",
    precioBase: 30
});

reserva1.confirmar();
reserva2.cancelar();

gestor.registrar(reserva1);
gestor.registrar(reserva2);
gestor.registrar(reserva3);

gestor.obtenerTodas().forEach(reserva => reserva.mostrar());

console.log("Reservas de Lucía:", gestor.buscarPorCliente("Lucía"));
```

### Qué debes entender

-   **Factory:** decide qué estrategia de precio utilizar y crea la
    reserva.
-   **Strategy:** encapsula cada fórmula de cálculo.
-   **State:** cambia las operaciones disponibles según el estado
    actual.
-   **Singleton:** centraliza todas las reservas en un único gestor.

------------------------------------------------------------------------

# Ejercicio 3. Sistema de notificaciones

**Patrones:** Strategy + Observer + Decorator + Facade.

## 1. Estructura

``` text
notificaciones/
├── package.json
├── app.js
├── modelos/
│   └── Usuario.js
└── patrones/
    ├── canales/
    │   ├── Email.js
    │   ├── SMS.js
    │   └── Push.js
    ├── Notificador.js
    ├── decoradores/
    │   ├── NotificacionUrgente.js
    │   └── NotificacionConRegistro.js
    └── SistemaNotificaciones.js
```

## 2. Strategy: canales de envío

`patrones/canales/Email.js`

``` javascript
export class Email {
    enviar(usuario, mensaje) {
        console.log(`Email para ${usuario.email}: ${mensaje}`);
    }
}
```

`patrones/canales/SMS.js`

``` javascript
export class SMS {
    enviar(usuario, mensaje) {
        console.log(`SMS para ${usuario.nombre}: ${mensaje}`);
    }
}
```

`patrones/canales/Push.js`

``` javascript
export class Push {
    enviar(usuario, mensaje) {
        console.log(`Push para ${usuario.nombre}: ${mensaje}`);
    }
}
```

Los tres canales comparten el método `enviar()`. Así podemos
intercambiarlos.

## 3. Usuario

`modelos/Usuario.js`

``` javascript
export class Usuario {
    constructor(nombre, email) {
        this.nombre = nombre;
        this.email = email;
    }
}
```

## 4. Observer: gestionar suscriptores

`patrones/Notificador.js`

``` javascript
export class Notificador {
    constructor() {
        this.usuarios = [];
    }

    suscribir(usuario) {
        this.usuarios.push(usuario);
    }

    cancelarSuscripcion(usuario) {
        this.usuarios = this.usuarios.filter(
            u => u !== usuario
        );
    }

    notificar(mensaje, canal) {
        this.usuarios.forEach(usuario => {
            canal.enviar(usuario, mensaje);
        });
    }
}
```

Cuando ocurre un evento, se recorre la lista de usuarios y se envía el
mensaje a cada uno.

## 5. Decorator: añadir funcionalidades

`patrones/decoradores/NotificacionUrgente.js`

``` javascript
export class NotificacionUrgente {
    constructor(notificacion) {
        this.notificacion = notificacion;
    }

    enviar(usuario, mensaje) {
        const mensajeUrgente = `[URGENTE] ${mensaje}`;
        this.notificacion.enviar(usuario, mensajeUrgente);
    }
}
```

`patrones/decoradores/NotificacionConRegistro.js`

``` javascript
export class NotificacionConRegistro {
    constructor(notificacion) {
        this.notificacion = notificacion;
    }

    enviar(usuario, mensaje) {
        console.log(`Registrando envío para ${usuario.nombre}`);
        this.notificacion.enviar(usuario, mensaje);
    }
}
```

El decorador recibe otro objeto y añade una acción antes de delegar el
envío. Puede envolver un canal normal o incluso otro decorador.

## 6. Facade: simplificar el sistema

`patrones/SistemaNotificaciones.js`

``` javascript
import { Notificador } from "./Notificador.js";
import { Email } from "./canales/Email.js";
import { SMS } from "./canales/SMS.js";
import { Push } from "./canales/Push.js";
import { NotificacionUrgente } from "./decoradores/NotificacionUrgente.js";
import { NotificacionConRegistro } from "./decoradores/NotificacionConRegistro.js";

export class SistemaNotificaciones {
    constructor() {
        this.notificador = new Notificador();

        this.canales = {
            email: new Email(),
            sms: new SMS(),
            push: new Push()
        };
    }

    suscribir(usuario) {
        this.notificador.suscribir(usuario);
    }

    enviarNotificacion(mensaje, tipoCanal, urgente = false) {
        let canal = this.canales[tipoCanal];

        if (!canal) {
            throw new Error("Canal no válido");
        }

        canal = new NotificacionConRegistro(canal);

        if (urgente) {
            canal = new NotificacionUrgente(canal);
        }

        this.notificador.notificar(mensaje, canal);
    }
}
```

La Facade reúne la configuración y ofrece métodos sencillos para el
resto de la aplicación.

## 7. Programa principal

`app.js`

``` javascript
import { Usuario } from "./modelos/Usuario.js";
import { SistemaNotificaciones } from "./patrones/SistemaNotificaciones.js";

const usuario1 = new Usuario("Ana", "ana@email.com");
const usuario2 = new Usuario("Luis", "luis@email.com");

const sistema = new SistemaNotificaciones();

sistema.suscribir(usuario1);
sistema.suscribir(usuario2);

sistema.enviarNotificacion(
    "Tu pedido ha salido del almacén",
    "email"
);

sistema.enviarNotificacion(
    "Tu pedido llega hoy",
    "push",
    true
);
```

### Qué debes entender

-   **Strategy:** permite cambiar el canal de envío.
-   **Observer:** mantiene una lista de suscriptores y les avisa.
-   **Decorator:** añade registro o urgencia sin modificar el canal
    original.
-   **Facade:** ofrece una interfaz sencilla para utilizar todo el
    sistema.

------------------------------------------------------------------------

# Ejercicio 4. Gestión de archivos y carpetas

**Patrones:** Factory + Adapter + Proxy + Composite.

## 1. Estructura

``` text
archivos/
├── package.json
├── app.js
├── modelos/
│   ├── ArchivoPDF.js
│   ├── ArchivoImagen.js
│   └── ArchivoTexto.js
└── patrones/
    ├── ArchivoFactory.js
    ├── AdaptadorArchivo.js
    ├── ProxyArchivo.js
    ├── ArchivoExterno.js
    └── Carpeta.js
```

## 2. Tipos de archivo

`modelos/ArchivoPDF.js`

``` javascript
export class ArchivoPDF {
    constructor(nombre, tamano, privado = false) {
        this.nombre = nombre;
        this.tamano = tamano;
        this.extension = "pdf";
        this.privado = privado;
    }

    abrir() {
        console.log(`Abriendo PDF: ${this.nombre}`);
    }
}
```

`modelos/ArchivoImagen.js`

``` javascript
export class ArchivoImagen {
    constructor(nombre, tamano, privado = false) {
        this.nombre = nombre;
        this.tamano = tamano;
        this.extension = "jpg";
        this.privado = privado;
    }

    abrir() {
        console.log(`Mostrando imagen: ${this.nombre}`);
    }
}
```

`modelos/ArchivoTexto.js`

``` javascript
export class ArchivoTexto {
    constructor(nombre, tamano, privado = false) {
        this.nombre = nombre;
        this.tamano = tamano;
        this.extension = "txt";
        this.privado = privado;
    }

    abrir() {
        console.log(`Leyendo texto: ${this.nombre}`);
    }
}
```

## 3. Factory: crear archivos según extensión

`patrones/ArchivoFactory.js`

``` javascript
import { ArchivoPDF } from "../modelos/ArchivoPDF.js";
import { ArchivoImagen } from "../modelos/ArchivoImagen.js";
import { ArchivoTexto } from "../modelos/ArchivoTexto.js";

export class ArchivoFactory {
    static crear(tipo, nombre, tamano, privado = false) {
        switch (tipo.toLowerCase()) {
            case "pdf":
                return new ArchivoPDF(nombre, tamano, privado);

            case "jpg":
                return new ArchivoImagen(nombre, tamano, privado);

            case "txt":
                return new ArchivoTexto(nombre, tamano, privado);

            default:
                throw new Error("Formato de archivo no válido");
        }
    }
}
```

## 4. Adapter: adaptar una interfaz diferente

Imaginemos que una librería externa tiene un método llamado
`abrirDocumento()`, pero nuestra aplicación espera que todos los
archivos tengan `abrir()`.

`patrones/ArchivoExterno.js`

``` javascript
export class ArchivoExterno {
    constructor(nombre) {
        this.nombre = nombre;
    }

    abrirDocumento() {
        console.log(`La librería externa abre ${this.nombre}`);
    }
}
```

`patrones/AdaptadorArchivo.js`

``` javascript
export class AdaptadorArchivo {
    constructor(archivoExterno) {
        this.archivoExterno = archivoExterno;
    }

    abrir() {
        this.archivoExterno.abrirDocumento();
    }
}
```

El adaptador recibe el objeto externo y traduce la llamada `abrir()` a
`abrirDocumento()`.

## 5. Proxy: controlar el acceso

`patrones/ProxyArchivo.js`

``` javascript
export class ProxyArchivo {
    constructor(archivo, autorizado = false) {
        this.archivo = archivo;
        this.autorizado = autorizado;
    }

    abrir() {
        if (this.archivo.privado && !this.autorizado) {
            console.log("Acceso denegado: archivo privado");
            return;
        }

        this.archivo.abrir();
    }
}
```

El Proxy tiene una referencia al archivo real. Antes de llamar a
`abrir()`, comprueba si se permite el acceso.

## 6. Composite: carpetas que contienen archivos y carpetas

`patrones/Carpeta.js`

``` javascript
export class Carpeta {
    constructor(nombre) {
        this.nombre = nombre;
        this.elementos = [];
    }

    agregar(elemento) {
        this.elementos.push(elemento);
    }

    mostrarContenido() {
        console.log(`Carpeta: ${this.nombre}`);

        this.elementos.forEach(elemento => {
            if (elemento instanceof Carpeta) {
                elemento.mostrarContenido();
            } else {
                console.log(`Archivo: ${elemento.nombre}`);
            }
        });
    }
}
```

La carpeta puede contener archivos o más carpetas. Cuando encuentra otra
carpeta, vuelve a llamar a `mostrarContenido()`. Esto permite recorrer
estructuras anidadas.

## 7. Programa principal

`app.js`

``` javascript
import { ArchivoFactory } from "./patrones/ArchivoFactory.js";
import { ArchivoExterno } from "./patrones/ArchivoExterno.js";
import { AdaptadorArchivo } from "./patrones/AdaptadorArchivo.js";
import { ProxyArchivo } from "./patrones/ProxyArchivo.js";
import { Carpeta } from "./patrones/Carpeta.js";

// Crear archivos con Factory
const pdf = ArchivoFactory.crear("pdf", "factura.pdf", 200, true);
const imagen = ArchivoFactory.crear("jpg", "foto.jpg", 500);
const texto = ArchivoFactory.crear("txt", "notas.txt", 50);

// Proteger el PDF con Proxy
const pdfProtegido = new ProxyArchivo(pdf, false);
pdfProtegido.abrir(); // Acceso denegado

const pdfAutorizado = new ProxyArchivo(pdf, true);
pdfAutorizado.abrir(); // Abre el PDF

// Adaptar una librería externa
const externo = new ArchivoExterno("contrato.doc");
const adaptado = new AdaptadorArchivo(externo);
adaptado.abrir();

// Crear estructura Composite
const documentos = new Carpeta("Documentos");
const imagenes = new Carpeta("Imágenes");

documentos.agregar(pdfProtegido);
documentos.agregar(texto);
documentos.agregar(imagenes);

imagenes.agregar(imagen);

documentos.mostrarContenido();
```

### Qué debes entender

-   **Factory:** decide qué clase de archivo crear.
-   **Adapter:** convierte una interfaz incompatible en la interfaz que
    espera el programa.
-   **Proxy:** controla el acceso antes de llegar al objeto real.
-   **Composite:** permite tratar una estructura de carpetas y archivos
    de forma recursiva.

------------------------------------------------------------------------

# Comparación final: no confundas los patrones

  -----------------------------------------------------------------------
  Patrones                            Diferencia principal
  ----------------------------------- -----------------------------------
  Factory / Builder                   Factory elige qué objeto crear;
                                      Builder lo construye por pasos

  Singleton / Factory                 Singleton controla cuántas
                                      instancias existen; Factory crea
                                      objetos

  Strategy / State                    Strategy cambia el algoritmo
                                      utilizado; State cambia el
                                      comportamiento según el estado

  Observer / Mediator                 Observer notifica a suscriptores;
                                      Mediator centraliza la comunicación

  Adapter / Decorator                 Adapter cambia la interfaz;
                                      Decorator añade responsabilidades

  Proxy / Decorator                   Proxy controla el acceso; Decorator
                                      añade comportamiento

  Facade / Adapter                    Facade simplifica un conjunto de
                                      clases; Adapter adapta una interfaz

  Composite / Decorator               Composite organiza objetos en
                                      árbol; Decorator envuelve un objeto
                                      para añadirle funciones
  -----------------------------------------------------------------------

# Método para resolver un ejercicio en el examen

1.  **Subraya los sustantivos:** suelen indicar las clases (`Producto`,
    `Pedido`, `Usuario`).
2.  **Busca las acciones:** suelen indicar los métodos (`registrar`,
    `calcular`, `buscar`, `notificar`).
3.  **Identifica las responsabilidades:** creación, construcción,
    almacenamiento, comunicación o control de acceso.
4.  **Crea primero los modelos:** clases con sus constructores y
    propiedades.
5.  **Implementa un patrón cada vez:** no intentes escribir todo de
    golpe.
6.  **Prueba cada clase:** crea una instancia y llama a sus métodos.
7.  **Conecta todo en `app.js`:** importa las clases y comprueba el
    funcionamiento completo.

**Consejo:** intenta explicar en voz alta por qué existe cada clase. Si
puedes explicar qué problema resuelve y quién la utiliza, estás
entendiendo la estructura y no simplemente copiando código.
