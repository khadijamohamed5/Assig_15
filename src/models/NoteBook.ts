import { Note } from "./Note";

export class NoteBook {
    // composition
    private notes: Note[] = [];

    addNote(note: Note): void {
        this.notes.push(note);
    }

    removeNote(id: number): void {
        this.notes = this.notes.filter( // filter return [of true only] if false remove it 
            (note) => note.id !== id
        );
    }

    getAllNotes(): Note[] {
        return this.notes;
    }
}