import express from "express";
import cors from "cors";
import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname, ".."))); // serve frontend files

// API to fetch careers.json
app.get("/api/careers", (req, res) => {
  try {
    const data = readFileSync(path.join(__dirname, "../careers.json"));
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: "Could not load careers.json" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
