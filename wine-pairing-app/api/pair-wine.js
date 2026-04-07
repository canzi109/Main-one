// Vercel Serverless Function — /api/pair-wine
import Anthropic from '@anthropic-ai/sdk';

// Allow large base64 image payloads (up to 20 MB)
export const config = {
  api: { bodyParser: { sizeLimit: '20mb' } },
};

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are a world-class sommelier and culinary expert.
Your task is to:
1. Read and extract ALL wines from the photo of the restaurant wine list (use OCR).
2. Analyze the food the customer plans to order.
3. Recommend the BEST matching wine from the list with detailed sensory descriptions.

Always respond with ONLY valid JSON matching this exact schema (no markdown, no extra text):
{
  "extractedWines": [
    { "name": "string", "varietal": "string", "region": "string", "vintage": "string or null", "price": "string or null" }
  ],
  "recommendation": {
    "wineName": "string",
    "varietal": "string",
    "region": "string",
    "vintage": "string or null",
    "price": "string or null",
    "pairingScore": number between 1 and 10,
    "pairing": {
      "headline": "One punchy sentence describing the pairing vibe",
      "explanation": "2-3 sentences explaining WHY this wine pairs beautifully with the food",
      "flavorSynergies": ["string", "string", "string"],
      "contrastElements": ["string", "string"]
    },
    "wineProfile": {
      "body": "light | medium | full",
      "tannins": "low | medium | high",
      "acidity": "low | medium | high",
      "sweetness": "dry | off-dry | sweet",
      "alcohol": "low | medium | high",
      "primaryFlavors": ["string", "string", "string", "string"],
      "aromas": ["string", "string", "string"],
      "finish": "string describing the finish length and character",
      "colorHex": "a CSS hex color that represents the wine visually"
    },
    "sensoryJourney": {
      "sight": "string",
      "smell": "string",
      "taste": "string",
      "finish": "string",
      "mood": "string — the vibe or emotion this pairing evokes"
    },
    "servingTips": {
      "temperature": "string",
      "glassType": "string",
      "decanting": "string or null"
    },
    "alternativeWine": {
      "wineName": "string",
      "reason": "string — brief reason this is the runner-up"
    }
  }
}`;

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { foodDescription, imageBase64, imageMediaType } = req.body ?? {};

    if (!foodDescription?.trim()) {
      return res.status(400).json({ error: 'Food description is required.' });
    }
    if (!imageBase64 || !imageMediaType) {
      return res.status(400).json({ error: 'A wine list image is required.' });
    }

    const stream = client.messages.stream({
      model: 'claude-opus-4-6',
      max_tokens: 4096,
      thinking: { type: 'adaptive' },
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: { type: 'base64', media_type: imageMediaType, data: imageBase64 },
            },
            {
              type: 'text',
              text: `I am ordering: ${foodDescription.trim()}\n\nPlease scan this wine list, find the best pairing for my food, and return the JSON as instructed.`,
            },
          ],
        },
      ],
    });

    const response = await stream.finalMessage();

    const textBlock = response.content.find((b) => b.type === 'text');
    if (!textBlock) return res.status(500).json({ error: 'No text response from AI.' });

    let raw = textBlock.text.trim();
    const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fenceMatch) raw = fenceMatch[1].trim();

    const pairing = JSON.parse(raw);
    return res.status(200).json({ success: true, data: pairing });
  } catch (err) {
    console.error('pair-wine error:', err);
    if (err instanceof SyntaxError) {
      return res.status(502).json({ error: 'AI returned invalid JSON. Please try again.' });
    }
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
