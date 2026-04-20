interface Calculator{
    a:number;
    b:number;
    
    performOperation():number;
}

class Add implements Calculator{
    a:number;
    b:number;

    constructor(a:number,b:number){
        this.a=a;
        this.b=b;
    }

    performOperation(): number {
        return this.a + this.b;
    }
}

class Subtract implements Calculator{
    a:number;
    b:number;

    constructor(a:number,b:number){
        this.a=a;
        this.b=b;
    }

    performOperation(): number {
        return this.a - this.b;
    }
}

let add=new Add(2,3);
let subtract=new Subtract(2,3);

function mathsOperation(val:Calculator){
    let result=val.performOperation();
    console.log(result);
}

mathsOperation(subtract);

