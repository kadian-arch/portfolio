// Serverless chat endpoint for the portfolio assistant (runs on Vercel, server-side only).
// It forwards the conversation to Groq's free LLM API with Kum's knowledge base as context.
// The API key lives in the GROQ_API_KEY environment variable and is never sent to the browser.

import { SYSTEM_PROMPT } from "./_knowledge.js";

// Groq is OpenAI-compatible. Swap MODEL for any current Groq chat model if this one is retired.
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";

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

  try {
    const upstream = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        temperature: 0.3,
        max_tokens: 600,
      }),
    });

    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => "");
      console.error("Groq error", upstream.status, detail);
      return res.status(502).json({
        error: "The assistant is having trouble right now. Please try again, or email donalsienkum@gmail.com.",
      });
    }

    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return res.status(502).json({ error: "The assistant returned an empty reply. Please try again." });
    }

    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ reply });
  } catch (err) {
    console.error("Chat handler failure", err);
    return res.status(500).json({
      error: "Something went wrong reaching the assistant. Please email donalsienkum@gmail.com.",
    });
  }
}
