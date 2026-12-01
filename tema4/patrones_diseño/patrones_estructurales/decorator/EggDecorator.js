import { BurgerDecorator } from "./BurgerDecorator.js";

export class EggDecorator extends BurgerDecorator {
  getDescription() {
    return this.product.getDescription() + " + Huevo";
  }

  getPrice() {
    return this.product.getPrice() + 1.5;
  }

  getCalories() {
    return this.product.getCalories() + 110;
  }
}
