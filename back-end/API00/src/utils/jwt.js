// src/utils/jwt.js
import jwt from "jsonwebtoken";

const secret = "academia-secret";

function generateToken(payload) {
  return jwt.sign(payload, secret, { expiresIn: "2h" });
}

function authenticate(request, response, next) {
  const authHeader = request.headers.authorization;

  if (!authHeader) return response.status(401).send({ message: "Token não informado." });

  const [bearer, token] = authHeader.split(" ");
  if (bearer !== "Bearer") return response.status(401).send({ message: "Token inválido." });

  jwt.verify(token, secret, (err, user) => {
    if (err) return response.status(403).send({ message: "Token expirado ou inválido." });
    request.user = user;
    next();
  });
}

export { generateToken, authenticate };
