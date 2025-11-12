// src/routes.js
import express from "express";
import adminController from "./controllers/adminController.js";
import categoryController from "./controllers/categoryController.js";
import productController from "./controllers/productController.js";
import loginController from "./controllers/loginController.js";
import uploadController from "./controllers/uploadController.js";

const routes = express();

routes.use("/admin", adminController);
routes.use("/categories", categoryController);
routes.use("/products", productController);
routes.use("/login", loginController);
routes.use("/upload", uploadController);

export default routes;
