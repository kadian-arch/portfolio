import { useState, useRef, useEffect, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, ShieldCheck } from "lucide-react";

const GREETING =
  "Hi, I'm Kum's assistant. Ask me about his projects, skills, experience, or how to reach him.";

const SUGGESTIONS = [
  "What is Bastion IDS?",
  "Is Kum open to work?",
  "What are his main skills?",
  "Tell me about CheckAm",
];

// Render plain text with clickable links/emails and **bold**, without dangerouslySetInnerHTML.
function renderRich(text, keyPrefix) {
  const boldSplit = text.split(/(\*\*[^*]+\*\*)/g);
  return boldSplit.map((chunk, i) => {
    if (/^\*\*[^*]+\*\*$/.test(chunk)) {
      return (
        <strong key={`${keyPrefix}-b${i}`} className="font-semibold text-ink">
          {chunk.slice(2, -2)}
        </strong>
      );
    }
    const parts = chunk.split(/(\bhttps?:\/\/[^\s)]+|\b[\w.+-]+@[\w-]+\.[\w.-]+\b|\bwww\.[^\s)]+)/g);
    return (
      <Fragment key={`${keyPrefix}-t${i}`}>
        {parts.map((p, j) => {
          if (!p) return null;
          const isEmail = /^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(p);
          const isUrl = /^(https?:\/\/|www\.)/.test(p);
          if (isEmail) {
            return (
              <a key={j} href={`mailto:${p}`} className="text-accent underline underline-offset-2 hover:text-white">
                {p}
              </a>
            );
          }
          if (isUrl) {
            const href = p.startsWith("http") ? p : `https://${p}`;
            return (
              <a key={j} href={href} target="_blank" rel="noreferrer"
                className="text-accent underline underline-offset-2 hover:text-white break-all">
                {p}
              </a>
            );
          }
          return <Fragment key={j}>{p}</Fragment>;
        })}
      </Fragment>
    );
  });
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 py-1" aria-label="Assistant is typing">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-accent"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]); // {role, content}
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  async function send(text) {
    const q = (text ?? input).trim();
    if (!q || loading) return;
    const next = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json().catch(() => ({}));
      const reply =
        data.reply ||
        data.error ||
        "Sorry, I could not answer that. Please email Kum at donalsienkum@gmail.com.";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "I could not reach the server. Please email donalsienkum@gmail.com." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <>
      {/* Launcher */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close assistant" : "Open assistant"}
        className={`fixed bottom-5 right-5 z-[60] w-14 h-14 rounded-full flex items-center justify-center
                   bg-accent text-base shadow-lg shadow-accent/30 hover:bg-white transition-colors ${
                     open ? "" : "animate-glowpulse"
                   }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "x" : "chat"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {open ? <X size={22} /> : <MessageSquare size={22} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed z-[60] bg-panel border border-edge rounded-2xl shadow-2xl shadow-black/50
                       flex flex-col overflow-hidden
                       bottom-24 right-5 left-5 sm:left-auto sm:w-[380px]
                       h-[72vh] max-h-[560px]"
            role="dialog"
            aria-label="Portfolio assistant"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-edge bg-base/40">
              <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                <ShieldCheck size={18} className="text-accent" />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="font-display text-ink font-extrabold text-sm">Portfolio assistant</p>
                <p className="text-[11px] font-mono flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-faint tracking-wider">online</span>
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="ml-auto text-faint hover:text-ink transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {/* Greeting */}
              <div className="flex">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-base/60 border border-edge px-3.5 py-2.5 text-[13.5px] leading-relaxed text-muted">
                  {GREETING}
                </div>
              </div>

              {messages.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="text-[12px] px-3 py-1.5 rounded-full border border-edge text-muted
                                 hover:border-accent hover:text-accent transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={
                      m.role === "user"
                        ? "max-w-[85%] rounded-2xl rounded-tr-sm bg-accent text-base px-3.5 py-2.5 text-[13.5px] leading-relaxed font-medium"
                        : "max-w-[85%] rounded-2xl rounded-tl-sm bg-base/60 border border-edge px-3.5 py-2.5 text-[13.5px] leading-relaxed text-muted whitespace-pre-wrap"
                    }
                  >
                    {m.role === "assistant" ? renderRich(m.content, `m${i}`) : m.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-tl-sm bg-base/60 border border-edge px-3.5 py-2">
                    <TypingDots />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-edge p-3 bg-base/40">
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  rows={1}
                  placeholder="Ask a question..."
                  className="flex-1 resize-none max-h-28 bg-base border border-edge rounded-xl px-3 py-2.5
                             text-[13.5px] text-ink placeholder:text-faint outline-none
                             focus:border-accent/60 transition-colors"
                />
                <button
                  onClick={() => send()}
                  disabled={loading || !input.trim()}
                  aria-label="Send"
                  className="w-10 h-10 rounded-xl bg-accent text-base flex items-center justify-center shrink-0
                             hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="text-faint text-[10px] mt-2 text-center">
                AI assistant. For anything important, email{" "}
                <a href="mailto:donalsienkum@gmail.com" className="text-faint underline hover:text-accent">
                  donalsienkum@gmail.com
                </a>
                .
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
