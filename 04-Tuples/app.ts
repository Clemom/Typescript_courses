const person: [string, number, boolean] = ["Clem", 29, true];
console.log(person[0]);
console.log(person[1]);
console.log(person[2]);
console.log(person);

person[0] = "Toto";
person[1] = 33;
person[2] = false;
console.log(person);

// Tuples avec union
const data: [string | number, boolean] = ["Clem", true];

const character: [string, number, boolean] = ["Clem", 29, true];
const [surname, age, isActive] = character;
console.log(surname);
console.log(age);
console.log(isActive);
