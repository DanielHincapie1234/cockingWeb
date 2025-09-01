import { UpdateProductDto } from "../dtos/product.dto";
import { Product } from "../models/product.model";
import { BaseHttpService } from "./base-http.services";


export class ProductCrudService {
  private url = "https://api.escuelajs.co/api/v1/products";
  private http = new BaseHttpService<Product>(this.url);

  async update(id: Product["id"], changes: UpdateProductDto) {
    //permisos
    //logica
    return this.http.update(id, changes);
  }
}