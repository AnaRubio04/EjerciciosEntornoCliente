import { ProductoFactory } from "./patrones/ProductoFactory.js";
import { PedidoBuilder } from "./patrones/PedidoBuilder.js";
import { registro } from "./patrones/RegistroPedidos.js";

// ELEMENTOS HTML

const formulario = document.getElementById("formulario");

const tipo = document.getElementById("tipo");
const extra = document.getElementById("extra");
const labelExtra = document.getElementById("labelExtra");

const mensaje = document.getElementById("mensaje");
const listaPedidos = document.getElementById("listaPedidos");

const botonVaciar = document.getElementById("vaciar");

// CAMBIAR CAMPO EXTRA

function cambiarCampoExtra() {
  if (tipo.value === "portatil") {
    labelExtra.textContent = "RAM (GB):";
    extra.type = "number";
    extra.min = "1";
  } else if (tipo.value === "monitor") {
    labelExtra.textContent = "Pulgadas:";
    extra.type = "number";
    extra.min = "1";
  } else {
    labelExtra.textContent = "Tipo de conexión:";
    extra.type = "text";
    extra.removeAttribute("min");
  }

  extra.value = "";
}

tipo.addEventListener("change", cambiarCampoExtra);

// CREAR PEDIDO

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  try {
    // 1. Recoger datos del formulario

    let solicitante = document.getElementById("solicitante").value;
    let nombre = document.getElementById("nombreProducto").value;
    let precio = document.getElementById("precio").value;

    let cantidad = document.getElementById("cantidad").value;
    let prioridad = document.getElementById("prioridad").value;

    let observaciones = document.getElementById("observaciones").value;

    let entregaAula = document.getElementById("entregaAula").checked;
    let garantia = document.getElementById("garantia").checked;

    // 2. Crear producto con Factory

    let producto = ProductoFactory.crearProducto(
      tipo.value,
      nombre,
      precio,
      extra.value,
    );

    // 3. Construir pedido con Builder

    let pedido = new PedidoBuilder(solicitante, producto)
      .conCantidad(cantidad)
      .conPrioridad(prioridad)
      .conObservaciones(observaciones)
      .conEntregaAula(entregaAula)
      .conGarantia(garantia)
      .build();

    // 4. Guardar pedido con Singleton

    registro.agregar(pedido);

    // 5. Mostrar pedidos

    mostrarPedidos();

    // 6. Mostrar mensaje

    mensaje.textContent = "Pedido añadido correctamente.";

    mensaje.style.color = "green";

    formulario.reset();

    cambiarCampoExtra();
  } catch (error) {
    mensaje.textContent = error.message;
    mensaje.style.color = "red";
  }
});

// MOSTRAR PEDIDOS

function mostrarPedidos() {
  listaPedidos.textContent = "";

  let pedidos = registro.obtenerTodos();

  pedidos.forEach(function (pedido) {
    let elemento = document.createElement("div");

    let titulo = document.createElement("h3");

    titulo.textContent = pedido.producto.getDescripcion();

    let solicitante = document.createElement("p");

    solicitante.textContent = "Solicitante: " + pedido.solicitante;

    let precio = document.createElement("p");

    precio.textContent = "Precio: " + pedido.producto.precio + " €";

    let cantidad = document.createElement("p");

    cantidad.textContent = "Cantidad: " + pedido.cantidad;

    let prioridad = document.createElement("p");

    prioridad.textContent = "Prioridad: " + pedido.prioridad;

    let observaciones = document.createElement("p");

    observaciones.textContent = "Observaciones: " + pedido.observaciones;

    let entrega = document.createElement("p");

    entrega.textContent =
      "Entrega en aula: " + (pedido.entregaAula ? "Sí" : "No");

    let garantia = document.createElement("p");

    garantia.textContent =
      "Garantía ampliada: " + (pedido.garantia ? "Sí" : "No");

    // Añadir elementos al pedido

    elemento.appendChild(titulo);
    elemento.appendChild(solicitante);
    elemento.appendChild(precio);
    elemento.appendChild(cantidad);
    elemento.appendChild(prioridad);
    elemento.appendChild(observaciones);
    elemento.appendChild(entrega);
    elemento.appendChild(garantia);

    // Añadir pedido a la lista

    listaPedidos.appendChild(elemento);
  });
}

// VACIAR PEDIDOS

botonVaciar.addEventListener("click", function () {
  registro.vaciar();

  mostrarPedidos();

  mensaje.textContent = "Registro de pedidos vaciado.";

  mensaje.style.color = "green";
});
