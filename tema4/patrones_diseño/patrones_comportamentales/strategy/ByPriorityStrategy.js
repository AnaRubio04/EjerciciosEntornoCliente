const WEIGHT = { critical: 4, high: 3, normal: 2, low: 1 };
export class ByPriorityStrategy {
  sort(incidents) {
    // TODO: prioridad descendente; empate por fecha ascendente
    return incidents.sort((a, b) => {
      const priorityA = WEIGHT[a.priority] ?? 0;
      const priorityB = WEIGHT[b.priority] ?? 0;

      // Prioridad de mayor a menor
      if (priorityA !== priorityB) {
        return priorityB - priorityA;
      }

      // Si empatan, primero la más antigua
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      if (dateA !== dateB) {
        return dateA - dateB;
      }

      // Desempate determinista
      return String(a.id).localeCompare(String(b.id));
    });
  }
}
export class OldestFirstStrategy {
  sort(incidents) {
    // TODO: fecha de creación ascendente
  }
}
export class ByCategoryStrategy {
  constructor(category) {
    this.category = category;
  }
  sort(incidents) {
    // TODO: primero las de la categoría indicada y después el resto
    // Dentro de cada bloque, prioridad descendente
  }
}
