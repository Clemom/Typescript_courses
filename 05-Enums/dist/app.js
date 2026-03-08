"use strict";
var Direction;
(function (Direction) {
  Direction[(Direction["Up"] = 1)] = "Up";
  Direction[(Direction["Down"] = 2)] = "Down";
  Direction[(Direction["Left"] = 3)] = "Left";
  Direction[(Direction["Right"] = 4)] = "Right";
})(Direction || (Direction = {}));
const move = Direction.Up;
console.log(move);
console.log(Direction[1]);
var Color;
(function (Color) {
  Color["Red"] = "#ff0000";
  Color["Green"] = "#00ff00";
  Color["Blue"] = "#0000ff";
})(Color || (Color = {}));
const background = Color.Red;
console.log(background);
console.log(Object.keys(Color)[0]);
class Size {
  static getDescription() {
    return `This is a ${this.toString()} size.`;
  }
}
Size.Small = "S";
Size.Medium = "M";
Size.Large = "L";
Size.XLarge = "XL";
console.log(Size.Medium);
console.log(Size.getDescription());
//# sourceMappingURL=app.js.map
