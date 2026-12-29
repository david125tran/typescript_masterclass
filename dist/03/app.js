"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_fs_1 = __importDefault(require("node:fs"));
// --------------- TypeScript Watch Mode ---------------
// tsc --watch
// Automatically recompiles TypeScript files when changes are detected.
let userName; // Declare a variable restricted to string values
userName = "Max"; // Assign a string value
console.log(userName); // Output: Max
// Disables type checking for the specified parameters.
function add(a, b) {
    return a + b;
}
console.log(add(1, 2)); // Output: 3
//# sourceMappingURL=app.js.map