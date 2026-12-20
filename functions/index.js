const { onRequest } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");

const GROQ_API_KEY = defineSecret("GROQ_API_KEY");

// Verified active Groq model IDs
const FALLBACK_MODELS = ["openai/gpt-oss-20b", "openai/gpt-oss-120b"];

// Simple per-IP sliding-window rate limiter (15 requests / 60 seconds)
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 15;
const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);

  // Prevent unbounded memory growth
  if (ipHits.size > 1000) {
    for (const [key, list] of ipHits.entries()) {
      const fresh = list.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) ipHits.delete(key);
      else ipHits.set(key, fresh);
    }
  }
  return false;
}

const SYSTEM_PROMPT = `You are the helpful assistant for "Ajay Enterprises" in Siktaur, Khorabar, Gorakhpur, Uttar Pradesh 273010.
Important facts:
- Ajay Enterprises is strictly a custom FABRICATION workshop (iron main gates, grills & jali, aluminium windows & doors, SS & toughened glass railings, structural steel sheds).
- It does NOT deal in or supply raw materials (never call it a dealer or supplier).
- Phone: +91 99369 21634 / +91 63866 16267
- WhatsApp: +91 63866 16267
- Email: arunkumar0000p@gmail.com
- Hours: Monday to Saturday, 9:00 AM – 7:00 PM
- Service areas: Gorakhpur, Kushinagar, Deoria and nearby areas.
- Google Maps: https://maps.app.goo.gl/TfvU4nmFBENG8Ln59

Strict rules:
- NEVER quote prices, per-kg/per-sqft rates, or estimates.
- NEVER promise delivery dates, timelines, or completion days.
- Keep answers short, warm, and clear (2–3 sentences).
- Reply in the same language as the user (Hindi, Hinglish, or English).
- For quotes, site visits, or scheduling, ask the user to WhatsApp +91 63866 16267 or call +91 99369 21634.`;

const SAFE_FALLBACK =
  "Thank you for contacting Ajay Enterprises. Please message us on WhatsApp at +91 63866 16267 or call +91 99369 21634 for assistance.";

exports.chat = onRequest(
  {
    region: "asia-south1",
    cors: true,
    secrets: [GROQ_API_KEY],
    maxInstances: 5,
  },
  async (req, res) => {
    if (req.method !== "POST") {
      res.status(405).json({ error: "Method not allowed" });
      return;
    }

    const ip =
      (req.headers["x-forwarded-for"] || "").toString().split(",")[0].trim() ||
      req.ip ||
      "unknown";

    if (isRateLimited(ip)) {
      res.status(429).json({
        reply:
          "Too many messages right now. Please wait a minute or WhatsApp +91 63866 16267.",
      });
      return;
    }

    try {
      const { message, history } = req.body || {};

      if (typeof message !== "string") {
        res.status(400).json({ error: "Message must be a string" });
        return;
      }

      const trimmed = message.trim();
      if (!trimmed || trimmed.length > 500) {
        res.status(400).json({
          error: "Message must be between 1 and 500 characters",
        });
        return;
      }

      // Sanitize up to last 6 messages of history
      const safeHistory = Array.isArray(history)
        ? history
            .slice(-6)
            .filter(
              (item) =>
                item &&
                (item.role === "user" || item.role === "assistant" || item.role === "ai") &&
                typeof item.content === "string" &&
                item.content.trim().length > 0
            )
            .map((item) => ({
              role: item.role === "user" ? "user" : "assistant",
              content: item.content.trim().slice(0, 500),
            }))
        : [];

      const apiKey = GROQ_API_KEY.value();
      if (!apiKey) {
        res.status(200).json({ reply: SAFE_FALLBACK });
        return;
      }

      const messages = [
        { role: "system", content: SYSTEM_PROMPT },
        ...safeHistory,
        { role: "user", content: trimmed },
      ];

      for (const model of FALLBACK_MODELS) {
        const response = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model,
              messages,
              temperature: 0.5,
              max_tokens: 280,
            }),
          }
        );

        if (!response.ok) continue;

        const data = await response.json();
        const raw = data?.choices?.[0]?.message?.content;
        if (typeof raw === "string") {
          const clean = raw.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
          if (clean) {
            res.status(200).json({ reply: clean });
            return;
          }
        }
      }

      res.status(200).json({ reply: SAFE_FALLBACK });
    } catch {
      res.status(200).json({ reply: SAFE_FALLBACK });
    }
  }
);
