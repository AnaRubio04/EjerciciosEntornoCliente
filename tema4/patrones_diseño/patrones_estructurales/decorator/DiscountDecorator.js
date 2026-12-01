import { BurgerDecorator } from "./BurgerDecorator.js";
export class DiscountDecorator extends BurgerDecorator {
  constructor(product, percentage) {
    super(product);
    // TODO: comprobar que percentage está entre 0 y 100
    if (percentage < 0 || percentage > 100) {
      throw new Error("El descuento debe estar entre 0 y 100");
    }
    // TODO: guardar el porcentaje
    this.percentage = percentage;
  }
  getPrice() {
    // TODO: aplicar el descuento al precio acumulado
    // Devuelve un Number con dos decimales
    let precio = this.product.getPrice();
    let descuento = (precio * this.percentage) / 100;

    return Number((precio - descuento).toFixed(2));
  }
}
