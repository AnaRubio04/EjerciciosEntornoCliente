import { StatsView } from "../../views/StatsView.js";

export class StatsObserver {

    constructor(gestor) {
        this.gestor = gestor;
        this.vista = new StatsView();
    }

    update(event) {

        const incidencias = this.gestor.obtenerTodas();

        this.vista.render(incidencias);
    }
}