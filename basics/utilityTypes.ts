// Awaited<Type>


//This type is meant to model operations like await in async functions, or the .then() method on Promises - specifically, the way that they recursively unwrap Promises.

function getuser(){
    return Promise.resolve({id:1,name:"John"})
}

type type=Awaited<ReturnType<typeof getuser>>