import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import api from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ReactMarkdown from "react-markdown";
const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! \u{1F44B} I'm your Myntra AI assistant. Ask me about products, outfit ideas, or recommendations like *'show men's shoes under \u20B92000'*." }
  ]);
  const scrollRef = useRef(null);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);
  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const { data } = await api.post("/chat", { messages: next });
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "I couldn't reach the chat service right now. Please make sure the backend is running and try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => setOpen((v) => !v),
        className: "fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full gradient-hero text-primary-foreground shadow-hover transition-smooth hover:scale-110",
        "aria-label": "Open chatbot",
        children: open ? /* @__PURE__ */ jsx(X, { className: "h-6 w-6" }) : /* @__PURE__ */ jsx(MessageCircle, { className: "h-6 w-6" })
      }
    ),
    open && /* @__PURE__ */ jsxs("div", { className: "fixed bottom-24 right-6 z-50 flex h-[520px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-xl border border-border bg-card shadow-hover animate-scale-in", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 gradient-hero px-4 py-3 text-primary-foreground", children: [
        /* @__PURE__ */ jsx(Sparkles, { className: "h-5 w-5" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm font-bold", children: "Myntra AI" }),
          /* @__PURE__ */ jsx("p", { className: "text-xs opacity-90", children: "Powered by Gemini" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { ref: scrollRef, className: "flex-1 space-y-3 overflow-y-auto bg-muted/30 p-4", children: [
        messages.map((m, i) => /* @__PURE__ */ jsx("div", { className: `flex ${m.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ jsx(
          "div",
          {
            className: `max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-background text-foreground rounded-bl-sm border border-border"}`,
            children: /* @__PURE__ */ jsx("div", { className: "prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1", children: /* @__PURE__ */ jsx(ReactMarkdown, { children: m.content }) })
          }
        ) }, i)),
        loading && /* @__PURE__ */ jsx("div", { className: "flex justify-start", children: /* @__PURE__ */ jsx("div", { className: "rounded-2xl rounded-bl-sm border border-border bg-background px-3 py-2", children: /* @__PURE__ */ jsxs("div", { className: "flex gap-1", children: [
          /* @__PURE__ */ jsx("span", { className: "h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:0ms]" }),
          /* @__PURE__ */ jsx("span", { className: "h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:150ms]" }),
          /* @__PURE__ */ jsx("span", { className: "h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:300ms]" })
        ] }) }) })
      ] }),
      /* @__PURE__ */ jsxs(
        "form",
        {
          onSubmit: (e) => {
            e.preventDefault();
            send();
          },
          className: "flex items-center gap-2 border-t border-border bg-card p-3",
          children: [
            /* @__PURE__ */ jsx(
              Input,
              {
                value: input,
                onChange: (e) => setInput(e.target.value),
                placeholder: "Ask about products\u2026",
                className: "flex-1"
              }
            ),
            /* @__PURE__ */ jsx(Button, { type: "submit", size: "icon", disabled: loading || !input.trim(), children: /* @__PURE__ */ jsx(Send, { className: "h-4 w-4" }) })
          ]
        }
      )
    ] })
  ] });
};
var stdin_default = Chatbot;
export {
  stdin_default as default
};
