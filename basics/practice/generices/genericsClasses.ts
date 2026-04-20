class Box<Type>{
    value:Type;

    constructor(value:Type){
        this.value=value;
    }

    getValue():Type{
        return this.value;
    }
}

let box=new Box<number>(100);
console.log(box.getValue());

let box1=new Box<string>("Hello");
console.log(box1.getValue());

let box2=new Box<boolean>(true);
console.log(box2.getValue());