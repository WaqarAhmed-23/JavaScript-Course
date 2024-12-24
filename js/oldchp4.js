console.log('Type conversion & type coercion:');
// ********Type conversion********
// This is first method to convert into the string
// 1st-->Numers to string
let myVar;
myVar=String(34);/*covert int to string*/
console.log(myVar,(typeof myVar));
// 2nd-->Boolean to string
let boolVar=String(true);
console.log(boolVar,(typeof boolVar));
// 3rd-->Array to string
let arr = String([1,2,3,4,5,6]);
console.log(arr,(typeof arr));

let arr1 = String([1,2,3,4,5,6]);
/*conut:[1|,|2|,|3|,|4|,|5|,|6|]=11💀*/
console.log(arr1.length,(typeof arr1));
// 4th-->Date to string
let date = new Date();
console.log(date,(typeof date));

let date1 = String(new Date());
console.log(date1,(typeof date1));
// This is Second method to convert into the string
let i = 8;
console.log(i.toString());/*This same thing you can do with all data types*/
// String to number-->You can change the all data types but some times it's give error
// 1st-->String to number  
let teyVar=Number('23253075');
teyVar=Number('a23b25c30d75');
console.log(teyVar,(typeof teyVar));

// ********Type corcion********
/* Type corcion means adding a to data type with each other */
// for ex:
let myString=('698');
let myNumber=(34);
console.log(myString + myNumber);
/* This (+) is conctination operator in JS*/
let myString1=Number('698');
let myNumber1=(34);
console.log(myString1 + myNumber1);