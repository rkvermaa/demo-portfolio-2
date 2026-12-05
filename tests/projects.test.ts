import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { closeDb } from "../lib/db";
import { listProjects } from "../lib/projects";

// Keep these in step with db/seed.sql.
const SEEDED_TITLE = "Portfolio Website";
const SEEDED_DESCRIPTION =
  "The first project seeded into the database to prove the data path.";

describe("listProjects", () => {
  beforeEach(() => {
    // The second test removes DATABASE_URL; put it back before each test.
    process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
  });

  afterAll(async () => {
    await closeDb();
  });

  it("returns the one seeded project from the test database", async () => {
    const projects = await listProjects();

    expect(projects).toHaveLength(1);
    expect(projects[0].title).toBe(SEEDED_TITLE);
    expect(projects[0].description).toBe(SEEDED_DESCRIPTION);
    expect(typeof projects[0].id).toBe("string");
    expect(projects[0].createdAt).toBeInstanceOf(Date);
  });

  it("rejects with an error naming DATABASE_URL when it is not set", async () => {
    delete process.env.DATABASE_URL;

    // The promise rejects, so no project data is returned.
    await expect(listProjects()).rejects.toThrow("DATABASE_URL");
  });
});
