export class ChangePriorityCommand {
  constructor(repository, incidentId, newPriority) {
    this.repository = repository;
    this.incidentId = incidentId;
    this.newPriority = newPriority;
    this.previousPriority = null;
  }

  execute() {
    const incident = this.repository.get(this.incidentId);

    if (!incident) {
      throw new Error("Incidencia inexistente");
    }

    this.previousPriority = incident.priority;

    this.repository.update(this.incidentId, {
      priority: this.newPriority,
    });
  }

  undo() {
    this.repository.update(this.incidentId, {
      priority: this.previousPriority,
    });
  }
}
