
const createDatabase = require("./db/database");
const initializeDatabase = require("./db/init");
const createApp = require("./app");
const config = require("./config");

// Initialize SQLite database
const db = createDatabase(config.dbPath);
initializeDatabase(db);

// Create Express application
const app = createApp({ db });

// Start server
const server = app.listen(config.port, () => {
  console.log(`HealthTrack API running on port ${config.port}`);
});

// Graceful shutdown
function shutdown() {
  server.close(() => {
    db.close();
    console.log("Server and database connection closed.");
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
