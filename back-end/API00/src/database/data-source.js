import { DataSource } from "typeorm";
import Category from "../entities/category.js";
import Product from "../entities/product.js";
import Admin from "../entities/admin.js";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "1234",
  database: "academia_catalogo",
  synchronize: false,
  logging: false,
  entities: [Category, Product, Admin],
  migrations: ["src/database/migrations/*.cjs"],
});

