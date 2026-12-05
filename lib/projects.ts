// Server-only: reads projects from the database. Import it from server code only.
import { getPool } from "./db";

export type Project = {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
};

// The columns as the database returns them (snake_case).
type ProjectRow = {
  id: string;
  title: string;
  description: string;
  created_at: Date;
};

// Errors are not caught here: a failed query rejects, so no partial list is returned.
export async function listProjects(): Promise<Project[]> {
  const result = await getPool().query<ProjectRow>(
    "select id, title, description, created_at from projects order by created_at, id",
  );
  return result.rows.map((row) => ({
    id: row.id,
    title: row.title,
    description: row.description,
    createdAt: row.created_at,
  }));
}
