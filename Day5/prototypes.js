
// constructor function 
function TestCase(name) {
    this.name = name;
  }
  
  // Add method via prototype

  // saving the memory by creating single copy of function

  TestCase.prototype.run = function() {
    console.log("Running: " + this.name);
  };


  
  let tc1 = new TestCase("Login Test");
  let tc2 = new TestCase("Signup Test");
  
  tc1.run(); // Running: Login Test
  tc2.run(); // Running: Signup Test
  