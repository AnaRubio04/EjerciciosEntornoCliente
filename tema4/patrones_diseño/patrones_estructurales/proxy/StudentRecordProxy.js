export class StudentRecordProxy {
  constructor(service, user) {
    this.service = service;
    this.user = user;
    this.cache = new Map();
    this.accessLog = [];
  }
  getRecord(studentId) {
    // TODO: registrar el intento con fecha, usuario, acción y studentId
    // TODO: comprobar permisos
    // student: solo su propio expediente, usando user.studentId
    // teacher y admin: cualquier expediente
    // TODO: devolver caché si ya existe
    // TODO: consultar el servicio real, guardar y devolver el expediente
    // Comprobar permisos
    const allowed = this.#isAllowedToRead(studentId);

    // Registrar el intento
    this.#register("getRecord", studentId, allowed);

    if (!allowed) {
      throw new Error("No tienes permiso para consultar este expediente");
    }

    // Comprobar si está guardado en caché
    if (this.cache.has(studentId)) {
      console.log("Obteniendo expediente desde caché...");
      return structuredClone(this.cache.get(studentId));
    }

    // Consultar el servicio real
    const record = this.service.getRecord(studentId);

    // Guardar el resultado en caché
    this.cache.set(studentId, record);

    return structuredClone(record);
  }

  updateObservation(studentId, observation) {
    // TODO: registrar el intento
    // TODO: permitir la operación únicamente al rol admin
    // TODO: llamar al servicio real
    // TODO: invalidar la entrada correspondiente de la caché
    // Solo admin puede modificar
    const allowed = this.user.role === "admin";

    // Registrar el intento
    this.#register("updateObservation", studentId, allowed);

    if (!allowed) {
      throw new Error("No tienes permiso para modificar expedientes");
    }

    // Actualizar en el servicio real
    const record = this.service.updateObservation(studentId, observation);

    // Eliminar la copia antigua de la caché
    this.cache.delete(studentId);

    return record;
  }
  getAccessLog() {
    // TODO: devolver una copia para evitar modificaciones externas
    return structuredClone(this.accessLog);
  }
  //El símbolo # en JavaScript sirve para declarar métodos y propiedades privados dentro de una clase
  #isAllowedToRead(studentId) {
    // TODO
    if (this.user.role === "student") {
      return this.user.studentId === studentId;
    }

    if (this.user.role === "teacher" || this.user.role === "admin") {
      return true;
    }

    return false;
  }
  #register(action, studentId, allowed) {
    // TODO
    this.accessLog.push({
            date: new Date().toLocaleString(),
            username: this.user.username,
            action: action,
            studentId: studentId,
            allowed: allowed
        });
  }
}
