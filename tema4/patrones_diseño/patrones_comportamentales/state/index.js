import { Incident } from "./Incident.js";

const incident = new Incident(
    1,
    "Servidor de archivos inaccesible"
);

console.log("Estado inicial:");
console.log(incident.getStatus());

// Asignar equipo
incident.assign("Sistemas");

console.log("Después de asignar:");
console.log(incident.getStatus());

// Comenzar
incident.start();

console.log("Después de comenzar:");
console.log(incident.getStatus());

// Resolver
incident.resolve("Reinicio del servicio");

console.log("Después de resolver:");
console.log(incident.getStatus());

// Reabrir
incident.reopen();

console.log("Después de reabrir:");
console.log(incident.getStatus());

// Resolver de nuevo
incident.resolve("Actualización definitiva del servicio");

// Cerrar
incident.close();

console.log("Estado final:");
console.log(incident.getStatus());

// Mostrar historial
console.log("Historial:");
console.table(incident.history);