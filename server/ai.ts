import OpenAI from "openai";

function getOpenAIClient(): OpenAI {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not set. Please add your OpenAI API key to the Secrets.");
  }
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export interface AIProductAnalysis {
  name: string;
  description: string;
  shortDescription: string;
  category: string;
  period: string;
  maker: string;
  material: string;
  origin: string;
  style: string;
  productType: string;
  suggestedPrice: number;
  dimensions: string;
}

const VALID_CATEGORIES = [
  "Clocks", "Glass", "Silver", "Porcelain & Ceramics",
  "Furniture", "Decorative Arts", "Jewelry", "Lighting", "Rugs & Textiles"
];

function buildImageUrl(image: string): string {
  if (image.startsWith("data:image/")) {
    return image;
  }

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.startsWith("/")) {
    return image;
  }

  return `data:image/jpeg;base64,${image}`;
}

export async function analyzeProductImage(image: string): Promise<AIProductAnalysis> {
  const imageUrl = buildImageUrl(image);

  const isDirectUrl = imageUrl.startsWith("http://") || imageUrl.startsWith("https://");
  const isLocalPath = imageUrl.startsWith("/") && !imageUrl.startsWith("//");

  if (isLocalPath) {
    throw new Error("Cannot analyze local image paths. Please upload a new image or use a product with an external URL.");
  }

  const openai = getOpenAIClient();
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "system",
        content: `You are an expert antique appraiser and dealer working for Courtstawar Global Antiques, a prestigious antique dealership established in 2007 in Freeport, NY. 

Analyze the uploaded image and provide detailed product information in JSON format. Write descriptions in a professional, knowledgeable tone befitting a high-end antiques gallery.

The category MUST be one of: ${VALID_CATEGORIES.join(", ")}.

Respond with ONLY valid JSON in this exact format:
{
  "name": "Full descriptive name of the antique item",
  "description": "Detailed 3-4 paragraph description covering history, craftsmanship, condition, and significance. Use professional antique dealer language.",
  "shortDescription": "One elegant sentence summarizing the piece",
  "category": "One of the valid categories listed above",
  "period": "Time period (e.g., 'Victorian Era, c. 1870', 'Art Deco, c. 1925')",
  "maker": "Maker or manufacturer if identifiable, otherwise 'Unknown Maker'",
  "material": "Primary materials (e.g., 'Sterling Silver', 'Mahogany & Brass')",
  "origin": "Country or region of origin (e.g., 'England', 'France', 'United States')",
  "style": "Artistic style (e.g., 'Art Nouveau', 'Georgian', 'Chippendale')",
  "productType": "Specific type (e.g., 'Mantel Clock', 'Wine Goblet', 'Pendant Necklace')",
  "suggestedPrice": 1500,
  "dimensions": "Estimated dimensions (e.g., '12\\"H x 8\\"W x 6\\"D')"
}`
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Please analyze this antique item and provide complete product details."
          },
          {
            type: "image_url",
            image_url: {
              url: imageUrl,
              ...(isDirectUrl ? {} : {}),
            }
          }
        ]
      }
    ],
    max_tokens: 2000,
    temperature: 0.7,
  });

  const content = response.choices[0]?.message?.content || "{}";

  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("AI did not return valid JSON");
  }

  const parsed = JSON.parse(jsonMatch[0]) as AIProductAnalysis;

  if (!VALID_CATEGORIES.includes(parsed.category)) {
    parsed.category = "Decorative Arts";
  }

  return parsed;
}
