class ChatMediator {
  constructor(){ this.usuarios=[]; }
  registrar(u){ this.usuarios.push(u); }
  enviar(mensaje,remitente){
    for(const u of this.usuarios){
      if(u!==remitente) u.recibir(mensaje,remitente.nombre);
    }
  }
}
class Usuario {
  constructor(nombre,mediator){ this.nombre=nombre; this.mediator=mediator; mediator.registrar(this); }
  enviar(m){ console.log(`${this.nombre} envía: ${m}`); this.mediator.enviar(m,this); }
  recibir(m,de){ console.log(`${this.nombre} recibe de ${de}: ${m}`); }
}
const chat=new ChatMediator();
const ana=new Usuario('Ana',chat);
const luis=new Usuario('Luis',chat);
const maria=new Usuario('María',chat);
ana.enviar('Hola a todos');
