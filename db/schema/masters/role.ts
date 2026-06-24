import { InferSelectModel } from "drizzle-orm";
import { integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const role = pgTable("role", {
    id: uuid("id").notNull().primaryKey().defaultRandom(),
    roleName: text("role_name").notNull(),
    roleLevel : integer("level").notNull(),
    rolecode: text("role_code").notNull().unique(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
    deletedAt: timestamp("deleted_at")
})


export type Role = InferSelectModel<typeof role>