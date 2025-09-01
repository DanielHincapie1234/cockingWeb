type Sizes = "S" | "M" | "L" | "XL";

//Las interfaces son más flexibles que los types porque se pueden extender, es decir, se pueden agregar más propiedades a la interfaz.
interface Product {
  id: string | number;
  title: string;
  createdAt: Date;
  stock: number;
  size: Sizes;
}

const products: Product[] = [];
products.push({
  id: "1",
  title: "P1",
  createdAt: new Date(),
  stock: 12,
  size: "M",
});

const addProduct = (data: Product) => {
  products.push(data);
}
