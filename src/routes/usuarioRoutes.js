import express from "express";
import {
  listarUsuarios,
  actualizarUsuario,
  eliminarUsuario
} from "../controllers/usuarioController.js";

import auth from "../middlewares/auth.js";
import { verificarRol } from "../middlewares/rbac.js";

const router = express.Router();

// Solo ADMIN puede gestionar usuarios
router.get("/", auth, verificarRol(["Admin"]), listarUsuarios);
router.put("/:id", auth, verificarRol(["Admin"]), actualizarUsuario);
router.delete("/:id", auth, verificarRol(["Admin"]), eliminarUsuario);

export default router;