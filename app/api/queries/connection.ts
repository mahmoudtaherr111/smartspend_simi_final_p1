import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
// import { env } from "../lib/env";
// import * as schema from "../../db/schema";
import * as schema from "@db/schema";
import { env } from "../lib/env";
const pool = mysql.createPool({
  uri: env.DATABASE_URL,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const db = drizzle(pool, { schema, mode: "default" });
