let msg:string="Hello";
console.log(msg);
//msg = 2; // changing the type of variable will give error
//console.log(msg);
let age:number =20;
console.log(`Age is ${age}`);
let isAcive:boolean = true;
console.log(`Is Active: ${isAcive}`);
let numbers:number[] = [1,2,3,4,5];
console.log(numbers);
let data: any="Hello"; // any type variable
console.log(data);
data= 100; // changing the type of variable possible with any type
console.log(data);
//function with type annotations
function add(a:number,b:number):number{
    return a+b;
}
console.log(`Sum is ${add(10,20)}`);
//object with type annotations
let user:{name:string, age:number}={name:"Bob", age:25};
//user.location:string="Banglore"; // adding new property to object not allowed
console.log(user);
//console.log(`User Name: ${user.name}, Age: ${user.age}`);