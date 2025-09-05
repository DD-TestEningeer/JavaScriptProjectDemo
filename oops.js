// 1. Encapsulation: using getter and setter
class TestCase {
    constructor(name) {
      this._name = name;
      this._status = "Not Executed"; // hidden property
    }
  
    get name() {
      return this._name;
    }
  
    get status() {
      return this._status;
    }
  
    set status(newStatus) {
      this._status = newStatus;
    }
  }
  
  // 2. Inheritance: RegressionSuite extends TestSuite
  class TestSuite {
    constructor(name) {
      this.name = name;
    }
  
    run() {
      console.log("Running Suite: " + this.name);
    }
  }
  
  class RegressionSuite extends TestSuite {
    constructor(name, priority) {
      super(name);
      this.priority = priority;
    }
  
    run() {
      console.log("Running Regression Suite: " + this.name + " | Priority: " + this.priority);
    }
  }
  
  // 3. Polymorphism: same run() method behaves differently
  class Test {
    run() {
      console.log("Running generic test...");
    }
  }
  
  class UITest extends Test {
    run() {
      console.log("Running UI Test with Cypress...");
    }
  }
  
  class APITest extends Test {
    run() {
      console.log("Running API Test with Postman...");
    }
  }
  
  // 4. Abstraction: base class forces child classes to implement
  class Report {
    generate() {
      throw new Error("You must implement generate()");
    }
  }
  
  class HTMLReport extends Report {
    generate() {
      console.log("📄 Generating HTML Report...");
    }
  }
  
  class PDFReport extends Report {
    generate() {
      console.log("📑 Generating PDF Report...");
    }
  }
  
  // ---------------- MAIN EXECUTION ----------------
  
  // Encapsulation
  let tc1 = new TestCase("Login Test");
  console.log("Test Case: " + tc1.name + " | Status: " + tc1.status);
  tc1.status = "Passed"; // using setter
  console.log("Updated Status: " + tc1.status);
  console.log("--------------------------------");
  
  // Inheritance
  let regSuite = new RegressionSuite("User Module", "High");
  regSuite.run();
  console.log("--------------------------------");
  
  // Polymorphism
  let tests = [new UITest(), new APITest()];
  for (let i = 0; i < tests.length; i++) {
    tests[i].run();
  }
  console.log("--------------------------------");
  
  // Abstraction
  let reports = [new HTMLReport(), new PDFReport()];
  for (let i = 0; i < reports.length; i++) {
    reports[i].generate();
  }
  