// basic calculator app  +, - , * , /

console.log("Welcome to my Calc");

let num1 = 2;

let num2 = 3;

// write a function to add

function add(num1, num2) {
  return num1 + num2;
}

function sub(num1, num2) {
  return num1 - num2;
}

// please add other function for operations

// call the functions

let result = add(num1, num2);

console.log(result);

result = sub(num1, num2);

console.log("sub of num1 and num2 : " + result);
