import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Rol = sequelize.define("Rol", {
  nombre: {
    type: DataTypes.STRING,
    unique: true
  },
  descripcion: {
    type: DataTypes.STRING
  }
});

export default Rol;