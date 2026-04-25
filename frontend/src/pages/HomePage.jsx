import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight, Tag, Truck, ShieldCheck, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import ProductCard from "@/components/ProductCard";
import { ProductGridSkeleton } from "@/components/ProductSkeleton";
import { Button } from "@/components/ui/button";
import { fetchProducts } from "@/services/products";
import heroBanner from "@/assets/hero-banner.jpg";
import catMen from "@/assets/cat-men.jpg";
import catWomen from "@/assets/cat-women.jpg";
import catKids from "@/assets/cat-kids.jpg";
const HomePage = () => {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchProducts("all").then((p) => {
      setTrending(p.slice(0, 8));
    }).finally(() => {
      setLoading(false);
    });
  }, []);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx("div", { className: "gradient-banner py-2 text-center text-sm font-semibold text-primary-foreground", children: "\u{1F389} Flat \u20B9400 OFF on your first order \xB7 Free shipping over \u20B9999 \xB7 Easy 30-day returns" }),
    /* @__PURE__ */ jsxs("section", { className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: heroBanner,
          alt: "Myntra fashion sale hero banner",
          width: 1920,
          height: 800,
          className: "h-[55vh] min-h-[420px] w-full object-cover"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-xl animate-slide-up", children: [
        /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary", children: [
          /* @__PURE__ */ jsx(Sparkles, { className: "h-3 w-3" }),
          " AI-powered shopping"
        ] }),
        /* @__PURE__ */ jsxs("h1", { className: "mt-4 text-5xl font-extrabold leading-tight md:text-6xl", children: [
          "Flat ",
          /* @__PURE__ */ jsx("span", { className: "bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent", children: "\u20B9400 OFF" }),
          /* @__PURE__ */ jsx("br", {}),
          "on your first order"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-lg text-muted-foreground", children: "Discover trending styles for Men, Women & Kids. Try outfits with our virtual try-on, get instant outfit advice from our AI stylist." }),
        /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsx(Button, { asChild: true, size: "lg", className: "gradient-hero text-primary-foreground shadow-hover", children: /* @__PURE__ */ jsxs(Link, { to: "/men", children: [
            "Shop Men ",
            /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
          ] }) }),
          /* @__PURE__ */ jsx(Button, { asChild: true, size: "lg", variant: "outline", children: /* @__PURE__ */ jsxs(Link, { to: "/women", children: [
            "Shop Women ",
            /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
          ] }) })
        ] })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "container mx-auto px-4 py-12", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-6 text-3xl font-bold", children: "Shop by Category" }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-4 sm:grid-cols-3", children: [
        { to: "/men", title: "Men", img: catMen, tag: "Up to 60% off" },
        { to: "/women", title: "Women", img: catWomen, tag: "New arrivals" },
        { to: "/kids", title: "Kids", img: catKids, tag: "From \u20B9299" }
      ].map((c) => /* @__PURE__ */ jsxs(
        Link,
        {
          to: c.to,
          className: "group relative block overflow-hidden rounded-xl shadow-card transition-smooth hover:shadow-hover",
          children: [
            /* @__PURE__ */ jsx("img", { src: c.img, alt: c.title, loading: "lazy", className: "aspect-[4/5] w-full object-cover transition-smooth group-hover:scale-105" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" }),
            /* @__PURE__ */ jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-5 text-background", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-widest opacity-90", children: c.tag }),
              /* @__PURE__ */ jsx("h3", { className: "text-3xl font-extrabold", children: c.title })
            ] })
          ]
        },
        c.to
      )) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "container mx-auto grid gap-4 px-4 py-6 sm:grid-cols-3", children: [
      { Icon: Tag, t: "Best Prices", d: "Lowest prices guaranteed" },
      { Icon: Truck, t: "Free Shipping", d: "On orders above \u20B9999" },
      { Icon: ShieldCheck, t: "AI Verified", d: "Every product checked" }
    ].map(({ Icon, t, d }) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-lg border border-border bg-card p-4", children: [
      /* @__PURE__ */ jsx("div", { className: "grid h-10 w-10 place-items-center rounded-md bg-primary/10 text-primary", children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold", children: t }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: d })
      ] })
    ] }, t)) }),
    /* @__PURE__ */ jsxs("section", { className: "container mx-auto px-4 py-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-6 flex items-end justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "text-3xl font-bold", children: "Trending Now" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "What everyone's loving this week" })
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/men", className: "text-sm font-semibold text-primary hover:underline", children: "View all \u2192" })
      ] }),
      loading ? /* @__PURE__ */ jsx(ProductGridSkeleton, {}) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4", children: trending.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p._id)) })
    ] }),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(Chatbot, {})
  ] });
};
var stdin_default = HomePage;
export {
  stdin_default as default
};
