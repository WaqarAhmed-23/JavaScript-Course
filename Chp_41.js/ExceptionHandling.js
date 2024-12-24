// ******** Exception Handling ********
// Note: try & catch runs synchronously if we want to handle asynchronously this will not work!!!; 
const MainPage = () => {
    console.log("Upper code is working :)");
    const pageLoad = () => {
        try {
            // 1st Method--> This will give error which handles the catch method;
            UndefinedFunction();

            // 2nd Method--> This will not run the Asynchronous functions it can't handle it's error!:
            setTimeout(() => {
                console.log("Data has been launched successfully....");
                UndefinedFunction();
                try {
                    setTimeout(() => {
                        console.log("err");
                    }, 100);
                    // UndefinedFunction();
                    // console.log("hello");
                }
                catch (error) {
                    console.log("Another error detected!");
                }
            }, 2000);
        }
        catch (error) {
            console.log("Error detected!", error);
        }
        console.log("Lower code is also working :)");
    }
    pageLoad();
}
MainPage();
