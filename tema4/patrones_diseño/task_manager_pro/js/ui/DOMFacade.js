export class DOMFacade {
    static obtenerDatosFormulario(){
        const title = document.getElementById("title").value;
        const description = document.getElementById("description").value;
        const priority = document.getElementById("priority").value;

        return {
            title, description, priority
        };
    }

    static obtenerFiltro(){
        return document.getElementById("filter").value;
    }

    static limpiarFormulario(){
        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
        document.getElementById("priority").value = "";
    }

    static mostrarMensaje(texto){
        const mensaje = document.getElementById("message");
        mensaje.textContent = texto;
    }

    static renderTasks(tasks, onComplete, onDelete){
        const lista = document.getElementById("task-list");
        lista.replaceChildren();
        if(tasks.length === 0){
            const mensaje = document.createElement("p");
            mensaje.textContent = "No hay tareas para mostrar";
            lista.appendChild(mensaje);
            return;
        }

        for(const task of tasks){
            const article = document.createElement("article");
            article.classList.add("task");
            if(task.done){
                article.classList.add("task-completed");
            }

            const titulo = document.createElement("h3");
            titulo.textContent = task.title;

            const description = document.createElement("p");
            description.textContent = task.description;

            const priority = document.createElement("p");
            priority.textContent= "Prioridad: " + task.priority;

            const estado = document.createElement("p");
            if(task.done){
                estado.textContent = "Estado: Completada";
            }else{
                estado.textContent = "Estado: Pendiente";
            }

            const fecha = document.createElement("p");
            const fechaCreacion = new Date(task.createdAt);
            fecha.textContent = "Creada " + fechaCreacion.toLocaleString();


            const acciones = document.createElement("div");
            acciones.classList.add("tasks-actions");

            const botonCompletar = document.createElement("button");
            if(task.done){
                botonCompletar.textContent = "Completada";
                botonCompletar.disabled = true;
            }else{
                botonCompletar.textContent = "Completar";
                botonCompletar.addEventListener("click", function(){
                    onComplete(task.id);
                });
            }

            const botonEliminar = document.createElement("button");
            botonEliminar.textContent = "Eliminar";
            botonEliminar.addEventListener("click", function(){
                onDelete(task.id);
            });

            acciones.appendChild(botonCompletar);
            acciones.appendChild(botonEliminar);
            article.appendChild(titulo);
            article.appendChild(description);
            article.appendChild(priority);
            article.appendChild(estado);
            article.appendChild(fecha);
            article.appendChild(acciones);
            lista.appendChild(article);
        }
    }
}