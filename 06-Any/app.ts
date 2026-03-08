// Le type Any n'est pas recommandé, il est préférable d'utiliser des types plus spécifiques pour assurer la sécurité de type offerte par TypeScript.

const data: any = "Hello";

data = 123;

data = true;

console.log(data);

const mixedArray: any[] = [1, "two", true, { name: "Clem" }];

console.log(mixedArray);

const anyObject: any = { name: "Clem", age: 29 };

console.log(anyObject);

anyObject = "Now I am a string";

console.log(anyObject);
