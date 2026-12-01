import { BurgerDecorator } from "./BurgerDecorator.js";
export class TakeAwayDecorator extends BurgerDecorator {
  getDescription() {
    // TODO: añadir la descripción del doble burguer
    return this.product.getDescription() + " + envase para llevar"
  }
  getPrice() {
    // TODO: sumar 0.50 al precio del producto envuelto
    return this.product.getPrice() + 0.50;
  }
  getCalories() {
    // TODO: sumar 300 kcal
    return this.product.getCalories() ;
  }
}
