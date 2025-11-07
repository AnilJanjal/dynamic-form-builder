import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "./config/db.js";

import path from "path";
import { fileURLToPath } from "url";

import formRoutes from "./routes/formRoutes.js";
import fieldRoutes from "./routes/fieldRoutes.js";
import submissionRoutes from "./routes/submissionRoutes.js";

dotenv.config();
connectDB();

const app = express(); // 👈 Create app first

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve public folder
app.use(express.static(path.join(__dirname, "public")));

app.use(cors());
app.use(bodyParser.json());

// API routes
app.use("/api/forms", formRoutes);
app.use("/api/fields", fieldRoutes);
app.use("/api/submissions", submissionRoutes);

// Serve index.html for root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
