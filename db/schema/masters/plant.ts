import { InferSelectModel } from "drizzle-orm";
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const plant = pgTable("plant", {
    id: uuid("id").notNull().primaryKey().defaultRandom(),
    plant_name: text("plant_name").notNull(),
    plant_code: text("plant_code").notNull().unique(),
    location: text("location").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
    deletedAt: timestamp("deleted_at")
})

export type Plant = InferSelectModel<typeof plant>