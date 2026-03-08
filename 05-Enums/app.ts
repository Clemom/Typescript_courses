enum Direction {
  Up = 1,
  Down = 2,
  Left = 3,
  Right = 4,
}

const move: Direction = Direction.Up;
console.log(move);
console.log(Direction[1]);

enum Color {
  Red = "#ff0000",
  Green = "#00ff00",
  Blue = "#0000ff",
}

const background: Color = Color.Red;
console.log(background);
console.log(Object.keys(Color)[0]);

class Size {
  static Small = "S";
  static Medium = "M";
  static Large = "L";
  static XLarge = "XL";

  static getDescription() {
    return `This is a ${this.toString()} size.`;
  }
}

console.log(Size.Medium);
console.log(Size.getDescription());
