// Abstract es una forma de definir una clase que no se puede instanciar, pero que puede ser extendida por otras clases, esto se usa para crear clases base que no se pueden instanciar directamente, pero que pueden ser extendidas por otras clases

import { Animal, Dog } from "./09-protected"

//En el archivo 09-protected.ts se define la clase Animal como abstracta, por lo que no se puede instanciar directamente
//const animal = new Animal("Rex")
//animal.greeting()

const dog = new Dog("Carlos", "Firulais")
dog.greeting()
dog.woof(2)