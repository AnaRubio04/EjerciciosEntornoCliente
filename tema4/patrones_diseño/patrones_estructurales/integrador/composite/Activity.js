export class Activity {
  constructor(id, name, estimatedHours, category) {
    if (estimatedHours <= 0) {
      throw new Error("Las horas deben ser positivas");
    }

    this.id = id;
    this.name = name;
    this.estimatedHours = estimatedHours;
    this.category = category;
  }

  getEstimatedHours() {
    return this.estimatedHours;
  }

  show(indent = 0) {
    return `${" ".repeat(indent)}- ${this.name} (${this.estimatedHours} h) [${this.category}]`;
  }
}
