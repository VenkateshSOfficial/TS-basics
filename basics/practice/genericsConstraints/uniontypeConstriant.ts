// union type constraint

class Hello<T extends number | string | boolean>{
    value:T;
    
    constructor(value:T){
        this.value=value;
    }

    callHello():T{
        return this.value;
    }
}

let hello=new Hello(true);
console.log(hello.callHello());