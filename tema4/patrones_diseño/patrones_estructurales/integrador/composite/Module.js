export class Module {
  constructor(name) {
    this.name = name;
    this.children = [];
  }

  add(component) {
    if (
      !component ||
      typeof component.getEstimatedHours !== "function" ||
      typeof component.show !== "function"
    ) {
      throw new Error("Componente no válido");
    }

    this.children.push(component);
  }

  remove(component) {
    const index = this.children.indexOf(component);

    if (index === -1) {
      return false;
    }

    this.children.splice(index, 1);

    return true;
  }

  getEstimatedHours() {
    let total = 0;

    for (const child of this.children) {
      total += child.getEstimatedHours();
    }

    return total;
  }

  show(indent = 0) {
    let result = `${" ".repeat(indent)}Módulo: ${this.name}`;

    for (const child of this.children) {
      result += "\n" + child.show(indent + 2);
    }

    return result;
  }
}
