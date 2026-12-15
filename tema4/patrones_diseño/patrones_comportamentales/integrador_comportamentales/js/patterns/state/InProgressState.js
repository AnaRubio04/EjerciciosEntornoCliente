import { ResolvedState } from "./ResolvedState.js";

export class InProgressState {
    getNombre(){
        return "En progreso";
    }

    iniciar(incident){
        throw new Error("La incidencia ya está en progreso");
    }

    resolver(incident){
        incident.cambiarEstado(new ResolvedState());
    }

    reabrir(incident){
        throw new Error("La incidencia no está resuelta");
    }
}