"use strict";
class User {
    firstName;
    lastName;
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    getFullName() {
        return this.firstName + " " + this.lastName;
    }
}
class Me extends User {
    greet() {
        console.log(this.getFullName());
    }
}
let me = new Me("MS", "Dhoni");
me.greet();
