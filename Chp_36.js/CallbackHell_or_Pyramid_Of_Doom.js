// ******** Callback Hell/Pyramid Of Doom ********

setTimeout(() => {
    console.log("One Second");
    setTimeout(() => {
        console.log("Two Seconds");
        setTimeout(() => {
            console.log("Three Seconds");
            setTimeout(() => {
                console.log("Four Seconds");
                setTimeout(() => {
                    console.log("Five Seconds");
                    setTimeout(() => {
                        console.log("Seven Seconds");
                        setTimeout(() => {
                            console.log("Nine Seconds");
                            setTimeout(() => {
                                console.log("Twelve Seconds");
                            }, 1000);
                        }, 1000);
                    }, 1000);
                }, 1000);
            }, 1000);
        }, 1000);
    }, 1000);
}, 1000);