// Note: Before starting OOPs we have to understand the programming paradigms;

// ******** Programming Paradigms ********
// What is Programmin Paradigms?
// --> Programming paradigms are different ways or styles in which a given program or programming language can be organized. Each paradigm consists of certain structures, features, and opinions about how common programming problems should be tackled(tried at srround);
/* Types of paradiagms:
1st--> Imperative programming;
2nd--> Procedural programming;
3rd--> Functional programming;
4th--> Declarative programming
5th--> Object-Oriented programming; */

// Imperative programming Imperative programming consists of sets of detailed instructions that are given to the computer to execute in a given order. It's called "imperative" because it is structured in a way that makes it easy to write and maintain.
// Using an actual code example, let's say we want to filter an array of numbers to only keep the elements bigger than 5. Our imperative code might look like this:
const nums0 = [1, 4, 3, 6, 7, 8, 9, 2]
const result = []

for (let i = 0; i < nums0.length; i++) {
    if (nums0[i] > 5) result.push(nums0[i])
}
console.log(result)

// Procedural programming: Procedural programming is a programming paradigm that emphasizes the breakdown of a problem into smaller, more manageable pieces. It is often used to describe procedures & funtions that perform a specific task;
// Example for Procedural programming:
const nums = [1, 4, 3, 6, 7, 8, 9, 2];
function filterNumbersGreaterThanFive(nums) {
    const result = [];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > 5) result.push(nums[i]);
    }
    return result;
}s
const filteredNums = filterNumbersGreaterThanFive(nums);
console.log(filteredNums);

// Functional programming: Functional programming is a programming paradigm that emphasizes the use of functions to organize and manage data. It is often used to describe functions that perform a specific task;
// Example for Functional programming:
const pageLoad = async () => {
    const dataValue = "Data found: Name : WaqarAhmed, Age: 19, Password: W@qar_Function(123)";
    const getData = async (data) => {
        return new Promise((resolve, reject) => {
            if (data) {
                console.log(data);
                resolve();
            }
            else {
                reject();
            }
        });
    }
    let a = await getData(dataValue);
}
pageLoad();

// Declarative programming: Declarative programming is a programming paradigm that focuses on describing what you want to achieve rather than specifying how to achieve it step by step;
// Example for Declarative programming:
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenSquared = numbers
    .filter((number) => number % 2 === 0)
    .map((number) => number * number);
console.log(evenSquared);

// Object-Oriented programming: Object-Oriented programming is a programming paradigm that emphasizes the use of objects to organize and manage data. It is often used to describe objects that perform a specific task;
// Note: The following code may be difficult to understand we will see the OOPs in the nex chp;
// Example for Object-Oriented programming:
class User {
    constructor(name, age, password) {
        this.name = name;
        this.age = age;
        this.password = password;
    }
    login() {
        console.log(`${this.name} is logged in`);
    }
    logout() {
        console.log(`${this.name} is logged out`);
    }
}
const user1 = new User("Waqar", 19, "W@qar_Function(123)");
user1.login();
user1.logout();