// Serverless chat endpoint for the portfolio assistant (runs on Vercel, server-side only).
// It forwards the conversation to Groq's free LLM API with Kum's knowledge base as context.
// The API key lives in the GROQ_API_KEY environment variable and is never sent to the browser.

import { SYSTEM_PROMPT } from "./_knowledge.js";

// Groq is OpenAI-compatible. The function tries these models in order and uses the first that
// answers, so if one is retired or rate-limited it rotates to the next automatically.
// Verified live on Groq, December 2026. To refresh the list: GET https://api.groq.com/openai/v1/models
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODELS = [
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3.8-27b",
];

const MAX_TURNS = 8;        // how many past messages to keep for context
const MAX_CHARS = 1500;     // cap on a single user message

function readBody(req) {
  // Vercel usually parses JSON into req.body, but read the raw stream as a fallback.
  if (req.body && typeof req.body === "object") return Promise.resolve(req.body);
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      try { resolve(raw ? JSON.parse(raw) : {}); }
      catch { resolve({}); }
    });
    req.on("error", () => resolve({}));
  });
}

async function askGroq(model, messages, key) {
  const payload = {
    model,
    messages,
    temperature: 0.3,
    max_tokens: 1024,
  };
  // gpt-oss are reasoning models; keep reasoning minimal so the visible answer is not truncated.
  if (model.startsWith("openai/gpt-oss")) payload.reasoning_effort = "low";

  const res = await fetch(GROQ_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    const err = new Error(`Groq ${res.status}`);
    err.status = res.status;
    err.detail = detail;
    throw err;
  }

  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error("empty reply");
  return reply;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return res.status(500).json({
      error: "The assistant is not configured yet. Please email Kum at donalsienkum@gmail.com.",
    });
  }

  const body = await readBody(req);
  const incoming = Array.isArray(body.messages) ? body.messages : [];

  // Keep only clean user/assistant turns, trim length, and take the most recent ones.
  const history = incoming
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
    .slice(-MAX_TURNS);

  if (history.length === 0 || history[history.length - 1].role !== "user") {
    return res.status(400).json({ error: "No question provided." });
  }

  const messages = [{ role: "system", content: SYSTEM_PROMPT }, ...history];

  let lastErr = null;
  for (const model of MODELS) {
    try {
      const reply = await askGroq(model, messages, key);
      res.setHeader("Cache-Control", "no-store");
      return res.status(200).json({ reply });
    } catch (err) {
      lastErr = err;
      console.error(`Model ${model} failed:`, err.status || "", err.detail || err.message || err);
      // Try the next model for any failure (retired model, rate limit, transient error).
    }
  }

  console.error("All models failed. Last error:", lastErr?.status, lastErr?.detail || lastErr?.message);
  return res.status(502).json({
    error: "The assistant is having trouble right now. Please try again in a moment, or email donalsienkum@gmail.com.",
  });
}
