// ******** Error Object & Custom Errors ********
const afterReturn = () => {
    try {
        const age = Number.parseInt(prompt("Enter your age: "));
        if (age > 19) {
            // Note: We can see online for different types of errors;
            throw new ReferenceError("You are not a teenager!");
        }
        else if (age === 19) {
            console.log("your are teenager, your welcome but this is your last year :(");
        }
        else {
            console.log("You are teenager your welcome");
        }
        return true;
    }
    catch (error) {
        // console.log(error.name);
        console.log(error.message);
        // console.log(error.stack);
        undefined();
    }

    // ******** Finally Clause *******
    // Note: Why we should  use finally? --> if catch also contains an error then finally block will execute or finally runs anyways, even it's run before the outcode; 
    finally {
        console.log("This code runs anyways if function return it's value or any error is there or not!");
    }
}
const getReturn = afterReturn();
console.log("The return value of a function is: ", getReturn);