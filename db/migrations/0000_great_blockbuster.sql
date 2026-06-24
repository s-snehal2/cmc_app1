CREATE TYPE "public"."system_status" AS ENUM('in_process', 'under_maintainance', 'active', 'suspended', 'retired');--> statement-breakpoint
CREATE TABLE "system" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"system_name" text NOT NULL,
	"created_by" uuid,
	"status" "system_status" DEFAULT 'in_process' NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"deleted_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "profile" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auth_id" uuid NOT NULL,
	"fname" text NOT NULL,
	"lname" text NOT NULL,
	"email" text NOT NULL,
	"mobile_no" integer NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"deleted_at" timestamp,
	CONSTRAINT "profile_auth_id_unique" UNIQUE("auth_id")
);
--> statement-breakpoint
CREATE TABLE "department" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"depart_name" text NOT NULL,
	"depart_code" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"deleted_at" timestamp,
	CONSTRAINT "department_depart_code_unique" UNIQUE("depart_code")
);
--> statement-breakpoint
CREATE TABLE "plant" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"plant_name" text NOT NULL,
	"plant_code" text NOT NULL,
	"location" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"deleted_at" timestamp,
	CONSTRAINT "plant_plant_code_unique" UNIQUE("plant_code")
);
--> statement-breakpoint
CREATE TABLE "role" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"role_name" text NOT NULL,
	"level" integer NOT NULL,
	"role_code" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"deleted_at" timestamp,
	CONSTRAINT "role_role_code_unique" UNIQUE("role_code")
);
--> statement-breakpoint
CREATE TABLE "organization" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"org_name" text NOT NULL,
	"org_code" text NOT NULL,
	"email" text NOT NULL,
	"phone" text NOT NULL,
	"address" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"deleted_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "sys_department" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_sys_id" uuid NOT NULL,
	"department_id" uuid,
	"department_name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sys_org" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_sys_id" uuid NOT NULL,
	"org_id" uuid,
	"org_name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sys_plant" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_sys_id" uuid NOT NULL,
	"plant_id" uuid,
	"plant_name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "usersystemassignment" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"s_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"role" uuid NOT NULL
);
--> statement-breakpoint
ALTER TABLE "system" ADD CONSTRAINT "system_created_by_profile_auth_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."profile"("auth_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sys_department" ADD CONSTRAINT "sys_department_user_sys_id_usersystemassignment_id_fk" FOREIGN KEY ("user_sys_id") REFERENCES "public"."usersystemassignment"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sys_department" ADD CONSTRAINT "sys_department_department_id_department_id_fk" FOREIGN KEY ("department_id") REFERENCES "public"."department"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sys_org" ADD CONSTRAINT "sys_org_user_sys_id_usersystemassignment_id_fk" FOREIGN KEY ("user_sys_id") REFERENCES "public"."usersystemassignment"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sys_org" ADD CONSTRAINT "sys_org_org_id_organization_id_fk" FOREIGN KEY ("org_id") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sys_plant" ADD CONSTRAINT "sys_plant_user_sys_id_usersystemassignment_id_fk" FOREIGN KEY ("user_sys_id") REFERENCES "public"."usersystemassignment"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sys_plant" ADD CONSTRAINT "sys_plant_plant_id_plant_id_fk" FOREIGN KEY ("plant_id") REFERENCES "public"."plant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "usersystemassignment" ADD CONSTRAINT "usersystemassignment_s_id_system_id_fk" FOREIGN KEY ("s_id") REFERENCES "public"."system"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "usersystemassignment" ADD CONSTRAINT "usersystemassignment_user_id_profile_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."profile"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "usersystemassignment" ADD CONSTRAINT "usersystemassignment_role_role_id_fk" FOREIGN KEY ("role") REFERENCES "public"."role"("id") ON DELETE no action ON UPDATE no action;