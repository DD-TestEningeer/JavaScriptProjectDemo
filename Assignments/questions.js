// Assignment 1: Factorial Calculator
// Task: Write a function to calculate the factorial of a given number.
// 4!= 4*3*2*1

function factorial(n) {

  // edge case
  if (n < 0) {
    
    return "Invalid input"; // Handle negative numbers
  }

  let result = 1; // 0! is always 1

  for (let i = 2; i <= n; i++) {
    result = result* i;
  }
  return result;
}

console.log(factorial(5));
console.log(factorial(10));

// 120

/*
Iteration	i 
     1st	2	1 * 2	2
     2nd	3	2 * 3	6
     3rd	4	6 * 4	24
     4th	5	24 * 5	120

     */

// Assignment 2: Array Sum
// Task: Write a function to calculate the sum of all elements in an array.

function arraySum(arr) {

  let sum = 0; // Initialize sum to 0
  for (let i = 0; i < arr.length; i++) {
    // Loop through each element   n-1
    sum = sum + arr[i]; // Add each element to sum
  }
  return sum; // Return the final sum
}

// Example usage
console.log(arraySum([1, 2, 3, 4, 5]));
// Output: 15;

// 1st	0	1	0 + 1	1
// 2nd	1	2	1 + 2	3
// 3rd	2	3	3 + 3	6
// 4th	3	4	6 + 4	10
// 5th	4	5	10 + 5	15

// Assignment 3: Find the Largest Number
// Task: Write a function to find the largest number in an array.  14238  1 4 8

function findLargest(arr) {

  // edge case 
  if (arr.length === 0) return "Array is empty"; // Handle empty array case

  let max = arr[0]; // Step 1: Assume the first element is the largest

  for (let i = 1; i < arr.length; i++) {
    // Step 2: Loop through the array
    if (arr[i] > max) {
      // Step 3: Check if the current element is larger than max
      max = arr[i]; // Update max if a larger number is found
    }
  }
  return max; // Step 4: Return the largest number
}

console.log(findLargest([10, 20, 5, 8, 25, 15])); // Output: 25

// Iteration
// 1st	1	20	20 > 10
// 2nd	2	5	5 > 20
// 3rd	3	8	8 > 20
// 4th	4	25	25 > 20
// 5th	5	15	15 > 25

// 1st	1	1	4 > 1
// 2nd	2	4	2  4
// 3rd	3	2	8 >4
// 4th	4	8	3> 8
// 5th	5	3	 8

// Assignment 4 : Testing Dropdown Functionality
// Task: Count Vowels in a String

function countVowels(str) {

  let count = 0; // Step 1: Initialize vowel count to 0

  let vowels = "aeiouAEIOU"; // Step 2: Define vowels (case-insensitive)

  for (let i = 0; i < str.length; i++) {
    // Step 3: Loop through the string
    if (vowels.includes(str[i])) {
      // Step 4: Check if the character is a vowel
      count++; // Step 5: Increment count if a vowel is found
    }
  }

  console.log(countVowels("Hello World")); // Output: 3 (e, o, o)
  console.log(countVowels("JavaScript")); // Output: 3 (a, a, i)
  console.log(countVowels("ChatGPT")); // Output: 2 (a, i)

  // Assignment 5 : Count the Number of Words in a String
  // Task: Write a function to count the number of words in a given string
  function countWords(str) {

    let count = 0; // Step 1: Initialize word count to 0
    let inWord = false; // Step 2: Boolean flag to track if we are inside a word



    for (let i = 0; i < str.length; i++) {

      // Step 3: Loop through each character
      if (str[i] !== " " && !inWord) {
        
        // Step 4: If current character is NOT a space and we are NOT inside a word
        count++; // Step 5: Increment word count
        inWord = true; // Step 6: Mark that we are inside a word
      } else if (str[i] === " ") {
        // Step 7: If current character is a space
        inWord = false; // Step 8: Mark that we are outside a word
      }
    }

    return count; // Step 9: Return the total word count
  }

  // Example usage
  console.log(countWords("Hello world!")); // Output: 2
  console.log(countWords("  JavaScript is awesome!   ")); // Output: 3
  console.log(countWords("Count the words in this sentence.")); // Output: 6
  console.log(countWords("   ")); // Output: 0
  console.log(countWords("")); // Output: 0
}
