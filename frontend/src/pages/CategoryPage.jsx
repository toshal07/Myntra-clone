import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import ProductCard from "@/components/ProductCard";
import { ProductGridSkeleton } from "@/components/ProductSkeleton";
import { fetchProducts } from "@/services/products";
import { Button } from "@/components/ui/button";
const PAGE_SIZE = 8;
const SORT_VALUES = ["popular", "low", "high"];
const CategoryPage = ({ category }) => {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const cat = category || params.category;
  const search = searchParams.get("q") || void 0;
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("popular");
  useEffect(() => {
    setLoading(true);
    setPage(1);
    fetchProducts(cat || "all", search).then((p) => {
      setProducts(p);
    }).finally(() => {
      setLoading(false);
    });
  }, [cat, search]);
  const sorted = useMemo(() => {
    const copy = [...products];
    if (sort === "low") copy.sort((a, b) => a.price - b.price);
    if (sort === "high") copy.sort((a, b) => b.price - a.price);
    return copy;
  }, [products, sort]);
  const visible = sorted.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < sorted.length;
  const title = search ? `Search: "${search}"` : cat ? cat.charAt(0).toUpperCase() + cat.slice(1) : "All Products";
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-6 flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold", children: title }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: loading ? "Loading\u2026" : `${sorted.length} products` })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("label", { className: "text-sm text-muted-foreground", children: "Sort by:" }),
          /* @__PURE__ */ jsxs(
            "select",
            {
              value: sort,
              onChange: (e) => {
                const nextValue = e.target.value;
                if (SORT_VALUES.includes(nextValue)) setSort(nextValue);
              },
              className: "rounded border border-border bg-background px-2 py-1 text-sm",
              children: [
                /* @__PURE__ */ jsx("option", { value: "popular", children: "Popular" }),
                /* @__PURE__ */ jsx("option", { value: "low", children: "Price: Low to High" }),
                /* @__PURE__ */ jsx("option", { value: "high", children: "Price: High to Low" })
              ]
            }
          )
        ] })
      ] }),
      loading ? /* @__PURE__ */ jsx(ProductGridSkeleton, {}) : visible.length === 0 ? /* @__PURE__ */ jsx("div", { className: "grid place-items-center py-20 text-center", children: /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold", children: "No products found" }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: "Try a different category or search." })
      ] }) }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4", children: visible.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p._id)) }),
        hasMore && /* @__PURE__ */ jsx("div", { className: "mt-10 flex justify-center", children: /* @__PURE__ */ jsx(Button, { onClick: () => setPage((p) => p + 1), variant: "outline", size: "lg", children: "Load more" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(Chatbot, {})
  ] });
};
var stdin_default = CategoryPage;
export {
  stdin_default as default
};
