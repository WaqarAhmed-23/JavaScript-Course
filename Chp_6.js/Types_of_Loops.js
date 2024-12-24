// ******** Types of Loops in JS ********
/* 
1st--> For loop;
2nd--> For in loop;
3rd--> While loop;
4th--> Do while loop;
5th--> For of loop;
*/
// For Loop:
let j = 5;
++j;
let c = j + 2;
console.log("The vale of c is:", c);
let p = j++;
console.log("The value of p using j++ is:", p);
let d = j + 2;
console.log("The value of d is:", d);

for (let x = 0; x <= 5; ++x) {
    console.log("The value of ++x is:", x);
}
console.log("\n");
for (let x = 0; x <= 5; x++) {
    console.log("The value of x++ is:", x);
}

// This will starts from 0 & print till 200;
for (let i = 0; i <= 5; ++i) {
    console.log(i);
}
/* This is another example of a for loop:
  program to add first n natural numbers; */
let sum = 0;
let n = prompt("Enter the value of n: ");
n = Number.parseInt(n);
for (let i = 0; i < n; i++) {
    sum += i;
    console.log("The value of", i, "is: ", sum);
}
console.log("\n");

// For in loop:
let obj = {
    "Waqar": 90,
    "Ahmed": 80,
    "Power": 70,
    "Beast": 60
}
let obj2 = [10, 20, 30, 50];
for (let i in obj) {
    console.log(i, "has got:", obj[i], "marks!");
    // console.log("The value of i in obj2:", obj2[value]);
}
console.log("\n");

// For of loop
/*
  Note:For of loop we will use in array;
  for(let i of obj){
  consol.log("This will give an error!");
  }
*/
for (let i of "Waqar") {
    console.log(i);
}

for (let i of "Hello this is string") {
    console.log(i);
}
//Our object to find a key;
var Myobject = {
    "Emp_ID": 1234,
    "Emp_Name": "Waqar_Ahmed",
    "Mob_Num_Regist": true,
    "Email_ID": "xyz@gmail.com"
}
for (let value in Myobject) {
    console.log(value);
    if (Myobject[value] == "Waqar_Ahmed") {
        console.log("The answer key is:", value)
        break;
    }
}

// let Findkey = Object.keys(Myobject).find(key => Myobject[key] === "Waqar_Ahmed");
/*let temp = Object.values(Myobject);
console.log(temp);
 
for (var fkey of temp) {
  if (fkey === "Waqar_Ahmed") {
    console.log(fkey);
    let ind = temp.indexOf(fkey);
    console.log(temp.indexOf(fkey));
    console.log("This is the value of ind :", Object.values(ind));
    // let c = Object.keys(a);
    // console.log(c);
    // Object.keys(Myobject[a]);
  }
  // }
} */
// for (var Findkey in  Myobject) {
//   console.log("I am")
//   if (Findkey == "Waqar_Ahmed") {
//     for (let j in Myobject) {
//       console.log("Print key: ", j);
//     };
//     console.log(Findkey);
//   }
//   // console.log(Findkey);
// }

var array = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
for (let j in array) {
    console.log("The value of an array using in operator is: ", j);
}
console.log("\n");
for (let j of array) {
    console.log("The value of an array using of operator is: ", j);
}
