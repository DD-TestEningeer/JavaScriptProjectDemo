// object creation

let student = {
  name: "Rohan", // string

  std_id: 20, // number

  study: function () {
    console.log("I'm studing....");

    console.log(`${this.name}  ${this.std_id}` );
  },

  flag: true,
};

console.log(student);

console.log(student.name);

console.log(student.std_id);
console.log(student.flag);

student.study();
