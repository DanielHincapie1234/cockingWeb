// static sirve para crear propiedades y metodos que no dependen de una instancia de la clase, esto es util si no queremos que se creen instancias de la clase
class MyMath {
  static readonly PI = 3.14 // readonly es para que no se pueda modificar el valor de la propiedad

  static max(...numbers: number[]){
    return numbers.reduce((max, item) => max > item ? max : item)
  }
}

console.log("MyMath", MyMath.PI)
console.log("MyMath", MyMath.max(4,2,3,4,5,6,7,8,9,-10))

const numeros = [1,-6,-72,8,9,10]
console.log("MyMath", MyMath.max(...numeros))
//MyMath.PI = 10;