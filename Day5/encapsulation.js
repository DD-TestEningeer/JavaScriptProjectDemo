// Encapsulation

// class is a keyword

class TestCase {
  // data/variable init

  // constructor is a keyword, name is parameter passed to constructor
  constructor(name) {
    this.name = name;
    this.status = "NA"; // hidden property
  }

  // getter methods/functions
  // get is a javascript keyword

  get getName() {
    return this.name;
  }

  get getStatus() {
    return this.status;
  }

  // setter methods/functions
  // set is javascript keyword

  set setStatus(newStatus) {
    this.status = newStatus;
  }
}

// How to access the data

// Create Object
// new is a keyword to create an object in JS
let obj1 = new TestCase("Login Test1");

let obj2 = new TestCase("Login Test2");

console.log("The value of name var : " + obj1.name);

console.log("The value of status var : " + obj1.status);

console.log("The value of name var : " + obj1.getName);

console.log("The value of status var : " + obj1.getStatus);