import Usuario from "../models/Usuario.js";
import Rol from "../models/Rol.js";

export const verificarRol = (rolesPermitidos) => {
  return async (req, res, next) => {
    const user = await Usuario.findByPk(req.user.id, {
      include: Rol
    });

    const roles = user.Rols.map(r => r.nombre);

    const permitido = roles.some(r => rolesPermitidos.includes(r));

    if (!permitido) {
      return res.status(403).json("No tienes permisos");
    }

    next();
  };
};