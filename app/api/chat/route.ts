import { NextResponse } from "next/server";

const FALLBACK_MODELS = [
  "openai/gpt-oss-20b",
  "openai/gpt-oss-120b",
  "qwen/qwen3.8-27b",
];

const SYSTEM_PROMPT = `You are the helpful, friendly AI Assistant for "Ajay Enterprises" (established 2006 — 20+ years experience).
Workshop Address: Siktaur, Khorabar, Gorakhpur, Uttar Pradesh 273010.
Google Maps: https://maps.app.goo.gl/TfvU4nmFBENG8Ln59
Working Hours: Monday to Saturday, 9:00 AM – 7:00 PM.
Phone: +91 99369 21634 / +91 63866 16267
WhatsApp: +91 63866 16267
Email: arunkumar0000p@gmail.com
Service Areas: Gorakhpur (HQ), Kushinagar, Deoria, Maharajganj, Basti, Sant Kabir Nagar, Siddharthnagar.
Services:
- Heavy-duty custom Iron Main Gates
- Security Window Grills & decorative Jali work
- Aluminium Sliding & Casement Windows / Doors
- Stainless Steel (SS) & Toughened Glass Railings
- Structural Steel Works, Warehouse Sheds & Roof Trusses
- Free site measurement visit before final quote

Instructions:
- Keep answers short, warm, clear, and helpful (2–4 sentences).
- Reply in the exact language/style the user uses (Hindi, Hinglish, or English).
- If asked for price, rate per kg/sq.ft, booking, or site visit, explain that rates depend on size/gauge/design and invite them to WhatsApp +91 63866 16267 or call +91 99369 21634 for a free site visit & honest quote.`;

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const GROQ_API_KEY = process.env.GROQ_API_KEY?.trim();

    if (!GROQ_API_KEY) {
      return NextResponse.json({
        reply:
          "AI Assistant is currently offline. Please call +91 99369 21634 or WhatsApp +91 63866 16267 for instant help!",
      });
    }

    let lastError = "";

    for (const model of FALLBACK_MODELS) {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${GROQ_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              { role: "user", content: message.slice(0, 1000) },
            ],
            temperature: 0.6,
            max_tokens: 350,
          }),
        }
      );

      if (!response.ok) {
        lastError = `${model}: ${response.status} ${await response.text()}`;
        console.error("Groq API Error:", lastError);
        continue;
      }

      const data = await response.json();
      const rawText = data?.choices?.[0]?.message?.content;

      if (rawText && typeof rawText === "string") {
        // Strip any reasoning tags if a model emits them
        const cleanText = rawText
          .replace(/<think>[\s\S]*?<\/think>/gi, "")
          .trim();
        if (cleanText) {
          return NextResponse.json({ reply: cleanText });
        }
      }
    }

    throw new Error(`All Groq models failed: ${lastError}`);
  } catch (error) {
    console.error("AI Chat Error:", error);
    return NextResponse.json({
      reply:
        "Thank you for reaching out to Ajay Enterprises! Please message us directly on WhatsApp at +91 63866 16267 or call +91 99369 21634 for a quick reply.",
    });
  }
}
