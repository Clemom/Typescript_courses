"use strict";
const person = {
  name: "Clem",
  age: 29,
  country: "France",
  isActive: true,
};
console.log(person.name);
console.log(person.age);
console.log(person.country);
console.log(person.isActive);
person.country = "Suisse";
console.log(person.country);
const characterObj = {
  name: "Toto",
  age: 33,
  country: "France",
  isActive: true,
};
console.log(characterObj);
const calculator = {
  add: function (a, b) {
    return a + b;
  },
  subtract: function (a, b) {
    return a - b;
  },
  multiply: function (a, b) {
    return a * b;
  },
  divide: function (a, b) {
    if (b === 0) {
      throw new Error("Division by zero is not allowed.");
    }
    return a / b;
  },
};
console.log(calculator.add(5, 3));
console.log(calculator.subtract(5, 3));
console.log(calculator.multiply(5, 3));
console.log(calculator.divide(5, 3));
for (const key in characterObj) {
  console.log(key);
}
//# sourceMappingURL=app.js.map
