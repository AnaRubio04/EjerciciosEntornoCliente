import { Activity } from "../composite/Activity.js";
export class LegacyActivityAPI {
  getActivities() {
    return [
      {
        id: 1,
        titulo: "Introducción a JavaScript",
        duracion: 5,
        tipo: "video",
      },
      {
        id: 2,
        titulo: "Ejercicios de variables",
        duracion: 3,
        tipo: "practica",
      },
      {
        id: 3,
        titulo: "Funciones en JavaScript",
        duracion: 4,
        tipo: "video",
      },
    ];
  }
}
