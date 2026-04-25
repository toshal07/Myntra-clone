import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
const CartPage = () => {
  const { items, total, count, updateQty, removeItem, clear } = useCart();
  const shipping = total > 999 || total === 0 ? 0 : 99;
  const discount = total > 0 ? Math.min(400, Math.floor(total * 0.1)) : 0;
  const grand = Math.max(0, total + shipping - discount);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxs("h1", { className: "text-3xl font-bold", children: [
        "Your Bag ",
        /* @__PURE__ */ jsxs("span", { className: "text-base font-medium text-muted-foreground", children: [
          "(",
          count,
          " items)"
        ] })
      ] }),
      items.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "mt-16 text-center", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xl font-semibold", children: "Your bag is empty" }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: "Add some style to it \u2728" }),
        /* @__PURE__ */ jsx(Button, { asChild: true, className: "mt-6 gradient-hero text-primary-foreground", children: /* @__PURE__ */ jsx(Link, { to: "/", children: "Continue Shopping" }) })
      ] }) : /* @__PURE__ */ jsxs("div", { className: "mt-6 grid gap-8 lg:grid-cols-[1fr_360px]", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          items.map((it) => /* @__PURE__ */ jsxs("div", { className: "flex gap-4 rounded-lg border border-border bg-card p-4", children: [
            /* @__PURE__ */ jsx(Link, { to: `/product/${it.product._id}`, className: "shrink-0", children: /* @__PURE__ */ jsx("img", { src: it.product.image, alt: it.product.name, className: "h-32 w-24 rounded object-cover" }) }),
            /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsx("p", { className: "text-sm font-bold", children: it.product.brand }),
              /* @__PURE__ */ jsx(Link, { to: `/product/${it.product._id}`, className: "text-sm text-muted-foreground hover:text-primary", children: it.product.name }),
              it.size && /* @__PURE__ */ jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
                "Size: ",
                /* @__PURE__ */ jsx("span", { className: "font-semibold text-foreground", children: it.size })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "mt-2 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxs("span", { className: "text-base font-bold", children: [
                  "\u20B9",
                  it.product.price
                ] }),
                it.product.mrp && /* @__PURE__ */ jsxs("span", { className: "text-sm text-muted-foreground line-through", children: [
                  "\u20B9",
                  it.product.mrp
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-center gap-3", children: [
                /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center rounded-full border border-border", children: [
                  /* @__PURE__ */ jsx("button", { onClick: () => updateQty(it.product._id, it.quantity - 1, it.size), className: "grid h-8 w-8 place-items-center hover:text-primary", children: /* @__PURE__ */ jsx(Minus, { className: "h-3 w-3" }) }),
                  /* @__PURE__ */ jsx("span", { className: "min-w-[2rem] text-center text-sm font-semibold", children: it.quantity }),
                  /* @__PURE__ */ jsx("button", { onClick: () => updateQty(it.product._id, it.quantity + 1, it.size), className: "grid h-8 w-8 place-items-center hover:text-primary", children: /* @__PURE__ */ jsx(Plus, { className: "h-3 w-3" }) })
                ] }),
                /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "sm", onClick: () => removeItem(it.product._id, it.size), className: "text-muted-foreground hover:text-destructive", children: [
                  /* @__PURE__ */ jsx(Trash2, { className: "mr-1 h-4 w-4" }),
                  " Remove"
                ] })
              ] })
            ] })
          ] }, it.product._id + (it.size || ""))),
          /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: clear, children: "Clear bag" })
        ] }),
        /* @__PURE__ */ jsxs("aside", { className: "h-fit rounded-lg border border-border bg-card p-5 lg:sticky lg:top-24", children: [
          /* @__PURE__ */ jsxs("h2", { className: "text-sm font-bold uppercase tracking-wider text-muted-foreground", children: [
            "Price Details (",
            count,
            " items)"
          ] }),
          /* @__PURE__ */ jsxs("dl", { className: "mt-4 space-y-2 text-sm", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsx("dt", { children: "Total MRP" }),
              /* @__PURE__ */ jsxs("dd", { children: [
                "\u20B9",
                total
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-emerald-600", children: [
              /* @__PURE__ */ jsx("dt", { children: "Discount" }),
              /* @__PURE__ */ jsxs("dd", { children: [
                "\u2212 \u20B9",
                discount
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsx("dt", { children: "Shipping" }),
              /* @__PURE__ */ jsx("dd", { className: shipping === 0 ? "text-emerald-600 font-semibold" : "", children: shipping === 0 ? "FREE" : `\u20B9${shipping}` })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4 flex justify-between border-t border-border pt-4 text-base font-bold", children: [
            /* @__PURE__ */ jsx("span", { children: "Total Amount" }),
            /* @__PURE__ */ jsxs("span", { children: [
              "\u20B9",
              grand
            ] })
          ] }),
          /* @__PURE__ */ jsx(Button, { className: "mt-5 w-full gradient-hero text-primary-foreground shadow-hover", size: "lg", children: "Place Order" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
};
var stdin_default = CartPage;
export {
  stdin_default as default
};
