// for loop

// print 1 to 5 number on the console
console.log("print 1 to 5 number on the console");
for (let num1 = 1; num1 <= 5; num1++) {
  console.log("Num : " + num1);
}

// print 5 to 1 number on the console
console.log(" print 5 to 1 number on the console");
for (let num2 = 5; num2 >= 1; num2--) {
  console.log("Num : " + num2);
}

// infinit for loop
/*
for(let i = 0 ; i>=0 ; i++){

console.log(i);

}

*/

// factorial

// 5 ! = 5*4*3*2*1 = 120

console.log("Calculat the 5! factorial");

let result = 1;

for (let i = 5; i >= 1; i--) { // 5 1  i => 4 and result = 5
  result = result * i;
//   console.log(result);
}

console.log("the value of 5! : " + result);


// for in 


const person = {
  name: "Alice",
  age: 30,
  city: "New York"
};



for (let key in person) {
  console.log(key + ": " + person[key]);
}


let myArray = [1,2,3,4,5];

for(let num in myArray){


  // console.log(num);
  console.log(myArray[num]);


}


