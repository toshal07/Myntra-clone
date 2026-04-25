import dotenv from "dotenv";
import { connectToDatabase } from "../config/db.js";
import Product from "../models/Product.js";
import { seedProducts } from "../data/seedProducts.js";

dotenv.config();

async function run() {
  const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/fashionai_marketplace";

  await connectToDatabase(mongoUri);
  await Product.deleteMany({});
  await Product.insertMany(seedProducts);

  console.log(`Seeded ${seedProducts.length} products`);
  process.exit(0);
}

run().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
