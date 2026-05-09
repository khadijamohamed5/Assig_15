import { NoteBook } from "./NoteBook";

export class User {
    // aggregation
    public notebooks: NoteBook[] = [];

    constructor(
        public id: number,
        public name: string,
        public email: string,
        private password: string,
        public phone: string,
        private _age: number
    ) {
        this.age = _age; 
    }

    // getter
    public get age(): number {
        return this._age;
    }

    // setter with validation
    public set age(value: number) {

        if (value < 18 || value > 60) {
            throw new Error("Age must be between 18 and 60");
        }

        this._age = value;
    }

    displayInfo(): void {
        console.log(`
            ID: ${this.id}
            Name: ${this.name}
            Email: ${this.email}
            Phone: ${this.phone}
            Age: ${this._age}
        `);
    }

    addNotebook(notebook: any): void {
        this.notebooks.push(notebook);
    }
}