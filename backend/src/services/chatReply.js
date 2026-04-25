import { generateGeminiChatReply } from "./gemini.js";

function toCategory(query) {
  const q = query.toLowerCase();
  if (q.includes("women")) return "women";
  if (q.includes("kid")) return "kids";
  if (q.includes("men")) return "men";
  return null;
}

function parseBudget(query) {
  const byWord = query.match(/under\s*₹?\s*(\d+)/i);
  if (byWord) return Number(byWord[1]);

  const symbol = query.match(/₹\s*(\d+)/i);
  if (symbol) return Number(symbol[1]);

  return null;
}

function pickProducts(products, query) {
  const q = query.toLowerCase();
  const category = toCategory(q);
  const budget = parseBudget(q);
  const wantsShoes = /shoe|sneaker|heel|footwear/i.test(q);

  let filtered = [...products];

  if (category) {
    filtered = filtered.filter((item) => item.category === category);
  }

  if (wantsShoes) {
    filtered = filtered.filter((item) => /shoe|sneaker|heel|sandal/i.test(`${item.name} ${item.description || ""}`));
  }

  if (budget) {
    filtered = filtered.filter((item) => item.price <= budget);
  }

  if (!filtered.length && category) {
    filtered = products.filter((item) => item.category === category);
  }

  return filtered.slice(0, 4);
}

function fallbackReply(messages, products) {
  const latestUserMessage = [...messages].reverse().find((message) => message.role === "user");
  const query = latestUserMessage?.content || "";

  if (!products.length) {
    return "I can help with product recommendations, but the catalog is empty right now. Add products from the Admin page and try again.";
  }

  const picks = pickProducts(products, query);

  if (picks.length) {
    const lines = picks.map((item) => `- **${item.brand} ${item.name}** - ₹${item.price} (${item.category})`);
    return ["Here are some picks for you:", "", ...lines].join("\n");
  }

  return "I can help you discover products by category, brand, or budget. Try asking things like *women outfits under ₹2000* or *show men's shoes*.";
}

export async function buildChatReply(messages, products) {
  const geminiReply = await generateGeminiChatReply({ messages, products });
  if (geminiReply) return geminiReply;

  return fallbackReply(messages, products);
}
