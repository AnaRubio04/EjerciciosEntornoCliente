import { LegacyActivityAPI } from "./adapter/LegacyActivity.js";
import { ActivityAdapter } from "./adapter/ActivityAdapter.js";

import { CourseRepository } from "./proxy/CourseRepository.js";
import { CourseProxy } from "./proxy/CourseProxy.js";

import { EducationFacade } from "./facade/EducationFacade.js";

// ==========================================
// 1. PREPARACIÓN
// ==========================================

console.log("================================");
console.log(" PLATAFORMA EDUCATIVA");
console.log("================================");

// API antigua
const oldAPI = new LegacyActivityAPI();

// Adapter
const adapter = new ActivityAdapter(oldAPI);

// Repositorio
const repository = new CourseRepository();

// Usuarios
const teacher = {
  username: "Ana",
  role: "teacher",
};

const student = {
  username: "Mario",
  role: "student",
};

const admin = {
  username: "Admin",
  role: "admin",
};

const guest = {
  username: "Invitado",
  role: "guest",
};

// Proxy de cada usuario
const teacherProxy = new CourseProxy(repository, teacher);
const studentProxy = new CourseProxy(repository, student);
const adminProxy = new CourseProxy(repository, admin);
const guestProxy = new CourseProxy(repository, guest);

// Facade
const teacherFacade = new EducationFacade(adapter, teacherProxy);
const adminFacade = new EducationFacade(adapter, adminProxy);

// ==========================================
// 2. PRUEBA 1: PUBLICAR CURSO
// ==========================================

console.log("\nPRUEBA 1: Publicar curso");

const course = teacherFacade.importAndPublishCourse(
  "Desarrollo Web",
  "JavaScript",
);

console.log(
  course !== null ? "Curso creado correctamente" : "No se pudo crear",
);

// ==========================================
// 3. PRUEBA 2: CONSULTAR CURSO
// ==========================================

console.log("\nPRUEBA 2: Consultar curso");

try {
  const result = studentProxy.getCourse("Desarrollo Web");

  console.log(result.show());
} catch (error) {
  console.log(error.message);
}

// ==========================================
// 4. PRUEBA 3: ALUMNO INTENTA PUBLICAR
// ==========================================

console.log("\nPRUEBA 3: Alumno intenta publicar");

try {
  studentProxy.publishCourse(course);
} catch (error) {
  console.log(error.message);
}

// ==========================================
// 5. PRUEBA 4: INVITADO INTENTA CONSULTAR
// ==========================================

console.log("\nPRUEBA 4: Invitado intenta consultar");

try {
  guestProxy.getCourse("Desarrollo Web");
} catch (error) {
  console.log(error.message);
}

// ==========================================
// 6. PRUEBA 5: ADMINISTRADOR PUBLICA
// ==========================================

console.log("\nPRUEBA 5: Administrador publica");

const secondCourse = adminFacade.importAndPublishCourse(
  "Bases de datos",
  "SQL",
);

console.log(
  secondCourse !== null ? "Curso creado correctamente" : "No se pudo crear",
);

// ==========================================
// 7. PRUEBA 6: CONSULTAR CURSO INEXISTENTE
// ==========================================

console.log("\nPRUEBA 6: Consultar curso inexistente");

try {
  studentProxy.getCourse("Curso de Python");
} catch (error) {
  console.log(error.message);
}

// ==========================================
// 8. INFORMACIÓN FINAL
// ==========================================

console.log("\nINFORMACIÓN DEL CURSO");

if (course !== null) {
  console.log(course.show());

  console.log("Duración total:", course.getEstimatedHours(), "horas");
}

console.log("\nFIN DEL PROYECTO");
