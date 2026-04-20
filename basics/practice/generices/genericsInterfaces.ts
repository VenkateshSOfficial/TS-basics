interface Tool<T>{
    fooOut(val:T):T;
}

class Access implements Tool<number>{
    fooOut(val: number): number {
        return val;
    }
}

let access =new Access();
console.log(access.fooOut(100));