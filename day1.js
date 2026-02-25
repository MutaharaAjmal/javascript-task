// let, const	,Arrow Functions,Template Literals	,Destructuring
// Spread / Rest,map, filter, reduce, find, some, every
const fruits = ["apple", "banana", "cherry"];

// Practice: Destructure first and second fruits
const [first, second] = fruits;

console.log("First fruit:", first); // apple
console.log("Second fruit:", second); // banana

function printProfile({ name, age }) {
  console.log(`${name} is ${age} years old.`);
}

printProfile({ name: "Ali", age: 30 });

const add = (a, b) => console.log(a + b);
add(3, 7);

const destructArray = (name, age) =>
  console.log(`${name} is ${age} years old.`);

destructArray("DuaaAjmal", 25);

const user = {
  name: "Mutahara",
  age: 25,
  location: "Pakistan",
};

// Destructure name and location
const { name, location } = user;

console.log(`${name} lives in ${location}`); // Mutahara lives in Pakistan

const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];

console.log(arr2); // [1, 2, 3, 4, 5]
// 🟩 1. Clone an Array using Spread

const numbers = [1, 2, 3];
// Create a copy using spread operator
const cloned = [...numbers];
console.log(cloned); // [1, 2, 3]

const number = [1, 2, 3, 4];
const doubled = number.map((num) => num * 2);
console.log(doubled); // [2, 4, 6, 8]

const even = number.filter((num) => num % 2 === 0);
console.log(even); // [2, 4]

const names = ["Ali", "Ahmed", "Sara", "Fatima"];

// 1. Return names with length > 4
const longNames = names.filter((name) => name.length > 4);
console.log(longNames); // ['Ahmed', 'Fatima']

// 2. Return all names in uppercase
const upperNames = names.map((name) => name.toUpperCase());
console.log(upperNames); // ['ALI', 'AHMED', 'SARA', 'FATIMA']

// Function that takes an array of user objects
// and returns names of users over 18 using destructuring + filter

const users = [
  { name: "Ali", age: 17 },
  { name: "Sara", age: 21 },
  { name: "Duaa", age: 25 },
];

function getAdultNames(users) {
  return users
    .filter(({ age }) => age > 18) // Destructure `age` inside filter
    .map(({ name }) => name); // Destructure `name` inside map
}

console.log(getAdultNames(users)); // Output: ["Sara", "Duaa"]
//Get emails of users who are verified
const userTask = [
  { name: "Ali", email: "ali@example.com", verified: false },
  { name: "Sara", email: "sara@example.com", verified: true },
  { name: "Duaa", email: "duaa@example.com", verified: true },
];
// .filter() → keeps only users where verified === true.

// .map() → extracts the email of each filtered user.
const getVerifiedUser = userTask
  .filter(({ verified }) => verified)
  .map(({ email }) => email); // Destructure `verified` inside filter
console.log(getVerifiedUser);
// Output: ["sara@example.com", "duaa@example.com"]
// ***reduce function

const employees = [
  { name: "Ahmed", salary: 25000 },
  { name: "Zara", salary: 30000 },
  { name: "Bilal", salary: 28000 },
];

const totalSalary = employees.reduce((total, { salary }) => total + salary, 0);

console.log(totalSalary); // 83000

const products = [
  { name: "Keyboard", inStock: true },
  { name: "Mouse", inStock: false },
  { name: "Monitor", inStock: true },
];

const outOfStockProduct = products.find(({ inStock }) => inStock === false);

console.log(outOfStockProduct);
// Output: { name: "Mouse", inStock: false }
const marks = [72, 85, 66, 49, 91];

const hasFailingMarks = marks.some((mark) => mark < 50);

console.log(hasFailingMarks); // true

const hasFailingMarksFilter = marks.filter((mark) => mark < 50);

console.log(hasFailingMarksFilter); // true

const students = [
  { name: "Ali", marks: 55, class: 10 },
  { name: "Zara", marks: 66, class: 10 },
  { name: "Hina", marks: 78, class: 9 },
  { name: "Daniyal", marks: 90, class: 10 },
];

const result = students
  .filter(({ class: cls, marks }) => cls === 10 && marks > 60)
  .map(({ name }) => name);

console.log(result); // ["Zara", "Daniyal"]
let num = 4;
if (num % 2 === 0) {
  console.log("The number is even.");
} else {
  console.log("The number is odd.");
}
function addSum(a, b) {
  // let a = 5;
  // let b = 2;
  let c = a + b;
  console.log(c);
  return c;
}
addSum(10, 6);

for (let i = 1; i <= 10; i++) {
  console.log(i);
}
let now = new Date();
console.log(now.toLocaleString());

{
  let pocketMoney = 100; // Yeh sirf is box { } ke andar hai
  var mobileCredit = 50; // Yeh box se leak ho jayega
}

console.log(mobileCredit); // 50 (Yeh show ho jayega, jo k nahi hona chahiye tha)
// console.log(pocketMoney); // ERROR! (Exactly, box ke bahar paise nahi milenge)
