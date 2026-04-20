interface Person{
    name:string;
    age:number;
}

class Teacher<T extends keyof Person>{
    key:T;

    constructor(key:T){
        this.key=key;
    }

    getData(person:Person):Person[T]{
        return person[this.key];
    }
}