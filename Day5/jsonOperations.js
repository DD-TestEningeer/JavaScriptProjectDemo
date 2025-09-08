
// from string data to javascript object

// string data 
const jsonData = '{"flag": true, "id": 22}'; 

console.log(typeof(jsonData)); // string

const jsonObj = JSON.parse(jsonData); // from string to object

console.log(typeof(jsonObj)); // object

console.log(jsonObj.flag);
console.log(jsonObj.id);



// From json javascript object to string 

let stringData = JSON.stringify(jsonObj);

console.log(typeof(stringData));
