import { jsx, jsxs } from "react/jsx-runtime";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import AuthPage from "./pages/AuthPage";
import TryOnPage from "./pages/TryOnPage";
import AdminUploadPage from "./pages/AdminUploadPage";
import NotFound from "./pages/NotFound.jsx";
const queryClient = new QueryClient();
const App = () => /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsx(AuthProvider, { children: /* @__PURE__ */ jsxs(CartProvider, { children: [
  /* @__PURE__ */ jsx(Toaster, {}),
  /* @__PURE__ */ jsx(Sonner, {}),
  /* @__PURE__ */ jsx(BrowserRouter, { children: /* @__PURE__ */ jsxs(Routes, { children: [
    /* @__PURE__ */ jsx(Route, { path: "/", element: /* @__PURE__ */ jsx(HomePage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "/men", element: /* @__PURE__ */ jsx(CategoryPage, { category: "men" }) }),
    /* @__PURE__ */ jsx(Route, { path: "/women", element: /* @__PURE__ */ jsx(CategoryPage, { category: "women" }) }),
    /* @__PURE__ */ jsx(Route, { path: "/kids", element: /* @__PURE__ */ jsx(CategoryPage, { category: "kids" }) }),
    /* @__PURE__ */ jsx(Route, { path: "/search", element: /* @__PURE__ */ jsx(CategoryPage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "/product/:id", element: /* @__PURE__ */ jsx(ProductDetailsPage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "/cart", element: /* @__PURE__ */ jsx(CartPage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "/login", element: /* @__PURE__ */ jsx(AuthPage, { mode: "login" }) }),
    /* @__PURE__ */ jsx(Route, { path: "/register", element: /* @__PURE__ */ jsx(AuthPage, { mode: "register" }) }),
    /* @__PURE__ */ jsx(Route, { path: "/tryon", element: /* @__PURE__ */ jsx(TryOnPage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "/admin", element: /* @__PURE__ */ jsx(AdminUploadPage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "*", element: /* @__PURE__ */ jsx(NotFound, {}) })
  ] }) })
] }) }) }) });
var stdin_default = App;
export {
  stdin_default as default
};
