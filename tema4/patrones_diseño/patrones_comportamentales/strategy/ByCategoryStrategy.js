const WEIGHT = {
  critical: 4,
  high: 3,
  normal: 2,
  low: 1,
};
//Primero mostrará las incidencias de la categoría network y después las demás.

//Dentro de cada grupo se ordenarán por prioridad descendente.
export class ByCategoryStrategy {
  constructor(category) {
    this.category = category;
  }

  sort(incidents) {
    return incidents.sort((a, b) => {
      // Primero las incidencias de la categoría seleccionada
      const categoryA = a.category === this.category ? 1 : 0;
      const categoryB = b.category === this.category ? 1 : 0;

      if (categoryA !== categoryB) {
        return categoryB - categoryA;
      }

      // Dentro de cada grupo, prioridad descendente
      const priorityA = WEIGHT[a.priority] ?? 0;
      const priorityB = WEIGHT[b.priority] ?? 0;

      if (priorityA !== priorityB) {
        return priorityB - priorityA;
      }

      // Desempate por fecha y después por ID
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      if (dateA !== dateB) {
        return dateA - dateB;
      }

      return String(a.id).localeCompare(String(b.id));
    });
  }
}
