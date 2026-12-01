export class StudentService {
 constructor() {
 this.students = new Map([
 ["student-10", { id: "student-10", name: "Lucía", active: true }],
 ["student-11", { id: "student-11", name: "Mario", active: false }]
 ]);
 }
 findStudent(id) { return this.students.get(id) ?? null; }
}
export class CourseService {
 constructor() {
 this.courses = new Map([
 ["course-02", { id: "course-02", title: "Desarrollo Web", availablePlaces: 3, price: 120 }]
 ]);
 }
 findCourse(id) { return this.courses.get(id) ?? null; }
 reservePlace(id) { this.courses.get(id).availablePlaces--; }
 releasePlace(id) { this.courses.get(id).availablePlaces++; }
}
export class PaymentService {
 pay(studentId, amount) {
 console.log(`Pago de ${amount} € realizado por ${studentId}`);
 return { success: true, transactionId: `TX-${Date.now()}` };
 }
 refund(transactionId) { console.log(`Devolución de ${transactionId}`); }
}
export class NotificationService {
 sendConfirmation(student, course) { console.log(`Confirmación enviada a ${student.name}`); }
 sendCancellation(student, course) { console.log(`Cancelación enviada a ${student.name}`); }
}
export class EnrolmentRepository {
 constructor() { this.items = new Map(); }
 save(data) { this.items.set(`${data.studentId}:${data.courseId}`, data); }
 find(studentId, courseId) { return this.items.get(`${studentId}:${courseId}`) ?? null; }
 delete(studentId, courseId) { this.items.delete(`${studentId}:${courseId}`); }
}
