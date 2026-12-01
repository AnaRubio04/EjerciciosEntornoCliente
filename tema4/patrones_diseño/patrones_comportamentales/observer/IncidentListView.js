export class IncidentListView {
  update(notification) {
    if (notification.type === "incident:created") {
      console.log("Nueva incidencia:", notification.payload.title);
    } else if (notification.type === "incident:priorityChanged") {
      console.log(
        "Prioridad modificada:",
        notification.payload.title,
        "->",
        notification.payload.priority,
      );
    } else if (notification.type === "incident:removed") {
      console.log("Incidencia eliminada:", notification.payload.title);
    }
  }
}
