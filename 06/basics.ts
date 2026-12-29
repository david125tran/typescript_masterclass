// --------------- Explicit Property Declaration ---------------
// class User {
//     // Declare instance properties
//     name: string;
//     age: number;

//     // Initialize instance properties with constructor arguments
//     constructor(n: string, a: number) {
//         this.name = n;
//         this.age = a;
//     }
// }

// // Create a new instance of the User class
// const Bob = new User("Bob", 12);
// const Max = new User("Max", 33);

// --------------- Parameter Bound Shorthand ---------------
class User {
    public hobbies: string[] = [];

    // Automatically declare and initialize public instance properties
    // using TypeScript's parameter property shorthand
    constructor(private name: string, public age: number) {}

    greet() {
        console.log("My age: " + this.age);
    }
}

// Create a new instance of the User class
const Bob = new User("Bob", 12);
const Max = new User("Max", 33);

Max.age = 37;
Max.hobbies = ["jiu-jitsu", "wrestling"]

console.log(Bob, Max);