import { IncidentState } from "./IncidentState.js";
import { ClosedState } from "./ClosedState.js";
import { InProgressState } from "./InProgressState.js";

export class ResolvedState extends IncidentState {
  getName() {
    return "RESOLVED";
  }

  close() {
    this.context.setState(new ClosedState());
  }

  reopen() {
    this.context.solution = null;

    this.context.setState(new InProgressState());
  }
}
