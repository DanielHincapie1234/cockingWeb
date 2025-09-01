
import  axios  from "axios"; // axios es una libreria que se usa para hacer peticiones a una api.
import { Product } from "./models/product.model";


(async () => {
  async function getProducts(){
    const { data } = await axios.get<Product[]>("https://api.escuelajs.co/api/v1/products");
    return data;
  }

  console.log("--- Products ---");
  const products = await getProducts();
  console.log(products.map(item => `${item.id} - ${item.title}`));
})();