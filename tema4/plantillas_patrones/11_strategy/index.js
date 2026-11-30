class FiltrarTodas { filtrar(t){ return t; } }
class FiltrarPendientes { filtrar(t){ return t.filter(x=>x.done===false); } }
class FiltrarCompletadas { filtrar(t){ return t.filter(x=>x.done===true); } }
class GestorFiltros {
  constructor(e){ this.estrategia=e; }
  cambiarEstrategia(e){ this.estrategia=e; }
  aplicar(t){ return this.estrategia.filtrar(t); }
}
const tareas=[{titulo:'Estudiar',done:false},{titulo:'Comprar',done:true}];
const gestor=new GestorFiltros(new FiltrarPendientes());
console.log(gestor.aplicar(tareas));
gestor.cambiarEstrategia(new FiltrarCompletadas());
console.log(gestor.aplicar(tareas));
