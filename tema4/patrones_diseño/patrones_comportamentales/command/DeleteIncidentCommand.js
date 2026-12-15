export class DeleteIncidentCommand {
  constructor(repository, incidentId) {
    this.repository = repository;
    this.incidentId = incidentId;
    this.deletedIncident = null;
  }

  execute() {
    this.deletedIncident = this.repository.remove(this.incidentId);
  }

  undo() {
    this.repository.add(this.deletedIncident);
  }
}
