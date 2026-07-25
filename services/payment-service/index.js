const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3002;

// Log directory inside the Docker container
const logDir = "/app/logs";

// Create logs directory if it doesn't exist
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

// Log file path
const logFile = path.join(logDir, "payment.log");

// Log messages
const logs = [
  "INFO Payment Started",
  "INFO Card validated",
  "INFO Payment completed",
  "INFO Invoice generated",
  "INFO Transaction successful",
  "WARN Payment taking longer than expected",
  "WARN Retrying payment request",
  "ERROR Database timeout",
  "ERROR Payment gateway unavailable",
  "ERROR Card declined"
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
    res.send("Payment Service Running");
});

// Start server
app.listen(PORT, () => {
    console.log(`Payment Service running on port ${PORT}`);
});