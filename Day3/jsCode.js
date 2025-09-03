let company = {
  name: "apple Inc",
  address: "USA",

  emp: { role: "tester", empType: "full time", empID: "100" },
};
console.log(typeof company);
console.log(company);
console.log(company.emp.empType);

let myCompany = {
  name: "apple Inc",
  address: "USA",
  emp: { role: "tester", empType: "full time", empID: "100" },
};
// undefined

console.log(typeof myCompany);
console.log(myCompany);
console.log(myCompany.emp);

let employee1 = {
  Name: "rohit",
  id: 10,
  role: "Test engg",
};
console.log(employee1);
