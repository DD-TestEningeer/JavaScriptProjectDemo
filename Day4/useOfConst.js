// use of const keyword

// let , var , const

var myVar1 = "Test"; // old approach

let myVar2 = "Demo"; // let keyword is intruduced in latest javascript version

const myVar3 = "User"; // const keyword is used for making variable constant

myVar1 = "apple";
console.log(myVar1);

myVar2 = "bannana";
console.log(myVar2);

// myVar3 = "mango";
// console.log(myVar3); // TypeError: Assignment to constant variable.

const numbers1 = [1, 2, 3];

numbers1 = [4, 5, 6];

console.log(numbers1);
