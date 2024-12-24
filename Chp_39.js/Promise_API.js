// ******** Promise API ********
const promise1 = new Promise((resolve, reject) => {
    if (resolve) {
        setTimeout(() => {
            console.log("Resolve function1 is running...");
            resolve(true);
        }, 10000);
    }
    else {
        setTimeout(() => {
            console.log("Reject function1 is running...");
            reject(false);
        }, 10000);
    }
});
const promise2 = new Promise((resolve, reject) => {

    // if (true) {
    if (false) {
        setTimeout(() => {
            console.log("Resolve function2 is running...");
            resolve(true);
        }, 2000);
    }
    else {
        setTimeout(() => {
            console.log("Reject function2 is running...");
            reject(new Error("Error"));
        }, 2000);
    }

});
const promise3 = new Promise((resolve, reject) => {
    if (resolve) {
        setTimeout(() => {
            console.log("Resolve function3 is running...");
            resolve(true);
        }, 3000);
    }
    else {
        setTimeout(() => {
            console.log("Reject function3 is running...");
            reject(false);
        }, 3000);
    }
});
// promise1.then((value) => {
//     console.log("The value of promise 1 is: ", value);
// })
// promise2.then((value) => {
//     console.log("The value of promise 2 is: ", value);
// })
// promise3.then((value) => {
//     console.log("The value of promise 3 is: ", value);
// })


// Note: If any one of these rejected this will stop;
// const allPromises = Promise.all([promise1, promise2, promise3]);

// Note: This is use to check the status of promise if status rejected this wil continue the remaining code;
// const allPromises = Promise.allSettled([promise1, promise2, promise3]);
// allPromises.then((value) => {
//     value.map((item) => {
//         console.log(item);
//     });
// });
// allPromises.catch((err) => {
//     console.log(err);
// })

// Note: This will return the value which is run first;
// const allPromises = Promise.race([promise1, promise2, promise3]);

// Note: It waits for the first promise to fulfill if none of these will fulfill this will throws an error!;
const allPromises = Promise.any([promise1, promise2, promise3]);
allPromises.then((value) => {
    console.log(value);
});
allPromises.catch((err) => {
    console.log(err);
})

const resolvePromise = Promise.resolve(6);
resolvePromise.then(() => {
    console.log(resolvePromise);
})
const rejectPromise = Promise.reject(new Error("Error Found!!!"));
rejectPromise.then(() => {
    console.log(rejectPromise);
});
rejectPromise.catch(() => {
    console.log("Something went wrong :(");
})
