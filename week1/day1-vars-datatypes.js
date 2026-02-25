// ==============  Day 1: Basics & Syntax ============

// ================Variables: var, let, const=======

// let cannot access outside block   block scope
// cannot redeclare
// Variables defined with var are hoisted to the top and can be initialized at any time.

const pi = 3.14; // Yeh kabhi nahi badlega
let score = 0; // Yeh badal sakta hai
score = 10; // Success!
let pocketMoney = 90;
{
  let pocketMoney = 100; // Yeh sirf is box { } ke andar hai
  var mobileCredit = 50; // Yeh box se leak ho jayega
}
console.log(pocketMoney); // ERROR! (Exactly, box ke bahar paise nahi milenge)
console.log(mobileCredit); // 50 (Yeh show ho jayega, jo k nahi hona chahiye tha)
console.log(score);
// =========const

// You can create a constant array:
const cars = ["Saab", "Volvo", "BMW"];

// You can change an element:
cars[0] = "Toyota";

// You can add an element:
cars.push("Audi");
console.log(cars);

// 2. =================== •	Data Types: Primitive vs Reference ============

// Number
let length = 16;
let weight = 7.5;

// BigInt
let intx = 1234567890123456789012345n;
let inty = BigInt(1234567890123456789012345);
// Strings
let color = "Yellow";
let lastName = "Johnson";

// Boolean
let boolx = true;
let booly = false;

// Undefined
let undefx;
let undefy;

// Null
let nulx = null;
let nuly = null;

// Symbol
const x = Symbol();
const y = Symbol();

// Object
const person = { firstName: "John", lastName: "Doe" };

// Array Object
const carArray = ["Saab", "Volvo", "BMW"];

// Date Object
const date = new Date();

// permitive data type

let permitX = 10;
let permitY = permitX; // y ko x ki photocopy mil gayi

permitY = 20; // Humne sirf y ko badla

console.log(permitX); // Answer: 10 (x ko koi farq nahi para)
console.log(permitY); // Answer: 20

// refernce data type (array)

let fruits = ["Apple", "Mango"];
let myCousinsFruits = fruits; // Yahan address copy hua hai

myCousinsFruits.push("Banana"); // Cousin ne apne array mein Banana dala

console.log(fruits);
// Answer: ["Apple", "Mango", "Banana"]
// (Hairat! Mere fruits bhi badal gaye kyunke dono ek hi list ko point kar rahe the)

// ===============3. •	Operators: Arithmetic, Comparison, Logical ==============

let myAge = 20;
let hasTicket = true;
let money = 500;

// Logical AND (Dono cheezein honi chahiye)
if (myAge >= 18 && hasTicket) {
  console.log("Aap movie dekh sakte hain!");
}

// Comparison aur Arithmetic
let totalBill = 400 + 50; // 450
if (money > totalBill) {
  console.log("Aapke paas kafi paise hain.");
}

// Strict Equality (===)
console.log(10 === "10"); // False (Kyunke ek number hai ek text)

let intop = 5 + 5;
let stringop = "5" + 5;
let stringint = "Hello" + 5;

console.log(intop + stringop + stringint);

let additionassignmnetx = 10;
additionassignmnetx += 5;
console.log(additionassignmnetx);

// spread operator
let text = "12345";

let min = Math.min(...text);
let max = Math.max(...text);
console.log(min);

let a = 10;
let b = "10";
console.log(a == b);
console.log(a === b);

// =================4 Type Conversion vs. Coercion ==========
/*Converting Strings to Numbers
Converting Numbers to Strings
Converting Dates to Numbers
Converting Numbers to Dates
Converting Booleans to Numbers
Converting Numbers to Booleans*/

// expicit---jo hm krty  js fnction use kr k like:
//  Number() String() .toString()
// implicit---to js khud kr dy jsy 2 string concatenate

// ======== Automatic Type Conversion
// When JavaScript tries to operate on a "wrong" data type, it will try to convert the value to a "right" type.

// The result is not always what you expect:

// 5 + null    // returns 5         because null is converted to 0
// "5" + null  // returns "5null"   because null is converted to "null"
// "5" + 2     // returns "52"      because 2 is converted to "2"
// "5" - 2     // returns 3         because "5" is converted to 5
// "5" * "2"   // returns 10        because "5" and "2" are converted to 5 and 2
//  =====EXplicit
// Converting Dates to Strings
// The global method String() can convert dates to strings.

let stringDateConvrt = String(Date()); // returns "Thu Jul 17 2014 15:38:19 GMT+0200 (W. Europe Daylight Time)"
console.log(Date());
console.log(date.toDateString());
console.log(date.getDate());
console.log(date.getTime());
console.log(Number(date));

console.log(stringDateConvrt);
