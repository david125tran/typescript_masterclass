// --------------- Function Return Value Types ---------------
function add(a: number, b: number): number {
    return a + b; // Must return a value of type number
}

// --------------- The "void" Type ---------------
// Indicates that the function does not return a meaningful value.
function log(message: string): void {
    console.log(message);
}

// --------------- The "never" Type ---------------
// Indicates that the function never completes normally.
// Commonly used for functions that throw errors or loop indefinitely.
function logAndThrow(errorMessage: string): never {
    console.log(errorMessage);
    throw new Error(errorMessage); // Terminates execution of the function
}

// --------------- Function Types & Callbacks ---------------
function performJob(cb: (msg: string) => void) {
    // Accepts a callback function that takes a string
    // parameter and returns no meaningful value.

    // ... Perform job logic

    cb("Job done!"); // Invoke the callback function
}

performJob(log); // Pass the log function as a callback

// --------------- Object Types with Methods ---------------
type User = {
    name: string;    // Required string property
    age: number;     // Required numeric property
    greet(): string; // Method that takes no arguments and returns a string
};

// Create an object that conforms to the User type
let user: User = {
    name: "Max",
    age: 30,
    greet() {
        console.log("Hello there!");
        return this.name; // Access the name property of the current object
    }
};

user.greet(); // Invoke the method; returned string is not captured
