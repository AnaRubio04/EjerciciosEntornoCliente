class TaskManager {
  constructor(){ this.tareas=[]; }
  add(t){ this.tareas.push(t); }
  remove(id){ this.tareas=this.tareas.filter(t=>t.id!==id); }
  listar(){ return [...this.tareas]; }
}
class AddTaskCommand {
  constructor(manager,tarea){ this.manager=manager; this.tarea=tarea; }
  execute(){ this.manager.add(this.tarea); }
  undo(){ this.manager.remove(this.tarea.id); }
}
const manager=new TaskManager();
const cmd=new AddTaskCommand(manager,{id:1,titulo:'Estudiar Command'});
cmd.execute();
console.log('Después de execute:',manager.listar());
cmd.undo();
console.log('Después de undo:',manager.listar());
