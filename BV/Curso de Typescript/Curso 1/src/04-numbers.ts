(()=>{
  let productPrice = 100
  console.log("productPrice:",  productPrice)

  let customerAge: number = 24
  customerAge = customerAge + 1
  console.log("customerAge:", customerAge)

  let productStock: number = 4;
  console.log("productStock:", productStock)

  if(productStock > 10){
    console.log("productStock is greater than 10")
  }

  let discount = parseInt("100")
  if (discount < 200){
    console.log("apply")
  } else {
    console.log("not apply")
  }

  let hex = 0xfff
  console.log("hex:", hex)

  let bin = 0b1010  // 10
  console.log("bin:", bin)

  const myNumber = 3
})()