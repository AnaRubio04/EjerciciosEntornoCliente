import { Module } from "../composite/Module.js";
import { Course } from "../composite/Course.js";

export class EducationFacade {
  constructor(adapter, proxy) {
    this.adapter = adapter;
    this.proxy = proxy;
  }

  importAndPublishCourse(courseName, moduleName) {
    try {
      // 1. Obtener actividades adaptadas
      const activities = this.adapter.getActivities();

      // 2. Crear módulo
      const module = new Module(moduleName);

      // 3. Añadir actividades al módulo
      for (const activity of activities) {
        module.add(activity);
      }

      // 4. Crear curso
      const course = new Course(courseName);

      // 5. Añadir módulo al curso
      course.add(module);

      // 6. Publicar mediante Proxy
      this.proxy.publishCourse(course);

      return course;
    } catch (error) {
      console.log("Error: " + error.message);

      return null;
    }
  }
}
