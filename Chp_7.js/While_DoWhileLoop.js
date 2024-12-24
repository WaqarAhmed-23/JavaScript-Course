// ******** While loop & do-whle loop in JS ********
// While loop;
var a = 10;
while (a < 11) {
  console.log("The value of a before the operator is:", a);
  // a++;
  ++a;
  console.log("The value of a after the operator is:", a);
}
b = 3;
c = a + b;
console.log(c);

//Do while loop:
let n = prompt("Enter the vlue of n: ");
n = Number.parseInt(n);
let i = 0;
// Warning!: This is infinite loop 💀;
do {
  console.log(i);
  i++;
} while (true);
