class Logger {
  static instancia;
  constructor(){
    if(Logger.instancia) return Logger.instancia;
    this.logs=[];
    Logger.instancia=this;
  }
  log(mensaje){ this.logs.push(mensaje); console.log('LOG:',mensaje); }
  obtenerLogs(){ return [...this.logs]; }
}

const a=new Logger();
const b=new Logger();
a.log('Usuario creado');
console.log('¿Misma instancia?',a===b);
console.log(b.obtenerLogs());
