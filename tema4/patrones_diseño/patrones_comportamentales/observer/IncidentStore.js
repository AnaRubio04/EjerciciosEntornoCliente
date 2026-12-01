export class IncidentStore {
  constructor() {
    this.incidents = [];
    this.observers = new Set();
  }
  subscribe(observer) {
    // TODO: validar que observer tiene un método update(event)
    // TODO: añadirlo sin duplicados
    if (!observer || typeof observer.update !== "function") {
      throw new Error("Observador no válido");
    }

    this.observers.add(observer);
  }
  unsubscribe(observer) {
    // TODO: eliminarlo y devolver true o false
    return this.observers.delete(observer);
  }
  notify(type, payload) {
    // TODO: construir { type, payload, timestamp }
    // TODO: llamar a update(event) en todos los observadores
    // Un observador con error no debe impedir avisar a los demás
    const event = {
      type,
      payload,
      timestamp: new Date(),
    };

    for (const observer of this.observers) {
      try {
        observer.update(event);
      } catch (error) {
        console.log("Error en un observador:", error.message);
      }
    }
  }
  addIncident(incident) {
    // TODO: impedir identificadores duplicados
    // TODO: guardar y emitir "incident:created"
    const exists = this.incidents.some((item) => item.id === incident.id);

    if (exists) {
      throw new Error("Ya existe una incidencia con ese ID");
    }

    this.incidents.push(incident);

    this.notify("incident:created", incident);
  }
  changePriority(id, priority) {
    // TODO: localizar, modificar y emitir "incident:priorityChanged"
    const incident = this.incidents.find((item) => item.id === id);

    if (!incident) {
      throw new Error("Incidencia no encontrada");
    }

    incident.priority = priority;

    this.notify("incident:priorityChanged", incident);
  }
  removeIncident(id) {
    // TODO: eliminar y emitir "incident:removed"
    const index = this.incidents.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error("Incidencia no encontrada");
    }

    const removed = this.incidents.splice(index, 1)[0];

    this.notify("incident:removed", removed);
  }
  getAll() {
    return structuredClone(this.incidents);
  }
}
