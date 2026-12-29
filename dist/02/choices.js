"use strict";
// --------------- Enums ---------------
// enum Role {
//     Admin = 1,
//     Editor,
//     Guest,
// }
Object.defineProperty(exports, "__esModule", { value: true });
// let userRole: Role = Role.Admin;    // Assignment by enum member
// userRole = 1;                       // Reassignment by numeric value
// userRole = Role.Guest;              // Reassignment by enum member
// --------------- String Literal Union Types ---------------
// let userRole: "admin" | "editor" | "guest" = "admin";  // Declare and assign one of the allowed string literals
// userRole = "guest";  // Reassignment to a valid literal value
// userRole = "editor"; // Reassignment to a valid literal value
// userRole = "owner";  // Compilation error: value is not part of the union type
// --------------- Tuples with Literal Union Types ---------------
// let possibleResults: [1 | -1, number];  // Tuple: first element must be 1 or -1, second can be any number
// possibleResults = [1, -1];  // Assignment of valid tuple values
// possibleResults = [-1, 50]; // Valid: both elements satisfy their respective types
// possibleResults = [2, 50];  // Compilation error: first element must be 1 or -1
// --------------- Type Aliases & Custom Types ---------------
// type Role = "admin" | "editor" | "guest" | "reader"; // Define a reusable string literal union type
// type User = {              // Define a custom object type
//     name: string;          // Required string property
//     age: number;           // Required numeric property
//     role: Role;            // Reference an existing type alias
//     permissions: string[]; // Required array of strings
// };
// function access(role: "admin" | "editor" | "guest" | "reader") {
//     // Parameter uses an inline string literal union type
// }
//# sourceMappingURL=choices.js.map