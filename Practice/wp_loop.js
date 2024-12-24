/* Note: There are two class names that are keep on changing, so if this code throws any error then 
just inspect the textbox of whatsapp and change the class name accoring to that in 5th line of code.
and same for send button in 9th line.*/

var message = prompt("Enter your message","");
var counter = parseInt(prompt("How many Times ?",100));
window.InputEvent = window.Event || window.InputEvent;
var event = new InputEvent("input", { bubbles: true });
var textbox = document.getElementsByClassName("_13NKt copyable-text selectable-text")[1];
for (let index = 0; index < counter; index++) {
  textbox.innerHTML = message;
  textbox.dispatchEvent(event);
  document.getElementsByClassName("_4sWnG")[0].click();
}