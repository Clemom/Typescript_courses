const numberTab: number[] = [1, 2, 3, 4, 5, 6];

function calcSomme(numbers: number[]): number {
  let somme = 0;
  for (const num of numbers) {
    somme += num;
  }
  return somme;
}

console.log(calcSomme(numberTab));
