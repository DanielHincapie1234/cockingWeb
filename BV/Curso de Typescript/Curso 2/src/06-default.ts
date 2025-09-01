export const createProduct = (
  id: string | number,
  isNew: boolean = true,
  stock: number = 10,
) => {
  return {
    id,
    stock,
    isNew
  }
}

const p1 = createProduct(1, true, 12);
const p2 = createProduct(2, true);
const p3 = createProduct(3);
const p4 = createProduct(4, false, 0);

console.log("Product 1: ", p1);
console.log("Product 2: ", p2);
console.log("Product 3: ", p3);
console.log("Product 4: ", p4);