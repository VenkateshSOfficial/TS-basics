// generics on a function

function foo<Type>(val:Type):Type{
    return val;
}

console.log(typeof foo(100));
console.log(typeof foo("kaushik"));

interface Animal<Type>{
    name:Type,
    eat:string
}

