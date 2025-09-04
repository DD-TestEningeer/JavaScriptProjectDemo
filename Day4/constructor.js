// constructor function
function Person () {
    this.name = "John",
    this.age = 23
    }
    // create an object
    const person = new Person();
    // print object attributes
    console.log(person.name);
    console.log( person.age);


// const function
function Test(){

    this.name = "dd",
    this.role = "QA"
}    

// create object
const test = new Test();

// accessing values
console.log(test.name);
console.log(test.role);