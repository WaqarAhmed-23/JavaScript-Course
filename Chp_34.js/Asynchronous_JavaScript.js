// ******** Synchronous Programming ********
// let firstLine = "Some1";
// let SecondLine = "Some2";
// for (let i = 0; i <= 20; i++) {
//   console.log(firstLine);
// }
// console.log(SecondLine);

// ******** Asynchronous Programming ********
let num1 = 23;
let num2 = 34;
console.log("Process start....");
setTimeout(() => {
    console.log("Asynchronous function running!");
}, 3000);
const sum = num1 + num2;
console.log("The sum of num1 & num2 is: ", sum)
console.log("Process End!");

// ******** CallBack function ********
// Definition: A function which pass as an argument in another function is called as call back function;

// ******** Basic callBack Function Understanding ********
const data = 23;
const func_1 = (funcAsArg, data) => {
    console.log("Function1 is running!!!");
    console.log("Function1 data value: ", data);
    funcAsArg(data);
}
const func_2 = (getData) => {
    console.log("function2 is running!!!");
    console.log("Function2 data value: ", getData);
}
func_1(func_2, data);

// ******** Some complex callback function ********
const multiply = (num1, num2) => {
    return num1 * num2;
}
const add = (num1, num2) => {
    return num1 + num2;
}
const mainFunc = (MyCallBack, arg2, param3) => {
    return MyCallBack(arg2, param3);
}
console.log(mainFunc(add, 10, 13));
console.log(mainFunc(multiply, 2, 3));

// ******** CallBack function with setTimeout ********
const pageLoad = () => {
    const TimeFunc = () => {
        console.log("I am the text after 3 second!");
    }
    setTimeout(TimeFunc, 3000);
    const p1 = 23;
    const p2 = 75;
    const first = (func1, func2) => {
        let a = func1;
        let b = func2;
        const c = a + b;
        console.log("The value of a + b is: ", c);
    }
    let func1 = (param1) => {
        console.log("The value of p1 is: ", param1);
        return 10;
    }
    let func2 = (param2) => {
        console.log("The value of p2 is: ", param2);
        return 10;
    }
    first(func1(p1), func2(p2));

};
pageLoad();