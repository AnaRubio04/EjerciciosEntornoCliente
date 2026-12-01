export class EnrolmentFacade {
  constructor({
    studentService,
    courseService,
    paymentService,
    notificationService,
    repository,
  }) {
    this.studentService = studentService;
    this.courseService = courseService;
    this.paymentService = paymentService;
    this.notificationService = notificationService;
    this.repository = repository;
  }
  enrolStudent(studentId, courseId) {
    // TODO 1: comprobar que el estudiante existe y está activo
    // TODO 2: comprobar que el curso existe y tiene plazas
    try {
      // 1. Comprobar que el alumno existe
      const student = this.studentService.findStudent(studentId);

      if (!student) {
        throw new Error("El estudiante no existe");
      }

      // 2. Comprobar que está activo
      if (!student.active) {
        throw new Error("El estudiante está inactivo");
      }

      // 3. Comprobar que el curso existe
      const course = this.courseService.findCourse(courseId);

      if (!course) {
        throw new Error("El curso no existe");
      }

      // 4. Comprobar que hay plazas
      if (course.availablePlaces <= 0) {
        throw new Error("No quedan plazas disponibles");
      }
      // TODO 3: impedir una matrícula duplicada
      const existing = this.repository.find(studentId, courseId);

      if (existing) {
        throw new Error("El estudiante ya está matriculado");
      }

      // TODO 4: realizar el pago y comprobar su resultado
      const payment = this.paymentService.pay(studentId, course.price);

      if (!payment.success) {
        throw new Error("No se ha podido realizar el pago");
      }

      // TODO 5: reservar plaza y guardar matrícula con transactionId
      this.courseService.reservePlace(courseId);

      // 8. Guardar la matrícula
      const enrolment = {
        studentId: studentId,
        courseId: courseId,
        transactionId: payment.transactionId,
      };

      this.repository.save(enrolment);
      // TODO 6: enviar confirmación
      this.notificationService.sendConfirmation(student, course);
      // TODO 7: devolver { success, student, course, amountPaid }
      return {
        success: true,
        student: student,
        course: course,
        amountPaid: course.price,
      };

      // Ante un error previsto, devolver { success: false, message }
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  cancelEnrolment(studentId, courseId) {
    // TODO: buscar matrícula, devolver pago, liberar plaza,
    // eliminar matrícula y enviar notificación
    try {
      // 1. Buscar la matrícula
      const enrolment = this.repository.find(studentId, courseId);

      if (!enrolment) {
        throw new Error("No existe esa matrícula");
      }

      // 2. Buscar alumno y curso
      const student = this.studentService.findStudent(studentId);
      const course = this.courseService.findCourse(courseId);

      // 3. Devolver el pago
      this.paymentService.refund(enrolment.transactionId);

      // 4. Liberar la plaza
      this.courseService.releasePlace(courseId);

      // 5. Eliminar matrícula
      this.repository.delete(studentId, courseId);

      // 6. Enviar notificación
      this.notificationService.sendCancellation(student, course);

      return {
        success: true,
        message: "Matrícula cancelada correctamente",
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }
}
