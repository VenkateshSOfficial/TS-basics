// Functions and union types

function greet(name:string){
    console.log("hello " + name)
}

greet("Venkatesh");
// greet(42);---> error

function login(user:{email:string,password:string}){
    console.log(user.email)
    console.log(user.password)

}

function printId(id:number | string){
    console.log("your id : " + id)
}

printId("234");

function printVal(id:number | string){
    // since its either the number or string datatype we can't use type specific methods directly
    // like below
    //console.log(id.toUpperCase());

   return typeof id==="string"?id.toUpperCase():id;
}

console.log(printVal(10));

// arrays

function findVal(arr:string[] | string){
    return Array.isArray(arr)?arr.join(" "):arr
}

console.log(findVal("Kaushik"));

type World = "world"; 
type Greeting = `hello ${World}`;
