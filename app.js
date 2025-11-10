// Import custom logger module
const logger = require("./console-utilities");

// Basic logging
logger.log("App started");
logger.info("Server is running");
logger.warn("Low disk space");
logger.error("Failed to connect to DB");
logger.debug("User object loaded");

// Utilities
logger.startTimer("load");
// ... some code ...
logger.endTimer("load");

logger.table([
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
]);
