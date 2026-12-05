// Runs before every test file. The tests need a separate, migrated and seeded
// test database, given by TEST_DATABASE_URL. Without it the whole run fails.
const testDatabaseUrl = process.env.TEST_DATABASE_URL;
if (!testDatabaseUrl) {
  throw new Error(
    "TEST_DATABASE_URL is not set. Set it to the separate test database to run the tests.",
  );
}

// The code under test reads DATABASE_URL, so point it at the test database.
process.env.DATABASE_URL = testDatabaseUrl;
