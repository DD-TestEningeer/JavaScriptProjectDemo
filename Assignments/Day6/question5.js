// sample string



let inputString = " Welcome to QA Automation "; // 4 words

// inputString = ""; // 5 words

function countWords(){

inputString = inputString.trim(); // triming of start and ending white spaces

if (inputString.length == 0) {
  console.log("empty string");
} else {
  let wordCount = 1;

  // iterate over the input string using for loop

  for (i = 0; i < inputString.length; i++) {
    //   console.log(inputString.charAt(i));

    if (inputString.charAt(i) == " ") {
      wordCount = wordCount + 1;
    }
  }

  console.log("The count of words in the *" + inputString + "*  is : " + wordCount);
}

}


countWords();