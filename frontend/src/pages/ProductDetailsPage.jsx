import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Star, ShoppingBag, Camera, Truck, RotateCcw, BadgeCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { fetchProductById } from "@/services/products";
import { useCart } from "@/context/CartContext";
const ProductDetailsPage = () => {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [size, setSize] = useState();
  useEffect(() => {
    setLoading(true);
    fetchProductById(id).then((p) => {
      setProduct(p);
      setSize(p?.sizes?.[0]);
      setLoading(false);
    });
  }, [id]);
  if (loading) {
    return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
      /* @__PURE__ */ jsx(Navbar, {}),
      /* @__PURE__ */ jsxs("div", { className: "container mx-auto grid animate-pulse gap-8 px-4 py-8 md:grid-cols-2", children: [
        /* @__PURE__ */ jsx("div", { className: "aspect-square rounded-lg bg-muted" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsx("div", { className: "h-6 w-1/3 rounded bg-muted" }),
          /* @__PURE__ */ jsx("div", { className: "h-8 w-2/3 rounded bg-muted" }),
          /* @__PURE__ */ jsx("div", { className: "h-20 rounded bg-muted" })
        ] })
      ] })
    ] });
  }
  if (!product) {
    return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
      /* @__PURE__ */ jsx(Navbar, {}),
      /* @__PURE__ */ jsxs("div", { className: "container mx-auto py-20 text-center", children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold", children: "Product not found" }),
        /* @__PURE__ */ jsx(Link, { to: "/", className: "mt-4 inline-block text-primary hover:underline", children: "\u2190 Back home" })
      ] })
    ] });
  }
  const off = product.mrp ? Math.round((product.mrp - product.price) / product.mrp * 100) : 0;
  const handleAdd = () => {
    if (product.sizes?.length && !size) {
      toast({ title: "Please select a size", variant: "destructive" });
      return;
    }
    addItem(product, size);
    toast({ title: "Added to cart", description: `${product.name} (${size || "\u2014"})` });
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxs("nav", { className: "mb-4 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsx(Link, { to: "/", className: "hover:underline", children: "Home" }),
        " /",
        " ",
        /* @__PURE__ */ jsx(Link, { to: `/${product.category}`, className: "hover:underline capitalize", children: product.category }),
        " /",
        " ",
        /* @__PURE__ */ jsx("span", { className: "text-foreground", children: product.name })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-8 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-lg bg-muted", children: /* @__PURE__ */ jsx("img", { src: product.image, alt: product.name, className: "h-full w-full object-cover" }) }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-4 gap-2", children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsx("div", { className: "aspect-square overflow-hidden rounded bg-muted", children: /* @__PURE__ */ jsx("img", { src: product.image, alt: "", className: "h-full w-full object-cover opacity-80" }) }, i)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "animate-fade-in", children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm font-bold uppercase tracking-wider text-muted-foreground", children: product.brand }),
          /* @__PURE__ */ jsx("h1", { className: "mt-1 text-2xl font-bold md:text-3xl", children: product.name }),
          product.rating && /* @__PURE__ */ jsxs("div", { className: "mt-2 inline-flex items-center gap-1 rounded border border-border bg-background px-2 py-1 text-sm font-semibold", children: [
            product.rating,
            " ",
            /* @__PURE__ */ jsx(Star, { className: "h-3 w-3 fill-current text-secondary" }),
            /* @__PURE__ */ jsx("span", { className: "ml-2 text-muted-foreground", children: "| 1.2k Ratings" })
          ] }),
          product.aiVerified && /* @__PURE__ */ jsxs("div", { className: "mt-3 inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary", children: [
            /* @__PURE__ */ jsx(BadgeCheck, { className: "h-3 w-3" }),
            " AI Verified Listing"
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-baseline gap-3 border-t border-border pt-4", children: [
            /* @__PURE__ */ jsxs("span", { className: "text-3xl font-bold", children: [
              "\u20B9",
              product.price
            ] }),
            product.mrp && /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsxs("span", { className: "text-lg text-muted-foreground line-through", children: [
                "\u20B9",
                product.mrp
              ] }),
              /* @__PURE__ */ jsxs("span", { className: "font-semibold text-destructive", children: [
                "(",
                off,
                "% OFF)"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm font-semibold text-emerald-600", children: "inclusive of all taxes" }),
          product.sizes && product.sizes.length > 0 && /* @__PURE__ */ jsxs("div", { className: "mt-6", children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm font-bold uppercase tracking-wider", children: "Select Size" }),
            /* @__PURE__ */ jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: product.sizes.map((s) => /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setSize(s),
                className: `min-w-[3rem] rounded-full border-2 px-4 py-2 text-sm font-semibold transition-smooth ${size === s ? "border-primary text-primary" : "border-border hover:border-foreground"}`,
                children: s
              },
              s
            )) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxs(Button, { size: "lg", onClick: handleAdd, className: "gradient-hero text-primary-foreground shadow-hover", children: [
              /* @__PURE__ */ jsx(ShoppingBag, { className: "mr-2 h-4 w-4" }),
              " Add to Cart"
            ] }),
            /* @__PURE__ */ jsxs(Button, { size: "lg", variant: "outline", onClick: () => navigate("/tryon", { state: { product } }), children: [
              /* @__PURE__ */ jsx(Camera, { className: "mr-2 h-4 w-4" }),
              " Try On"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-6 grid gap-3 rounded-lg border border-border bg-muted/30 p-4 sm:grid-cols-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
              /* @__PURE__ */ jsx(Truck, { className: "h-4 w-4 text-primary" }),
              " Free shipping"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
              /* @__PURE__ */ jsx(RotateCcw, { className: "h-4 w-4 text-primary" }),
              " 30-day returns"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
              /* @__PURE__ */ jsx(BadgeCheck, { className: "h-4 w-4 text-primary" }),
              " 100% genuine"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8", children: [
            /* @__PURE__ */ jsx("h2", { className: "text-base font-bold", children: "Product Details" }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: product.description })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(Chatbot, {})
  ] });
};
var stdin_default = ProductDetailsPage;
export {
  stdin_default as default
};
