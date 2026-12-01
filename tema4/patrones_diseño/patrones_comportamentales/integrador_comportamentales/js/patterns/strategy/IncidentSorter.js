import { DateStrategy } from "./DateStrategy";

export class IncidentSorter {
    constructor(estrategia){
        this.estrategia = estrategia;
    }

    cambiarEstrategia(estrategia){
        if(!estrategia || typeof estrategia.ordenar !== "function"){
            throw new Error("Estrategia no valida");
        }

        this.estrategia = estrategia;
    }

    ordenar(incidencias){
        return this.estrategia.ordenar(incidencias);
    }
}

