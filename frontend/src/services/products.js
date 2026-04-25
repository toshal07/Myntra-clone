import api from "./api";
async function fetchProducts(category, search) {
  const params = {};
  if (category && category !== "all") params.category = category;
  if (search) params.search = search;
  const { data } = await api.get("/products", { params });
  return Array.isArray(data) ? data : [];
}
async function fetchProductById(id) {
  try {
    const { data } = await api.get(`/products/${id}`);
    if (data && data._id) return data;
  } catch {
  }
  return null;
}
async function uploadProductWithVerification(payload) {
  const { data } = await api.post("/products", payload);
  return data;
}
export {
  fetchProductById,
  fetchProducts,
  uploadProductWithVerification
};
