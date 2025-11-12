// src/entities/product.js
import { EntitySchema } from "typeorm";

export default new EntitySchema({
  name: "Product",
  tableName: "products",
  columns: {
    id: { primary: true, type: "int", generated: "increment" },
    name: { type: "varchar", length: 100, nullable: false },
    image: { type: "varchar", length: 255, nullable: false },
    description: { type: "text", nullable: false },
    previous_price: { type: "decimal", precision: 10, scale: 2, nullable: true },
    current_price: { type: "decimal", precision: 10, scale: 2, nullable: true },
    createdAt: { type: "datetime", default: () => "CURRENT_TIMESTAMP" }
  },
  relations: {
    category: {
      type: "many-to-one",
      target: "Category",
      joinColumn: { name: "categoryId" },
      eager: true
    }
  }
});
