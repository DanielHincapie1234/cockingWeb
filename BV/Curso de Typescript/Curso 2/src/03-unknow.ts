// unknown es un tipo de dato que se utiliza para representar un valor que no se conoce.

// Any
let any: any;

any = "Hola";
any = 123;
any = true;

// unknown
let unknownVar: unknown;

unknownVar = "Hola";
unknownVar = 123;
unknownVar = true;

if (typeof unknownVar === "string") {
  unknownVar.toUpperCase();
}

const parse = (str: string): unknown => {
  return JSON.parse(str);
}

if (typeof unknownVar === 'boolean') {
  let isNew: boolean = unknownVar;
}


