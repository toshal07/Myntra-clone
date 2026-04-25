import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectToDatabase } from "./config/db.js";
import Product from "./models/Product.js";
import { seedProducts } from "./data/seedProducts.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 5000;
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/fashionai_marketplace";

app.use(cors());
app.use(morgan("dev"));
app.use(express.json({ limit: "15mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "fashionai-marketplace-server" });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/chat", chatRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: error.message || "Internal server error" });
});

async function seedIfEmpty() {
  const count = await Product.estimatedDocumentCount();
  if (count > 0) return;

  await Product.insertMany(seedProducts);
  console.log(`Seeded ${seedProducts.length} products into MongoDB`);
}

async function start() {
  await connectToDatabase(mongoUri);
  await seedIfEmpty();

  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
