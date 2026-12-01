export class DateStrategy {
    ordenar(incidencias){
        return [...incidencias].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
}