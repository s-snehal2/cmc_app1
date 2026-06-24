//index.ts

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema/index";

const client = postgres(process.env.POSTGRES_URL as string, {
  prepare: false,
});


export const db = drizzle(client, { schema, logger: true });
export const sql = client;
 