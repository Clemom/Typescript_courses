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

// person.job = "Developer";
// person['job'] = "Developer";
// console.log(person);

interface Character {
  name: string;
  age: number;
  country: string;
  isActive: boolean;
}

const characterObj: Character = {
  name: "Toto",
  age: 33,
  country: "France",
  isActive: true,
};

console.log(characterObj);

const calculator = {
  add: function (a: number, b: number): number {
    return a + b;
  },
  subtract: function (a: number, b: number): number {
    return a - b;
  },
  multiply: function (a: number, b: number): number {
    return a * b;
  },
  divide: function (a: number, b: number): number {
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
