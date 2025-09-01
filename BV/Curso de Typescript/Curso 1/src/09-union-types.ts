(()=>{
  // Union Types es una forma de indicar que un valor puede ser de un tipo o de otro.
  let userId: string | number;
  userId = "10"
  userId = "n10"

  function greeting(myText: string | number){
    if(typeof myText === "string"){
      console.log(`string ${myText.toUpperCase()}`)
    } else {
      console.log(`number ${myText.toFixed(0)}`)
    }
  }

  greeting("Anto")
  greeting(123.23423)

})()