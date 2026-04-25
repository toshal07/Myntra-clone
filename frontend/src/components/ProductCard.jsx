import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { Star, Heart } from "lucide-react";
const ProductCard = ({ product }) => {
  const off = product.mrp ? Math.round((product.mrp - product.price) / product.mrp * 100) : 0;
  return /* @__PURE__ */ jsxs(
    Link,
    {
      to: `/product/${product._id}`,
      className: "group block animate-fade-in",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden rounded-lg bg-muted shadow-card transition-smooth group-hover:shadow-hover", children: [
          /* @__PURE__ */ jsx("div", { className: "aspect-[3/4] overflow-hidden", children: /* @__PURE__ */ jsx(
            "img",
            {
              src: product.image,
              alt: product.name,
              loading: "lazy",
              className: "h-full w-full object-cover transition-smooth group-hover:scale-105",
              onError: (e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=70";
              }
            }
          ) }),
          /* @__PURE__ */ jsx(
            "button",
            {
              "aria-label": "Add to wishlist",
              onClick: (e) => {
                e.preventDefault();
                e.stopPropagation();
              },
              className: "absolute top-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-background/90 opacity-0 transition-smooth group-hover:opacity-100 hover:text-primary",
              children: /* @__PURE__ */ jsx(Heart, { className: "h-4 w-4" })
            }
          ),
          off > 0 && /* @__PURE__ */ jsxs("span", { className: "absolute bottom-2 left-2 rounded bg-destructive px-2 py-0.5 text-[11px] font-bold text-destructive-foreground", children: [
            off,
            "% OFF"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-2 px-1", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-foreground truncate", children: product.brand }),
            product.rating && /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1 rounded bg-background px-1.5 py-0.5 text-xs font-semibold shadow-sm border border-border", children: [
              product.rating,
              " ",
              /* @__PURE__ */ jsx(Star, { className: "h-3 w-3 fill-current text-secondary" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground truncate", children: product.name }),
          /* @__PURE__ */ jsxs("div", { className: "mt-1 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxs("span", { className: "text-base font-bold text-foreground", children: [
              "\u20B9",
              product.price
            ] }),
            product.mrp && /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsxs("span", { className: "text-sm text-muted-foreground line-through", children: [
                "\u20B9",
                product.mrp
              ] }),
              /* @__PURE__ */ jsxs("span", { className: "text-sm font-semibold text-destructive", children: [
                "(",
                off,
                "% OFF)"
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
};
var stdin_default = ProductCard;
export {
  stdin_default as default
};
