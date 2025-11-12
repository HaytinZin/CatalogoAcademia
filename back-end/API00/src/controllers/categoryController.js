// src/controllers/categoryController.js
import express from "express";
import { AppDataSource } from "../database/data-source.js";
import categoryEntity from "../entities/category.js";
import { authenticate } from "../utils/jwt.js";

const route = express.Router();
const categoryRepo = AppDataSource.getRepository(categoryEntity);

// listar todas as categorias
route.get("/", async (req, res) => {
  const categories = await categoryRepo.find();
  return res.status(200).send(categories);
});

// criar categoria (somente admin)
route.post("/", authenticate, async (req, res) => {
  const { name, description } = req.body;

  if (!name) return res.status(400).send({ message: "Nome é obrigatório." });

  const category = categoryRepo.create({ name, description });
  await categoryRepo.save(category);

  return res.status(201).send({ message: "Categoria criada com sucesso." });
});

export default route;
