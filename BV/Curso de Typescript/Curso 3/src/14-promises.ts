// Las promesas son un patron de diseño que se usa para manejar operaciones asincronas, es decir, operaciones que no se completan inmediatamente, sino que se completan en algún momento futuro, estas pueden ser resueltas o rechazadas.

import axios from "axios"; // axios es una libreria que se usa para hacer peticiones a una api.

(async () => {
  function delay(time: number){
    const promise = new Promise<string>((resolve) => {
      setTimeout(() => {
        resolve("true");
      }, time);
    });
    return promise;
  }

  function getProducts(){
    const promise = axios.get("https://api.escuelajs.co/api/v1/products");
    return promise;
  }

  async function getProductsAsync(){
    const rta = await axios.get("https://api.escuelajs.co/api/v1/products");
    return rta.data;
  }


  console.log('--- Inicio ---');
  const rta = await delay(3000);
  console.log(rta.toLowerCase());

  console.log("--- Products ---");
  const products = await getProducts();
  console.log(products.data);

  console.log("--- Products Async ---");
  const productsAsync = await getProductsAsync();
  console.log(productsAsync);

  console.log('--- Fin ---');
})();
