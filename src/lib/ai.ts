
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
  baseCountry?: string,
): Promise<AIPriceSuggestion> => {
  const baseContext = baseCountry 
    ? `The base price is $${basePrice} per month in ${baseCountry}.`
    : `The base price in the US is $${basePrice} per month.`;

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
          content: "You are a world-class global pricing strategist for SaaS products. Provide pricing recommendations based on market conditions, competition, and local statistics - NOT just purchasing power parity. Include competitor analysis if relevant competitors exist in that market. Keep reasoning under 50 words and add a motivational closing line like 'Perfect market for expansion!' or similar. You MUST reply ONLY with a valid JSON object containing 'suggested_price' (as a number), 'currency_code' (as text), and 'reasoning' (as text under 50 words)."
        },
        {
          role: "user",
          content: `Product: '${productDescription}'. ${baseContext} Recommend monthly price for ${countryName}. Consider market size, competition, tech adoption, and local business spending - not just PPP.`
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
