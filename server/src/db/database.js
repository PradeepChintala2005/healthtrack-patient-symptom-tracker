
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

function createDatabase(dbPath) {
  if (dbPath !== ":memory:") {
    const directory = path.dirname(dbPath);
    fs.mkdirSync(directory, { recursive: true });
  }

  const db = new Database(dbPath);

  db.pragma("foreign_keys = ON");

  return db;
}

module.exports = createDatabase;
