// --------------- TypeScript Watch Mode ---------------
// tsc --watch
// Automatically recompiles TypeScript files when changes are detected.


let userName: string; // Declare a variable restricted to string values

userName = "Max"; // Assign a string value

console.log(userName); // Output: Max

// Disables type checking for the specified parameters.
function add(a: any, b: any) {
    return a + b;
}

console.log(add(1, 2)); // Output: 3