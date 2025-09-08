// Assignment 3: Find the Largest Number
// Task: Write a function to find the largest number in an array.  14238  1 4 8

// define array
//                0   1   2
// let inputArray = [10, 20, 30]; // o/p => 30

// iterate over the array and check if the number is large

function findLargestNumber(inputArray) {

    if (inputArray.length == 0) {
        console.log("empty array");
      }
      
  // assume max is 10 at 0 index
  let maxNum = inputArray[0];

  for (i = 1; i < inputArray.length; i++) {
    //      10 < 20 => true
    //      20 < 30 => true
    if (maxNum < inputArray[i]) {
      maxNum = inputArray[i]; // max number updation
    }
  }

  console.log("The largest number is : " + maxNum);
}


  findLargestNumber([10, 20, 30]);

  findLargestNumber([10, -20, 30]);

  findLargestNumber([1, 99, -30]);
