export class Task {
  constructor(name, estimatedHours, completed = false) {
    if (estimatedHours <= 0) throw new Error("Las horas deben ser positivas");
    this.name = name;
    this.estimatedHours = estimatedHours;
    this.completed = completed;
  }
  getName() {
    return this.name;
  }
  getEstimatedHours() {
    return this.estimatedHours;
  }
  getCompletedHours() {
    return this.completed ? this.estimatedHours : 0;
  }
  getProgress() {
    return this.completed ? 100 : 0;
  }
  complete() {
    this.completed = true;
  }
  show(indent = 0) {
    const mark = this.completed ? "x" : " ";
    return `${" ".repeat(indent)}[${mark}] ${this.name} (${this.estimatedHours} h)`;
  }
}
