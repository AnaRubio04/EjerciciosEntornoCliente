export class IncidentManager {
    constructor(){
        this.incidencias = [];
        this.observadores = new Set();
    }

    agregar(incidencia){
        if(this.buscar(incidencia.id)){
            throw new Error("La incidencia ya existe");
        }

        this.incidencias.push(incidencia);
        this.notificar();
    }

    buscar(id){
        return this.incidencias.find(this.incidencia => this.incidencia.id === id);
    }

    eliminar(id){
        const incidencia = this.buscar(id);
        if(!incidencia){
            throw new Error("La incidencia no existe");
        }

        this.incidencias = this.incidencias.filter(incidencia => incidencia.id !== id);
        this.notificar();
        return incidencia;
    }

    obtenerTodas(){
        return [...this.incidencias];
    }

    iniciar(id){
        const incidencia = this.buscar(id);
        if(!incidencia){
            throw new Error("La incidencia no existe");
        }

        incidencia.iniciar();
        this.notificar();
    }

    resolver(id){
        const incidencia = this.buscar(id);
        if(!incidencia){
            throw new Error("La incidencia no existe");
        }

        incidencia.resolver();
        this.notificar();
    }

    reabrir(id){
        const incidencia = this.buscar(id);
        if(!incidencia){
            throw new Error("La incidencia no existe");
        }

        incidencia.reabrir();
        this.notificar();
    }

    suscribir(observador){
        this.observadores.add(observador);
    }

    desuscribir(observador){
        this.observadores.delete(observador);
    }

    notificar(){
        for(const observador of this.observadores){
            observador.actualizar(this.obtenerTodas());
        }
    }

}