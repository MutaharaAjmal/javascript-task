// An Array is an object type designed for storing data collections.

// Key characteristics of JavaScript arrays are:

// Elements: An array is a list of values, known as elements.

// Ordered: Array elements are ordered based on their index.

// Zero indexed: The first element is at index 0, the second at index 1, and so on.

// Dynamic size: Arrays can grow or shrink as elements are added or removed.

// Heterogeneous: Arrays can store elements of different data types (numbers, strings, objects and other arrays).
const cars = ["Saab", "Volvo", "BMW"];
const newCars = new Array("Saab", "Volvo", "BMW");
console.log(cars);
console.log(newCars);
console.log(cars[2]);

// Changing an Array Element
// This statement changes the value of the first element in cars:

cars[0] = "Opel";
cars[3] = "newcar";
cars[4] = "Saab";
console.log(cars);
console.log(cars.toString());
// console.log(lastIndexOf(cars));

// Arrays are Objects
// Arrays are a special type of objects. The typeof operator in JavaScript returns "object" for arrays.

// But, JavaScript arrays are best described as arrays.

// Arrays use numbers to access its "elements". In this example, person[0] returns John:
console.log(cars[cars.length - 1]);

// Looping Array Elements
// One way to loop through an array, is using a for loop:

// Example
const fruits = ["Banana", "Orange", "Apple", "Mango"];
let fLen = fruits.length; //4

let text = "";
for (let i = 0; i < fLen; i++) {
  console.log((text += "" + fruits[i] + ""));
  //   text += "" + fruits[i] + "";
}
text += "";

// ==================Basic Array Methods---------------

let size = fruits.length; // Array length
let myList = fruits.toString(); // Array toString()
let fruit = fruits.at(2); // Array at()
let joinFruits = fruits.join(" * "); // Array join()
let popFruit = fruits.pop(); // Array pop()
console.log("all" + fruits);

console.log("pop" + popFruit);

let pushFruit = fruits.push("Kiwi"); // Array push()
// The shift() method removes the first array element and "shifts" all other elements to a lower index.
let shiftFruit = fruits.shift(); // Array shift()
console.log(shiftFruit);

// The unshift() method adds a new element to an array (at the beginning), and "unshifts" older elements:
let unshiftFruit = fruits.unshift("Lemon"); // Array unshift()
console.log(unshiftFruit);

let checkArray = Array.isArray(fruits); // Array isArray()
console.log(checkArray);

// Array delete()
const myGirls = ["Cecilie", "Lone"];
const myBoys = ["Emil", "Tobias", "Linus"];

const myChildren = myGirls.concat(myBoys);
console.log(myChildren);

// Array concat()
fruits.copyWithin(2, 0);

console.log(fruits); //  Array copyWithin()
const myArr = [
  [1, 2],
  [3, 4],
  [5, 6],
];
const newArr = myArr.flat(); // Array flat()
console.log(newArr);

fruits.splice(2, 0, "Lemon", "Kiwi"); // Array slice()
console.log(fruits);

console.log(fruits.slice(1));
// Array splice()
// Array toSpliced()
// ====findIndex()========
const numbers = [4, 9, 16, 25, 29];
let first = numbers.findIndex(myFunction);
console.log(first);

function myFunction(value, index, array) {
  return value > 18;
}
// ==== findLast()===
const temp = [27, 28, 30, 40, 42, 35, 30];
let high = temp.findLast((x) => x > 40);
console.log(high);

let highIndex = temp.findLastIndex((x) => x > 40);
console.log(highIndex);

// ============ sorting an array ============
// By combining sort() and reverse(), you can sort an array in descending order:
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
console.log(fruits.sort());
console.log(fruits.reverse());

const reversed = fruits.toReversed();
console.log(reversed);
// ===============Array Iteration Methods===============
// Array iteration methods operate on every array item.

// *****************Array forEach************
const testnumbers = [45, 4, 9, 16, 25];

testnumbers.forEach(myFunction);

function myFunction(value, index, array) {
  let txt = "";
  console.log((txt += value + ""));

  txt += value + "<br>";
}
// Array map()
// The map() method creates a new array by performing a function on each array element.

// The map() method does not execute the function for array elements without values.
const numbers1 = [45, 4, 9, 16, 25];
const numbers2 = numbers1.map(myFunction);
console.log(numbers2);

function myFunction(value, index, array) {
  return value * 2;
}
// Array flatMap()
// Array filter()
let marks = [45, 80, 30, 95, 20];

// Filter method har number ko check karega ke kya wo 40 se bara hai
let passingMarks = marks.filter((mark) => {
  return mark > 40;
});

console.log("Passing Marks are: ", passingMarks);
// Array reduce()
// The reduce() method runs a function on each array element to produce a single value.

// The reduce() method works from left-to-right in the array. See also reduceRight().
let sum = numbers.reduce(myFunction);
console.log(sum);

function myFunction(total, value, index, array) {
  return total + value;
}
// Array reduceRight()
// Array every()
// The every() method checks if all array values pass a test.

// This example checks if all array values are larger than 18:

// Example
// const numbers = [45, 4, 9, 16, 25];
let allOver18 = numbers.every(myFunction);

function myFunction(value, index, array) {
  return value > 18;
}
// Array some()
let someOver18 = numbers.some(myFunction);

function myFunction(value, index, array) {
  return value > 18;
}
// Array from()
// Array keys()
// The Array.keys() method returns an Array Iterator object with the keys of an array.

// Example
// Create an Array Iterator object, containing the keys of the array:

const keys = fruits.keys();
// console.log("keys sre: " + keys);

for (let x of keys) {
  console.log((text += x + " "));

  // text += x + "<br>";
}
// Array entries()
// Array with()
// Array Spread (...)
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const arr3 = [...arr1, ...arr2];
console.log(arr3);

// Array Rest (...)
let a, rest;
const resarr1 = [1, 2, 3, 4, 5, 6, 7, 8];

[a, ...rest] = resarr1;
console.log(a);
