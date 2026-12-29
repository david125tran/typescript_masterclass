"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// --------------- Optional Parameters ---------------
function generateError(msg) {
    // The ? makes the parameter optional (string | undefined)
    throw new Error(msg);
}
generateError(); // Valid: no argument provided
generateError("An error occurred!"); // Valid: string argument provided
// Valid: optional role property is omitted
let user1 = {
    name: "Max",
    age: 30
};
// Valid: optional role property is provided
let user2 = {
    name: "David",
    age: 35,
    role: "admin"
};
// --------------- Nullish Coalescing & Logical OR ---------------
let input = "";
// Nullish coalescing operator (??)
// Uses the fallback only if input is null or undefined.
const result1 = input ?? false; // Returns ""
// Logical OR operator (||)
// Uses the fallback if input is any falsy value.
const result2 = input || false; // Returns false
//# sourceMappingURL=optionals.js.map