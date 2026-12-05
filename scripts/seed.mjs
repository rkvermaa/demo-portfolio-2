// Runs db/seed.sql against the database in DATABASE_URL. Run: npm run db:seed
// Reads DATABASE_URL from the shell only: export DATABASE_URL before you run it.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import pg from "pg";

const { Client } = pg;

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DATABASE_URL is not set. Export DATABASE_URL in the shell, then run the script again.");
  process.exit(1);
}

const seedFile = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "db", "seed.sql");
const sql = await readFile(seedFile, "utf8");

const client = new Client({ connectionString: databaseUrl });

try {
  await client.connect();
  await client.query(sql);
  console.log("Seed applied.");
} catch (error) {
  console.error("Seed failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
