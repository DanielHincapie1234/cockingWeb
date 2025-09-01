import { BaseHttpService } from "./base-http.services";
import { Product } from "../models/product.model";

export class BaseHttpService2 extends BaseHttpService<Product> {
  otroRequest() {
    this.url
    //... codigo
  }
}