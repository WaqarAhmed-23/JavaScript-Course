// ******** Types of Functions in JS ********
/*  1st--> Function with no arguments;
    2nd--> Function with arguments;
    3rd--> Function with return value;
    4th--> Function object;
    5th--> Arrow Function with one argument;
    6th--> Arrow Function with multiple arguments;
*/

// Function with no args:
function Func_Name() {
  alert("Hey you just pressed the button!");
}
// When we call a function more than one time this will run for each calling;
Func_Name();
Func_Name();
Func_Name();
console.log("\n");

// Function with args:
function Func_0(Sum_of_two) {
  alert("The value after addding the 2 arguments is: ", Sum_of_two + Sum_of_two);
}
Func_0(5);
console.log("\n");

// Function with return value:
function Func_1() {
  return "Hello this is string return by the Func_1 :)";
}
console.log(Func_1());
console.log("\n");

// Function Object: 
/* In JavaScript, the purpose of Function constructor is to create a new Function object. It executes the code globally. However, if we call the constructor directly, a function is created dynamically but in an unsecured way.*/
let a = new function Func_2() {
  console.log("This is new Func_2() but it is unsecured!");
}
console.log("The type of a is:", typeof (a));
console.log("\n");

// ******** Types of Function Methods ********
/* 
1st--> apply(); // It is used to call a function contains this value and a single array of arguments;
2dn--> bind(); //It is used to create a new function;
3rd--> call(); // It is used to call a function contains this value and an argument list;
4th--> toString(); // It returns the result in a form of a string;
*/

// Arrow Function:
// Note: An arrow function expression is an anonymous function;
// Syntax of arraow function in Single argument:
/* let Arrow_func = Argument => Argument + 2;
  cosnole.log(Arrow_func(10));
*/
// Syntax of arraow function in Multiple argument:
// let Arrow_func =(Argument_1, Argument_2, Nth-args) => expression;

let Arrow_Func1 = (t) => {
  let b = t + 2;
  console.log("I am in Func" + b);
}
console.log("The addition of Arrow_Func1 is:", Arrow_Func1(10));

let Arrow_Func2 = (argument1, argument2) => argument1 + argument2;
console.log("The addition of Arrow_Func2 with 2 arguments is: ", Arrow_Func2(20, 3));
