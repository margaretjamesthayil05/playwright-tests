var msg = "Hello";
console.log(msg);
//msg = 2; // changing the type of variable will give error
//console.log(msg);
var age = 20;
console.log("Age is ".concat(age));
var isAcive = true;
console.log("Is Active: ".concat(isAcive));
var numbers = [1, 2, 3, 4, 5];
console.log(numbers);
var data = "Hello"; // any type variable
console.log(data);
data = 100; // changing the type of variable possible with any type
console.log(data);
function add(a, b) {
    return a + b;
}
console.log("Sum is ".concat(add(10, 20)));
var user = { name: "Bob", age: 25 };
//user.location:string="Banglore"; // adding new property to object not allowed
console.log(user);
//console.log(`User Name: ${user.name}, Age: ${user.age}`);
