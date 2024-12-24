// .splice(Index/Position to add, num of elements to delete, ele-,ments to be added): This will add a new element in the array;
let arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log('The array before splicng: ', arr);
const res = arr.splice(1, 3, 11, 22, 33, 44);
console.log('Ruturn of splicng method: ', res);// This will returns the deleted elements;
console.log('The array after splicng: ', arr);

// .sclice(starting point element, ending point element): This will returns a new array; 
// Note--> This will not include the starting point & ending point in new array;
let arr0 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log('The array before slicing: ', arr0);
const res0 = arr0.slice(2);// This will returns a new array after the elemnt(0);
console.log('The array after slicing: ', res0);
const res1 = arr0.slice(1, 9);
console.log('The array after slicing with two args: ', res1);