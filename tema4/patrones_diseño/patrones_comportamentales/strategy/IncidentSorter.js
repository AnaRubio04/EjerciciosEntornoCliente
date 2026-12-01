//Ordena las incidencias por prioridad, de mayor a menor.
export class IncidentSorter {
  constructor(strategy) {
    this.setStrategy(strategy);
  }

  setStrategy(strategy) {
    // TODO: comprobar que existe sort(incidents)
    // TODO: guardar la estrategia

    if (!strategy || typeof strategy.sort !== "function") {
      throw new Error("Estrategia no válida");
    }

    this.strategy = strategy;
  }

  sort(incidents) {
    // TODO: no modificar el array original
    // TODO: delegar en la estrategia actual
    if (!Array.isArray(incidents)) {
      throw new Error("Debes proporcionar un array de incidencias");
    }

    // Copiamos el array para no modificar el original
    const copy = [...incidents];

    // Delegamos la ordenación en la estrategia
    return this.strategy.sort(copy);
  }
}
