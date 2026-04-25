import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { uploadProductWithVerification } from "@/services/products";
import { AlertCircle, BadgeCheck, Upload } from "lucide-react";
const AdminUploadPage = () => {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("men");
  const [imageBase64, setImageBase64] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [verification, setVerification] = useState(null);
  const onFile = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      setImagePreview(result);
      setImageBase64(result);
    };
    reader.readAsDataURL(file);
  };
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!imageBase64) {
      toast({ title: "Please choose an image", variant: "destructive" });
      return;
    }
    setLoading(true);
    setVerification(null);
    try {
      const res = await uploadProductWithVerification({
        name,
        brand,
        price: Number(price),
        description,
        category,
        imageBase64
      });
      setVerification(res.verification);
      toast({ title: "Product uploaded", description: res.verification.message });
    } catch {
      toast({
        title: "Upload failed",
        description: "Could not reach the backend. Please start the MERN API server and try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold", children: "Admin \xB7 Upload Product" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Images are sent to the backend which uses Gemini Vision to detect the item type and flag mismatches." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-6 grid gap-8 lg:grid-cols-2", children: [
        /* @__PURE__ */ jsxs("form", { onSubmit, className: "space-y-4 rounded-xl border border-border bg-card p-6 shadow-card", children: [
          /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Label, { htmlFor: "brand", children: "Brand" }),
              /* @__PURE__ */ jsx(Input, { id: "brand", value: brand, onChange: (e) => setBrand(e.target.value), required: true })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Label, { htmlFor: "name", children: "Product name" }),
              /* @__PURE__ */ jsx(Input, { id: "name", value: name, onChange: (e) => setName(e.target.value), required: true })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Label, { htmlFor: "price", children: "Price (\u20B9)" }),
              /* @__PURE__ */ jsx(Input, { id: "price", type: "number", value: price, onChange: (e) => setPrice(e.target.value), required: true })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Label, { htmlFor: "cat", children: "Category" }),
              /* @__PURE__ */ jsxs("select", { id: "cat", value: category, onChange: (e) => setCategory(e.target.value), className: "mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm", children: [
                /* @__PURE__ */ jsx("option", { value: "men", children: "Men" }),
                /* @__PURE__ */ jsx("option", { value: "women", children: "Women" }),
                /* @__PURE__ */ jsx("option", { value: "kids", children: "Kids" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "desc", children: "Description" }),
            /* @__PURE__ */ jsx(Textarea, { id: "desc", value: description, onChange: (e) => setDescription(e.target.value), rows: 3 })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(Label, { children: "Product image" }),
            /* @__PURE__ */ jsxs("label", { className: "mt-1 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 p-6 text-center hover:border-primary", children: [
              /* @__PURE__ */ jsx(Upload, { className: "h-8 w-8 text-muted-foreground" }),
              /* @__PURE__ */ jsx("span", { className: "mt-2 text-sm font-medium", children: "Click to upload an image" }),
              /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: "JPG / PNG up to a few MB" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: (e) => e.target.files?.[0] && onFile(e.target.files[0])
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsx(Button, { type: "submit", disabled: loading, className: "w-full gradient-hero text-primary-foreground", children: loading ? "Verifying with AI\u2026" : "Upload + Verify" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl border border-border bg-card p-4", children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm font-bold", children: "Image preview" }),
            /* @__PURE__ */ jsx("div", { className: "mt-2 grid aspect-square place-items-center overflow-hidden rounded-lg bg-muted", children: imagePreview ? /* @__PURE__ */ jsx("img", { src: imagePreview, alt: "preview", className: "h-full w-full object-cover" }) : /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "No image yet" }) })
          ] }),
          verification && /* @__PURE__ */ jsxs(
            "div",
            {
              className: `rounded-xl border p-4 ${verification.isMismatch ? "border-destructive/40 bg-destructive/10" : "border-emerald-500/40 bg-emerald-500/10"}`,
              children: [
                /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2 font-semibold", children: verification.isMismatch ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(AlertCircle, { className: "h-5 w-5 text-destructive" }),
                  " ",
                  /* @__PURE__ */ jsx("span", { className: "text-destructive", children: "Mismatch detected" })
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(BadgeCheck, { className: "h-5 w-5 text-emerald-600" }),
                  " ",
                  /* @__PURE__ */ jsx("span", { className: "text-emerald-700", children: "AI Verified" })
                ] }) }),
                /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm", children: verification.message }),
                /* @__PURE__ */ jsxs("p", { className: "mt-1 text-xs text-muted-foreground", children: [
                  "Detected: ",
                  /* @__PURE__ */ jsx("strong", { children: verification.detectedCategory }),
                  " \xB7 Selected: ",
                  /* @__PURE__ */ jsx("strong", { children: category })
                ] }),
                verification.isMismatch && /* @__PURE__ */ jsxs("div", { className: "mt-3 flex gap-2", children: [
                  /* @__PURE__ */ jsx(Button, { size: "sm", variant: "outline", onClick: () => setCategory(verification.detectedCategory), children: "Auto-correct category" }),
                  /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", children: "Flag product" })
                ] })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
};
var stdin_default = AdminUploadPage;
export {
  stdin_default as default
};
