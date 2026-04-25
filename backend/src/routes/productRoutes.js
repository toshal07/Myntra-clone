import express from "express";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import { normalizeCategory } from "../services/categoryDetection.js";
import { detectProductCategory } from "../services/gemini.js";

const router = express.Router();

function defaultSizesForCategory(category) {
  if (category === "kids") return ["3-4y", "5-6y", "7-8y", "9-10y"];
  return ["S", "M", "L", "XL"];
}

router.get("/", async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const filter = {};

    const normalizedCategory = normalizeCategory(category);
    if (normalizedCategory) {
      filter.category = normalizedCategory;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: String(search), $options: "i" } },
        { brand: { $regex: String(search), $options: "i" } },
      ];
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    return res.json(products);
  } catch (error) {
    return next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ message: "Product not found" });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.json(product);
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, price, brand, description, category, imageBase64 } = req.body;
    const normalizedCategory = normalizeCategory(category);

    if (!name || !brand || !description || !imageBase64 || !normalizedCategory) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const parsedPrice = Number(price);
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      return res.status(400).json({ message: "Price must be a positive number" });
    }

    const ai = await detectProductCategory({ name, description, imageBase64 });
    const isMismatch = ai.detectedCategory !== normalizedCategory;

    const product = await Product.create({
      name: String(name).trim(),
      price: parsedPrice,
      brand: String(brand).trim(),
      description: String(description).trim(),
      image: imageBase64,
      category: normalizedCategory,
      detectedCategory: ai.detectedCategory,
      isMismatch,
      aiVerified: ai.aiVerified,
      sizes: defaultSizesForCategory(normalizedCategory),
      rating: 4.2,
    });

    const message = isMismatch
      ? `Image looks like ${ai.detectedCategory} items but category is ${normalizedCategory}.`
      : `Looks like ${ai.detectedCategory} — matches the selected category.`;

    return res.status(201).json({
      product,
      verification: {
        detectedCategory: ai.detectedCategory,
        isMismatch,
        aiVerified: ai.aiVerified,
        message,
      },
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
