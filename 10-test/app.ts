type User = {
  name: string
  active: boolean
}

const users: User[] = [
  { name: "Alice", active: true },
  { name: "Bob", active: false },
  { name: "Charlie", active: true }
]

function countActive(users: User[]): number {
  let count: number = 0;
  for(let i = 0; i < users.length; i++){
    if(users[i].active){
      count++;
    }
  }
  return count;
}

console.log(countActive(users));


type Product = {
  name: string
  price: number
}

const products: Product[] = [
  { name: "keyboard", price: 50 },
  { name: "mouse", price: 20 },
  { name: "screen", price: 200 }
]

function findProduct(products: Product[], name: string): Product | null {
  for (let i = 0; i < products.length; i++){
    if(products[i].name === name){
      return products[i];
    }
  }
  return null;
}

console.log(findProduct(products, "screen"));

type CartItem = {
  product: string
  price: number
  qty: number
}

const cart: CartItem[] = [
  { product: "keyboard", price: 50, qty: 2 },
  { product: "mouse", price: 20, qty: 1 }
]

function cartTotal(cart: CartItem[]): number {

}