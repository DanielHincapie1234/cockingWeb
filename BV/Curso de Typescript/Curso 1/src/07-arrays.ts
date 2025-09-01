(()=>{
  let prices = [100, 200, 300, 400, 500, "prueba", true]
  prices.push(600)
  prices = [30, 20, 30]

  let products = ["prueba", true]
  products.push(false)

  let mixed: (number | string | boolean)[] = ["prueba"]
  mixed.push(false)
  mixed.push("prueba 2")
  mixed.push(100)

  let numbers = [100, 200, 300, 400, 500]
  numbers.map(item => item * 2)

})