import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Usuario from "./Usuario.js";
import Rol from "./Rol.js";

const UsuarioRol = sequelize.define("UsuarioRol", {
  asignado_por: DataTypes.INTEGER,
  fecha_asignacion: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});

Usuario.belongsToMany(Rol, { through: UsuarioRol });
Rol.belongsToMany(Usuario, { through: UsuarioRol });

export { UsuarioRol, Usuario, Rol };