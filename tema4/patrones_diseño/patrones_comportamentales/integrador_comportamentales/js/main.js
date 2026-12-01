// Modelo
import { Incident } from "./models/Incident.js";

// Servicios
import { IncidentManager } from "./services/IncidentManager.js";

// State
import { OpenState } from "./patterns/state/OpenState.js";

// Observer
import { ListObserver } from "./patterns/observer/ListObserver.js";
import { StatsObserver } from "./patterns/observer/StatsObserver.js";
import { ActivityLogger } from "./patterns/observer/ActivityLogger.js";

// Strategy
import { PriorityStrategy } from "./patterns/strategy/PriorityStrategy.js";
import { DateStrategy } from "./patterns/strategy/DateStrategy.js";
import { IncidentSorter } from "./patterns/strategy/IncidentSorter.js";

// Command
import { AddIncidentCommand } from "./patterns/command/AddIncidentCommand.js";
import { DeleteIncidentCommand } from "./patterns/command/DeleteIncidentCommand.js";
import { CommandHistory } from "./patterns/command/CommandHistory.js";



const gestor = new IncidentManager();

const historial = new CommandHistory();

const sorter = new IncidentSorter(
    new PriorityStrategy()
);

let siguienteId = 1;


const formulario = document.getElementById("incident-form");

const inputTitle = document.getElementById("title");

const selectCategory = document.getElementById("category");

const selectPriority = document.getElementById("priority");

const selectSort = document.getElementById("sort");

const btnUndo = document.getElementById("undo");

const btnRedo = document.getElementById("redo");

const message = document.getElementById("message");


function mostrarMensaje(texto, esError = false) {

    message.textContent = texto;

    if (esError) {
        message.style.color = "red";
    } else {
        message.style.color = "green";
    }
}


function actualizarBotonesHistorial() {

    btnUndo.disabled = historial.undoStack.length === 0;

    btnRedo.disabled = historial.redoStack.length === 0;
}

function ejecutarAccion(accion, mensaje) {

    try {

        accion();

        mostrarMensaje(mensaje);

    } catch (error) {

        mostrarMensaje(error.message, true);

    } finally {

        actualizarBotonesHistorial();
    }
}


function validarDatos(title, category, priority) {

    const categoriasValidas = [
        "Sistemas",
        "Redes",
        "Hardware",
        "Software"
    ];

    const prioridadesValidas = [
        "Baja",
        "Media",
        "Alta",
        "Crítica"
    ];

    if (title.trim() === "") {

        throw new Error(
            "El título es obligatorio"
        );
    }

    if (!categoriasValidas.includes(category)) {

        throw new Error(
            "Selecciona una categoría válida"
        );
    }

    if (!prioridadesValidas.includes(priority)) {

        throw new Error(
            "Selecciona una prioridad válida"
        );
    }
}


function crearIncidencia(event) {

    event.preventDefault();

    ejecutarAccion(

        () => {

            const title = inputTitle.value.trim();

            const category = selectCategory.value;

            const priority = selectPriority.value;

            // Validar datos
            validarDatos(title, category, priority);

            // Crear el modelo
            const incidencia = new Incident(
                siguienteId,
                title,
                category,
                priority,
                new OpenState()
            );

            // Crear el comando
            const comando = new AddIncidentCommand(
                gestor,
                incidencia
            );

            // Ejecutar y guardar en el historial
            historial.execute(comando);

            // Incrementar identificador
            siguienteId++;

            // Limpiar formulario
            formulario.reset();

        },

        "Incidencia creada correctamente"
    );
}


function iniciarIncidencia(id) {

    ejecutarAccion(

        () => gestor.iniciar(id),

        "Incidencia iniciada correctamente"
    );
}


function resolverIncidencia(id) {

    ejecutarAccion(

        () => gestor.resolver(id),

        "Incidencia resuelta correctamente"
    );
}


function reabrirIncidencia(id) {

    ejecutarAccion(

        () => gestor.reabrir(id),

        "Incidencia reabierta correctamente"
    );
}


function eliminarIncidencia(id) {

    ejecutarAccion(

        () => {

            const comando = new DeleteIncidentCommand(
                gestor,
                id
            );

            historial.execute(comando);
        },

        "Incidencia eliminada correctamente"
    );
}

function deshacer() {

    ejecutarAccion(

        () => historial.undo(),

        "Acción deshecha correctamente"
    );
}


function rehacer() {

    ejecutarAccion(

        () => historial.redo(),

        "Acción rehecha correctamente"
    );
}

function cambiarOrdenacion() {

    ejecutarAccion(

        () => {

            const criterio = selectSort.value;

            if (criterio === "priority") {

                sorter.cambiarEstrategia(
                    new PriorityStrategy()
                );

            } else if (criterio === "date") {

                sorter.cambiarEstrategia(
                    new DateStrategy()
                );

            } else {

                throw new Error(
                    "Criterio de ordenación no válido"
                );
            }

            // Actualizar el listado con la nueva estrategia
            listObserver.actualizarListado();
        },

        "Criterio de ordenación actualizado"
    );
}

const listObserver = new ListObserver(
    gestor,
    sorter,
    iniciarIncidencia,
    resolverIncidencia,
    reabrirIncidencia,
    eliminarIncidencia
);

const statsObserver = new StatsObserver(gestor);

const activityLogger = new ActivityLogger();


// Suscribir los observadores

gestor.suscribir(listObserver);

gestor.suscribir(statsObserver);

gestor.suscribir(activityLogger);

formulario.addEventListener(
    "submit",
    crearIncidencia
);

selectSort.addEventListener(
    "change",
    cambiarOrdenacion
);

btnUndo.addEventListener(
    "click",
    deshacer
);

btnRedo.addEventListener(
    "click",
    rehacer
);

listObserver.actualizarListado();

statsObserver.update();

actualizarBotonesHistorial();