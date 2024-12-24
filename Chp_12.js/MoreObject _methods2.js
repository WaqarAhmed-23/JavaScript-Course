// Object.entries(Obj);
const obj = {
    key_1: "Val_1",
    key_2: "Val_2",
    key_3: "Val_3",
    key_4: {
        age: 23,
        height: 167
    }
};
// access obj using variables;
/* const obj1 = "key_4";
const objKey_1 = "height";
console.log(obj[obj1][objKey_1]); */

// let a = Object.entries(obj);
// console.log("The value of a:", a);
// console.log("A3: ", a[3], "\n");
// const obj2 = a[3]
// console.log("The :",obj2);
// console.log("h1: ",h);
/* console.log(obj.key_4);
const h = Object.entries(obj.key_4);
console.log(h[1][1]);
let a = h[0];
console.log(a[0][1]); */

// Object.freeze(obj):
var gen = "Male";
const objfree = {
    age: 18,
    gender: gen,
    Mobile_num: 123456780,
    Edu_qua: {
        SSC: true,
        HSC: true,
        UG: true,
        PG: false
    }
};
Object.freeze(objfree);
objfree.Edu_qua.PG = true;
objfree.age = 20;// This will not occur;
// console.log("Value after freezing : ", objfree.Edu_qua.PG);
// console.log("Value after freezing : ", objfree.age


// *********Pending *************
Object.freeze(objfree.Edu_qua);
const deppfreeze = obj => {
    Object.getOwnPropertyNames(objfree).forEach(prop => deepFreeze(objfree[prop]));
}
console.log(obj);
deepFreeze(objfree);
objfree.Edu_qua.PG = true;

console.log("Value after freezing : ", objfree.Edu_qua.PG);

