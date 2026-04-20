
// union type implementation
function foo(val:string | number){
    return typeof val==='string' ? val.toUpperCase() : val;
}

let value=foo("hello");
console.log(value);

let value1=foo(100);
console.log(value1);

// literal types (string)
function call(first:string,last:'is good'|'is great'|'is bad'){
    return first + " " + last;
}

let details=call("kaushik","is good");
console.log(details);

// literal types (number)
function prac(val:number):-1|1|0{
    return val<0 ? -1 : val>0 ? 1 : 0
}