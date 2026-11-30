class EstadoBorrador {
  publicar(doc){ console.log('Publicando...'); doc.cambiarEstado(new EstadoPublicado()); }
  nombre(){ return 'Borrador'; }
}
class EstadoPublicado {
  publicar(){ console.log('Ya está publicado'); }
  archivar(doc){ console.log('Archivando...'); doc.cambiarEstado(new EstadoArchivado()); }
  nombre(){ return 'Publicado'; }
}
class EstadoArchivado {
  publicar(){ console.log('No se puede publicar un archivado'); }
  nombre(){ return 'Archivado'; }
}
class Documento {
  constructor(){ this.estado=new EstadoBorrador(); }
  cambiarEstado(e){ this.estado=e; }
  publicar(){ this.estado.publicar(this); }
  archivar(){
    if(typeof this.estado.archivar==='function') this.estado.archivar(this);
    else console.log('No se puede archivar desde este estado');
  }
  mostrarEstado(){ console.log('Estado:',this.estado.nombre()); }
}
const doc=new Documento();
doc.mostrarEstado();
doc.publicar();
doc.mostrarEstado();
doc.archivar();
doc.mostrarEstado();
