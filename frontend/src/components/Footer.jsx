import { jsx, jsxs } from "react/jsx-runtime";
const Footer = () => /* @__PURE__ */ jsxs("footer", { className: "mt-16 border-t border-border bg-muted/30", children: [
  /* @__PURE__ */ jsxs("div", { className: "container mx-auto grid gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { className: "mb-3 text-sm font-bold uppercase tracking-wider", children: "Online Shopping" }),
      /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsx("li", { children: "Men" }),
        /* @__PURE__ */ jsx("li", { children: "Women" }),
        /* @__PURE__ */ jsx("li", { children: "Kids" }),
        /* @__PURE__ */ jsx("li", { children: "Home & Living" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { className: "mb-3 text-sm font-bold uppercase tracking-wider", children: "Customer Policies" }),
      /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsx("li", { children: "Contact Us" }),
        /* @__PURE__ */ jsx("li", { children: "FAQ" }),
        /* @__PURE__ */ jsx("li", { children: "T&C" }),
        /* @__PURE__ */ jsx("li", { children: "Returns" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { className: "mb-3 text-sm font-bold uppercase tracking-wider", children: "Experience" }),
      /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsx("li", { children: "AI Assistant" }),
        /* @__PURE__ */ jsx("li", { children: "Virtual Try-On" }),
        /* @__PURE__ */ jsx("li", { children: "Smart Search" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { className: "mb-3 text-sm font-bold uppercase tracking-wider", children: "Keep In Touch" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Trends, drops and offers, straight to your inbox." })
    ] })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "border-t border-border py-4 text-center text-xs text-muted-foreground", children: [
    "\xA9 ",
    (/* @__PURE__ */ new Date()).getFullYear(),
    " Myntra Clone \u2014 Built with React, Tailwind & \u2764\uFE0F"
  ] })
] });
var stdin_default = Footer;
export {
  stdin_default as default
};
