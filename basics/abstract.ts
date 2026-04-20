abstract class User{
    firstName:string;
    lastName:string;

    constructor(firstName:string,lastName:string){
        this.firstName=firstName;
        this.lastName=lastName;
    }

    abstract greet():void;
    getFullName(){
        return this.firstName + " " + this.lastName;
    }
}


class Me extends User{
    greet(){
        console.log(this.getFullName())
    }

}

let me=new Me("MS","Dhoni");
me.greet();