import { IncidentState } from "./IncidentState.js";
import { ResolvedState } from "./ResolvedState.js";

export class InProgressState extends IncidentState {
  getName() {
    return "IN_PROGRESS";
  }

  resolve(solution) {
    if (!solution || !solution.trim()) {
      throw new Error("Debes indicar una solución");
    }

    this.context.solution = solution;

    this.context.setState(new ResolvedState());
  }
}
