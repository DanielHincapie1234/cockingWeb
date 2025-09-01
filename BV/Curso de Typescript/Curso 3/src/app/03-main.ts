import { ProductHttpService } from './services/product-http.services';

(async () => {
  const productService = new ProductHttpService();
  try {
    console.log('--- Inicio ---');
    console.log('--- Get All ---');

    const products = await productService.getAll();
    console.log(products.length);
    console.log(products.map((item) => item.price));

    console.log('--- Update ---');
    const productId = products[0].id;
    await productService.update(productId, {
      price: 10000,
      title: 'Nuevo titulo',
      description: 'Nueva descripcion',
      images: ['https://prueba1.com'],
    });

    console.log('--- Find One ---');
    const product = await productService.findOne(productId);
    console.log(product);

    console.log('--- Fin ---');
  } catch (error: any) {
    console.error(error.response.data);
  }
})();
