// Applies the SQL files in db/migrations/ that have not run yet.
// Each applied file is recorded in schema_migrations. Run: npm run db:migrate
// Reads DATABASE_URL from the shell only: export DATABASE_URL before you run it.
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import pg from "pg";

const { Client } = pg;

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DATABASE_URL is not set. Export DATABASE_URL in the shell, then run the script again.");
  process.exit(1);
}

const migrationsDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "db",
  "migrations",
);

const client = new Client({ connectionString: databaseUrl });
await client.connect();

try {
  await client.query(`
    create table if not exists schema_migrations (
      filename text primary key,
      applied_at timestamptz not null default now()
    )
  `);

  const done = await client.query("select filename from schema_migrations");
  const appliedNames = new Set(done.rows.map((row) => row.filename));

  const files = (await readdir(migrationsDir))
    .filter((name) => name.endsWith(".sql"))
    .sort();

  const applied = [];
  for (const file of files) {
    if (appliedNames.has(file)) {
      continue;
    }
    const sql = await readFile(path.join(migrationsDir, file), "utf8");
    try {
      await client.query("begin");
      await client.query(sql);
      await client.query("insert into schema_migrations (filename) values ($1)", [file]);
      await client.query("commit");
    } catch (error) {
      await client.query("rollback");
      console.error(`Migration failed in ${file}:`, error instanceof Error ? error.message : error);
      process.exitCode = 1;
      break;
    }
    applied.push(file);
    console.log(`Applied ${file}`);
  }

  if (process.exitCode !== 1) {
    if (applied.length === 0) {
      console.log("No migrations were applied.");
    }
  }
} finally {
  await client.end();
}
