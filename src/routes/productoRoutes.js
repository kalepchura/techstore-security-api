import express from "express";
import {
  crearProducto,
  obtenerProductos,
  actualizarProducto,
  eliminarProducto
} from "../controllers/productoController.js";

import auth from "../middlewares/auth.js";

const router = express.Router();

router.post("/", auth, crearProducto);
router.get("/", auth, obtenerProductos);
router.put("/:id", auth, actualizarProducto);
router.delete("/:id", auth, eliminarProducto);

export default router;