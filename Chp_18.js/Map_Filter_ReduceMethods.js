// ******** Map, Filter & reduce Function in JS ********
let arr0 = [0, 13, 20, 30, 45, 60, 80, 100];
// .map(itemsOfArray, indexOfArray, actualArray) --> It retruns a new array;
let arrMap = arr0.map((itemsOfArray, indexOfArray, Array) => {
    const arrayString = `Array item: ${itemsOfArray}\n array index: ${indexOfArray}\n Actual array: ${Array}`;
    console.log(arrayString);
    return itemsOfArray + 1
})
console.log(arrMap);

//  .filter();
let arrayFilter = arr0.filter((param) => {
    if ((param < 60) || (param > 60)) {
        return param;
    }
})
console.log("Fitered array: ", arrayFilter, "\n");

const arr1 = [2, 2, 2, 2, 2];
let arrayReduce = arr1.reduce((param1, param2) => {
    return param1 * param2;
})
console.log(arrayReduce);