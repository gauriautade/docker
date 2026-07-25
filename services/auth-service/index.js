const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3001;

// Log directory inside the Docker container
const logDir = "/app/logs";

// Create logs directory if it doesn't exist
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

// Log file path
const logFile = path.join(logDir, "auth.log");

// Log messages
const logs = [
  "INFO User login successful",
  "INFO JWT generated",
  "INFO User logout successful",
  "INFO Password reset requested",
  "WARN Token expires soon",
  "WARN Multiple failed login attempts",
  "ERROR Redis connection failed",
  "ERROR Invalid credentials",
  "ERROR Session expired"
];

// Function to write logs
function writeLog() {
    const message = logs[Math.floor(Math.random() * logs.length)];
    const time = new Date().toISOString();
    const log = `${time} ${message}\n`;

    fs.appendFileSync(logFile, log);
    console.log(log.trim());
}

// Generate logs every 2 seconds
setInterval(writeLog, 2000);

// API
app.get("/", (req, res) => {
    res.send("Auth Service Running");
});

// Start server
app.listen(PORT, () => {
    console.log(`Auth Service running on port ${PORT}`);
});