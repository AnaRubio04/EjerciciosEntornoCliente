class StudentService { buscar(id){ return {id,nombre:'Ana',activo:true}; } }
class CourseService {
  buscar(id){ return {id,nombre:'JavaScript',plazas:2,precio:120}; }
  reservarPlaza(curso){ curso.plazas--; }
}
class PaymentService { pagar(a,c){ console.log(`Pago de ${c} € por ${a.nombre}`); return true; } }
class NotificationService { enviar(a,c){ console.log(`Confirmación a ${a.nombre} para ${c.nombre}`); } }

class MatriculaFacade {
  constructor(){
    this.alumnos=new StudentService();
    this.cursos=new CourseService();
    this.pagos=new PaymentService();
    this.notificaciones=new NotificationService();
  }
  matricular(alumnoId,cursoId){
    const a=this.alumnos.buscar(alumnoId);
    if(!a || !a.activo) throw new Error('Alumno no válido');
    const c=this.cursos.buscar(cursoId);
    if(!c || c.plazas<=0) throw new Error('Curso no disponible');
    if(!this.pagos.pagar(a,c.precio)) throw new Error('Error de pago');
    this.cursos.reservarPlaza(c);
    this.notificaciones.enviar(a,c);
    return {alumno:a.nombre,curso:c.nombre,plazasRestantes:c.plazas};
  }
}

const matriculas=new MatriculaFacade();
console.log(matriculas.matricular(1,10));
