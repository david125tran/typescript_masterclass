"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// --------------- Arrays - Single Type ---------------
let hobbies = ['Sports', 'Cooking'];
// --------------- Arrays - Multiple Types w/Union ---------------
// let users: (string | number)[];
// users = ["2", "David"];
// users = [5, 1];
// users = ["david", "tran"];
// --------------- Arrays - Multiple Types w/Generic ---------------
// let users: Array<string | number>;
// users = ["2", "David"];
// users = [5, 1];
// users = ["david", "tran"];
// --------------- Tuples ---------------
// let possibleResults: number[];
// possibleResults = [1, -1];
// possibleResults = [5, 10, 12];
// --------------- Tuples w/Fixed Length ---------------
// let possibleResults: [number, number];
// possibleResults = [1, -1];
// --------------- Tuples w/Multiple Types ---------------
// let possibleResults: [number, string];
// possibleResults = [1, "David"];    
// possibleResults = [5, "david"];
// --------------- Object Types ---------------
// let user: {
//     name: string;
//     age: number | string;
//     hobbies: string[];
//     role: {
//         description: string;
//         id: number;
//     }
// } = {
//     name: "Joey",
//     age: "53",
//     hobbies: ["Soccer", "Running"],
//     role: {
//         description: "A multi sport athlete that loves fitness.",
//         id: 2513
//     }
// }
// --------------- Must Not Be Null ---------------
let val;
// val = None; 
val = "Is a value";
// --------------- Flexible Objects w/Record Type ---------------
let data;
data = {
    entry1: 1,
    entry2: "2"
};
//# sourceMappingURL=arrays-objects.js.map