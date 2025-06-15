import { toast } from "sonner";
import { CountryData } from "@/data/countries";

export interface PricingPlan {
  name: string;
  price: number;
  features: string[];
}

export interface AIPriceSuggestion {
  b2c_plans?: PricingPlan[];
  b2b_plans?: PricingPlan[];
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
  baseCountryData: CountryData | undefined,
  productCategory: string,
  productType: string
): Promise<AIPriceSuggestion> => {
  const baseContext = baseCountryData 
    ? `The base price is ${baseCountryData.currencySymbol}${basePrice} (${baseCountryData.currencyCode}) per month in ${baseCountryData.countryName}.`
    : `The base price in the US is $${basePrice} per month.`;

  const productContext = `The product is in the '${productCategory}' category and is targeted towards ${productType} customers.`;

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
          content: `You are a world-class global pricing strategist for SaaS products. Your analysis must distinguish between different product types based on the 'productType' provided.

**Output Format & Rules:**
You MUST reply ONLY with a valid JSON object. The structure of the JSON depends on the user's 'productType' input.
- If 'productType' is **B2C**: Provide a 'b2c_plans' array with 2 tiers (e.g., Basic, Premium).
- If 'productType' is **B2B**: This is for niche business software (e.g., for specific roles like designers). Provide a 'b2b_plans' array with 2 appropriate tiers.
- If 'productType' is **Teams**: This is for broad, company-wide software (e.g., collaboration tools). Provide a 'b2b_plans' array with 2 tiers (e.g., Team, Business).
- If 'productType' is **All**: This product serves both consumers and businesses. Provide BOTH 'b2c_plans' and 'b2b_plans' (use the 'Teams' model for B2B plans).


**JSON Structure:**
- "b2c_plans": [{ "name": string, "price": number, "features": string[] }, ...]
- "b2b_plans": [{ "name":string, "price": number, "features": string[] }, ...]
- "currency_code": "string"
- "reasoning": "string"

**Pricing Strategy Rules:**
1.  **Plan Features:** For each plan, provide 2-4 concise, compelling features.
2.  **Developed Markets (US, UK, Eurozone, etc.):** Provide realistic, market-appropriate prices.
3.  **Standardized European Pricing:** Treat all Eurozone countries as a single market, with pricing consistently in EUR.
4.  **UK/US Parity:** Treat UK (GBP) pricing as having a similar numerical value to US (USD) pricing.
5.  **Reasoning:** Keep reasoning concise (under 70 words) and add a motivational closing line.
You MUST reply ONLY with a valid JSON object with the specified structure.`
        },
        {
          role: "user",
          content: `Product: '${productDescription}'. ${productContext} Product Type: '${productType}'. ${baseContext} Recommend monthly price for ${countryName}. Consider market size, competition, tech adoption, and local business spending - not just PPP.`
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
