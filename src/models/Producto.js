import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Producto = sequelize.define("Producto", {
  nombre: DataTypes.STRING,
  descripcion: DataTypes.STRING,
  precio: DataTypes.FLOAT,
  stock: DataTypes.INTEGER,
  categoria: DataTypes.STRING,

  tienda_id: DataTypes.INTEGER,
  es_premium: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },

  creado_por: DataTypes.INTEGER,

  // 🔥 CAMPOS QUE TE FALTABAN (IMPORTANTES PARA EL LAB)
  fecha_creacion: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  fecha_actualizacion: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  timestamps: false // 👈 importante porque ya manejas fechas manualmente
});

export default Producto;