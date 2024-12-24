// ******** Promises, Promises Chainning & Error Handler ********
// Note: Promises has a 2 stages when promise exicute:
// 1st--> State: It's define whether the promise is fullField or pending; 
// 2nd--> Result: It's define resolve or error if any found;

// ******** 1st Example ******** 
const mainFunc = (param1, param2, arg3) => {
    const promise = new Promise((resolve, reject) => {
        if (arg3) {
            resolve(23);
        }
        else {
            reject(75);
        }
    })
    promise.then(() => {
        param1();
        console.log("Everything is okay!!");
    })
    // Error Handling :
    promise.catch(() => {
        param2();
        console.log("Something went wrong!");
    })
    // .finally() Handler:
    // Note this will run after the resolve or reject;
    promise.finally(() => {
        console.log("finally is running...")
    });
    console.log("The promise returns: ", promise);
}
const f1 = () => {
    console.log("No error detected :)");
    return true;
}
const f2 = () => {
    console.log("Error detected :(");
    return false;
}

const getF1 = f1();
const getF2 = f2();
console.log("The return value of F1 is: ", getF1);
console.log("The return value of F2 is: ", getF2);
// mainFunc(f1, f2, false);
mainFunc(f1, f2, true);

// ******** 2nd Example ********
let stocks = {
    fruits: ["strawberry", "grapes", "banana", "apple"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["choclate", "peanuts"]
};

const is_Shop_Open = true;
// const is_Shop_Open = false;
const order = (time, work) => {
    return new Promise((resolve, reject) => {
        if (is_Shop_Open) {
            setTimeout(() => {
                resolve(work());
            }, time);
        }
        else {
            reject(console.log("Our shop is closed!"));
        }
    });
}
order(3000, () => console.log(`${stocks.fruits[0]} Strawberry was selected :)`))

    // promise chaining:
    .then(() => {
        return order(0000, () => console.log("Production has started!"))
    })
    .then(() => {
        return order(3000, () => console.log("The food was chopped!"));
    })
    .then(() => {
        return order(5000, () => console.log(`The ${stocks.liquid[0]} and ${stocks.liquid[1]} was selected!`));
    })
    .then(() => {
        return order(5000, () => console.log("Machine started...."));
    })
    .then(() => {
        return order(7000, () => console.log(`Ice cream was placed on ${stocks.holder[0]}!`));
    })
    .then(() => {
        return order(9000, () => console.log(`${stocks.toppings[0]} was selected!`));
    })
    .then(() => {
        return order(1000, () => console.log("Order delivered successfully!!!"));
    })
    .then(alert("Hehe"))
    // Error Handling :
    .catch(() => {
        console.log("Customer left :(");
    })
    // .finally() Handler:
    .finally(() => {
        console.log("Day ended shop is closed...");
    })