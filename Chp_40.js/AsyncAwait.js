// ******** Async & Await ********
// Note: async returns a promise we can access it using .then();
// Note: await returns a resolve or rejected values it's wait for the fuction which running brefore the another await function;

async function pageLoad() {
    async function orderFood() {
        const hotel = () => {
            return new Promise((resolve, reject) => {
                if (true) {
                    setTimeout(() => {
                        resolve("Payment successful :)");
                    }, 3000);
                }
                else {
                    setTimeout(() => {
                        reject(new Error("Order cancel :("));
                    }, 100);
                }
            });
        }
        const getOrder = () => {
            return new Promise((resolve, reject) => {
                if (true) {
                    setTimeout(() => {
                        resolve("Order comes...");
                    }, 2000);
                }
                else {
                    setTimeout(() => {
                        reject(new Error("Order cancel :("));
                    }, 100);
                }
            });
        }
        const confirmation = () => {
            return new Promise((resolve, reject) => {
                if (true) {
                    setTimeout(() => {
                        resolve("Order confirmed!");
                    }, 6000);
                }
                else {
                    setTimeout(() => {
                        reject(new Error("Order cancel :("));
                    }, 100);
                }
            });
        }
        const startProcess = () => {
            return new Promise((resolve, reject) => {
                if (true) {
                    setTimeout(() => {
                        resolve("Start processing....");
                    }, 6000);
                }
                else {
                    setTimeout(() => {
                        reject(new Error("Order cancel :("));
                    }, 100);
                }
            });
        }
        try {
            const getOrderData = await getOrder();
            console.log("1", getOrderData);

            const getConfirmationData = await confirmation();
            console.log(getConfirmationData);

            const getStartProcessData = await startProcess()
            console.log(getStartProcessData);

            const getHotelData = await hotel();
            console.log(getHotelData);
            return [getOrderData, getConfirmationData, getStartProcessData, getHotelData];
        }
        catch (err) {
            console.log(err);
        }
    }
    const waitingFunc = () => {
        console.log("I'm the one who waiting for orderFood function...");
    }

    let j = await orderFood();
    console.log("Order function return value: ", j);
    j.map((item) => {
        console.log(item);
    });

    await waitingFunc();
}
pageLoad();