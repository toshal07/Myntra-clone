import { jsx, jsxs } from "react/jsx-runtime";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, User, LogOut, Sparkles } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
const Navbar = () => {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const navClass = ({ isActive }) => `text-sm font-bold uppercase tracking-wider transition-smooth hover:text-primary ${isActive ? "text-primary" : "text-foreground"}`;
  const onSearch = (e) => {
    e.preventDefault();
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80", children: [
    /* @__PURE__ */ jsxs("div", { className: "container mx-auto flex h-16 items-center gap-4 md:gap-8 px-4", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-md gradient-hero", children: /* @__PURE__ */ jsx(Sparkles, { className: "h-5 w-5 text-primary-foreground" }) }),
        /* @__PURE__ */ jsx("span", { className: "hidden sm:block text-2xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent", children: "Myntra" })
      ] }),
      /* @__PURE__ */ jsxs("nav", { className: "hidden md:flex items-center gap-6", children: [
        /* @__PURE__ */ jsx(NavLink, { to: "/men", className: navClass, children: "Men" }),
        /* @__PURE__ */ jsx(NavLink, { to: "/women", className: navClass, children: "Women" }),
        /* @__PURE__ */ jsx(NavLink, { to: "/kids", className: navClass, children: "Kids" }),
        /* @__PURE__ */ jsx(NavLink, { to: "/tryon", className: navClass, children: "Try-On" }),
        /* @__PURE__ */ jsx(NavLink, { to: "/admin", className: navClass, children: "Admin" })
      ] }),
      /* @__PURE__ */ jsx("form", { onSubmit: onSearch, className: "flex-1 max-w-xl", children: /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
        /* @__PURE__ */ jsx(
          Input,
          {
            value: q,
            onChange: (e) => setQ(e.target.value),
            placeholder: "Search for products, brands and more",
            className: "pl-9 bg-muted border-transparent focus-visible:bg-background"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
        user ? /* @__PURE__ */ jsxs("div", { className: "hidden sm:flex items-center gap-1", children: [
          /* @__PURE__ */ jsxs("span", { className: "text-sm font-medium px-2", children: [
            "Hi, ",
            user.name.split(" ")[0]
          ] }),
          /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon", onClick: logout, "aria-label": "Logout", children: /* @__PURE__ */ jsx(LogOut, { className: "h-5 w-5" }) })
        ] }) : /* @__PURE__ */ jsx(Button, { asChild: true, variant: "ghost", size: "icon", "aria-label": "Profile", children: /* @__PURE__ */ jsx(Link, { to: "/login", children: /* @__PURE__ */ jsx(User, { className: "h-5 w-5" }) }) }),
        /* @__PURE__ */ jsx(Button, { asChild: true, variant: "ghost", size: "icon", className: "relative", "aria-label": "Cart", children: /* @__PURE__ */ jsxs(Link, { to: "/cart", children: [
          /* @__PURE__ */ jsx(ShoppingBag, { className: "h-5 w-5" }),
          count > 0 && /* @__PURE__ */ jsx("span", { className: "absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground", children: count })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "md:hidden flex items-center justify-around border-t border-border py-2", children: [
      /* @__PURE__ */ jsx(NavLink, { to: "/men", className: navClass, children: "Men" }),
      /* @__PURE__ */ jsx(NavLink, { to: "/women", className: navClass, children: "Women" }),
      /* @__PURE__ */ jsx(NavLink, { to: "/kids", className: navClass, children: "Kids" }),
      /* @__PURE__ */ jsx(NavLink, { to: "/tryon", className: navClass, children: "Try-On" })
    ] })
  ] });
};
var stdin_default = Navbar;
export {
  stdin_default as default
};
