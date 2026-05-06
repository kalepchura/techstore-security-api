import Rol from "../models/Rol.js";

// CREAR
export const crearRol = async (req, res) => {
  const rol = await Rol.create(req.body);
  res.json(rol);
};

// LISTAR
export const obtenerRoles = async (req, res) => {
  const roles = await Rol.findAll();
  res.json(roles);
};

// ACTUALIZAR
export const actualizarRol = async (req, res) => {
  const { id } = req.params;
  await Rol.update(req.body, { where: { id } });
  res.json("Rol actualizado");
};

// ELIMINAR
export const eliminarRol = async (req, res) => {
  const { id } = req.params;
  await Rol.destroy({ where: { id } });
  res.json("Rol eliminado");
};