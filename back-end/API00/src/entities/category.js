// src/entities/category.js
import { EntitySchema } from "typeorm";

export default new EntitySchema({
  name: "Category",
  tableName: "categories",
  columns: {
    id: { primary: true, type: "int", generated: "increment" },
    name: { type: "varchar", length: 100, nullable: false },
    description: { type: "varchar", length: 255, nullable: true },
    createdAt: { type: "datetime", default: () => "CURRENT_TIMESTAMP" }
  },
  relations: {
    products: {
      type: "one-to-many",
      target: "Product",
      inverseSide: "category"
    }
  }
});
