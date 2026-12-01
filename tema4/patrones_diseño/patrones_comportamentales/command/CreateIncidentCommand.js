export class CreateIncidentCommand {
  constructor(repository, incident) {
    this.repository = repository;
    this.incident = incident;
  }

  execute() {
    this.repository.add(this.incident);
  }

  undo() {
    this.repository.remove(this.incident.id);
  }
}
