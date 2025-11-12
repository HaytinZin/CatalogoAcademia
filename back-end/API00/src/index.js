// src/index.js
import express from "express";
import cors from "cors";
import path from 'path';
import { fileURLToPath } from 'url';
import { AppDataSource } from "./database/data-source.js";
import routes from "./routes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use(express.json());
app.use(cors()); // permitir requisições do front durante o desenvolvimento
app.use(routes);

AppDataSource.initialize().then(() => {
  app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
});