import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Camera, CameraOff } from "lucide-react";
import { fetchProducts } from "@/services/products";
const TryOnPage = () => {
  const location = useLocation();
  const state = location.state;
  const [product, setProduct] = useState(state?.product || null);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const start = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStreaming(true);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Could not access camera";
      setError(message);
    }
  };
  const stop = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setStreaming(false);
  };
  useEffect(() => () => stop(), []);
  useEffect(() => {
    fetchProducts("all").then((list) => {
      setProducts(list);
      setProduct((current) => current || list[0] || null);
    }).finally(() => {
      setLoadingProducts(false);
    });
  }, []);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold", children: "Virtual Try-On" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Allow camera access and pick an outfit. We'll overlay it on your live feed." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-6 grid gap-6 lg:grid-cols-[1fr_320px]", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative aspect-video overflow-hidden rounded-xl border border-border bg-foreground", children: [
          /* @__PURE__ */ jsx("video", { ref: videoRef, className: "h-full w-full object-cover", muted: true, playsInline: true }),
          !streaming && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 grid place-items-center text-background", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsx(Camera, { className: "mx-auto h-12 w-12 opacity-70" }),
            /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm opacity-80", children: "Camera is off" })
          ] }) }),
          streaming && product && /* @__PURE__ */ jsx(
            "img",
            {
              src: product.image,
              alt: product.name,
              className: "pointer-events-none absolute left-1/2 top-1/2 max-h-[60%] max-w-[55%] -translate-x-1/2 -translate-y-1/2 mix-blend-multiply opacity-90 drop-shadow-2xl"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsx("div", { className: "flex gap-2", children: !streaming ? /* @__PURE__ */ jsxs(Button, { onClick: start, className: "gradient-hero text-primary-foreground", children: [
            /* @__PURE__ */ jsx(Camera, { className: "mr-2 h-4 w-4" }),
            " Start camera"
          ] }) : /* @__PURE__ */ jsxs(Button, { variant: "outline", onClick: stop, children: [
            /* @__PURE__ */ jsx(CameraOff, { className: "mr-2 h-4 w-4" }),
            " Stop"
          ] }) }),
          error && /* @__PURE__ */ jsx("p", { className: "text-sm text-destructive", children: error }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm font-bold uppercase tracking-wider", children: "Trying on" }),
            /* @__PURE__ */ jsx("div", { className: "mt-2 rounded-lg border border-border bg-card p-3", children: product ? /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx("img", { src: product.image, alt: product.name, className: "aspect-square w-full rounded object-cover" }),
              /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm font-bold", children: product.brand }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: product.name })
            ] }) : /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "No products available." }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm font-bold uppercase tracking-wider", children: "Switch outfit" }),
            /* @__PURE__ */ jsxs("div", { className: "mt-2 grid grid-cols-3 gap-2", children: [
              loadingProducts && /* @__PURE__ */ jsx("p", { className: "col-span-3 text-sm text-muted-foreground", children: "Loading products\u2026" }),
              !loadingProducts && products.slice(0, 9).map((p) => /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => setProduct(p),
                  className: `overflow-hidden rounded border-2 transition-smooth ${product?._id === p._id ? "border-primary" : "border-transparent hover:border-border"}`,
                  children: /* @__PURE__ */ jsx("img", { src: p.image, alt: p.name, className: "aspect-square w-full object-cover" })
                },
                p._id
              )),
              !loadingProducts && products.length === 0 && /* @__PURE__ */ jsx("p", { className: "col-span-3 text-sm text-muted-foreground", children: "No products to preview." })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
};
var stdin_default = TryOnPage;
export {
  stdin_default as default
};
