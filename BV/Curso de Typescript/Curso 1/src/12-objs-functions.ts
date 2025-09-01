(() => {
  //Version 1
  /* const login = (email: string, password: string) => {
    console.log(email, password)
  }

  login("test@test.com", "123456") */


  //Version 2
  const login2 = (data: { email: string; password: number }) => {
    console.log(data.email, data.password)
  }

  login2({
    email: "test@test.com",
    password: 123456
  })

  type Sizes = "S" | "M" | "L" | "XL"
  const products: any[] = []

  const addProduct = (data: {
    title: string,
    createdAt: Date,
    stock: number,
    size?: Sizes
  }) => {
    products.push(data)
  }

  addProduct({
    title: "P1",
    createdAt: new Date(),
    stock: 12
  })
  addProduct({
    title: "P1",
    createdAt: new Date(),
    stock: 12,
    size: "XL"
  })

  console.log(products)

})()