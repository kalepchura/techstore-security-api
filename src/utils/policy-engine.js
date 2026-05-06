export const puedeCrear = (user, data) => {
  if (user.rol === "Admin") return true;

  if (user.rol === "Gerente") {
    return user.tienda_id === data.tienda_id;
  }

  if (user.rol === "Empleado") {
    return !data.es_premium;
  }

  return false;
};