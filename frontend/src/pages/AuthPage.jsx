import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
const AuthPage = ({ mode }) => {
  const { login, register, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (mode === "login") await login(email, password);
      else await register(name, email, password);
      toast({ title: mode === "login" ? "Welcome back!" : "Account created" });
      navigate("/");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Authentication failed";
      toast({ title: "Authentication failed", description: message, variant: "destructive" });
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx("div", { className: "container mx-auto grid place-items-center px-4 py-16", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-card", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold", children: mode === "login" ? "Login" : "Create account" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: mode === "login" ? "Welcome back to Myntra" : "Join the style revolution" }),
      /* @__PURE__ */ jsxs("form", { onSubmit, className: "mt-6 space-y-4", children: [
        mode === "register" && /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "name", children: "Name" }),
          /* @__PURE__ */ jsx(Input, { id: "name", value: name, onChange: (e) => setName(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "email", children: "Email" }),
          /* @__PURE__ */ jsx(Input, { id: "email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ jsx(Input, { id: "password", type: "password", value: password, onChange: (e) => setPassword(e.target.value), required: true, minLength: 4 })
        ] }),
        /* @__PURE__ */ jsx(Button, { type: "submit", disabled: loading, className: "w-full gradient-hero text-primary-foreground", children: loading ? "Please wait\u2026" : mode === "login" ? "Login" : "Sign up" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-center text-sm text-muted-foreground", children: mode === "login" ? /* @__PURE__ */ jsxs(Fragment, { children: [
        "New here? ",
        /* @__PURE__ */ jsx(Link, { to: "/register", className: "font-semibold text-primary hover:underline", children: "Create account" })
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        "Already have an account? ",
        /* @__PURE__ */ jsx(Link, { to: "/login", className: "font-semibold text-primary hover:underline", children: "Login" })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
};
var stdin_default = AuthPage;
export {
  stdin_default as default
};
