import { pgTable, text, uuid } from "drizzle-orm/pg-core";
import { system } from "../apps/system";
import { profile } from "./profile";
import { role } from "../masters/role";
import { depart } from "../masters/depart";
import { plant } from "../masters/plant";
import { organization } from "../masters/organization";


export const userSystemAssignment = pgTable("usersystemassignment",{
    id: uuid("id").notNull().primaryKey().defaultRandom(),
    sId : uuid("s_id").notNull().references(()=>system.id),
    userId : uuid("user_id").notNull().references(()=>profile.id),
    role : uuid("role").notNull().references(()=>role.id),
})

export const sysDepartment = pgTable("sys_department",{
    id : uuid("id").notNull().primaryKey().defaultRandom(),
    userSysId : uuid("user_sys_id").notNull().references(()=>userSystemAssignment.id),
    departmentId : uuid("department_id").references(()=>depart.id),
    departmentName : text("department_name").notNull(),
})

export const sysPlant = pgTable("sys_plant",{
    id : uuid("id").notNull().primaryKey().defaultRandom(),
    userSysId : uuid("user_sys_id").notNull().references(()=>userSystemAssignment.id),
    plantId : uuid("plant_id").references(()=>plant.id),
    plantName : text("plant_name").notNull(),
})

export const sysOrg = pgTable("sys_org",{
    id : uuid("id").notNull().primaryKey().defaultRandom(),
     userSysId : uuid("user_sys_id").notNull().references(()=>userSystemAssignment.id),
    orgId : uuid("org_id").references(()=>organization.id),
    orgName : text("org_name").notNull(),
})

