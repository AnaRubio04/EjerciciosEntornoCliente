export class StatisticsView {
  constructor(store) {
    this.store = store;
  }

  update(notification) {
    const incidents = this.store.getAll();

    let total = incidents.length;
    let critical = 0;

    for (const incident of incidents) {
      if (incident.priority === "critical") {
        critical++;
      }
    }

    console.log("ESTADÍSTICAS");
    console.log("Total:", total);
    console.log("Críticas:", critical);
  }
}
