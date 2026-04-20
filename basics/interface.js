"use strict";
class Admin {
    firstName;
    lastName;
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    greet() {
        console.log("hello admin:" + this.getFullName());
    }
    getFullName() {
        return this.firstName + " " + this.lastName;
    }
    getFoo() {
        console.log("I am foo");
    }
}
class Member {
    firstName;
    lastName;
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    greet() {
        console.log("hello admin:" + this.getFullName());
    }
    getFullName() {
        return this.firstName + " " + this.lastName;
    }
}
// function displayGreetingMessage(user:User){
//     user.greet();
// }
const admin = new Admin("Jack", "Dawson");
const member = new Member("MS", "Dhoni");
member.greet();
admin.getFoo();
