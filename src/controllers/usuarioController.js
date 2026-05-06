import Usuario from "../models/Usuario.js";

// LISTAR
export const listarUsuarios = async (req, res) => {
  res.json(await Usuario.findAll());
};

// ACTUALIZAR
export const actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  await Usuario.update(req.body, { where: { id } });
  res.json("Usuario actualizado");
};

// ELIMINAR
export const eliminarUsuario = async (req, res) => {
  const { id } = req.params;
  await Usuario.destroy({ where: { id } });
  res.json("Usuario eliminado");
};