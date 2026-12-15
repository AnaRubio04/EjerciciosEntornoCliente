import { IncidentState } from "./IncidentState.js";

export class ClosedState extends IncidentState {
  getName() {
    return "CLOSED";
  }
}
