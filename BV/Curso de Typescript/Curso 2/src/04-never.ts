// never es un tipo de dato que se utiliza para representar un valor que nunca se va a terminar.

const withoutEnd = () => {
  while (true) {
    console.log("Nunca parar de aprender 📒");
  }
}


const fail = (message: string) => {
  throw new Error(message);
}

/* fail("Error"); */

const example = (input: unknown) => {
  if (typeof input === "string") {
    return "is a string";
  }
  else if (Array.isArray(input)) {
    return "is an array";
  }
  return fail("Not supported");
}

console.log(example("Hola"));
console.log(example([123]));
console.log(example(true));  // se detiene en el fail
console.log(example("Despues del fail"));

