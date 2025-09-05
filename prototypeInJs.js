/* Prototype in JavaScript

Prototype = Inheritance mechanism in JS

Every function has a prototype object

Objects created from a function/class share the same methods

Saves memory → method stored once in prototype, not copied in every object

*/


function TestCase(name) {
    this.name = name;
  }
  
  // Add method via prototype
  TestCase.prototype.run = function() {
    console.log("Running: " + this.name);
  };
  
  let tc1 = new TestCase("Login Test");
  let tc2 = new TestCase("Signup Test");
  
  tc1.run(); // Running: Login Test
  tc2.run(); // Running: Signup Test
  