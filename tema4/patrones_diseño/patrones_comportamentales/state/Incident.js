import { RegisteredState } from "./RegisteredState.js";

export class Incident {
  constructor(id, title) {
    this.id = id;
    this.title = title;
    this.team = null;
    this.solution = null;
    this.history = [];

    this.setState(new RegisteredState());
  }

  setState(state) {
    this.state = state;
    state.setContext(this);

    this.history.push({
      state: state.getName(),
      at: new Date(),
    });
  }

  assign(team) {
    return this.state.assign(team);
  }

  start() {
    return this.state.start();
  }

  resolve(solution) {
    return this.state.resolve(solution);
  }

  reopen() {
    return this.state.reopen();
  }

  close() {
    return this.state.close();
  }

  getStatus() {
    return this.state.getName();
  }
}
