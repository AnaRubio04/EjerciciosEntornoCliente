export class AssignIncidentCommand {
  constructor(repository, incidentId, team) {
    this.repository = repository;
    this.incidentId = incidentId;
    this.team = team;
    this.previousTeam = null;
  }

  execute() {
    const incident = this.repository.get(this.incidentId);

    if (!incident) {
      throw new Error("Incidencia inexistente");
    }

    this.previousTeam = incident.assignedTeam;

    this.repository.update(this.incidentId, {
      assignedTeam: this.team,
    });
  }

  undo() {
    this.repository.update(this.incidentId, {
      assignedTeam: this.previousTeam,
    });
  }
}
