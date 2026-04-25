const CATEGORY_ALIASES = {
  men: ["men", "man", "male", "gent"],
  women: ["women", "woman", "female", "ladies", "lady"],
  kids: ["kids", "kid", "child", "children", "baby", "toddler", "junior"],
};

const CATEGORY_PATTERNS = {
  kids: /\bkid|kids|baby|child|children|toddler|dungaree|princess|school\b/i,
  women: /\bwomen|female|ladies|kurti|saree|anarkali|heels|skirt|gown|dress|crop\b/i,
  men: /\bmen|male|gent|shirt|chinos|trouser|bomber|hoodie|sneakers|jacket\b/i,
};

export function normalizeCategory(value) {
  if (!value) return null;
  const normalized = String(value).trim().toLowerCase();

  for (const [category, aliases] of Object.entries(CATEGORY_ALIASES)) {
    if (aliases.includes(normalized)) {
      return category;
    }
  }

  return null;
}

export function detectCategoryFromText(text) {
  const source = String(text || "").toLowerCase();

  if (CATEGORY_PATTERNS.kids.test(source)) return "kids";
  if (CATEGORY_PATTERNS.women.test(source)) return "women";
  return "men";
}
