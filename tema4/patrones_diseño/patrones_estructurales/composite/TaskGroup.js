export class TaskGroup {
  constructor(name) {
    this.name = name;
    this.children = [];
  }
  add(component) {
    // TODO: añadir un componente válido
    if (
      !component ||
      typeof component.getEstimatedHours !== "function" ||
      typeof component.getCompletedHours !== "function" ||
      typeof component.show !== "function"
    ) {
      throw new Error("El componente no es válido");
    }

    this.children.push(component);
  }
  remove(component) {
    // TODO: eliminarlo y devolver true; si no existe, devolver false
    const index = this.children.indexOf(component);

    if (index === -1) {
      return false;
    }

    this.children.splice(index, 1);

    return true;
  }
  getName() {
    return this.name;
  }
  getEstimatedHours() {
    // TODO: sumar recursivamente las horas de los hijos
    let total = 0;

    for (const child of this.children) {
      total += child.getEstimatedHours();
    }

    return total;
  }

  getCompletedHours() {
    // TODO: sumar recursivamente las horas completadas

    let total = 0;

    for (const child of this.children) {
      total += child.getCompletedHours();
    }

    return total;
  }
  getProgress() {
    // TODO: calcular porcentaje ponderado por horas
    // Si el grupo está vacío, devolver 0
    const total = this.getEstimatedHours();

    if (total === 0) {
      return 0;
    }

    return (this.getCompletedHours() / total) * 100;
  }
  show(indent = 0) {
    // TODO: devolver una cadena con el nombre del grupo y
    // el resultado de show(indent + 2) de cada hijo
    let result = `${" ".repeat(indent)}${this.name}`;

    for (const child of this.children) {
      result += "\n" + child.show(indent + 2);
    }

    return result;
  }
}
