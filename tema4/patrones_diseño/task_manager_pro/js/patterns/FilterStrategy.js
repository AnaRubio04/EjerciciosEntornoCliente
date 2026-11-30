export class AllTasksStrategy {
    filtrar(tasks){
        return tasks;
    }
}

export class PendingTasksStrategy{
    filtrar(tasks){
        return tasks.filter(task => task.done === false);
    }
}

export class CompletedTasksStrategy{
    filtrar(tasks){
        return tasks.filter(task => task.done === true);
    }
}

export class HighPriorityTasksStrategy{
    filtrar(tasks){
        return tasks.filter(task => task.priority === "high");
    }
}

export class NormalPriorityTasksStrategy{
    filtrar(tasks){
        return tasks.filter(task => task.priority === "normal");
    }
}

export class LowPriorityTasksStrategy{
    filtrar(tasks){
        return tasks.filter(task => task.priority === "low");
    }
}