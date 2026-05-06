import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json("No autorizado");
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json("Token inválido");
  }

  try {
    const decoded = jwt.verify(token, "secreto");
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json("Token inválido");
  }
};

export default auth;