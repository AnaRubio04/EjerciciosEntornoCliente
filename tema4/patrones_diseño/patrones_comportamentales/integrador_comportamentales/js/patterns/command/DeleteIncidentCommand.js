export class DeleteIncidentCommand {

    constructor(gestor, id) {
        this.gestor = gestor;
        this.id = id;
        this.incidenciaEliminada = null;
    }

    execute() {
        this.incidenciaEliminada =
            this.gestor.eliminar(this.id);
    }

    undo() {
        if (!this.incidenciaEliminada) {
            throw new Error("No hay incidencia que recuperar");
        }

        this.gestor.agregar(this.incidenciaEliminada);
    }
}