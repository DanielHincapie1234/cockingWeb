//* Herencia -> Es un mecanismo que permite que una clase herede los atributos y métodos de otra clase, esto es muy útil para crear clases que sean muy similares a otras, pero que tengan algunas diferencias.

export class Animal {
  constructor(
    public name: string
  ) {}

  move() {
    console.log("Moving...");
  }

  greeting() {
    return `Hello, I'm ${this.name} `;
  }
}

//* extends -> Es una palabra reservada que se usa para indicar que la clase Dog hereda de la clase Animal.
//* super -> Es una palabra reservada que se usa para llamar al constructor de la clase padre.
export class Dog extends Animal {
  constructor(
    name: string, //* name es un parámetro que se pasa al constructor de la clase padre
    public owner: string //* owner es un parámetro que se pasa al constructor de la clase padre
  ) {
    super(name);
  }

  woof(times: number): void {
    for (let i = 0; i < times; i++) {
      console.log("Woof!");
    }
  }
}

const dog = new Dog("Firulais", "Juan");
dog.move();
dog.woof(2);

const animal = new Animal("Animal");
animal.move();
console.log(animal.greeting());


