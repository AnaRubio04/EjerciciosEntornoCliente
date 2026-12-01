import { FastExpressAPI } from "./FastExpressApi.js";
export class FastExpressAdapter {
  constructor(fastExpressAPI) {
    this.fastExpressAPI=fastExpressAPI;
    // TODO: guardar la instancia de la API adaptada
  }
  getPrice(origin, destination, weight) {
    // TODO 1: validar el peso
    if(weight<=0){
      throw new Error("El peso debe ser mayor que 0");
      
    }
    // TODO 2: transformar los argumentos al formato de FastExpressAPI

    const data={
      from: origin,
      to: destination,
      kg: weight
    };
    // TODO 3: llamar a calculateShipment(...)
    const resultado=this.fastExpressAPI.calculateShipment(data);
    // TODO 4: convertir céntimos a euros 
     const precio = Number((resultado.total_cents / 100).toFixed(2));
    // // TODO 5: convertir horas a días redondeando hacia arriba
     const estimatedDays = Math.ceil(resultado.delivery_hours / 24);

    // TODO 6: devolver { company, price, estimatedDays }
    return{
      company: resultado.provider_name,
      precio: precio,
       estimatedDays: estimatedDays

    };
  }
}
