import express from "express";
import cors from "cors";
import sequelize from "./config/db.js";

// 🔥 IMPORTAR MODELOS (IMPORTANTE ORDEN)
import Usuario from "./models/Usuario.js";
import Rol from "./models/Rol.js";
import "./models/UsuarioRol.js";
import Producto from "./models/Producto.js";

// 🔐 MIDDLEWARES
import auth from "./middlewares/auth.js";
import { verificarRol } from "./middlewares/rbac.js";

// 📦 RUTAS
import authRoutes from "./routes/authRoutes.js";
import rolRoutes from "./routes/rolRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import usuarioRolRoutes from "./routes/usuarioRolRoutes.js";
import productoRoutes from "./routes/productoRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

/* ========================
   🔥 CONEXIÓN Y SINCRONIZACIÓN
======================== */
sequelize.sync()
  .then(() => console.log("📦 Tablas creadas"))
  .catch(err => console.log(err));

sequelize.authenticate()
  .then(() => console.log("✅ Conectado a MySQL"))
  .catch(err => console.error("❌ Error de conexión:", err));

/* ========================
   🌐 RUTA BASE
======================== */
app.get("/", (req, res) => {
  res.send("API TechStore funcionando");
});

/* ========================
   🔥 RUTAS
======================== */

// 🔐 Auth (registro, login, MFA)
app.use("/auth", authRoutes);

// 👥 Usuarios
app.use("/usuarios", auth, usuarioRoutes);

// 🔗 Asignación de roles (IMPORTANTE: protegido)
app.use("/usuario-rol", auth, usuarioRolRoutes);

// 📦 Productos (ABAC)
app.use("/productos", auth, productoRoutes);

// 🔐 Roles (solo ADMIN)
app.use("/roles", auth, verificarRol(["Admin"]), rolRoutes);

/* ========================
   🚀 SERVIDOR
======================== */
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});