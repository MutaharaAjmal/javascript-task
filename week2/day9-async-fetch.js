// ===== Asynchronous Js ===========

// Control Flow is the order in which statements are executed in a program.

// By default, JavaScript runs code from top to bottom and left to right.

// Control flow statements let you change that order, based on conditions, loops or keywords.
// Flow sequentially: let x → let y → let z.

let x = 5;
let y = 6;
let z = x + y;

// Jump Statements
// Jump statements let you change the flow abruptly using:

// break - exits a loop or switch
// continue - skips the current loop iteration
// return - exits from a function
// throw - jumps to error handling

// JavaScript Is Single-Threaded
// JavaScript runs on a single thread.

// It can only do one thing at a time.

// Every task has to wait for the previous one to finish.

// This can freeze an application during slow operations (like file requests)
// Asynchronus Flow
// JavaScript Asynchronous Flow refers to how JavaScript handles tasks that take time to complete, like reading files, or waiting for user input, without blocking the execution of other code.

// To prevent blocking, JavaScript can use asynchronous programming.

// This allows certain operations to run in the background, and their results are handled later, when they are ready.
// Flow Concept	Description
// Synchronus	Executes line by line, blocking the next task.
// Asynchonus	Allows other code to run while waiting for tasks to finish.
// Events	Stores callback function waiting to be executed.
// Promises	Tools to handle asynchronous operations cleanly.
// Async/Await	A modern, cleaner way to handle asynchronous code.

// JavaScript Callbacks
// A callback is a function that is passed as an argument to another function, and is intended to be executed at a later point in time, typically when a specific event occurs or an asynchronous operation completes.

// In the example below, myDisplayer is a called a callback function.

// It is passed to myCalculator() as an argument.
function myDisplayer(some) {
  // document.getElementById("demo").innerHTML = some;
}

function myCalculator(num1, num2, myCallback) {
  let sum = num1 + num2;
  myCallback(sum);
}

myCalculator(5, 5, myDisplayer);

//  =============  CallBack ========

// A callback is a function passed as an argument to another function.

// Using a callback, you could call the calculator function (myCalculator) with a callback
// (myCallback), and let the calculator function run the callback after the calculation is finished:

// "I will call back later!"

// A callback is a function passed as an argument to another function

// This technique allows a function to call another function

// A callback function can run after another function has finished

function myDisplayer(some) {
  // document.getElementById("demo").innerHTML = some;
}

function myCalculator(num1, num2) {
  let sum = num1 + num2;
  myDisplayer(sum);
}

myCalculator(5, 5);
function myDisplayer(some) {
  // document.getElementById("demo").innerHTML = some;
}

function myCalculator(num1, num2, myCallback) {
  let sum = num1 + num2;
  // myCallback(sum);
}

myCalculator(5, 5, myDisplayer);

// ========== Asynchronous ===============

// "I will finish later!"

// Functions running in parallel with other functions are called asynchronous

// A good example is JavaScript setTimeout()

// Waiting for a Timeout
// When using the JavaScript function setTimeout(), you can specify a callback function to be executed on time-out:

setTimeout(myFunction, 3000);

function myFunction() {
  // document.getElementById("demo").innerHTML = "I love You !!";
}

// Waiting for Intervals:
// When using the JavaScript function setInterval(), you can specify a callback function to be executed for each interval:

setInterval(myFunction, 1000);

function myFunction() {
  let d = new Date();
  // document.getElementById("demo").innerHTML =
  //   d.getHours() + ":" + d.getMinutes() + ":" + d.getSeconds();
}

// ==============JavaScript Promises==========
// "I Promise a Result!"

// "Producing code" is code that can take some time

// "Consuming code" is code that must wait for the result

// A Promise is an Object that links Producing code and Consuming code

// The Promise Object represents the completion or failure of an asynchronous operation and its results.

// A Promise can have 3 states:

// pending	initial state
// rejected	operation failed
// fulfilled	operation completed

// Create a Promise Object
let myPromise = new Promise(function (myResolve, myReject) {
  let result = true;

  // Code that may take some time goes here

  if (result == true) {
    myResolve("OK");
  } else {
    myReject("Error");
  }
});

// Using then() to display result
myPromise.then(
  (x) => myDisplay(x),
  (x) => myDisplay(x),
);

// ================ async / await ===================

// "async and await make promises easier to write"

// async makes a function return a Promise

// await makes a function wait for a Promise

async function myDisplay() {
  let myPromise = new Promise(function (resolve, reject) {
    resolve("I love You !!");
  });
  // document.getElementById("demo").innerHTML = await myPromise;
}

myDisplay();

async function myDisplay() {
  let myPromise = new Promise(function (resolve) {
    setTimeout(function () {
      resolve("I love You !!");
    }, 3000);
  });
  // document.getElementById("demo").innerHTML = await myPromise;
}

myDisplay();

// ================ fetch api =====

// The Fetch API interface allows web browser to make HTTP requests to web servers.

// 😀 No need for XMLHttpRequest anymore.
//
// getText("fetch_info.txt");

async function getText(file) {
  let myObject = await fetch(file);
  let myText = await myObject.text();
  // document.getElementById("demo").innerHTML = myText;
}
const getCityWeather = async (city) => {
  const apiKey = "YOUR_API_KEY_HERE";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();

    // Day 8: Destructuring
    const { main, weather, name } = data;
    console.log(`${name} ka temperature ${main.temp}°C hai.`);
  } catch (error) {
    console.log("Error:", error.message);
  }
};
// ====post api
fetch("http://localhost:3000/test-api", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer my-secret-token",
    "Custom-Header": "HelloWorld",
  },
  body: JSON.stringify({ message: "Hello API!" }),
})
  .then((response) => response.json())
  .then((data) => console.log("Response:", data))
  .catch((error) => console.error("Error:", error));
