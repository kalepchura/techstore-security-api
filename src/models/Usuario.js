import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Rol from "./Rol.js"; // 🔥 IMPORTANTE

const Usuario = sequelize.define("Usuario", {
  email: {
    type: DataTypes.STRING,
    unique: true
  },
  password: DataTypes.STRING,
  nombre_completo: DataTypes.STRING,
  tienda_id: DataTypes.INTEGER,

  mfa_habilitado: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  mfa_codigo: DataTypes.STRING,
  mfa_intentos: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },

  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },

  fecha_creacion: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});

// 🔥 RELACIÓN MUCHOS A MUCHOS (CLAVE DEL LAB)
Usuario.belongsToMany(Rol, { through: "UsuarioRols" });
Rol.belongsToMany(Usuario, { through: "UsuarioRols" });

export default Usuario;