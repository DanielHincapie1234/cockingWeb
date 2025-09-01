(()=>{
  // Alias es una forma de crear un tipo de dato que se puede reutilizar.
  type UserID =  string | number | boolean
  let userId: UserID

  function greeting(userId: UserID, size: Sizes){
    if(typeof userId === "string"){
      console.log(`string ${userId.toUpperCase()}`)
    }
  }

  greeting("Anto", "M")


  //Literal Types es una forma de crear un tipo de dato que se puede reutilizar.
  type Sizes = "S" | "M" | "L" | "XL"
  let size: Sizes
  size = "L"
  size = "XL"
  size = "S"
})