// src/entities/admin.js
import { EntitySchema } from "typeorm";

export default new EntitySchema({
  name: "Admin",
  tableName: "admins",
  columns: {
    id: { primary: true, type: "int", generated: "increment" },
    username: { type: "varchar", length: 50, nullable: false },
    password: { type: "varchar", length: 100, nullable: false }
  }
});
