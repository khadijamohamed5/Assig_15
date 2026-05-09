// ===============================
// index.ts
// ===============================

import { User } from "./models/User";
import { Admin } from "./models/Admin";
import { Note } from "./models/Note";
import { NoteBook } from "./models/NoteBook";
import { Storage } from "./models/Storage";


// ===============================
// create user
// ===============================

const user1 = new User(
    1,
    "Khadija",
    "khadija@gmail.com",
    "123456",
    "01000000000",
    22
);

user1.displayInfo();


// ===============================
// create admin
// ===============================

const admin1 = new Admin(
    2,
    "Admin",
    "admin@gmail.com",
    "admin123",
    "01111111111",
    30
);

admin1.manageNotes();


// ===============================
// create note
// ===============================

const note1 = new Note(
    1,
    "TypeScript",
    "TypeScript is very powerful language",
    user1
);

console.log(note1.preview());


// ===============================
// create notebook
// ===============================

const notebook1 = new NoteBook();

notebook1.addNote(note1);

console.log(notebook1.getAllNotes());


// ===============================
// aggregation
// ===============================

user1.addNotebook(notebook1);

console.log(user1.notebooks);


// ===============================
// generic storage
// ===============================

const noteStorage = new Storage<Note>();

noteStorage.addItem(note1);

console.log(noteStorage.getAllItems());


// ===============================
// user storage
// ===============================

const userStorage = new Storage<User>();

userStorage.addItem(user1);

console.log(userStorage.getAllItems());