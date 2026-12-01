import { InProgressState } from "./InProgressState.js";

export class OpenState {
    getNombre(){
        return "Abierta";
    }

    iniciar(incident){
        incident.cambiarEstado(new InProgressState());
    }

    resolver(incident){
        throw new Error("Primero tienes que iniciar la incidencia");
    }

    reabrir(incident){
        throw new Error("La incidencia ya está abierta");
    }
}