// <!-- ============ JavaScript Objects ============= -->
//  An Object is a variable that can hold many variables.

// Objects are collections of key-value pairs, where each key (known as property names) has a value.

// Objects can describe anything like houses, cars, people, animals, or any other subjects.
const car = { type: "Fiat", model: "500", color: "white" };
console.log(car);
console.log(car.color);
const person = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue",
};
person.name = function () {
  return (this.firstName + " " + this.lastName).toUpperCase();
};
console.log(person.name());

const people = [
  {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "blue",
  },
  {
    firstName: "Ali",
    lastName: "Ahmed",
    age: 25,
    eyeColor: "brown",
  },
];

// Naya person add karne ke liye (Day 4 wala push method):
people.push({
  firstName: "Sara",
  lastName: "Khan",
  age: 22,
  eyeColor: "black",
  myCars: {
    car1: "Ford",
    car2: "BMW",
    car3: "Fiat",
  },
});
console.log(people[0]);

console.log(people[1]); // Output: Ali
console.log(people[2]);

//  Methods & this Keyword
// Jab kisi object ke andar hum ek function banate hain, toh usay Method kehte hain
//  .this keyword us current object ko refer karta hai jiske andar wo function chal raha hai.
const user = {
  username: "Ali123",
  greet: function () {
    console.log(`Hello, my name is ${this.username}`); // 'this' means 'this user object'
  },
};
user.greet(); // Output: Hello, my name is Ali123
