// =================== 1. JavaScript Function ==================

// Reusable Code Blocks
// Functions are reusable code blocks designed to perform a particular task.

// Functions are executed when they are called or invoked.

// Functions are fundamental in all programming.
function sayHello() {
  console.log("hello world");

  return "Hello World";
}

let message = sayHello();
function add(a, b) {
  let c;
  c = a + b;
  console.log(c);

  return a + b;
}

let sum1 = add(5, 5);
let sum2 = add(50, 50);

// Calling a Function
// A JavaScript function only runs when it is called (also called invoked).

// To invoke a function, write the name followed by parentheses like name().

// The code inside the function will execute when "something" invokes the function.
function toCelsius(fahrenheit) {
  return (5 / 9) * (fahrenheit - 32);
}

let value = toCelsius(77);

console.log("celsius value is " + value);

function subtract(a, b) {
  return a - b;
}

let x1 = subtract(10, 5);
let x2 = subtract(5, 10);

// Function parameters are the names listed in the function definition.

// Function arguments are the real values passed to (and received by) the function.

// In the example above:

// a and b are parameters
// 4 and 5 are arguments
// The argument 4 is assigned to the parameter a.

// The argument 5 is assigned to the parameter b.

// ==================== 3. Returning Values from Functions====================
// A function can return a value back to the code that called it.

// The return statement is used to send a value out of a function.
function multiply(a, b) {
  console.log("it will result sum of a and b :" + a * b);

  return a * b;
}

let result = multiply(4, 5);

// Function expressions offer high flexibility and are widely used in JavaScript for various purposes, and you will see a lot more of function expressions in the following chapters:

// Callbacks:
// Passing functions as arguments to other functions, such as event listeners or asynchronous operations.

// Closures:
// Function expressions help create closures, which allow functions to remember and access variables from their containing scope.

// Arrow Functions:
// The concise arrow function syntax (=>) is a modern way of writing function expressions.

// Immediately Invoked Function Expressions (IIFEs):
// Functions that run as soon as they are defined, often used to create private scopes and avoid global variable conflicts.

// ==============Arrow function ================

// This will not work
// let myFunction = (x, y) => { x * y } ;

// This will not work
// let myFunct = (x, y) => return x * y ;

// Only this will work
let myFunc = (x, y) => {
  return x * y;
};

// ====Self-Invoking Functions
// An IIFE is short for an Immediately Invoked Function Expression.

// An IIFE is a function that invokes itself when defined.
