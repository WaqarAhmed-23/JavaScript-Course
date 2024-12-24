// ******** Type Casting in JS ********
let a = prompt("Enter your age:");
a = Number.parseInt(a); // This will convert a string into the number;
console.log(typeof (a));

// ******** Conditional Expressions in JS ********
/* 
Types of conditional expressions:
1st--> If Statement;
2nd--> If...else Statement;
3rd--> If...else If...else Statement;
*/
// If Statement:
let x = prompt("Please enter the value of x:");
x = Number.parseInt(x);
if (x > 0) {
  alert("This is a valid value for x :)");
  console.log("\n");
}

// If...else Statement:
let age = prompt("Enter your age:");
age = Number.parseInt(age);
if (age > 0) {
  alert("This is a valid age :)");
}
else {
  alert("This is not a valid age!");
}
console.log("\n");

// If...else If...else Statement:
let y = prompt("Enter a Number:");
let country = y + "Indian";

if ((y == 2) && (y == 2)) {
  alert("The value of y is = 2 :)");
}
else {
  alert("The value of y is != 2 :(");
  if (y === "Indian") {
    alert("Yes y is Indian :)");
  }
  else {
    alert("Please enter a valid number!");
  }
}
console.log("\n");

// Another example of if else...if else... :
let drive_l = prompt("Enter your age:");
drive_l = Number.parseInt(drive_l);
if (drive_l < 0) {
  alert("This is an invalid age!");
}
else if (a < 9) {
  alert("You are a kid and 6th cannot even think of driving!");
}
else if ((drive_l > 9) && (drive_l < 18)) {
  alert("You are a kid and you can think of driving after 18...");

}
else {
  alert("You can drive as you are above 18.");
}

