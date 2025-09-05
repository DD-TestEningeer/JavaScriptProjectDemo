// Objects in JS is used for holding muliple data values in terms of key:value pairs

let employee = {
  name: "Rohan",
  id: 101,
  role: "QA",
  tempFlag : true
};

console.log(employee);

console.log(employee.name);
console.log(employee.role);
console.log(employee.id);
console.log(employee.tempFlag);


let company = {


    name : "abc company",
    address: "Pune, location",

    emp : {role : "tester", empType : "fullTime"}


}

console.log(typeof(company));

console.log(company);
console.log(company.name);
console.log(company.emp.role);
