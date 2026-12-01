export class Incident {
    constructor(id, title, category, priority, state){
        this.id = id;
        this.title = title;
        this.category = category;
        this.priority = priority;
        this.state = state;
        this.createdAt = new Date();
    }

    cambiarEstado(nuevoEstado){
        this.state = nuevoEstado;
    }

    getEstado(){
        return this.state.getNombre();
    }

    iniciar(){
        this.state.iniciar(this);
    }

    resolver(){
        this.state.resolver(this);
    }

    reabrir(){
        this.state.reabrir(this);
    }
}