// ******** Using loops with arrays in JS ********
// Using for loop:
let arr = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
for (let i = 0; i < arr.length; i++) {
    console.log(`The value of index ${i} is: ${arr[i]}`);
}
console.log("\n");

// .forEach() loop:
arr.forEach((accessEle) => {
    console.log(`The value of ${accessEle} * ${accessEle} is: ${accessEle * accessEle}`);
});

// Array.from():
const data = `SEQUPA4237F@1230`;
let getArr1 = Array.from(data);
console.log("The value of Arr1 is: ", getArr1);
console.log(typeof (getArr1));

// for of loop in array:
for (let items of arr) {
    console.log(items);
}

// for in loop in array:
for (let i in arr) {
    console.log(i);
}

const arrMain = [20, 50, 30, 60, {
    key_1: "ArrayObject1",
    key_2: "ArrayObject2",
    end_key: "LastValue_of_Obj"
}];
