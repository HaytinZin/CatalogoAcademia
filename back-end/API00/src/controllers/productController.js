import express from "express";
import { AppDataSource } from "../database/data-source.js";
import productEntity from "../entities/product.js";
import categoryEntity from "../entities/category.js";
import { authenticate } from "../utils/jwt.js";

const route = express.Router();
const productRepo = AppDataSource.getRepository(productEntity);
const categoryRepo = AppDataSource.getRepository(categoryEntity);

route.get("/", async (request, response) => {
  try {
    const products = await productRepo.find({ order: { id: "DESC" } });
    return response.json(products);
  } catch (err) {
    console.error("Erro ao listar produtos:", err);
    return response.status(500).json({ message: "Erro interno ao listar produtos.", error: err.message });
  }
});

route.get("/category/:id", async (req, res) => {
  const products = await productRepo.find({ where: { category: { id: req.params.id } } });
  return res.status(200).send(products);
});

route.post("/", authenticate, async (request, response) => {
  try {
    const { name, image, description, previous_price, current_price, categoryId } = request.body;

    if (!name || !categoryId) {
      return response.status(400).json({ message: "Nome e categoria são obrigatórios." });
    }

    const category = await categoryRepo.findOneBy({ id: categoryId });
    if (!category) return response.status(400).json({ message: "Categoria inválida." });

    const product = productRepo.create({
      name,
      image: image || "",
      description: description,
      previous_price: previous_price != null ? Number(previous_price) : null,
      current_price: current_price != null ? Number(current_price) : null,
      category,
    });

    const saved = await productRepo.save(product);

    return response.status(201).json({ message: "Produto cadastrado com sucesso.", product: saved });
  } catch (err) {
    console.error("Erro ao cadastrar produto:", err);
    return response.status(500).json({ message: "Erro interno ao cadastrar produto.", error: err.message });
  }

});

export default route;
