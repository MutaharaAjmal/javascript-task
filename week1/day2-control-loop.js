// ===========1. Conditional Statements (if/else/switch) =================
// When to use Conditionals
// Use if to specify a code block to be executed, if a specified condition is true
// Use else to specify a code block to be executed, if the same condition is false
// Use else if to specify a new condition to test, if the first condition is false
// Use switch to specify many alternative code blocks to be executed
// Use (? :) (ternary) as a shorthand for if...else
let score = 75;

if (score >= 90) {
  console.log("Grade: A+");
} else if (score >= 70) {
  console.log("Grade: B");
} else {
  console.log("Fail");
}

let op = "+";
switch (op) {
  case "+":
    console.log("Addition");
    break;
  case "-":
    console.log("Subtraction");
    break;
  default:
    console.log("Invalid Operator");
}
let age;
let text = age < 18 ? "Minor" : "Adult";
let isMember = true;
let discount = isMember ? 0.2 : 0;
console.log(discount);

let x = 6;
let y = -3;
let z = x > 0 || y > 0;
//  ================= 2. JavaScript Loops====================

const cars = ["BMW", "Volvo", "Saab", "Ford", "Fiat", "Audi"];

let carText = "";
for (let i = 0; i < cars.length; i++) {
  carText += cars[i] + " ";
}

console.log(carText);
for (let i = 1; i <= 5; i++) {
  console.log("Count is: " + i);
}
let fuel = 5;
while (fuel > 0) {
  console.log("remianing fuel is: " + fuel);
  fuel--; // Fuel kam ho raha hai
}
// let i = 0;
// let whileText = 0;
// do {
//   whileText += "The number is " + i;
//   console.log(whileText);

//   i++;
// } while (i < 10);
const whilecars = ["BMW", "Volvo", "Saab", "Ford"];

let whilei = 0;
let whiletext = "";
while (whilecars[whilei]) {
  whiletext += whilecars[whilei] + "<br>";
  whilei++;
}
console.log(whiletext);

// 3. ============== Break & Continue =================

// The Break Statement
// The break statement "jumps out" of loops and switches.
// The break statement terminates the execution of a loop or a switch statement.
// break and continue are the only JavaScript statements that can "jump out of" a code block.

// A code block is a block of code between { and }.

// Without a label reference, break can only jump out of a loop or a switch.

// With a label reference, break can jump out of any code block:
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue; // 3 ko skip kar do
  if (i === 5) break; // 5 par loop hi khatam kar do
  console.log(i);
}
// Output: 1, 2, 4
