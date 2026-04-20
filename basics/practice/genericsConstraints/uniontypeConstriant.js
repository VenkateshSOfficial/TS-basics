"use strict";
// union type constraint
class Hello {
    value;
    constructor(value) {
        this.value = value;
    }
    callHello() {
        return this.value;
    }
}
let hello = new Hello(true);
console.log(hello.callHello());
