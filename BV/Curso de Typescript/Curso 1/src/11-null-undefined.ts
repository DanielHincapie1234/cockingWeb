(() => {
  /*
     let myNumber: number = null
     let myString: string = undefined
  */

  let myNullVar: null = null
  let myUndefinedVar: undefined

  console.log(myNullVar)
  console.log(myUndefinedVar)

  let myNumber: number | null = null // null es un valor que se puede asignar a una variable de tipo number
  myNumber = 123

  let myString: string | undefined = undefined // undefined es un valor que se puede asignar a una variable de tipo string

  myString = "Hello"


  //Version 1
  /* function hi(name: string | null){
    let hello = "Hi"
    if(name){
      hello = `Hello ${name}`
    } else {
      hello += " Nobody"
    }
    console.log(hello)
  } */

  //Version 2
  function hi2(name: string | null){
    let hello = "Hi"
    hello += name?.toUpperCase() || " Nobody"
    console.log(hello)
  }

  hi2("Anto")
  hi2(null)


})()