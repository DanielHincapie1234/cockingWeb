//los generics son una forma de crear funciones que pueden recibir diferentes tipos de datos, y nos puede ahorrar tiempo y codigo a la hora crear por ejemplo los servicios de cualquier api y no tener que crear un servicio para cada tipo de dato

import axios from "axios";
import { Category } from "../models/category.model";
import { Product } from "../models/product.model";
import { UpdateProductDto } from "../dtos/product.dto";

export class BaseHttpService<TypeClass> {
  //data: TypeClass[] = [];
  constructor(protected url: string) { }

  async getAll(): Promise<TypeClass[]> {
    const { data } = await axios.get<TypeClass[]>(this.url);
    return data;
  }

  async update<ID, DTO> (id: ID, changes: DTO) {
    const { data } = await axios.put(`${this.url}/${id}`, changes);
    return data;
  }

/*   async create(dto: TypeClass): Promise<TypeClass> {
    const { data } = await axios.post<TypeClass>(this.url, dto);
    return data;
  }

  async findOne(id: number): Promise<TypeClass> {
    const { data } = await axios.get<TypeClass>(`${this.url}/${id}`);
    return data;
  } */
}



(async () => {
  const url = "https://api.escuelajs.co/api/v1/products";
  const productService = new BaseHttpService<Product>(url);

  const rta = await productService.getAll()
  console.log("products", rta.length);


  const rta3 = await productService.update<Product["id"], UpdateProductDto>(1, {
    title: "New title",
    price: 2000,
  });
  console.log("product updated", rta3);


  const url2 = "https://api.escuelajs.co/api/v1/categories";
  const categoryService = new BaseHttpService<Category>(url2);

  const rta2 = await categoryService.getAll()
  console.log("categories", rta2.length);

})();