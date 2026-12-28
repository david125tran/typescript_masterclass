// --------------- Optional Parameters ---------------
function generateError(msg?: string) {
    // The ? makes the parameter optional (string | undefined)
    throw new Error(msg);
}

generateError();                     // Valid: no argument provided
generateError("An error occurred!"); // Valid: string argument provided

// --------------- Optional Object Properties ---------------
type User = {
    name: string;              // Required string property
    age: number;               // Required numeric property
    role?: "admin" | "guest";  // Optional property restricted to literal values
};

// Valid: optional role property is omitted
let user1: User = {
    name: "Max",
    age: 30
};

// Valid: optional role property is provided
let user2: User = {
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