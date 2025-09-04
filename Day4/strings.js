
// define strings


let myName = "Dnyaneshwar"; // immutable in nature 

console.log(typeof(myName));

myName[0] = "d";

console.log(myName);



// javascript is a case-sensitive language 

let var1 = "a";
let var2 = "A";

if(var1==var2){


    console.log("var1 and var 2 are equals");


} else {

    console.log("var1 and var 2 are not equals");

};



let fullName = "Dnyaneshwar Divekar";

console.log(fullName.length);

console.log(fullName.charAt(0));


let firstName = "dnyaneshwar";
let lastName = "divekar";

let fullName2 = firstName + lastName; 

console.log(fullName2);

let fullName3  = firstName.concat(lastName);

console.log(fullName3);

console.log(fullName3.toUpperCase());

console.log(fullName3.toLowerCase());

let var11 = "Test,User";

console.log(var11.split(","));