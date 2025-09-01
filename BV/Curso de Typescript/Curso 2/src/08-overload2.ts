// Overload es una técnica que se utiliza para crear funciones que pueden tener múltiples parámetros.


//ANTO -> [A,N,T,O] => string => string[]
// [A,N,T,O] => ANTO => string[] => string

export function parseStr(input:string):string[]; //Estoy realizando una sobrecarga de la función parseStr
export function parseStr(input:string[]):string; //Estoy realizando una sobrecarga de la función parseStr
export function parseStr(input:number):boolean; //Estoy realizando una sobrecarga de la función parseStr


export function parseStr(input: unknown): unknown {
  if (Array.isArray(input)) {
    return input.join("");  //string
  } else if (typeof input === "string") {
    return input.split(""); //string[]
  }else if (typeof input === "number") {
    return true;
  }
}

const rtaArray = parseStr("Anto");
rtaArray.reverse();
console.log("rtaArray: ", rtaArray);

const rtaStr = parseStr(["A", "n", "t", "o"]);
console.log("rtaStr: ", rtaStr);

const rtaBoolean = parseStr(12);
console.log("rtaBoolean: ", rtaBoolean);



