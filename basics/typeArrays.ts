type valObject = {user:{email:string;password:string}};
let val:valObject;
val={
    user:{
        email:"abc",
        password:"123"
    }
}

type content={user:{x:number;y:number}}

function pracc(c:content){
    console.log(c.user.x);
    console.log(c.user.y);

}
function pracc2(v: valObject){
console.log(v.user.email);
}

