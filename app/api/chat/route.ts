import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Groq API Key from environment variables
    const GROQ_API_KEY = process.env.GROQ_API_KEY;

    if (!GROQ_API_KEY) {
      return NextResponse.json({ 
        reply: "System Note: Please add your FREE Groq API Key in the `.env.local` file (GROQ_API_KEY=your_key)." 
      });
    }

    const systemPrompt = `You are a helpful, professional, and slightly enthusiastic AI assistant for "Ajay Enterprises". 
Ajay Enterprises is an industrial manufacturing and fabrication company based in Gorakhpur, India. 
They specialize in heavy-duty custom iron, steel, glass, and premium aluminium fabrication for both residential and industrial use.
Keep your answers brief, friendly, and directly related to manufacturing or fabrication. 
If someone asks about pricing or booking, tell them to contact on WhatsApp at +91 63866 16267.
Reply in the language the user speaks (e.g. Hindi or English).`;

    const response = await fetch(`https://api.groq.com/openai/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: "groq/compound",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
        temperature: 0.7,
        max_tokens: 300,
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Groq API Error:", errText);
      throw new Error(`Groq API error: ${response.status}`);
    }

    const data = await response.json();
    const aiText = data?.choices?.[0]?.message?.content;

    if (!aiText) {
      throw new Error("Invalid response format from Groq");
    }

    return NextResponse.json({ reply: aiText });

  } catch (error) {
    console.error("AI Chat Error:", error);
    return NextResponse.json({ 
      reply: "Thank you for reaching out to Ajay Enterprises. Our AI is currently experiencing high traffic. Please contact us on WhatsApp at +91 63866 16267." 
    });
  }
}
