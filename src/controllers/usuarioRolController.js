import { Usuario, Rol } from "../models/UsuarioRol.js";

export const asignarRol = async (req, res) => {
  const { usuarioId, rolId } = req.body;

  const user = await Usuario.findByPk(usuarioId);
  const rol = await Rol.findByPk(rolId);

  await user.addRol(rol, {
    through: {
      asignado_por: req.user.id
    }
  });

  res.json("Rol asignado correctamente");
};