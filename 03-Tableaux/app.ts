const numbers: number[] = [];
const values: Array<number> = [];

const names: string[] = [];
const prenoms: Array<string> = [];

const num: number[] = [1, 2, 3, 4, 5];

const fruits: string[] = ["grape", "strawberry", "apple"];

const nbr: Array<number> = new Array<number>(10);
const tab: number[] = [1, 2, 3, 4, 5, 6];

tab.push(7);
console.log(tab[3]);
console.log(tab[4]);

tab[2] = 630;
console.log(tab[2]);
console.log(tab);

for (const num of tab) {
  console.log(num);
}

const mixed: (string | number)[] = ["Clem", 1, "Toto", 2];

// Rappel des tableaux en JavaScript
// Modification de tableaux
console.log(fruits.push("banana")); // ajoute à la fin -> retourne nouvelle longueur
console.log(fruits);

console.log(fruits.pop()); // supprime dernier -> retourne élément supprimé
console.log(fruits);

console.log(fruits.shift()); // supprime premier -> retourne élément supprimé
console.log(fruits);

console.log(fruits.unshift("kiwi")); // ajoute au début -> retourne longueur
console.log(fruits);

console.log(fruits.splice(1, 1)); // supprime à partir de l'index 1 -> retourne supprimé
console.log(fruits);

console.log(fruits.splice(1, 0, "mango")); // ajoute à partir de l'index 1 -> retourne []
console.log(fruits);

console.log(fruits.sort()); // trie
console.log(fruits);

console.log(fruits.reverse()); // inverse
console.log(fruits);

console.log(fruits.fill("orange", 0, 1)); // remplace index 0
console.log(fruits);

// Lecture / Recherche
console.log(fruits.includes("apple")); // true/false

console.log(fruits.indexOf("apple")); // index ou -1

console.log(fruits.lastIndexOf("apple")); // dernier index

console.log(fruits.find((f) => f === "apple")); // élément trouvé

console.log(fruits.findIndex((f) => f === "apple")); // index trouvé

console.log(fruits.some((f) => f.length > 5)); // au moins un ?

console.log(fruits.every((f) => f.length > 3)); // tous ?

// Transformation
console.log(fruits.map((f) => f.toUpperCase())); // nouveau tableau transformé

console.log(fruits.filter((f) => f.length > 5)); // filtre

console.log(fruits.reduce((acc, f) => acc + f.length, 0)); // somme longueurs

console.log(fruits.slice(0, 2)); // copie partielle

console.log(fruits.concat(["pear", "melon"])); // fusion

console.log([["a"], ["b"]].flat()); // aplati

console.log(fruits.flatMap((f) => f.split(""))); // map + flat

// Parcours
fruits.forEach((f) => console.log(f)); // affiche chaque élément

console.log([...fruits.entries()]); // index + valeur

console.log([...fruits.keys()]); // index

console.log([...fruits.values()]); // valeurs

// Infos
console.log(fruits.length); // taille

console.log(Array.isArray(fruits)); // true

// Jamais trier le tableau déjà existant, mais créer un nouveau tableau trié
const sortedFruits = [...fruits].sort();
console.log("Tableau trié:", sortedFruits);
console.log("Tableau original:", fruits);
