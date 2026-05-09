import { User } from "./User";

export class Admin extends User {

    constructor(
        // get parameters from el user
        id: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        age: number
    ) {
        // get properties from (USER) >> that inhert from "extends User"
        super(id, name, email, password, phone, age); // super >> USER
    }

    manageNotes(): void {
        console.log("Admin is managing notes...");
    }
}