// import { BasicBurger } from "./BasicBurger.js";
// import { CheeseDecorator } from "./CheeseDecorator.js";
// import { EggDecorator } from "./EggDecorator.js";
// import { TakeAwayDecorator } from "./TakeAwayDecorator.js";
// import { DiscountDecorator } from "./DiscountDecorator.js";
// let order = new BasicBurger();
// order = new CheeseDecorator(order);
// order = new EggDecorator(order);
// order = new TakeAwayDecorator(order);
// console.log(order.getDescription());
// console.log(`${order.getPrice().toFixed(2)} €`);
// console.log(`${order.getCalories()} kcal`);
// const discounted = new DiscountDecorator(order, 10);
// console.log(`Con descuento: ${discounted.getPrice().toFixed(2)} €`);
import { BasicBurger } from "./BasicBurger.js";
import { CheeseDecorator } from "./CheeseDecorator.js";
import { EggDecorator } from "./EggDecorator.js";
import { DoubleBurgerDecorator } from "./DoubleBurgerDecorator.js";
import { TakeAwayDecorator } from "./TakeAwayDecorator.js";
import { DiscountDecorator } from "./DiscountDecorator.js";

// CASO 1: Hamburguesa básica sin extras
console.log("\n--- CASO 1: Hamburguesa básica ---");

let burger1 = new BasicBurger();

console.log(burger1.getDescription());
console.log(burger1.getPrice() + " €");
console.log(burger1.getCalories() + " kcal");

// CASO 2: Queso y huevo
console.log("\n--- CASO 2: Queso y huevo ---");

let burger2 = new BasicBurger();

burger2 = new CheeseDecorator(burger2);
burger2 = new EggDecorator(burger2);

console.log(burger2.getDescription());
console.log(burger2.getPrice() + " €");
console.log(burger2.getCalories() + " kcal");

// CASO 3: Dos decoradores de queso
console.log("\n--- CASO 3: Dos quesos ---");

let burger3 = new BasicBurger();

burger3 = new CheeseDecorator(burger3);
burger3 = new CheeseDecorator(burger3);

console.log(burger3.getDescription());
console.log(burger3.getPrice() + " €");
console.log(burger3.getCalories() + " kcal");

// CASO 4: Descuento al final del pedido
console.log("\n--- CASO 4: Descuento ---");

let burger4 = new BasicBurger();

burger4 = new CheeseDecorator(burger4);
burger4 = new EggDecorator(burger4);
burger4 = new TakeAwayDecorator(burger4);

console.log("Precio sin descuento: " + burger4.getPrice() + " €");

let discounted = new DiscountDecorator(burger4, 10);

console.log("Precio con descuento: " + discounted.getPrice() + " €");

// CASO 5: Porcentaje de descuento no válido
console.log("\n--- CASO 5: Descuento no válido ---");

try {
  let burger5 = new BasicBurger();

  let discounted5 = new DiscountDecorator(burger5, 120);

  console.log(discounted5.getPrice());
} catch (error) {
  console.log("Error: " + error.message);
}
