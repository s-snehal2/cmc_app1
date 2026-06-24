import { pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { profile } from "../user/profile";


export const systemStatus = pgEnum("system_status",[
    "in_process",
    "under_maintainance",
    "active",
    "suspended",
    "retired"

])

export const system = pgTable("system",{
    id : uuid("id").primaryKey().notNull().defaultRandom(),
    systemName: text("system_name").notNull(),
    createdBy : uuid("created_by").references(()=>profile.authId),
    status : systemStatus("status").notNull().default("in_process"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
    deletedAt: timestamp("deleted_at")
})