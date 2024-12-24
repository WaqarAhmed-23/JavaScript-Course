// ******** OOPS In JS ********
// What is OOPs?
// --> OOPs Stands for Object Oriented Programming;
// Note: Object-oriented programming (OOP) is a programming paradigm fundamental to many programming languages, such as C, C++, C#, Java etc...

// ******** Classes & Instances/Objects ********
// What is Class?
// Note: Class is a group of similar objects. It is a template from which objects are created. It can have fields, methods, constructors etc;
// Defining a simple class:
class RailwayForm {
    // Class Member/Method or Function;
    submit() {
        console.log("Form submitted successfully!");
    }
    cancel() {
        console.log("Form Canceled :(");s
    }
}
let obj = new RailwayForm();
obj.submit();
// Adding peroperty to the class:
obj.Data = {
    Name: "WaqarAhmed",
    Gender: "Male",
    Country: "India",
    Age: 19
};
console.log("Class object: ", obj);

// class RailwayForm {
// 	submit(data) {
// 		console.log("Form has submitted successfully!");
// 		console.log("Your data: ", data);
// 		return true;
// 	}
// 	cancel(data) {
// 		console.log("Form has canclled successfully!");
// 		console.log("Your data: ", data);
// 		return false;
// 	}
// }
// const readline = require('readline-sync');
// const getUserData = {};
// const getUserName = readline.question("Enter your Name: ");
// const getUserAge = parseInt(readline.question("Enter your Age: "));
// if (getUserName != null && getUserAge != null) {
// 	getUserData.name = getUserName;
// 	getUserData.age = getUserAge;
// }
// let person = new RailwayForm();
// let askForContinue = readline.question("You want to submit the form? (y/n): ");
// if (askForContinue === "y") {
// 	person.submit(getUserData);
// }
// else if (askForContinue === "n") {
// 	person.cancel(getUserData);
// }
// else {
// 	console.log("Please enter a valid prompt!");
// 	do {
// 		askForContinue = readline.question("You want to submit the form? (y/n): ");
// 		if (askForContinue === "y") {
// 			person.submit(getUserData);
// 			break;
// 		}
// 		else if (askForContinue === "n") {
// 			person.cancel(getUserData);
// 			break;
// 		}
// 		else {
// 			console.log("Please enter a valid prompt!");
// 		}
// 	} while (askForContinue != "y" || askForContinue != "n");
// }

