"use strict";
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
    name;
    age;
    hobbies = [];
    // Automatically declare and initialize public instance properties
    // using TypeScript's parameter property shorthand
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
// Create a new instance of the User class
const Bob = new User("Bob", 12);
const Max = new User("Max", 33);
Max.age = 37;
Max.hobbies = ["jiu-jitsu", "wrestling"];
console.log(Bob, Max);
