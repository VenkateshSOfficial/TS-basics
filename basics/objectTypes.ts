// while declaring as let we can just declare and no need initialization
let offset:{x:number;y:number};
offset={
x:10,
y:20,
};

// if declared as const then it should be initialised then and there
const val:{x:number;y:number}={x:10,y:20};

// if want to add optional values use ? afetr the property name
let user:{id:number;active?:boolean}
user={
    id:1,
}

// arrays

let arr:number[]=[];
arr.push(1)
console.log(arr)

let values:[number,string,boolean]
values=[1,"hello",false]
