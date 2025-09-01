import { faker } from '@faker-js/faker';
import { products, addProduct, updateProduct, findProducts } from './products/product.services';

for (let index = 0; index < 50; index++) {
  addProduct({
    title: faker.commerce.productName(),
    stock: faker.number.int({ min: 10, max: 100 }),
    size: faker.helpers.arrayElement(['M', 'L', 'XL', 'S']),
    image: faker.image.url(),
    description: faker.commerce.productDescription(),
    price: parseFloat(faker.commerce.price()),
    color: faker.color.rgb(),
    isNew: faker.datatype.boolean(),
    tags: faker.helpers.arrayElements([]),
    categoryId: faker.string.uuid(),
  });
}

console.log(products);
const product = products[0];
updateProduct(product.id.toString(), {
  title: 'New title',
  stock: 80,
  price: 1200,
});

findProducts({
  color: 'red',
  stock: 10,
  tags: ['camisa', 'pantalon'],
});