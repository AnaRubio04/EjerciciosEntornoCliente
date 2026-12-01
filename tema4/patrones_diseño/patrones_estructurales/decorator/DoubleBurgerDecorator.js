import { BurgerDecorator } from "./BurgerDecorator.js";
export class DoubleBurgerDecorator extends BurgerDecorator {
  getDescription() {
    // TODO: añadir la descripción del doble burguer
    return this.product.getDescription() + " + DOBLE CARNE"
  }
  getPrice() {
    // TODO: sumar 3.50 al precio del producto envuelto
    return this.product.getPrice() + 3.50;
  }
  getCalories() {
    // TODO: sumar 300 kcal
    return this.product.getCalories() + 300;
  }
}
