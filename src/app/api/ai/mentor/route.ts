import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

/**
 * AI Moral Mentor — answers moral/Islamic questions, suggests good habits,
 * and motivates students.
 *
 * Uses the Vercel AI Gateway if AI_GATEWAY_API_KEY (or an OpenAI/Anthropic key)
 * is configured. Falls back to a rule-based response otherwise so the feature
 * is always demoable locally.
 */

const SYSTEM_PROMPT = `You are the "Noon Moral Mentor", a warm, encouraging Islamic moral-education assistant for school students. Answer respectfully and age-appropriately, grounded in authentic Islamic values, good character (akhlaq), and practical daily habits. Keep answers concise (3-5 sentences), positive, and actionable. If asked something outside education/morals or inappropriate, gently redirect.`;

function fallbackReply(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("prayer") || m.includes("salah") || m.includes("namaz"))
    return "Salah is a beautiful daily anchor. Try praying on time, even just being ready a few minutes early. Mark it in your Habit Tracker each day — small consistent steps build a strong streak. May Allah make it easy for you!";
  if (m.includes("quran"))
    return "Reading even a few verses of the Qur'an daily nurtures the heart. Start with 5 minutes after Fajr or before bed, reflect on one meaning, and log it in your tracker. Consistency matters more than quantity.";
  if (m.includes("angry") || m.includes("anger"))
    return "The Prophet ﷺ taught us that the strong person controls themselves when angry. Pause, take a breath, seek refuge in Allah, and respond with calm words. You're growing in character every time you choose patience.";
  return "That's a thoughtful question. Focus on sincerity, kindness, and steady daily habits — pray on time, be honest, help your parents, and learn a little each day. Keep logging your good deeds; every small effort counts. 🌱";
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { message } = await req.json().catch(() => ({ message: "" }));
  if (!message || typeof message !== "string") {
    return NextResponse.json({ error: "Message required" }, { status: 400 });
  }

  const hasKey =
    process.env.AI_GATEWAY_API_KEY ||
    process.env.OPENAI_API_KEY ||
    process.env.ANTHROPIC_API_KEY;

  if (!hasKey) {
    return NextResponse.json({ reply: fallbackReply(message), source: "fallback" });
  }

  try {
    // Vercel AI Gateway — OpenAI-compatible endpoint, plain "provider/model" string.
    const res = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.AI_GATEWAY_API_KEY}`,
      },
      body: JSON.stringify({
        model: "anthropic/claude-haiku-4-5",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message },
        ],
        max_tokens: 300,
      }),
    });
    if (!res.ok) throw new Error(`Gateway ${res.status}`);
    const data = await res.json();
    const reply =
      data.choices?.[0]?.message?.content?.trim() || fallbackReply(message);
    return NextResponse.json({ reply, source: "ai" });
  } catch {
    return NextResponse.json({ reply: fallbackReply(message), source: "fallback" });
  }
}
