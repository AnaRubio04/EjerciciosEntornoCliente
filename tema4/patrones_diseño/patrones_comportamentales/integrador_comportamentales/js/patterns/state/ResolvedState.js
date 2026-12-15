import { OpenState } from "./OpenState.js";

export class ResolvedState {
    getNombre(){
        return "Resuelta";
    }

    iniciar(incident){
        throw new Error("Primero tienes que abrir la incidencia");
    }

    resolver(incident){
        throw new Error("La incidencia ya está resuelta");
    }

    reabrir(incident){
        incident.cambiarEstado(new OpenState());
    }
}