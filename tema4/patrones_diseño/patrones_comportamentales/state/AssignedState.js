import { IncidentState } from "./IncidentState.js";
import { InProgressState } from "./InProgressState.js";

export class AssignedState extends IncidentState {
  getName() {
    return "ASSIGNED";
  }

  assign(team) {
    if (!team || !team.trim()) {
      throw new Error("Debes indicar un equipo");
    }

    this.context.team = team;
  }

  start() {
    this.context.setState(new InProgressState());
  }
}
