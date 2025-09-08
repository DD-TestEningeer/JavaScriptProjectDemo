// Assignment 1: Factorial Calculator
// Task: Write a function to calculate the factorial of a given number.
// 4!= 4*3*2*1
// 0! => 1

let inputNumber = 6;
let factResult = 1;

// function creation
function calculateFactorial(num) {
  for (i = num; i > 0; i--) {
    factResult = factResult * i; // 4!= 4*3*2*1
  }

  return factResult;
}

if (inputNumber < 0) {
  console.log("Invalid Number");
} else {
  let result = calculateFactorial(inputNumber);

  console.log("The factorial value of " + inputNumber + " is : " + result);
}
