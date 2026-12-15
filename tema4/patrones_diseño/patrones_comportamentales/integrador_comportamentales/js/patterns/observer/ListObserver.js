import { IncidentView } from "../../views/IncidentView.js";

export class ListObserver {

    constructor(
        gestor,
        sorter,
        onIniciar,
        onResolver,
        onReabrir,
        onEliminar
    ) {

        this.gestor = gestor;
        this.sorter = sorter;

        this.vista = new IncidentView(
            onIniciar,
            onResolver,
            onReabrir,
            onEliminar
        );
    }

    update(event) {

        this.actualizarListado();
    }

    actualizarListado() {

        // Obtener todas las incidencias
        const incidencias = this.gestor.obtenerTodas();

        // Aplicar la estrategia de ordenación
        const ordenadas = this.sorter.ordenar(incidencias);

        // Actualizar el HTML
        this.vista.render(ordenadas);
    }
}