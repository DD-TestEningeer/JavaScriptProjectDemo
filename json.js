
/*

Common use: Exchange data with a web server

Server → Client: JSON.parse() (string → JS object)

Client → Server: JSON.stringify() (JS object → string)

*/



// JSON string (from server)
const json = '{"result": true, "count": 42}';

// Convert string → object
const obj = JSON.parse(json);

console.log(obj.count);   // 42
console.log(obj.result);  // true



// JavaScript object
const data = { test: "Login", status: "Passed" };

// Convert object → string
const jsonString = JSON.stringify(data);

console.log(jsonString);
// {"test":"Login","status":"Passed"}
