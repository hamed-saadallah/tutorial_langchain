import express from "express";
import dotenv from "dotenv";
import { addLog } from "./logger.js";
import routes from "./routes.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config({ path: "../.env" });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Serve static files from frontend folder
const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));

// Enable CORS for frontend communication
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Initialize logger
addLog("Server initialized", "info");

// Routes
app.use("/", routes);

// Serve index.html for root path
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// Start server
app.listen(PORT, () => {
  addLog(`Server is running on port ${PORT}`, "success");
  addLog(`Frontend available at http://localhost:${PORT}`, "info");
});
