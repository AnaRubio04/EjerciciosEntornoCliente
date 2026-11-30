class Task {
  constructor(nombre,horas){ this.nombre=nombre; this.horas=horas; }
  getEstimatedHours(){ return this.horas; }
  mostrar(indent=0){ console.log(' '.repeat(indent)+'- '+this.nombre); }
}
class TaskGroup {
  constructor(nombre){ this.nombre=nombre; this.children=[]; }
  add(c){ this.children.push(c); }
  getEstimatedHours(){ return this.children.reduce((t,c)=>t+c.getEstimatedHours(),0); }
  mostrar(indent=0){
    console.log(' '.repeat(indent)+this.nombre);
    for(const c of this.children) c.mostrar(indent+2);
  }
}
const proyecto=new TaskGroup('Proyecto');
const backend=new TaskGroup('Backend');
backend.add(new Task('Crear API',10));
backend.add(new Task('Base de datos',6));
proyecto.add(new Task('Diseñar logo',3));
proyecto.add(backend);
proyecto.mostrar();
console.log('Horas:',proyecto.getEstimatedHours());
