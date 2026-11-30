class GestorTareas {
  constructor(){ this.tareas=[]; this.observadores=[]; }
  suscribir(o){ this.observadores.push(o); }
  notificar(){ for(const o of this.observadores) o.actualizar(this.tareas); }
  agregar(t){ this.tareas.push(t); this.notificar(); }
}
class ContadorTareas { actualizar(t){ console.log('Número de tareas:',t.length); } }
class ListaTareas { actualizar(t){ console.log('Listado:',t); } }
const gestor=new GestorTareas();
gestor.suscribir(new ContadorTareas());
gestor.suscribir(new ListaTareas());
gestor.agregar('Estudiar patrones');
gestor.agregar('Hacer práctica');
