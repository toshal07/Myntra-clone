import express from "express";
import Product from "../models/Product.js";
import { buildChatReply } from "../services/chatReply.js";

const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ message: "messages must be a non-empty array" });
    }

    const cleanMessages = messages
      .filter((message) => message && typeof message.content === "string")
      .map((message) => ({
        role: message.role === "assistant" ? "assistant" : "user",
        content: message.content.trim(),
      }))
      .filter((message) => message.content.length > 0);

    if (!cleanMessages.length) {
      return res.status(400).json({ message: "messages must include text content" });
    }

    const products = await Product.find({})
      .sort({ createdAt: -1 })
      .select("name brand price category description");

    const reply = await buildChatReply(cleanMessages, products);
    return res.json({ reply });
  } catch (error) {
    return next(error);
  }
});

export default router;
