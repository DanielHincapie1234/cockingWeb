export const createProduct = (
  id: string | number,
  isNew?: boolean,
  stock?: number, // ? = opcional, siempre debe ir al final
) => {
  return {
    id,
    stock: stock ?? 10,
    isNew: isNew ?? true
  }
}

// ?? = nullish coalescing -> si el valor es null o undefined, se usa el valor por defecto

// 0 === false
// "" === false
// false === false

const p1 = createProduct(1, true, 12);
const p2 = createProduct(2, true);
const p3 = createProduct(3);
const p4 = createProduct(4, false, 0);

console.log("Product 1: ", p1);
console.log("Product 2: ", p2);
console.log("Product 3: ", p3);
console.log("Product 4: ", p4);