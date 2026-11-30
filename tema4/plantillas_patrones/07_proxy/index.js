class StudentRecordService {
  getRecord(id){ console.log('Consultando servicio real...'); return {studentId:id,grades:[7,8,9]}; }
}
class StudentRecordProxy {
  constructor(service,user){ this.service=service; this.user=user; this.cache=new Map(); }
  getRecord(id){
    if(this.user.role==='student' && this.user.studentId!==id) throw new Error('Acceso denegado');
    if(this.cache.has(id)){ console.log('Desde caché'); return this.cache.get(id); }
    const r=this.service.getRecord(id);
    this.cache.set(id,r);
    return r;
  }
}
const proxy=new StudentRecordProxy(new StudentRecordService(),{role:'student',studentId:'student-01'});
console.log(proxy.getRecord('student-01'));
console.log(proxy.getRecord('student-01'));
