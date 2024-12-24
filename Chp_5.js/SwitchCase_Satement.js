// ******** Switch Case Satement in Js ********
let age = prompt("Enter your age:");
age = Number.parseInt(age);
switch (age) {
  case 18:
    console.log("You are 18");
  // break; // If we does not use break statement in every case this will print all the cases;
  case 28:
    console.log("You are 28");
  // break;
  case 38:
    console.log("You are 38");
    break;
  default:
    console.log("Invalid age!");
    break;
}
// Another example;
let a = prompt("Enter the your case here:");
a = Number.parseInt(a);
switch (a) {
  case 1:
    console.log("This is case number 1!");
    break;
  case 2:
    console.log("This is case number 2!");
    break;
  case 3:
    console.log("This is case number 3!");
    break;
  case 4:
    console.log("This is case number 4");
  case 5:
  default:
    console.log("This is default case!");
    break;
}