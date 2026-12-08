
require("dotenv").config();

module.exports = {
  port: Number(process.env.PORT) || 5000,
  dbPath: process.env.DB_PATH || "./data/healthtrack.db"
};
