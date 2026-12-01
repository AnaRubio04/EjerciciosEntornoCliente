export class CourseProxy {
  constructor(repository, user) {
    this.repository = repository;
    this.user = user;
  }

  publishCourse(course) {
    if (this.user.role !== "teacher" && this.user.role !== "admin") {
      throw new Error("No tienes permiso para publicar cursos");
    }

    this.repository.save(course);

    console.log("Curso publicado correctamente");

    return true;
  }

  getCourse(name) {
    if (
      this.user.role !== "student" &&
      this.user.role !== "teacher" &&
      this.user.role !== "admin"
    ) {
      throw new Error("No tienes permiso para consultar cursos");
    }

    const course = this.repository.find(name);

    if (!course) {
      throw new Error("Curso no encontrado");
    }

    return course;
  }
}
