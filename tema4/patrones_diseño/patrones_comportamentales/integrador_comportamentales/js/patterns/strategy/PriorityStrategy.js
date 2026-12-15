export class PriorityStrategy {
    ordenar(incidencias){
        const prioridades = {
            "Critica": 4,
            "Alta": 3,
            "Media": 2,
            "Baja": 1
        };

        return [...incidencias].sort((a,b) => prioridades[b.priority] - prioridades[a.priority]);
    }
}