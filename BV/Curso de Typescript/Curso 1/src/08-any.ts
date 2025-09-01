(()=>{
  // No es recomendado usar any. Sin embargo, puede ser útil cuando estamos migrando código JS a TS.
  let myDinamicVar: any;
  myDinamicVar = "Hello World"
  myDinamicVar = 100
  myDinamicVar = true
  myDinamicVar = {}
  myDinamicVar = []

  myDinamicVar = "hola"
  // se puede usar as para convertir a un tipo de dato
  const rta = (myDinamicVar as string).toUpperCase()
  console.log("rta:", rta)

  // se puede usar <number> para convertir a un tipo de dato number
  myDinamicVar = 123
  const rta2 = (<number>myDinamicVar).toFixed(0)
  console.log("rta2:", rta2)

})