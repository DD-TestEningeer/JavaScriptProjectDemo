

// way 1 

const numbers = []; // empty array 

console.log(numbers);


// way 2 


const numbers2 = [11, 22, 33, 44];  // const means the binding (the variable name → reference) cannot be reassigned, but the data inside (like objects/arrays) can still be changed.

const nameArray = ["ravi", "rohan", "ram"];

const mixArray = ["DD", 22 , true ];

console.log(numbers2);
console.log(nameArray);
console.log(mixArray);



// Array element accessing 

const myNumbers = [11, 22, 33]; // 0 , 1, 2 => lenght => 3

console.log("the length of array : " + myNumbers.length);

console.log("the value at index 0 : " + myNumbers.at(0));

console.log(myNumbers.push(44));

console.log(myNumbers);

myNumbers.pop();

console.log(myNumbers);

// myNumbers.reduce();


const fruits = ["first", "second", "third"];

const newArray = fruits.slice(1,3); // end - start

console.log(newArray);


// way 2

const array = new Array("eat", "test", true);

console.log(array);




const testUsernames = ["testuser1", "testuser2", "testuser3"];

console.log(testUsernames.at(0));

console.log(testUsernames[0]);



