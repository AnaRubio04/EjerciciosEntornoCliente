import { IncidentState } from "./IncidentState.js";
import { AssignedState } from "./AssignedState.js";

export class RegisteredState extends IncidentState {
  getName() {
    return "REGISTERED";
  }

  assign(team) {
    if (!team || !team.trim()) {
      throw new Error("Debes indicar un equipo");
    }

    this.context.team = team;

    this.context.setState(new AssignedState());
  }
}
