export class CourseRepository {
  constructor() {
    this.courses = new Map();
  }

  save(course) {
    this.courses.set(course.name, course);
  }

  find(name) {
    return this.courses.get(name) ?? null;
  }
}
