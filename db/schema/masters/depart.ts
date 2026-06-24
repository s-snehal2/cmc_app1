import { InferSelectModel } from "drizzle-orm";
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const depart = pgTable("department", {
    id: uuid("id").notNull().primaryKey().defaultRandom(),
    depart_name: text("depart_name").notNull(),
    depart_code: text("depart_code").notNull().unique(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
    deletedAt: timestamp("deleted_at")
})

export type Depart = InferSelectModel<typeof depart>