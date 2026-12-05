// Server-only: this module reads DATABASE_URL and holds the connection pool.
// Never import it from a client component or from app/ pages in this story.
import { Pool } from "pg";

let pool: Pool | undefined;

// Reads DATABASE_URL on each call, not at import time, so a missing value
// is found when the database is used.
export function connectionString(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Set it in .env.local or in Vercel project settings.",
    );
  }
  return url;
}

// Checks the variable first, so a missing value fails even if a pool exists.
export function getPool(): Pool {
  const url = connectionString();
  if (!pool) {
    pool = new Pool({ connectionString: url });
  }
  return pool;
}

export async function closeDb(): Promise<void> {
  if (pool) {
    const current = pool;
    pool = undefined;
    await current.end();
  }
}
