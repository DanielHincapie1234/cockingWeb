(()=>{

  type Sizes = "S" | "M" | "L" | "XL"

  type Product = {
    title: string,
    createdAt: Date,
    stock: number,
    size?: Sizes,
  }

  const product: Product[] = []

  const addProduct = (data: Product) => {
    product.push(data)
  }

  addProduct({
    title: "P1",
    createdAt: new Date(),
    stock: 12
  })

  product.push({
    title: "P2",
    createdAt: new Date(),
    stock: 12,
    size: "M"
  })

  console.log(product)
})