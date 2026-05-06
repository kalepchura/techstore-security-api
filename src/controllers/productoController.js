import Producto from "../models/Producto.js";
import { log } from "../utils/logger.js";

// CREAR PRODUCTO
export const crearProducto = async (req, res) => {
  const user = req.user;
  const data = req.body;

  if (user.rol === "Admin") {
    const producto = await Producto.create(data);
    log(user, "Creó producto");
    return res.json(producto);
  }

  if (user.rol === "Gerente") {
    if (user.tienda_id !== data.tienda_id) {
      return res.status(403).json("Solo puedes crear en tu tienda");
    }
    const producto = await Producto.create(data);
    log(user, "Creó producto");
    return res.json(producto);
  }

  if (user.rol === "Empleado") {
    if (data.es_premium) {
      return res.status(403).json("No puedes crear productos premium");
    }
    const producto = await Producto.create(data);
    log(user, "Creó producto");
    return res.json(producto);
  }

  return res.status(403).json("Sin permisos");
};

// LISTAR PRODUCTOS
export const obtenerProductos = async (req, res) => {
  const user = req.user;

  if (user.rol === "Admin" || user.rol === "Auditor") {
    const productos = await Producto.findAll();
    log(user, "Consultó todos los productos");
    return res.json(productos);
  }

  const productos = await Producto.findAll({
    where: { tienda_id: user.tienda_id }
  });

  log(user, "Consultó productos de su tienda");
  res.json(productos);
};

// ACTUALIZAR PRODUCTO
export const actualizarProducto = async (req, res) => {
  const user = req.user;
  const { id } = req.params;
  const producto = await Producto.findByPk(id);

  if (!producto) return res.status(404).json("No existe");

  if (user.rol === "Admin") {
    await producto.update(req.body);
    producto.fecha_actualizacion = new Date();
    await producto.save();

    log(user, "Actualizó producto");
    return res.json("Actualizado");
  }

  if (user.rol === "Gerente") {
    if (producto.tienda_id !== user.tienda_id) {
      return res.status(403).json("No es tu tienda");
    }

    delete req.body.categoria;

    await producto.update(req.body);
    producto.fecha_actualizacion = new Date();
    await producto.save();

    log(user, "Actualizó producto de su tienda");
    return res.json("Actualizado");
  }

  if (user.rol === "Empleado") {
    if (producto.tienda_id !== user.tienda_id) {
      return res.status(403).json("No es tu tienda");
    }

    producto.stock = req.body.stock;
    producto.fecha_actualizacion = new Date();
    await producto.save();

    log(user, "Actualizó stock");
    return res.json("Stock actualizado");
  }

  return res.status(403).json("Sin permisos");
};

// ELIMINAR PRODUCTO
export const eliminarProducto = async (req, res) => {
  const user = req.user;
  const { id } = req.params;
  const producto = await Producto.findByPk(id);

  if (!producto) return res.status(404).json("No existe");

  if (user.rol === "Admin") {
    await producto.destroy();
    log(user, "Eliminó producto");
    return res.json("Eliminado");
  }

  if (user.rol === "Gerente") {
    if (producto.tienda_id !== user.tienda_id || producto.es_premium) {
      return res.status(403).json("No permitido");
    }

    await producto.destroy();
    log(user, "Eliminó producto no premium");
    return res.json("Eliminado");
  }

  return res.status(403).json("Sin permisos");
};