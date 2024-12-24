// ********* Types of Operators in Js ********
// Arithmetic operators:
let a = 16;
let b = 4;
console.log("Th value of a + b is: ", a + b);
console.log("Th value of a - b is: ", a - b);
console.log("Th value of a / b is: ", a / b);
console.log("Th value of a * b is: ", a * b);
console.log("Th value of a ** b is: ", a ** b);
console.log("Th value of a ^ b is: ", a ^ b);
console.log("Th value of a % b is: ", a % b);
console.log("Th value of a++ is: ", a++);
console.log("Th value of b++ is: ", b++);
console.log("Th value of a++ is: ", a--);
console.log("Th value of b++ is: ", b--, "\n");

let x = 2;
console.log("The value of x is:", x++);
console.log("The value of x after increment is:", x);
console.log("The value of x is:", ++x, "\n");

// Assingment operators:
x = 3;
x += 4;// Here we have assing the value to the x;
console.log("The value of x after assing += is:", x, "\n");

// Comparison operators:
let comp1 = 2;
let comp2 = 6;
console.log("comp1 == comp2 is:", comp1 == comp2);
console.log("comp1 != comp2 is:", comp1 != comp2);
console.log("comp1 === comp2 is:", comp1 === comp2); // This will check the datatypes also of a given data;
console.log("comp1 !== comp2 is:", comp1 !== comp2);
console.log("comp1 > comp2 is:", comp1 > comp2);
console.log("comp1 < comp2 is:", comp1 < comp2, "\n");
// console.log("comp1 ? comp2 is:", comp1 ? comp2); 

// Logical operators:
let o = 5;
let p = 10;
/* 
syntax of logical operators:
******** && Operator ********
  True && True = True;
  True && False = False;
  False && True = False;
  False && False = False;
******** || Operator ********
  True || True = True;
  True || False = True;
  False || True = True;
  False || Flase = False;
******** ! Operator ********
  This will convert boolean value:
  !True Interchange --> Flase;
  !Flase Interchange --> True;
  */
console.log(o < p && p > o);
console.log(o != p || p == o);
console.log(!true);
console.log(!false);

// Special operators:
/* 
1st--> (? :)//This is also called ternary operator & Conditional Operator returns value based on the condition. It is like if-else;
2nd--> , //Comma Operator allows multiple expressions to be evaluated as single statement;
3rd--> delet //Delete Operator deletes a property from the object;
4th--> in //In Operator checks if object has the given property;
5th--> instanceof	//Checks if the object is an instance of given type;
6th--> new //Creates an instance (object);
7th--> typeof //Checks the type of object;
8th--> void //It discards the expression's return value;
9th--> yield //Checks what is returned in a generator by the generator's iterator;
*/
// let tar = 18;
let tar = 16;
let tar2 = tar >= 18 ? "You can drive :)" : "Sorry you cannot drive :(";
console.log(tar2);
