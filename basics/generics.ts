// normal function with identity

function foo(val:number):number{
    return val;
}
// the above function returns only a number but we can dynamically send and return types

function foo1(data:any):any{
    return data;
}
// in the above function we ar telling typersrcipt to not check the type so the return type can ny any

function identity<T>(a:T):T{
    return a;
}

let output=identity<string>("My name");
//        (or)
let output2=identity("My name");

function logging<Type>(args:Type[]):Type[]{
    console.log(args.length);
    return args;
}
//        (or)
function loggingOne<Type>(args:Array<Type>):Array<Type>{
    console.log(args.length);
    return args;
}