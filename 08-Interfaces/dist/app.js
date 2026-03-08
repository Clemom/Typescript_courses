"use strict";
const character = {
  name: "Clem",
  age: 29,
  greet() {
    console.log(
      `Hello, my name is ${this.name} and I am ${this.age} years old.`,
    );
  },
};
function printCharacterInfo(person) {
  console.log(`Name: ${person.name}`);
  console.log(`Age: ${person.age}`);
  person.greet();
}
printCharacterInfo(character);
function createCharacter() {
  return {
    name: "Toto",
    age: 33,
    greet() {
      console.log(
        `Hello, my name is ${this.name} and I am ${this.age} years old.`,
      );
    },
  };
}
const dog = {
  name: "Buddy",
  breed: "Golden Retriever",
};
console.log(dog);
//# sourceMappingURL=app.js.map
