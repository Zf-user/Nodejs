// logger.js

// === Console Wrapper Functions ===
function log(msg) {
  console.log(`📘 LOG: ${msg}`);
}

function info(msg) {
  console.info(`ℹ️ INFO: ${msg}`);
}

function warn(msg) {
  console.warn(`⚠️ WARN: ${msg}`);
}

function error(msg) {
  console.error(`❌ ERROR: ${msg}`);
}

function debug(msg) {
  console.debug(`🐞 DEBUG: ${msg}`);
}

// === Utility Functions ===
function startTimer(label = "default") {
  console.time(label);
}

function endTimer(label = "default") {
  console.timeEnd(label);
}

function clear() {
  console.clear();
}

function table(data) {
  console.table(data);
}

// Export all functions
module.exports = {
  log,
  info,
  warn,
  error,
  debug,
  startTimer,
  endTimer,
  clear,
  table,
};

// -----------------

//app.js

// Import custom logger module
// const logger = require('./logger');

// Basic logging
// logger.log("App started");
// logger.info("Server is running");
// logger.warn("Low disk space");
// logger.error("Failed to connect to DB");
// logger.debug("User object loaded");

// Utilities
// logger.startTimer("load");

// logger.endTimer("load");

// logger.table([{name: "Alice", age: 25}, {name: "Bob", age: 30}]);
