// abstraction

// 4. Abstraction: base class forces child classes to implement
class Report {
  // base class or parent class

  generate() {
    console.log("You must implement generate()");
  }
}

class HTMLReport extends Report {
  // child class
  generate() {
    console.log("Generating HTML Report...");
  }
}

class PDFReport extends Report {
  // child class

  generate() {
    console.log("Generating PDF Report...");
  }
}

class DocReport extends Report {
  // child class

  generate() {
    console.log("Generating Doc Report...");
  }
}

// How to access it

let htmlObj = new HTMLReport();

htmlObj.generate();

let pdfObj = new PDFReport();

pdfObj.generate();

let docObj = new DocReport();

docObj.generate();
