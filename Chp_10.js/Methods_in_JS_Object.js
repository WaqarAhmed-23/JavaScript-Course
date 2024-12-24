// ******** Methods in JS Object ********
// Objects are also called as primitive;
// Object.assign(Target, Sources):
// let p2 = Object.assign({}, person);
// JSON.parse(JSON.stringify(person))// This will give a string;
const obj1 = {
    "a": "344",// This will not consider in the key;
    a: 4,
    b: 2,
    c: 3
};
/* for (let i in obj1) {
  console.log(i);
}*/
console.log("Object1: ", obj1);
console.log("The value of obj1 for a: ", obj1.a);
//This console.log we use for "a";
console.log('The value of obj1 for "a" ', obj1.a);

//Object.assign(target, sources);
//Syntax: Object.assign({}, Object_Name);
const obj2 = {
    x: 1,
    y: 2,
    z: 3
};
console.log("Object2: ", obj2);
console.log("\n");

// New Obj declaration using Objcet.assign(): 
const obj3 = Object.assign({}, obj1);
obj3.a = 3;
obj1.a = 0;
console.log("This is obj3: ", obj3);
console.log("The value of obj3.a is: ", obj3.a);
console.log("This is obj1: ", obj1.a);
console.log("\n");

console.log("String of obj3: ", JSON.parse(JSON.stringify(obj3)));
console.log("String of obj1: ", JSON.parse(JSON.stringify(obj1)));
console.log("\n");

// Shallow copy & Deep copy in JS:
const obj4 = {
    Class: "12th",
    Roll_no: 44,
    Name: "Waqar_Ahmed",
};
let p = Object.create(null);
console.log(p.name);

//Object.create(prototype, properties of object);
/*
const obj = {
  Pet_Name: "Dog",
  sound: "Unspecified",
  MakeSound() {
    console.log("Your pet sound is: ", this.sound);
  }
};
console.log("The Keys of first object is: ", Object.keys(obj));
console.log("\n");
 
let objProp = {
  sleep: "awake",
  run: "fast",
  fun: "games"
};
CreatObject = Object.create(obj);
CreatObject.MakeSound();
CreatObject.sound = "Bark!!";
CreatObject.MakeSound();
CreatObject.Pet_Name = "Fish";
console.log(CreatObject.Pet_Name);
CreatObject.petAge = 10
console.log("The keys of new first object is: ", Object.keys(CreatObject)); */

//another example of Object.create():
const Main_obj = {
    Name: "Waqar",
    Age: 18,
    Myfunc() {
        console.log("I am ", this.Age, "years old!");
    }
};
console.log("Keys of main objects are: ", Object.keys(Main_obj));
let copy_main = Object.create(Main_obj);
console.log("This is copy of a main obj: ", copy_main);
console.log("Keys of copy_main obj are: ", Object.keys(copy_main));
console.log(copy_main.Name);
copy_main.Mobile = 1234;
console.log("Keys of copy_main obj are: ", Object.keys(copy_main));
console.log("\n");

const Main_obj2 = {
    note1: "sunday",
    note2: "Monday",
    note3: "Tuesday",
    note4: "Wednesday",
    note5: "Thursday",
    note6: "Friday",
    note7: "Saturdy"
};
const object1 = {};
Object.defineProperties(object1, {
    property1: {
        value: 142,
        value: 422,
        value: 423,
    },
    property2: {}
});
let Main_copy = Object.create(Main_obj, object1);
console.log("Here we are accessing both objects:\n",
    "1st--> ", Main_obj.Myfunc(), "\n",
    "2nd--> ", Main_obj2.note1);
console.log(Object.getPrototypeOf(Main_copy));
console.log(Object.entries(Main_copy));
