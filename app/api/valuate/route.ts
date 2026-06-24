import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { anthropic } from "@/lib/anthropic";

export const maxDuration = 60;

function extractJson(text: string): object | null {
  const clean = text.replace(/```json|```/g, "").trim();
  const match = clean.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const { itemInfo } = await req.json();

    if (!itemInfo) {
      return new Response(JSON.stringify({ error: "Missing itemInfo" }), { status: 400 });
    }

    const prompt = `You are a resale pricing expert with access to web search. Your job is to find REAL recent sold listings for this item and give a precise valuation.

Item: ${itemInfo.itemDescription}
Category: ${itemInfo.category}
Condition: ${itemInfo.condition} — ${itemInfo.conditionNotes}

Search eBay completed/sold listings, Poshmark sold comps, and Depop for this exact item. Use the search query: "${itemInfo.searchQuery}"

Also try variations if needed (e.g. without size, with different condition terms).

After searching, return ONLY a JSON object with no markdown fences and no other text:
{"estimatedValue":NUMBER,"valueLow":NUMBER,"valueHigh":NUMBER,"comparableSales":["description — $price platform date","..."],"reasoning":"2-3 sentences citing actual sales found","bestPlatform":"eBay|Poshmark|Facebook Marketplace|Depop|ThredUp|Local consignment|Donation only","sellability":"High|Medium|Low"}

All values must be numbers (no dollar signs). comparableSales must be real listings you found, not estimates.`;

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const send = (data: object) =>
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));

        try {
          send({ step: 2 });

          // Use beta API for web search access
          const response = await (anthropic as Anthropic).messages.create(
            {
              model: "claude-sonnet-4-6",
              max_tokens: 2000,
              tools: [{ type: "web_search_20250305" as const, name: "web_search" }],
              messages: [{ role: "user", content: prompt }],
            },
            { headers: { "anthropic-beta": "web-search-2025-03-05" } }
          );

          send({ step: 3 });

          // Collect all text blocks from the final response
          const allText = response.content
            .filter((b): b is Anthropic.TextBlock => b.type === "text")
            .map((b) => b.text)
            .join("\n");

          const result = extractJson(allText);

          if (!result) {
            // Log raw for debugging
            console.error("No JSON extracted. Raw response:", allText.slice(0, 500));
            throw new Error(`Could not parse valuation JSON. Raw: ${allText.slice(0, 200)}`);
          }

          send({ result });
          send({ done: true });
          controller.close();
        } catch (err) {
          console.error("valuate stream error:", err);
          send({ error: err instanceof Error ? err.message : String(err) });
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (err) {
    console.error("valuate error:", err);
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
}
