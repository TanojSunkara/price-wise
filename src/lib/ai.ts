
import { toast } from "sonner";

export interface AIPriceSuggestion {
  suggested_price: number;
  currency_code: string;
  reasoning: string;
}

// IMPORTANT: Storing API keys in frontend code is a security risk.
// This key will be exposed to anyone who inspects your site's code.
// For production, use a backend proxy or serverless function to protect your key.
// You can get a DeepSeek API key from https://platform.deepseek.com/
const DEEPSEEK_API_KEY = "sk-40db15a4cfb94b0ebd31dab4ea54dfda";

export const getAiPriceSuggestion = async (
  productDescription: string,
  basePrice: number,
  countryName: string,
): Promise<AIPriceSuggestion> => {
  if (DEEPSEEK_API_KEY === "YOUR_DEEPSEEK_API_KEY_HERE" || !DEEPSEEK_API_KEY) {
    throw new Error("Please replace the placeholder API key in src/lib/ai.ts with your actual DeepSeek API key.");
  }
  
  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You are a world-class global pricing strategist for SaaS products. Your task is to provide an expert price recommendation for a specific country. You must consider the user's product description, their base US price, the target country's purchasing power parity (PPP), typical software prices in that market, and local economic conditions. You MUST reply ONLY with a valid JSON object containing 'suggested_price' (as a number), 'currency_code' (as text), and a brief 'reasoning' (as text)."
        },
        {
          role: "user",
          content: `My product is a '${productDescription}'. The base price in the US is $${basePrice} per month. Please provide the recommended monthly price for the country: ${countryName}.`
        }
      ]
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error("DeepSeek API Error:", errorData);
    throw new Error(errorData.error?.message || "Failed to fetch AI suggestion from DeepSeek.");
  }

  const data = await response.json();
  if (typeof data.choices[0].message.content === 'string') {
    try {
      return JSON.parse(data.choices[0].message.content);
    } catch (e) {
      console.error("Failed to parse JSON response from AI:", data.choices[0].message.content);
      throw new Error("AI returned invalid JSON format.");
    }
  }
  return data.choices[0].message.content;
};
