// Assignment 2: Array Sum
// Task: Write a function to calculate the sum of all elements in an array.

//                0    1   2    3
let inputArray = [11, 22, 33, 44];
// 11 + 22 + 33 + 44 => 110

// calculate the lenght of array

let arrayLen = inputArray.length;

console.log("Array Length : " + arrayLen);

// array index starts with 0

// run a loop over the array elements

function calculateSum() {
  let sum = 0;

  for (i = 0; i < arrayLen; i++) {
    sum = sum + inputArray.at(i);
  }

  console.log("The array sum is : " + sum);
}


calculateSum() ;
