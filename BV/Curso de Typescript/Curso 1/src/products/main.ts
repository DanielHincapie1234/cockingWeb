import { addProduct, calcStock, products } from "./product.services"

addProduct({
  title: "P1",
  createdAt: new Date(),
  stock: 25
})

addProduct({
  title: "P2",
  createdAt: new Date(),
  stock: 15,
  size: "M"
})

console.log(products)
console.log("Total stock:", calcStock())