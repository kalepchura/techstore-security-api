import Usuario from "../models/Usuario.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const intentosFallidos = {}; // memoria temporal

// REGISTRO
export const register = async (req, res) => {
  const { email, password, nombre_completo, tienda_id } = req.body;

  // Validación de contraseña segura
  const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!regex.test(password)) {
    return res.status(400).json("Contraseña insegura");
  }

  try {
    const hash = await bcrypt.hash(password, 10);

    const nuevo = await Usuario.create({
      email,
      password: hash,
      nombre_completo,
      tienda_id
    });

    res.json(nuevo);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// LOGIN (fase 1)
export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await Usuario.findOne({ where: { email } });
  if (!user) return res.status(404).json("Usuario no existe");

  // bloqueo por intentos
  if (intentosFallidos[email] >= 5) {
    return res.status(403).json("Cuenta bloqueada");
  }

  const valido = await bcrypt.compare(password, user.password);

  if (!valido) {
    intentosFallidos[email] = (intentosFallidos[email] || 0) + 1;
    return res.status(401).json("Credenciales incorrectas");
  }

  // reset intentos
  intentosFallidos[email] = 0;

  // generar código MFA
  const codigo = Math.floor(100000 + Math.random() * 900000);

  user.mfa_codigo = codigo;
  await user.save();

  console.log("🔐 Código MFA:", codigo);

  res.json("Código MFA enviado (ver consola)");
};

// VERIFICAR MFA
export const verificarMFA = async (req, res) => {
  const { email, codigo } = req.body;

  const user = await Usuario.findOne({ where: { email } });

  if (user.mfa_intentos >= 3) {
  return res.status(403).json("MFA bloqueado");
}

if (user.mfa_codigo != codigo) {
  user.mfa_intentos += 1;
  await user.save();
  return res.status(401).json("Código incorrecto");
}

// reset
user.mfa_intentos = 0;
await user.save();

  // generar JWT
  const token = jwt.sign(
    { id: user.id, rol: user.rol, tienda_id: user.tienda_id },
    "secreto",
    { expiresIn: "1h" }
  );

  res.json({ token });
};