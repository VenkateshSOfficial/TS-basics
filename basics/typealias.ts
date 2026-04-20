type point={
    x:number;
    y:number;
}

function printRecord(pt:point){
    console.log("The x is : " + pt.x);
    console.log("The y is : " + pt.y);

}
printRecord({x:100,y:200})

// 1. String Literal Types
let hello:"hello"="hello";
hello="hello";
// hello="bad"; Here, hello can only ever be "hello".Assigning any other string (like "howdy") causes a TypeScript error.

function combine(name:string,alignment:"left"| "right"|"center"){
    console.log(name + alignment)
}

combine("venka ","center");

// adding return type as below

function calc(a:number,b:number):-1|0|1{
    return a===b?0:a>b?1:-1;
}