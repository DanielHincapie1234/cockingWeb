// Las tuplas son un tipo de dato que se utiliza para representar un array con un número fijo de elementos.

// Array
const prices:(number | string )[] = [1, 2, 3, 4, 5];

prices.push(6);
prices.push("123");

// Tuple 
let user: [string, number];

//user = []
//user = ["Anto"]
user = ["Anto", 24]
//user = ["Anto", 24, true]