
import {TaskFactory} from "./patterns/TaskFactory.js";
import {DOMFacade} from "./ui/DOMFacade.js";
import {
    AllTasksStrategy,
    PendingTasksStrategy,
    CompletedTasksStrategy,
    HighPriorityTasksStrategy,
    NormalPriorityTasksStrategy,
    LowPriorityTasksStrategy
} from "./patterns/FilterStrategy.js";

import {CLAVE_STORAGE} from "./constantes.js";


let tasks = [];

function guardarTareas(){
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(tasks));
}

function cargarTareas(){
    const datos = localStorage.getItem(CLAVE_STORAGE);

    if(datos === null){
        tasks = [];
    }else{
        tasks = JSON.parse(datos);
    }
}

function agregarTarea(){
    try{
        const datos = DOMFacade.obtenerDatosFormulario();

        const task = TaskFactory.createTask(datos.title, datos.description, datos.priority);
        tasks.add(task);

        guardarTareas();
        aplicarFiltro();

        DOMFacade.limpiarFormulario();

        DOMFacade.mostrarMensaje("La tarea se ha creado correctamente");
    }catch(error){
        DOMFacade.mostrarMensaje(error.message);
    }
}

function completarTarea(id){
    const task = tasks.find(task=>task.id === id);

    if(task){
        task.done = true;
        guardarTareas();
        aplicarFiltro();
        DOMFacade.mostrarMensaje("Tarea completada");
    }
}

function eliminarTarea(id){
    tasks = tasks.filter(task=>task.id !== id);

    guardarTareas();
    aplicarFiltro();
    DOMFacade.mostrarMensaje("Tarea eliminada");
    
}


function obtenerStrategy(filtro){
    if(filtro === "pending"){
        return new PendingTasksStrategy();
    }

    if(filtro === "completed"){
        return new CompletedTasksStrategy();
    }

    if(filtro === "high"){
        return new HighPriorityTasksStrategy();
    }

    if(filtro === "normal"){
        return new NormalPriorityTasksStrategy();
    }

    if(filtro === "lower"){
        return new LowPriorityTasksStrategy();
    }

    return new AllTasksStrategy();
}

function aplicarFiltro(){
    const filtro = DOMFacade.obtenerFilto();
    const strategy = obtenerStrategy(filtro);

    const tareasFiltradas = strategy.filtrar(tasks);
    DOMFacade.renderTasks(tareasFiltradas, completarTarea, eliminarTarea);
}

const botonAgregar = document.getElementById("btn-add-task");
const seleccionFiltro = document.getElementById("filter");
botonAgregar.addEventListener("click", agregarTarea);
seleccionFiltro.addEventListener("change", aplicarFiltro);

cargarTareas();
aplicarFiltro();