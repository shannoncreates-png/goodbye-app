import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { anthropic } from "@/lib/anthropic";

export async function POST(req: NextRequest) {
  try {
    const { itemInfo } = await req.json();

    if (!itemInfo) {
      return new Response(JSON.stringify({ error: "Missing itemInfo" }), { status: 400 });
    }

    const prompt = `You are a resale pricing expert. Search for current sold listings to value this item:

Item: ${itemInfo.itemDescription}
Category: ${itemInfo.category}
Condition: ${itemInfo.condition} — ${itemInfo.conditionNotes}
Search query to use: "${itemInfo.searchQuery}"

Use your web search tool to search eBay sold listings, Poshmark, Depop, or similar platforms. Find 3-5 recent comparable sales. Then give a precise, evidence-based valuation.

Respond ONLY in JSON, no markdown:
{
  "estimatedValue": <your best single estimate in USD as a number>,
  "valueLow": <conservative estimate as a number>,
  "valueHigh": <optimistic estimate as a number>,
  "comparableSales": ["<sale description and price>", "<sale 2>", "<sale 3>"],
  "reasoning": "<2-3 sentences citing what you found in your search>",
  "bestPlatform": "<eBay|Facebook Marketplace|Poshmark|ThredUp|Depop|Local consignment|Donation only>",
  "sellability": "<High|Medium|Low>",
  "searchedFor": "<the query you actually searched>"
}`;

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          let fullText = "";
          let stepSent = 0;

          // Signal step 1 complete → starting step 2
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ step: 2 })}\n\n`));
          stepSent = 2;

          const response = await anthropic.messages.create({
            model: "claude-sonnet-4-6",
            max_tokens: 1500,
            tools: [{ type: "web_search_20250305" as const, name: "web_search" }],
            messages: [{ role: "user", content: prompt }],
            stream: false,
          }) as Anthropic.Message;

          // Signal step 3 (calculating)
          if (stepSent < 3) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ step: 3 })}\n\n`));
          }

          const textBlocks = response.content
            .filter((b): b is Anthropic.TextBlock => b.type === "text")
            .map((b) => b.text)
            .join("");

          fullText = textBlocks.replace(/```json|```/g, "").trim();
          const jsonMatch = fullText.match(/\{[\s\S]*\}/);
          if (!jsonMatch) throw new Error("No JSON in response");

          const result = JSON.parse(jsonMatch[0]);
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ result })}\n\n`));
          controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
          controller.close();
        } catch (err) {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ error: String(err) })}\n\n`)
          );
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
    return new Response(JSON.stringify({ error: "Failed to valuate item" }), { status: 500 });
  }
}
