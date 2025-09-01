// Los enums son un tipo de dato que se utiliza para definir un conjunto de constantes con nombre.
// Son útiles cuando se tiene un conjunto de valores que se repiten en el código.
// Por ejemplo, si se tiene un conjunto de roles de usuario, se puede definir un enum para representarlos.
// Los enums se definen con la palabra clave enum.


export enum ROLES {
  ADMIN = "admin",
  SELLER = "seller",
  CUSTOMER = "customer",
}

export type User = {
  username: string;
  role: ROLES;
}

const antoUser: User = {
  username: "Anto",
  role: ROLES.ADMIN,
}

