export class IncidentView {

    constructor(onIniciar, onResolver, onReabrir, onEliminar) {

        this.contenedor = document.getElementById("incident-list");

        this.onIniciar = onIniciar;
        this.onResolver = onResolver;
        this.onReabrir = onReabrir;
        this.onEliminar = onEliminar;
    }

    render(incidencias) {

        // Limpiar el listado anterior
        this.contenedor.textContent = "";

        // Comprobar si existen incidencias
        if (incidencias.length === 0) {

            const mensaje = document.createElement("p");

            mensaje.textContent = "No hay incidencias registradas";

            this.contenedor.appendChild(mensaje);

            return;
        }

        // Crear una tarjeta por cada incidencia
        for (const incidencia of incidencias) {

            const tarjeta = this.crearTarjeta(incidencia);

            this.contenedor.appendChild(tarjeta);
        }
    }

    crearTarjeta(incidencia) {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("incident-card");

        // Identificador
        const id = document.createElement("p");
        id.textContent = "ID: " + incidencia.id;

        // Título
        const titulo = document.createElement("h3");
        titulo.textContent = incidencia.title;

        // Categoría
        const categoria = document.createElement("p");
        categoria.textContent = "Categoría: " + incidencia.category;

        // Prioridad
        const prioridad = document.createElement("p");
        prioridad.textContent = "Prioridad: " + incidencia.priority;

        // Estado
        const estado = document.createElement("p");
        estado.textContent = "Estado: " + incidencia.state;

        // Contenedor de botones
        const botones = document.createElement("div");
        botones.classList.add("incident-actions");

        // Botón iniciar
        const btnIniciar = this.crearBoton(
            "Iniciar",
            () => this.onIniciar(incidencia.id)
        );

        btnIniciar.disabled = incidencia.state !== "Abierta";

        // Botón resolver
        const btnResolver = this.crearBoton(
            "Resolver",
            () => this.onResolver(incidencia.id)
        );

        btnResolver.disabled = incidencia.state !== "En progreso";

        // Botón reabrir
        const btnReabrir = this.crearBoton(
            "Reabrir",
            () => this.onReabrir(incidencia.id)
        );

        btnReabrir.disabled = incidencia.state !== "Resuelta";

        // Botón eliminar
        const btnEliminar = this.crearBoton(
            "Eliminar",
            () => this.onEliminar(incidencia.id)
        );

        // Añadir botones
        botones.appendChild(btnIniciar);
        botones.appendChild(btnResolver);
        botones.appendChild(btnReabrir);
        botones.appendChild(btnEliminar);

        // Construir la tarjeta
        tarjeta.appendChild(id);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(categoria);
        tarjeta.appendChild(prioridad);
        tarjeta.appendChild(estado);
        tarjeta.appendChild(botones);

        return tarjeta;
    }

    crearBoton(texto, accion) {

        const boton = document.createElement("button");

        boton.type = "button";
        boton.textContent = texto;

        boton.addEventListener("click", accion);

        return boton;
    }
}