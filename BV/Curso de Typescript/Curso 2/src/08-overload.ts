// Overload es una técnica que se utiliza para crear funciones que pueden tener múltiples parámetros.


//ANTO -> [A,N,T,O] => string => string[]
// [A,N,T,O] => ANTO => string[] => string


function parseStr(input: string | string[]): string | string[] {
  if (Array.isArray(input)) {
    return input.join("");  //string
  } else {
    return input.split(""); //string[]
  }
}

const rtaArray = parseStr("Anto");
if (Array.isArray(rtaArray)) {
  rtaArray.reverse();
}
console.log("rtaArray: ", rtaArray);

const rtaStr = parseStr(["A", "n", "t", "o"]);
if (typeof rtaStr === "string") {
  rtaStr.toLowerCase();
}

console.log("rtaStr: ", rtaStr);







