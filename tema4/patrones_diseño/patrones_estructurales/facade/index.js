import { StudentService, CourseService, PaymentService, NotificationService, EnrolmentRepository } from "./services.js";
import { EnrolmentFacade } from "./EnrolmentFacade.js";
const facade = new EnrolmentFacade({
 studentService: new StudentService(),
 courseService: new CourseService(),
 paymentService: new PaymentService(),
 notificationService: new NotificationService(),
 repository: new EnrolmentRepository()
});
console.log(facade.enrolStudent("student-10", "course-02"));
console.log(facade.cancelEnrolment("student-10", "course-02"));