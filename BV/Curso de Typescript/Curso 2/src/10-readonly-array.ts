//readonlyArray es una interfaz que se utiliza para crear un array que no se puede modificar

const numbers: ReadonlyArray<number> = [1, 2, 3];
/* numbers.push(0);
numbers.pop();
numbers.unshift(4); */

numbers.filter(() => {})
numbers.reduce(() => 0)
numbers.map(() => 0)