import { User } from "./User";

export class Note {
    constructor(
        public id: number,
        public title: string,
        public content: string,

        // association
        public author: User
    ) { }

    preview(): string {
        return this.content.slice(0, 20) + "...";
    }
}