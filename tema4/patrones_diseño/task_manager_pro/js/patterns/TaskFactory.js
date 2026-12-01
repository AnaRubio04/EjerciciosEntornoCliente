import { Task } from "../models/Task.js";

export class TaskFactory {
  static createTask(title, description, priority) {
    if (title.trim() === "") {
      throw new Error("El titulo es obligatorio");
    }
    if (!["high", "normal", "low"].includes(priority)) {
      throw new Error("Prioridad no válida");
    }

    return new Task(
      Date.now(),
      title.trim(),
      description.trim(),
      priority,
      false,
      new Date(),
    );
  }
}
