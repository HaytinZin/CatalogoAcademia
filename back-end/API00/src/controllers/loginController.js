import express from "express";
import adminEntity from "../entities/admin.js";
import { AppDataSource } from "../database/data-source.js";
import { generateToken } from "../utils/jwt.js";

const route = express.Router();

const adminRepository = AppDataSource.getRepository(adminEntity);

// POST /login
route.post("/", async (request, response) => {
    try {
        const { username, password } = request.body || {};

        if (!username || !password) {
            return response.status(400).json({ message: "Usuário e senha são obrigatórios" });
        }

        // Busca no banco por username e password (demo: senha em texto)
        const admin = await adminRepository.findOneBy({ username, password });
        if (!admin) return response.status(401).json({ message: "Usuário ou senha inválidos" });

        // Gera token JWT simples
        const token = generateToken({ id: admin.id, username: admin.username });

        return response.status(200).json({ message: "Login realizado com sucesso", token, user: { id: admin.id, username: admin.username } });
    } catch (err) {
        return response.status(500).json({ error: err.message });
    }
});

export default route;