

// Inheritance  => Parent-Child relation


  // 2. Inheritance: RegressionSuite extends TestSuite

  
  class TestSuite { // Parent class

    constructor(name) {  // construction with name parameter
      this.name = name; // single data member / variable
    }
  
    runTest() { // function , using the variable
      console.log("Running Suite: " + this.name);
    }
  }
  
  class RegressionSuite extends TestSuite { // child class, extend is the keyword

    constructor(name, priority) {
      super(name); // super keyword - parent 
      this.priority = priority;

    }
  

    // please remove comment if you would like see overridden function running!

   /* runTest() {
      console.log("Running Regression Suite: " + this.name + " | Priority: " + this.priority);
    }

     */
  }

 


  // How to access properties ?

  // create object of child class

    let regSuite = new RegressionSuite("User Module", "High");


    // child 

    console.log("Name value : " + regSuite.name);

    console.log("priority value : " + regSuite.priority);

    regSuite.runTest();

