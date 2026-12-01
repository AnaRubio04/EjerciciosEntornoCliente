export class IncidentRepository {
  constructor() {
    this.items = new Map();
  }

  add(incident) {
    if (this.items.has(incident.id)) {
      throw new Error("ID duplicado");
    }

    this.items.set(incident.id, structuredClone(incident));
  }

  get(id) {
    return structuredClone(this.items.get(id) ?? null);
  }

  update(id, changes) {
    if (!this.items.has(id)) {
      throw new Error("Incidencia inexistente");
    }

    Object.assign(this.items.get(id), changes);
  }

  remove(id) {
    const previous = this.get(id);

    if (!previous) {
      throw new Error("Incidencia inexistente");
    }

    this.items.delete(id);

    return previous;
  }

  getAll() {
    return structuredClone([...this.items.values()]);
  }
}
