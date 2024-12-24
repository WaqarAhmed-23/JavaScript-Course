// ******** Array in JS ********
/* By array literal
By creating instance of Array directly (using new keyword)
By using an Array constructor (using new keyword) */

// Array Literal:
let obj = {
    k1: 1, k2: 2
}
var arr = [10, "Strin", true, obj, [1, 2, 3]];
console.log("Array:", arr);

// Array directly using new keyword:
var arr0 = new Array();
arr0[0] = "Hello";
arr0[1] = true;
arr0[2] = false;
arr0[4] = obj;
console.log("Array0:", arr0);
console.log("Length of Array0:", arr0.length);

// Array constructor:
var arr1 = new Array(10, "String", false);
console.log("Array1:", arr1);
