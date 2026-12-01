import { LocalShipping } from "./LocalShipping.js";
import { FastExpressAPI } from "./FastExpressApi.js";
import { FastExpressAdapter } from "./FastExpressAdapter.js";
const services = [
  new LocalShipping(),
  new FastExpressAdapter(new FastExpressAPI()),
];
for (const service of services) {
  console.log(service.getPrice("Logroño", "Madrid", 5));
}
// Debe funcionar sin preguntar qué clase concreta recibe.
function findCheapest(services, origin, destination, weight) {
  // TODO: obtener las ofertas y devolver la de menor precio
  // Obtenemos las ofertas de todas las empresas
  //   const offers = services.map((service) => {
  //     return service.getPrice(origin, destination, weight);
  //   });

  //   // Buscamos la oferta más barata
  //   const cheapest = offers.reduce((menor, actual) => {
  //     if (actual.price < menor.price) {
  //       return actual;
  //     } else {
  //       return menor;
  //     }
  //   });

  //   return cheapest;
  let barato = services[0].getPrice(origin, destination, weight);

  for (let i = 1; i < services.length; i++) {
    let oferta = services[i].getPrice(origin, destination, weight);

    if (oferta.price < barato.price) {
      barato = oferta;
    }
  }

  return barato;
}
console.log(findCheapest(services, "Logroño", "Bilbao", 12));
