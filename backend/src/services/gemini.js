import { GoogleGenerativeAI } from "@google/generative-ai";
import { detectCategoryFromText, normalizeCategory } from "./categoryDetection.js";

let cachedModel = null;

function getModel() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;

  if (!cachedModel) {
    const client = new GoogleGenerativeAI(key);
    cachedModel = client.getGenerativeModel({
      model: process.env.GEMINI_MODEL || "gemini-1.5-flash",
    });
  }

  return cachedModel;
}

function parseDataUrl(dataUrl) {
  const match = String(dataUrl || "").match(/^data:(.+);base64,(.+)$/);
  if (!match) return null;

  return {
    mimeType: match[1],
    data: match[2],
  };
}

export async function detectProductCategory(payload) {
  const fallback = detectCategoryFromText(`${payload.name || ""} ${payload.description || ""}`);
  const model = getModel();
  const image = parseDataUrl(payload.imageBase64);

  if (!model || !image) {
    return { detectedCategory: fallback, aiVerified: false };
  }

  try {
    const result = await model.generateContent([
      "You classify fashion products into one of three categories: men, women, or kids.",
      "Reply with only one word from this set: men, women, kids.",
      `Product title: ${payload.name || ""}`,
      `Product description: ${payload.description || ""}`,
      {
        inlineData: {
          mimeType: image.mimeType,
          data: image.data,
        },
      },
    ]);

    const response = result.response.text().trim().toLowerCase();
    const detectedCategory = normalizeCategory(response) || fallback;

    return {
      detectedCategory,
      aiVerified: Boolean(normalizeCategory(response)),
    };
  } catch {
    return { detectedCategory: fallback, aiVerified: false };
  }
}

export async function generateGeminiChatReply({ messages, products }) {
  const model = getModel();
  if (!model) return null;

  const productCatalog = products
    .slice(0, 60)
    .map((item) => `${item.brand} ${item.name} - INR ${item.price} [${item.category}]`)
    .join("\n");

  const transcript = messages
    .map((message) => `${message.role === "assistant" ? "Assistant" : "User"}: ${message.content}`)
    .join("\n");

  const prompt = [
    "You are Myntra AI assistant for a fashion marketplace.",
    "Be concise, friendly, and practical.",
    "Always recommend available products from the catalog when relevant.",
    "If budget is mentioned, prioritize products within that range.",
    "Use simple markdown bullet points when listing recommendations.",
    "",
    "Catalog:",
    productCatalog,
    "",
    "Conversation:",
    transcript,
  ].join("\n");

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    return text || null;
  } catch {
    return null;
  }
}
