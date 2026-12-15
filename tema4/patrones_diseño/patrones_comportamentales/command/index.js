import { IncidentRepository } from "./IncidentRepository.js";
import { CommandManager } from "./CommandManager.js";

import { CreateIncidentCommand } from "./CreateIncidentCommand.js";
import { ChangePriorityCommand } from "./ChangePriorityCommand.js";
import { AssignIncidentCommand } from "./AssignIncidentCommand.js";
import { DeleteIncidentCommand } from "./DeleteIncidentCommand.js";

const repository = new IncidentRepository();
const manager = new CommandManager();

// 1. CREAR INCIDENCIA

manager.execute(
  new CreateIncidentCommand(repository, {
    id: 1,
    title: "Equipo sin conexión",
    priority: "normal",
    assignedTeam: null,
  }),
);

// 2. CAMBIAR PRIORIDAD

manager.execute(new ChangePriorityCommand(repository, 1, "critical"));

// 3. ASIGNAR EQUIPO

manager.execute(new AssignIncidentCommand(repository, 1, "Redes"));

console.log("INCIDENCIAS:");
console.table(repository.getAll());

// 4. DESHACER ASIGNACIÓN

manager.undo();

console.log("DESPUÉS DE DESHACER ASIGNACIÓN:");
console.table(repository.getAll());

// 5. DESHACER PRIORIDAD

manager.undo();

console.log("DESPUÉS DE DESHACER PRIORIDAD:");
console.table(repository.getAll());

// 6. REHACER PRIORIDAD

manager.redo();

console.log("DESPUÉS DE REHACER PRIORIDAD:");
console.table(repository.getAll());

// 7. ELIMINAR INCIDENCIA

manager.execute(new DeleteIncidentCommand(repository, 1));

console.log("DESPUÉS DE ELIMINAR:");
console.table(repository.getAll());

// 8. DESHACER ELIMINACIÓN

manager.undo();

console.log("DESPUÉS DE RECUPERARLA:");
console.table(repository.getAll());

// 9. COMPROBAR SI SE PUEDE DESHACER O REHACER

console.log("¿Se puede deshacer?", manager.canUndo());
console.log("¿Se puede rehacer?", manager.canRedo());

