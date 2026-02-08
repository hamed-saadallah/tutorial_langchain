import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Logger setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logsDir = path.join(__dirname, "../logs");
const logsFile = path.join(logsDir, "chat.log");
const maxLogs = 500; // Keep only the latest 500 logs

// Create logs directory if it doesn't exist
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

/**
 * Add a log entry to the log file and console
 * @param {string} message - The log message
 * @param {string} type - The log type: 'info', 'success', 'error', 'warning'
 */
export function addLog(message, type = "info") {
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] [${type.toUpperCase()}] ${message}`;
  
  console.log(logEntry);
  
  // Append to log file
  fs.appendFileSync(logsFile, logEntry + "\n");
  
  // Keep only the latest maxLogs entries
  try {
    const logs = fs.readFileSync(logsFile, "utf-8").split("\n").filter(l => l);
    if (logs.length > maxLogs) {
      fs.writeFileSync(logsFile, logs.slice(-maxLogs).join("\n") + "\n");
    }
  } catch (err) {
    console.error("Error managing log file:", err);
  }
}

/**
 * Get all logs from the log file
 * @returns {string[]} Array of log entries
 */
export function getLogs() {
  try {
    if (!fs.existsSync(logsFile)) {
      return [];
    }
    
    const logsContent = fs.readFileSync(logsFile, "utf-8");
    return logsContent.split("\n").filter(l => l);
  } catch (err) {
    console.error("Error reading log file:", err);
    return [];
  }
}
