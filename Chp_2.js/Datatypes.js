// ******** Datatypes in Js ********
/* Primative datatypes:
  1st--> Null;
  2nd--> Number;
  3rd--> Boolean;
  4th--> Bigint;
  5th--> String;
  6th--> Symbol;
  7th--> Undefined;
*/
let a = null;
let b = 23;
let c = true;
let d = BigInt("500") + BigInt("5");
let e = "String";
let f = Symbol("This is description of a symbol: I am nice :)");
let g = undefined;
console.log(a, b, c, d, e, f, g);
console.log(typeof (a));
console.log(typeof (b));
console.log(typeof (c));
console.log(typeof (d));
console.log(typeof (e));
console.log(typeof (f));
console.log(typeof (g));

/* Non-primative datatype --> Object; // It has keys & values pairs; */
const Employee = {
  "Name": "Waqar",
  "Age": 18,
  "MobNum_regist": true,
  "pers_detail": undefined,
}
console.log(Employee);
// Here we can access the object;
console.log("The age of employee is:", Employee["Age"]);