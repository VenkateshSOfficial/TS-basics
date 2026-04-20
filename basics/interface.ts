interface User{
    firstName:string;
    lastName:string;

    greet():void;
    getFullName():String;

}

class Admin implements User{
    public firstName:string;
    public lastName:string;

    constructor(firstName:string,lastName:string){
        this.firstName=firstName;
        this.lastName=lastName;
    }

    greet(){
        console.log("hello admin:" + this.getFullName());
    }

    getFullName() {
        return this.firstName + " " + this.lastName;
    }

    getFoo():void{
        console.log("I am foo");

    }
}

class Member implements User{
    public firstName:string;
    public lastName:string;
    
    constructor(firstName:string,lastName:string){
        this.firstName=firstName;
        this.lastName=lastName;
    }

    greet(){
        console.log("hello admin:" + this.getFullName());
    }

    getFullName() {
        return this.firstName + " " + this.lastName;
    }
}

// function displayGreetingMessage(user:User){
//     user.greet();
// }

const admin=new Admin("Jack","Dawson");
const member=new Member("MS","Dhoni");

member.greet();
admin.getFoo();
