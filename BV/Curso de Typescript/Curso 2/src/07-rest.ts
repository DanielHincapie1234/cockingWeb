// Rest parameters son un tipo de dato que se utiliza cuando se tiene un número indeterminado de parámetros.
import { User, ROLES } from "./01-enums";

const currentUser: User = {
  username: "Anto",
  role: ROLES.CUSTOMER,
}

export const checkAdminRole = () => {
  if (currentUser.role === ROLES.ADMIN) {
    return true;
  }
  return false;
}

console.log("Is admin: ", checkAdminRole());



const checkRole = (role1: string, role2: string) => {
  if (currentUser.role === role1) {
    return true;
  }
  if (currentUser.role === role2) {
    return true;
  }
  return false;
}

console.log("Is admin or seller: ", checkRole(ROLES.ADMIN, ROLES.SELLER));



const checkRoleV2 = (roles: string[]) => {
  if (roles.includes(currentUser.role)) {
    return true;
  }
  return false;
}

console.log("Is admin or seller: ", checkRoleV2([ROLES.ADMIN, ROLES.SELLER]));


const checkRoleV3 = (...roles: string[]) => {
  if (roles.includes(currentUser.role)) {
    return true;
  }
  return false;
}

console.log("Is admin or seller: ", checkRoleV3(ROLES.ADMIN, ROLES.SELLER, ROLES.CUSTOMER));



