

import { InferSelectModel } from "drizzle-orm";
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const organization = pgTable("organization", {
    id: uuid("id").notNull().primaryKey().defaultRandom(),
    org_name: text("org_name").notNull(),
    org_code: text("org_code").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    address: text("address"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
    deletedAt: timestamp("deleted_at")
})

export type Organization = InferSelectModel<typeof organization>