// ==================== ES6 =========================

//    =========== Template Literals ===============

// template Strings use back-ticks (``) rather than the quotes ("") to define a string:

let text = `Hello World!`;
let price = 10;
let VAT = 0.25;

let total = `Total: ${(price * (1 + VAT)).toFixed(2)}`;
console.log(total);

const name = "Alice";
const message = `Hello, ${name}!`;
console.log(message); // Output: Hello, Alice!

// Multi-line Strings:
//  Unlike traditional strings that require the escape character \n for new lines, template literals preserve all line breaks and whitespace within the backticks exactly as you write them.
// javascript
const poem = `Roses are red,
Violets are blue,
JavaScript is awesome,
And so are you!`;
console.log(poem);

const items = ["apple", "banana", "orange"];
const list = `You have ${items.length} items:
${items.map((item) => `- ${item}`).join("\n")}`;
console.log(list);

// =================== Destructuring in React ========================
// Destructuring is a JavaScript feature that allows you to extract values from objects or arrays into distinct variables. In React, it's commonly used with props, hooks, and state management.

// Note: Destructuring makes React code cleaner and more readable by reducing repetitive object and array access.

const person = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
};

// Destructuring
let { firstName, lastName, age, country = "Norway" } = person;

function dateInfo(dat) {
  const d = dat.getDate();
  const m = dat.getMonth() + 1;
  const y = dat.getFullYear();

  return [d, m, y];
}

const [date, month, year] = dateInfo(new Date());
// ========== Prop Destructing =========

// When a component receives props, you can use destructuring to extract the values you need.

// Check out the difference between using and not using destructuring:

// //Using destructuring:
function Greeting({ name, age }) {
  return (
    <h1>
      Hello, {name}! You are {age} years old.
    </h1>
  );
}

// Skipping Array Values
// We can skip array values using two or more commas:

// Create an Array
const fruits = ["Bananas", "Oranges", "Apples", "Mangos"];

// Destructuring
let [fruit1, , , fruit2] = fruits;

// Array Position Values
// We can pick up values from specific index locations of an array:

// Destructuring
let { [0]: fruit4, [1]: fruit5 } = fruits;

// The Rest Property
// You can end a destructuring syntax with a rest property.

// This syntax will store all remaining values into a new array:

// Create an Array
const numbers = [10, 20, 30, 40, 50, 60, 70];

// Destructuring
const [a, b, ...rest] = numbers;

// Swapping JavaScript Variables
// You can swap the values of two variables using a destructuring assignment:

let firstname = "John";
let lastname = "Doe";

// Destructuring
[firstname, lastname] = [lastname, firstname];

// ---------------- Spread / Rest operators --------------------

// Spread -- The JavaScript spread operator (...) allows us to quickly copy all or part
//          of an existing array or object into another array or object.
// Purpose: Unpacks or "spreads" elements from an iterable (like an array, string, or object) into individual elements.
const arr1 = [1, 2];
const arr2 = [3, 4];
const merged = [...arr1, ...arr2]; // [1, 2, 3, 4]

// The Rest Operator (...)
// Purpose: Collects multiple individual elements and "condenses" them into a single array. It is used in function parameters or destructuring

const [first, second, ...others] = [10, 20, 30, 40, 50];
console.log(others); // [30, 40, 50]
//  ============== Modules ================

// JavaScript modules allow you to break up your code into separate files.
// This makes it easier to maintain the code-base.
// ES Modules rely on the import and export statements.
// Modules are code blocks that can export and/or import functions and values.

// Export an "add" function
export function add(a, b) {
  return a + b;
}
// Import an "add" function
import { add } from "./math.js";
let result = add(2, 3);

// ========= Module Files ========
// A JavaScript module is usually a file, but it can also be an HTML script.

// A module file is a .js file using import / export.

// A module script is an HTML script using import / export.

// An HTML script using type="module" is treated as a module:

// Module File "math.js:
// Export an "add" function
export function add(a, b) {
  return a + b;
}
// Module Script:
<script type="module">
  // Import the add function import {add} from './math.js'; let result = add(2,
  3);
</script>;
// the Export Keyword
// A module uses the export keyword to share values with other files.

// A module can have many named exports.

// A module can (optionally) have one default export.
