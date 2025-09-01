// Con esto ya no se necesita usar (() => {})(), con export se puede usar en otros archivos

type Sizes = "S" | "M" | "L" | "XL"
export type Product = {
  title: string,
  createdAt: Date,
  stock: number,
  size?: Sizes,
}