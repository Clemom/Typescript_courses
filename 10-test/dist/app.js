"use strict";
const users = [
    { name: "Alice", active: true },
    { name: "Bob", active: false },
    { name: "Charlie", active: true }
];
function countActive(users) {
    let count = 0;
    for (let i = 0; i < users.length; i++) {
        if (users[i].active) {
            count++;
        }
    }
    return count;
}
console.log(countActive(users));
const products = [
    { name: "keyboard", price: 50 },
    { name: "mouse", price: 20 },
    { name: "screen", price: 200 }
];
function findProduct(products, name) {
    for (let i = 0; i < products.length; i++) {
        if (products[i].name === name) {
            return products[i];
        }
    }
    return null;
}
console.log(findProduct(products, "screen"));
const cart = [
    { product: "keyboard", price: 50, qty: 2 },
    { product: "mouse", price: 20, qty: 1 }
];
function cartTotal(cart) {
}
//# sourceMappingURL=app.js.map