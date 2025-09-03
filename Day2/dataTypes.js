

// primitive data types 

var myFirstName = "Dnyaneshwar"; // string

console.log(typeof(myFirstName));

var numberVar = 10; // number 

console.log(typeof(numberVar));

var decVar = 13.60; // number 

console.log(typeof(decVar));

var flag = true;  // boolean true/false

console.log(typeof(flag));

var abc ;

console.log(typeof(abc));   // undefined data


var url = null;

console.log(typeof(url)); // Question ?  Object => In JavaScript, typeof null returns "object" due to a historical bug 




// BigIn

let bigInt = 111111111111111111n;
console.log(typeof(bigInt));

let symbolVar = Symbol('DD'); // symbol var

console.log(typeof(symbolVar));


// non-primitive data types 

let student = {nameVar : "Arun", lastName : "Sham"};

console.log(typeof(student));