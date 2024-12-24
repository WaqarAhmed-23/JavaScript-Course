// ******** Array Methods/Functions in JS ********

// .concat(array_2, array_3, array_4):This will combines two or more arrays and returns a new string. This method doesn't make any change in the original array;
let arr0 = [10, 12, 14, 16, 18, 20];
let arr1 = new Array("string", true, []);
const res = arr0.concat(arr1);
console.log(res);

// .copyWithin(target, start, end?): This method copies the part of the given array with its own elements and returns the modified array. This method doesn't change the length of the modified array;
let arr2 = ["HTML", "C", "C++", "PYTHON", "CSS", "PHP", "JAVASRIPT", "JAVA"];
const res0 = arr2.copyWithin(0, 1, 2);
console.log("res is:", res0);

// .entries():
const res1 = arr2.entries();
console.log(res1);

// .toString():
let arr3 = [12, 23, 48, 60, 78, 80];
console.log(arr3.toString());

// .join():
const res2 = arr3.join("_");
console.log(res2);

// .pop(): This will change the original array;
let arr4 = [10, 20, 30, 40, 50, 60];
const res3 = arr4.pop(); // It returns the pop element of an array;
console.log(arr4);
console.log(`Pop element of an array: `, res3);

// .push(): This will push new element into the array;
const res4 = arr4.push(60);// This will retruns a new array length;
console.log(arr4);
console.log(`Length of an new array: `, res4);

// .shift(): This will removes the first element of an array;
const res5 = arr4.shift();
console.log(`Shifed element of an array: `, res5);// This will returns a removed element of an array;
console.log(arr4);

// .unshift(): This will add the new element in the beginning of the array;
const res6 = arr4.unshift(0);
console.log(`Length of an new array: `, res6);// This will retrun the new array length;
console.log(arr4);

// delete operator:
let arr5 = [100, 50, 200, 300, 400, 500];
const res7 = delete arr5[1]; // This will returns booleans;
console.log(`The array after deleting an element: `, arr5, `${res7}`);

// .sort(): Note--> This is very important for interview;
//What it does? --> This will sort the array in alphabatic sequence:
let array_Sorting = [2800, 3422, 3421, 453, 78, 3, 1, 0, 743, 5000, 4334, 600, 8, 7, 33, 100];
const res8 = array_Sorting.sort();
console.log("Array after sorting: ", res8);// This will return an sorted aray;
// If you want to sort an array in ascending or descending order you can use compare function in form of a - b or b - a;
const compare_Func = (a, b) => {
    return a - b;
    // return b - a;
}
const res9 = array_Sorting.sort(compare_Func);
console.log("Array in ascending order: ", res9);

// .reverse(): This will rever the array;
let arr6 = [78, 23, 10, 80, 60, 40, 50, 20];
const res10 = arr6.reverse();
console.log("Array after reversing: ", res10);
