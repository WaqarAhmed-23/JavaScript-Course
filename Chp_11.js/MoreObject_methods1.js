// Object.defineProperties(Object_Name, {prop1, prop2});
const MainObj = {};
const a = Object.defineProperties(MainObj, {
  prop1: {
    value: 142,
    value: 422,
    value: 423,
  },
  prop2: {
    val_1: 12,
    val_2: 34,
    val_3: 78
  }
});
// value & val_1 accessing,   
console.log("This is main object: ", MainObj);
console.log(typeof (a));
console.log("prop", a);
// console.log(MainObj.prop2.val_3);
MainObj.prop1 = 354;
console.log(MainObj.prop1);
