
// constructor function 
function TestCase(name) {
    this.name = name;
  }
  
  // Add method via prototype

  // saving the memory by creating single copy of function

  // TestCase.prototype.run = function() {
  //   console.log("Running: " + this.name);
  // };


   function run(){

    console.log("Running function......");
   }

  
  let obj1 = new TestCase("Login Test");
  let obj2 = new TestCase("Signup Test");
  
  obj1.run(); // Running: Login Test



  obj2.run(); // Running: Signup Test
  