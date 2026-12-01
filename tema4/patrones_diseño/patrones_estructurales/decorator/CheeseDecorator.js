import { BurgerDecorator } from "./BurgerDecorator.js";
export class CheeseDecorator extends BurgerDecorator {
  getDescription() {
    // TODO: añadir la descripción del queso
    return this.product.getDescription() + " + Queso"
  }
  getPrice() {
    // TODO: sumar 1.20 al precio del producto envuelto
    return this.product.getPrice() + 1.20;
  }
  getCalories() {
    // TODO: sumar 90 kcal
    return this.product.getCalories() + 90;
  }
}
