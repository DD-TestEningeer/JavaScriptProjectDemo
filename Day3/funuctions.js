// functions

const { type } = require("os");

// function to greet the QA members

// 1) function defination - without parameters
function myFuction() {
  console.log("Welcome QA members !!");
}

// call the function

myFuction();

//2)  with parameters

function printFullName(firstName, lastName, flag) {
  console.log("The full name is :" + firstName + " " + lastName);

  console.log("flag value is : " + flag);
}

printFullName("Dnyaneshwar", "Divekar", true);

// 3) with return type - without and with paramaters

function getWebUrl(url) {
  url = url + "/demo";

  return url;
}


function getUsername() {

  let userName = "Demouser";

  return userName;
}

let newUrl = getWebUrl("https://www.google.com");

console.log(newUrl);

// e.g. write a function to do additon for 2 given number

// let num1 = 10;
// let num2 = 20;

function add(num1, num2) {
  console.log(num1 + num2);
}

add(10, 20);
add(23, 25);

// add with return type

function add2(num1, num2) {
  let result1 = num1 + num2;

  return result1;
}

let result2 = add2(100, 50);

console.log(result2);

// find the square of number using function

// find the cube of number using function

// 4) Arrow Function - with and without parameters 

let myArrowFunction1 = () => {
  console.log("Arrow function with parameter ");
};

let myArrowFunction2 = (num5) => {
  console.log("Arrow function with parameter" + num5);
};

myArrowFunction2(101);

let myVar = function add() {
  console.log("function call");
};

myVar();

console.log(typeof myVar);

// Anonymous function
const myFun = function () {
  console.log("Anonymous function is calling!");
};

myFun();
