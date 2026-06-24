import { NextRequest, NextResponse } from "next/server";
import { anthropic } from "@/lib/anthropic";

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, mediaType, brandName } = await req.json();

    if (!imageBase64 || !mediaType) {
      return NextResponse.json({ error: "Missing image data" }, { status: 400 });
    }

    const prompt = `Look at this image carefully. The user says the brand/item is: "${brandName || "unknown"}".

Identify the item as specifically as possible: category, brand, model/style if visible, color, approximate size/variant, and visible condition.

Respond ONLY in JSON, no markdown:
{
  "itemDescription": "<specific description, e.g. 'Lululemon Align High-Rise Pant 25\\" in Heathered Navy, size 6'>",
  "category": "<clothing|electronics|furniture|kitchenware|sports|books|toys|accessories|other>",
  "searchQuery": "<an optimized eBay sold-listings search query for this exact item, e.g. 'Lululemon Align pant 25 navy size 6 sold'>",
  "condition": "<Excellent|Good|Fair|Poor>",
  "conditionNotes": "<what you observe about condition>"
}`;

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 500,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: mediaType, data: imageBase64 },
            },
            { type: "text", text: prompt },
          ],
        },
      ],
    });

    const raw = message.content.map((b) => (b.type === "text" ? b.text : "")).join("");
    const clean = raw.replace(/```json|```/g, "").trim();
    const jsonMatch = clean.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error(`No JSON in identify response: ${clean.slice(0, 200)}`);
    const result = JSON.parse(jsonMatch[0]);

    return NextResponse.json(result);
  } catch (err) {
    console.error("identify error:", err);
    return NextResponse.json({ error: "Failed to identify item" }, { status: 500 });
  }
}
