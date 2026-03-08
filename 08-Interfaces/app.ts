// Une interface est une structure qui définit un contrat pour les objets, spécifiant les propriétés et les méthodes qu'ils doivent avoir.
interface Person {
  name: string;
  age: number;
  greet(): void;
}

const character: Person = {
  name: "Clem",
  age: 29,
  greet() {
    console.log(
      `Hello, my name is ${this.name} and I am ${this.age} years old.`,
    );
  },
};

function printCharacterInfo(person: Person) {
  console.log(`Name: ${person.name}`);
  console.log(`Age: ${person.age}`);
  person.greet();
}
printCharacterInfo(character);

function createCharacter(): Person {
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

// Le "?" rend la propriété "age" optionnelle, ce qui signifie qu'elle peut être omise lors de la création d'un objet de type "Animal".
interface Animal {
  name: string;
  age?: number;
}

// L'interface "Dog" étend l'interface "Animal", ce qui signifie que les objets de type "Dog" doivent avoir toutes les propriétés de "Animal" ainsi que la propriété supplémentaire "breed".
interface Dog extends Animal {
  breed: string;
}

const dog: Dog = {
  name: "Buddy",
  breed: "Golden Retriever",
};

console.log(dog);

// Le mot-clé "readonly" pour indiquer que les propriétés "x" et "y" sont en lecture seule, ce qui signifie qu'elles ne peuvent pas être modifiées après leur initialisation.
interface Point {
  readonly x: number;
  readonly y: number;
}
