console.log("Hello World!");
// ******** Variables in JS *********
/*Types of variables in JS ES6 (EcmaScript):
Ṇote: A JavaScript global variable is declared outside the function or declared with window object. It can be accessed from any function.

1st--> var //This is use for global scope variable;
Note: Var can be updated & re-declared within its scope;

2nd--> let //This is use for block scope varibale;
Note: Let can be updated but no re-declared;
Example:
let x = 23; //Declaration of a variable;
console.log(x); output: 23
x = "Waqar"; //Changing the value of a variable on run time;
console.log(x); output: Waqar

3rd--> const //A variable which can not be update or re-declared;
Note: Const must be initialized during declaration unlike let and var.
Example: const a; //This will throws an error;
// 23waqar = 2; //This will throws an error;
*/
var value = 1;
let b = 2;
const c = 3;
function a() {
  console.log(value);
}
a();
console.log(b);
{
  let b = "This is block!";
  console.log(b);
}
