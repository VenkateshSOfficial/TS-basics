abstract class Student{
    firstName:string;
    lastName:String;

    constructor(fn:string,ln:string){
        this.firstName=fn;
        this.lastName=ln;
    }

    abstract getFullName():string;
}

class Member extends Student{
    getFullName(): string {
        return this.firstName + " " + this.lastName;
    }
}

let studentName=new Member("MS","Dhoni");

function callStudent(user:Student){
console.log(user.getFullName());
}

callStudent(studentName);