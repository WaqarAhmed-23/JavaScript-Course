// ********Primative data types********

// 1st-->String
let name=('waqar');
console.log('My string is:'+ name);
console.log('Data Type is:'+(typeof name));
/*(typeof) is a operator which show you the data type of a variable */
// 2nd-->Numbers
let marks=(75);
console.log('My number is:'+marks);
console.log('Data type is:'+(typeof marks));
// 3rd-->Boolean
let isDriver=(true);
console.log('Data type is:'+(typeof isDriver));
// 4th-->Null
let nullVar=(null);
console.log('Data type is:'+(typeof nullVar));
// 5th-->Undefined
let undef=(undefined);
console.log('Data type is:'+(typeof undef));

// ********Refrence data types********

// 1st-->Arrays
arr1=[23,25,26,30];/*These is array you can add any primitive data type in this array*/
console.log('Data type is:'+(typeof arr1));
// 2nd-->Object literals
let st_marks={
    Waqar:90,
    Power:75,
    Beast:60
}
console.log(st_marks);
// 3rd-->Function
function main(){

}
console.log(typeof main);
// 4th-->Date
let date=new Date();
console.log(typeof date);