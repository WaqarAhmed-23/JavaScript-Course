// ******** Types of Objects in JS ********
/*
1st--> Object;
2nd--> Array;
3rd--> String;
4th--> Date;
5th--> Math;
6th--> Numbers;
7th--> Boolean; */
// ******** Types of Objects in JS ********s
/* Note: There are 3 ways to create an objcet:
1st--> By Literals;
2nd--> creating instance of Object directly (using new keyword);
3rd-->using an object constructor (using new keyword) */

// ******** OBJECT ********
// Object by literals:
var Obj_1 = {
  "Key": "value",
  "T": true,
  "F": false,
  "Number": 1234,
  "array": [10, 20, 30],
  "Empty_obj": {}
};
console.log("The value of Obj_1 is:", Obj_1);
console.log("\n");

// Instance of an object:
var Obj_2 = new Object();
Obj_2.key_0 = 1;
Obj_2.key_1 = 2;
Obj_2.key_2 = 3;
console.log("The value of Obj_2 is:", Obj_2);
console.log("\n");

//Object constructor:
function Employee(Emp_ID, Emp_Name, Emp_Salary) {
  this.Emp_ID = Emp_ID;
  this.Emp_Name = Emp_Name;
  this.Emp_Salary = Emp_Salary;
}
// This is our obj constructor here we have to use new keyword to create obj constructor;
Emp = new Employee(12, "Waqar_Ahmed", 70000);
console.log(typeof (Emp));
console.log(Emp.Emp_ID + " " + Emp.Emp_Name + " " + Emp.Emp_Salary);

// Another example of this keyword:
const person = {
  firstName: "Waqar_Ahmed",
  lastName: "Ansari"
};
function myFunc(param1, param2) {
  this.param1 = param1;
  this.param2 = param2;
  console.log("This is param 1:", param1);
  console.log("This is param 2:", param2);
}
myFunc(2, 4);

/*
******** Practice ********
var website = {
  name: "Javatpoint",
  getName: function() {
    return this.name;
  }
};
var unboundGetName = website.getName;
console.log(unboundGetName);
var boundGetName = unboundGetName.bind(website)
console.log(boundGetName());
var emp = new Object();
emp.id = 101;
emp.name = "Ravi Malik";
emp.salary = 50000;
console.log(emp.id + " " + emp.name + " " + emp.salary, emp.date = "1o1");
console.log(Object.values(emp)); */
