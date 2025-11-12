// src/controllers/authController.js
import express from "express";
import { AppDataSource } from "../database/data-source.js";
import adminEntity from "../entities/admin.js";
import { generateToken } from "../utils/jwt.js";

const route = express.Router();
const adminRepository = AppDataSource.getRepository(adminEntity);

// login do administrador
route.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const admin = await adminRepository.findOneBy({ username, password });
  if (!admin) return res.status(401).send({ message: "Usuário ou senha inválidos." });

  const token = generateToken({ id: admin.id, username: admin.username });
  return res.status(200).send({ message: "Login realizado com sucesso", token });
});

export default route;
