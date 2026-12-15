export class IncidentState {
  setContext(context) {
    this.context = context;
  }

  getName() {
    throw new Error("Estado sin nombre");
  }

  assign() {
    this.invalid("assign");
  }

  start() {
    this.invalid("start");
  }

  resolve() {
    this.invalid("resolve");
  }

  reopen() {
    this.invalid("reopen");
  }

  close() {
    this.invalid("close");
  }

  invalid(action) {
    throw new Error(`No se puede ejecutar ${action} desde ${this.getName()}`);
  }
}
