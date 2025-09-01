/* function getValue(value: unknown){
  return value
}
function getValue(value: string | number){
  return value
} */

// Los Generics son una forma de crear funciones que pueden recibir diferentes tipos de datos
function getValue<miTipo>(value: miTipo){
  return value
}

getValue<number>(12).toFixed();
getValue<string>("12").charAt(1)
getValue<number[]>([2,5,1,3]).toLocaleString()
