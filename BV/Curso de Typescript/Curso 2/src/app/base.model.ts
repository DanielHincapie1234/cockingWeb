export interface BaseModel {
  readonly id: string | number;  //readonly es una propiedad que no se puede modificar
  readonly createdAt: Date;
  updatedAt: Date;
}
