export abstract class Animal {
  constructor(
    protected name: string
  ) {}

  move() {
    console.log("Moving...");
  }

  greeting() {
    return `Hello, I'm ${this.name} `;
  }
}

export class Dog extends Animal {
  constructor(
    name: string,
    public owner: string
  ) {
    super(name);
  }

  woof(times: number): void {
    for (let i = 0; i < times; i++) {
      console.log("Woof!", this.name);
    }
  }
}

const dog = new Dog("Firulais", "Juan");
dog.move();
dog.woof(2);


/* const animal = new Animal("Animal");
animal.move();
console.log(animal.greeting()); */


