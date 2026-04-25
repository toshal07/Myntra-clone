import { jsx, jsxs } from "react/jsx-runtime";
const ProductSkeleton = () => /* @__PURE__ */ jsxs("div", { className: "animate-pulse", children: [
  /* @__PURE__ */ jsx("div", { className: "aspect-[3/4] rounded-lg bg-muted" }),
  /* @__PURE__ */ jsxs("div", { className: "mt-2 space-y-2 px-1", children: [
    /* @__PURE__ */ jsx("div", { className: "h-3 w-1/3 rounded bg-muted" }),
    /* @__PURE__ */ jsx("div", { className: "h-3 w-2/3 rounded bg-muted" }),
    /* @__PURE__ */ jsx("div", { className: "h-4 w-1/2 rounded bg-muted" })
  ] })
] });
const ProductGridSkeleton = ({ count = 8 }) => /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4", children: Array.from({ length: count }).map((_, i) => /* @__PURE__ */ jsx(ProductSkeleton, {}, i)) });
var stdin_default = ProductSkeleton;
export {
  ProductGridSkeleton,
  stdin_default as default
};
