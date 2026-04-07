import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, existsSync } from 'fs';
import Anthropic from '@anthropic-ai/sdk';
import 'dotenv/config';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Multer: store image in memory as Buffer
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed'));
    }
    cb(null, true);
  },
});

app.use(cors());
app.use(express.json({ limit: '25mb' }));

// Serve built frontend
const publicDir = join(__dirname, 'public');
if (existsSync(publicDir)) {
  app.use(express.static(publicDir));
}

// ─── Wine Pairing Endpoint ────────────────────────────────────────────────────
app.post('/api/pair-wine', upload.single('wineListImage'), async (req, res) => {
  try {
    const { foodDescription, imageBase64, imageMediaType } = req.body;

    if (!foodDescription?.trim()) {
      return res.status(400).json({ error: 'Food description is required.' });
    }

    // Image can come as a file upload OR as a base64 string in the JSON body
    let imageContent = null;
    if (req.file) {
      const b64 = req.file.buffer.toString('base64');
      imageContent = {
        type: 'image',
        source: { type: 'base64', media_type: req.file.mimetype, data: b64 },
      };
    } else if (imageBase64 && imageMediaType) {
      imageContent = {
        type: 'image',
        source: { type: 'base64', media_type: imageMediaType, data: imageBase64 },
      };
    }

    if (!imageContent) {
      return res.status(400).json({ error: 'A wine list image is required.' });
    }

    const systemPrompt = `You are a world-class sommelier and culinary expert.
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
      "colorHex": "a CSS hex color that represents the wine visually (e.g. #C0392B for red, #F7DC6F for white)"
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

    const stream = client.messages.stream({
      model: 'claude-opus-4-6',
      max_tokens: 4096,
      thinking: { type: 'adaptive' },
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: [
            imageContent,
            {
              type: 'text',
              text: `I am ordering: ${foodDescription.trim()}\n\nPlease scan this wine list, find the best pairing for my food, and return the JSON as instructed.`,
            },
          ],
        },
      ],
    });

    const response = await stream.finalMessage();

    // Extract the text block from the response
    const textBlock = response.content.find((b) => b.type === 'text');
    if (!textBlock) {
      return res.status(500).json({ error: 'No text response from AI.' });
    }

    // Parse JSON — Claude may sometimes wrap in backticks, strip them
    let raw = textBlock.text.trim();
    const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fenceMatch) raw = fenceMatch[1].trim();

    const pairing = JSON.parse(raw);
    res.json({ success: true, data: pairing });
  } catch (err) {
    console.error('Error in /api/pair-wine:', err);
    if (err instanceof SyntaxError) {
      res.status(502).json({ error: 'AI returned invalid JSON. Please try again.' });
    } else {
      res.status(500).json({ error: err.message || 'Internal server error' });
    }
  }
});

// SPA fallback — serve index.html for non-API routes
app.get('*', (_req, res) => {
  const indexPath = join(publicDir, 'index.html');
  if (existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).send('Frontend not built. Run: npm run build');
  }
});

app.listen(PORT, () => {
  console.log(`🍷 Wine Pairing App running at http://localhost:${PORT}`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('⚠️  ANTHROPIC_API_KEY is not set — API calls will fail.');
  }
});
