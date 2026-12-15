export class CommandManager {
  constructor() {
    this.undoStack = [];
    this.redoStack = [];
  }

  execute(command) {
    if (
      !command ||
      typeof command.execute !== "function" ||
      typeof command.undo !== "function"
    ) {
      throw new Error("Comando no válido");
    }

    command.execute();

    this.undoStack.push(command);
    this.redoStack = [];
  }

  undo() {
    if (this.undoStack.length === 0) {
      return;
    }

    const command = this.undoStack.pop();

    command.undo();

    this.redoStack.push(command);
  }

  redo() {
    if (this.redoStack.length === 0) {
      return;
    }

    const command = this.redoStack.pop();

    command.execute();

    this.undoStack.push(command);
  }

  canUndo() {
    return this.undoStack.length > 0;
  }

  canRedo() {
    return this.redoStack.length > 0;
  }
}
