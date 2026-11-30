import { Task } from "../models/Task.js";

export class TaskFactory {
    static createTask(title, description, priority){
        if(title.trim() === ""){
            throw new Error("El titulo es obligatorio");
        }

        return new Task(Date.now(), title.trim(), description.trim(),priority, false, new Date());
    }
}