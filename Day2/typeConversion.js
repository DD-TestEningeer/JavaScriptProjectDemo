
// code

var flag = true;  // true as 1 and false as 0
var myNum = 10;
var result ;

result = flag + myNum;

console.log(result); // result => 1 + 10 => 11

console.log(typeof(result)); // number



var myName  = "Dnyaneshwar";
var myNum = 22;

console.log(myName + myNum); // string

console.log(typeof(myName + myNum)); // Dnyaneshwar22



// Manaul Type conversion => explicit type conversion 



var flag = true;

var result1 = String(flag);

console.log(typeof(result1));


// String to Number conversion 

var stringValue = "123";

console.log(typeof(stringValue));


var result2 = Number(stringValue);

console.log(typeof(result2));