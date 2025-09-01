
// Global variable 

var role = "QA";

function testFunction(){

    var username = "DemoTester"; // local variable 

    console.log("The username is : " + username);

    console.log("The role is : " + role);

}

// console.log("The username is : " + username); // - this line shows error 

testFunction();
console.log("The role is : " + role);

// console.log("The username is : " + username); // ReferenceError: username is not defined