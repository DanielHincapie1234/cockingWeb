import { ProductMemoryService } from "./services/product-memory.services";

const productService = new ProductMemoryService();
productService.create({
  title: 'Product 1',
  price: 100,
  description: 'Description 1',
  categoryId: 15,
  images: [],
});

const products = productService.getAll()
const productId = products[0].id;

productService.update(productId, {
  title: "Nuevo Producto",
  price: 10000,
});

const rta = productService.findOne(productId);
console.log(rta);