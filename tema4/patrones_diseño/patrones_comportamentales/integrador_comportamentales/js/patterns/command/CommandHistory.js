export class CommandHistory {
    constructor(){
        this.undoStack = [];
        this.redoStack = [];
    }

    execute(comando){
        comando.execute();
        this.undoStack.push(comando);
        this.redoStack = [];
    }

    undo(){
        const comando = this.undoStack[this.undoStack.length -1];
        comando.undo();
        this.undoStack.pop();
        this.redoStack.push(comando);
    }

    redo(){
        const comando = this.redoStack[this.redoStack.length -1];
        comando.execute();
        this.redoStack.pop();
        this.undoStack.push(comando);
    }
}