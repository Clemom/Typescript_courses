function calcDistances(points: [number, number][]): number[] {
  const distances: number[] = [];

  for (const point of points) {
    const distance = Math.sqrt(point[0] ** 2 + point[1] ** 2);
    distances.push(distance);
  }

  return distances;
}

const pointArray: [number, number][] = [
  [1, 2],
  [-3, 4],
  [0, 0],
  [5, -1],
];

const distArray = calcDistances(pointArray);

console.log("Distances:", distArray);
