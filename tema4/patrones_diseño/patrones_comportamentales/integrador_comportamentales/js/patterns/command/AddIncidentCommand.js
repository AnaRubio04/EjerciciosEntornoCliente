export class AddIncidentCommand {
    constructor(gestor, incidencia){
        this.gestor = gestor;
        this.incidencia = incidencia;
    }

    execute(){
        this.gestor.agregar(this.incidencia);
    }

    undo(){
        this.gestor.eliminar(this.incidencia.id);
    }
}