(() => {
  let productName = "My amazing product"
  productName = "My amazing product changed"
  console.log("productName:", productName)

  let productDescription: string = "This is a product description"
  console.log("productDescription:", productDescription)

  let productDescriptionLength = productDescription.length
  console.log("productDescriptionLength:", productDescriptionLength)

  let productPrice = 100
  let isNew = true

  const summary = `
     title: ${productName}
     description: ${productDescription}
     price: ${productPrice}
     isNew: ${isNew}
  `
  console.log("summary:", summary)

})()