// ******** this keyword in js *********
/* Note: The this keyword always refers to an object. The thing about it is that the object it refers to will vary depending on how and where this is being called. */

// How to Call this By Itself:
console.log("This keyword alone: ", this);

// How to Call this in an Object Method:
const person = {
  firstName: "Waqar Ahmed",
  lastName: "Ansari",
  id: 23,
  getThis: function () {
    return this;
  },
};

console.log("This keyword in object method: ", person.getThis());

// How to Call this in a Function:
function test() {
  console.log("This keyword in a function: ", this);
}
const show = () => this;

test();
console.log("This keyword in a arrow function: ", show());

/* Note:  if we try to implement an arrow function to it as an object method, we won't be able to access the object through the this keyword */
const arrowData = {
  name: "Waqar Ahmed",
  surname: "Ansari",
  sayName: () => this.name + " " + this.surname,
};

console.log(arrowData.sayName());

// How to Call this in a Constructor Function:
function Person(name, age) {
  this.name = name;
  this.age = age;
  this.getThis = function () {
    return this;
  };
}
const person1 = new Person("Waqar Ahmed", 23);
console.log("This keyword in a constructor function: ", person1.getThis());
// How to Call this in a Regular Function:

// ******** Pending ********
// https://www.freecodecamp.org/news/the-this-keyword-in-javascript/
