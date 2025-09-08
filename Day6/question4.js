// Assignment 4 : Testing Dropdown Functionality
// Task: Count Vowels in a String

//    0 1 2 3 4 ...............
let inputString = "Automation"; // o/p => 6 vowels

function countVowels() {

  let vowels = "aeiouAEIOU"; // reference vowels string

  let count = 0; // count intialization

  // for loop for iteration over the input string

  for (i = 0; i < inputString.length; i++) {
    if (vowels.includes(inputString.charAt(i))) {
      count = count + 1;
    }
  }

  console.log("The vowels count is : " + count);
}


countVowels();