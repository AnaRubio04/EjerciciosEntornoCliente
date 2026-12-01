//Ordena las incidencias desde la más antigua hasta la más reciente.
export class OldestFirstStrategy {
  sort(incidents) {
    return incidents.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      if (dateA !== dateB) {
        return dateA - dateB;
      }

      // Si tienen la misma fecha, ordenamos por ID
      return String(a.id).localeCompare(String(b.id));
    });
  }
}
