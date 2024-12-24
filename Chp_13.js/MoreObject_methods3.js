// Object.getOwnPropertyDescriptor(obj, prop):
const object1 = {
    property1: 42
};
const object2 = {
    property2: 34
};
/* peroperties:
  1st--> value;
  2nd--> writeable;
  get
  set
  4th--> configrable; 
  3rd--> enumerable; */

const descriptor1 = Object.getOwnPropertyDescriptor(object1, "property1");
const descriptor2 = Object.getOwnPropertyDescriptor(object2, "property2");
console.log(descriptor1);
console.log(descriptor2.enumerable);
console.log(descriptor1.value);
console.log(descriptor2.value);

//Object.getOwnPropertyDescriptors(obj):
const obj_main = {
    prop0: 1,
    prop1: 2,
    prop2: 3,
    prop3: 4,
};
const desc_all = Object.getOwnPropertyDescriptors(obj_main);
console.log("value of prop0 is :", desc_all.prop0.value);

// Object.getOwnPropertyNames():
let names = Object.getOwnPropertyNames(obj_main);
console.log("Names of obj main:", names);
let n = [10, 20, 30, 40, 50, "length", true];
let names0 = Object.getOwnPropertyNames(n);
console.log("Names of obj main:", names0);

// Object.getOwnPropertySymbols(obj):
// Symbol():

/*
  let proto = {};
  let obj = Object.create(proto);
  console.log(Object.getPrototypeOf(obj) === proto); // true
  console.log("2:",Object.getPrototypeOf("JavaScript"));
  console.log("2:",Object.getPrototypeOf(20003));

  // function
  let func1 = function () {};
  console.log("2.1:",Object.getPrototypeOf(func1) );

  // creating object from function
  let object1 = Object.create(func1);
  console.log("2.1:",Object.getPrototypeOf(object1) );

  console.log("3:", Object.getPrototypeOf(func1) === Object.getPrototypeOf(object1)); // false

  // Object.create() creates object with given object as prototype
  console.log(func1 === Object.getPrototypeOf(object1)); // true
  */

//Object.preventExtensions():
// Object.isExtensible(empty)
/* This will give an error
  const object1 = {};
  Object.preventExtensions(object1);
  try {
    Object.defineProperty(object1, 'property1', {
      value: 42
    });
  } catch (e) {
    console.log(e);
  }
  */
 
// Object.seal():
/* const obj = {
     k1: 1,
     k2: 2
  }
  obj.k1 = 0;
  console.log(obj);
  Object.seal(obj);
  console.log("yes",Object.isSealed(obj));
  obj.k2 = 1;
  console.log(obj);
  let a = Object.create(obj);
  a.k3 = 2;
  console.log(obj);
  */

// Object.setPrototypeOf(): It sets the prototype of a specified object to another object or null;

/* let Animal = {
    makeSound() {
      console.log(`${this.name}, ${this.sound}!`);
    },
  };
  // defining new Dog object
  function Dog(name) {
    this.name = name;
    this.sound = "bark";
    // setting prototype to Animal
    ********Object.setPrototypeOf(this, Animal);********
  }
  dog1 = new Dog("Marcus");
  dog1.makeSound(); // Marcus, bark!
  */
