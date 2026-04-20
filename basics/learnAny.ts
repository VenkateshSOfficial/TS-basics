function foo(val:any):any{
    console.log(typeof val);
    return val;
}

console.log(foo(10));

function foo1(val:unknown):unknown{
    console.log(typeof val);
    typeof val==='number'?val:(typeof val==='string')?val.toUpperCase():console.log('invalid');
    return val;
}
console.log(foo1(100));
