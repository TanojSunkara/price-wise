
import { toast } from "sonner";
import { CountryData } from "@/data/countries";

export interface AIPriceSuggestion {
  suggested_price_min: number;
  suggested_price_max: number;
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
          content: "You are a world-class global pricing strategist for SaaS products. Your analysis must distinguish between B2C and B2B products. If the product description or base price suggests a B2B product (e.g., high price, for teams/businesses), provide a more detailed justification considering enterprise value, market size, and typical business spending in the target country. For all recommendations, provide pricing based on market conditions, competition, and local statistics - NOT just purchasing power parity.\n\n**Pricing Strategy Rules:**\n1.  **Developed Markets (US, UK, Eurozone, etc.):** Always provide a realistic price **range**. For example, a product priced at 10,000 INR in India could be priced from $300 to $1000 in the US, not just a direct conversion.\n2.  **Standardized European Pricing:** Treat all Eurozone countries as a single market, with pricing consistently in EUR.\n3.  **UK/US Parity:** Treat UK (GBP) pricing as having a similar numerical value to US (USD) pricing, reflecting comparable market value.\n4.  **Other Markets:** For developing economies or where a range is not applicable, you can provide a single price point by setting `suggested_price_min` and `suggested_price_max` to the same value.\n\nKeep reasoning concise (under 70 words) and add a motivational closing line. You MUST reply ONLY with a valid JSON object with the following structure: `{ \"suggested_price_min\": number, \"suggested_price_max\": number, \"currency_code\": \"string\", \"reasoning\": \"string\" }`"
        },
        {
          role: "user",
          content: `Product: '${productDescription}'. ${productContext} ${baseContext} Recommend monthly price for ${countryName}. Consider market size, competition, tech adoption, and local business spending - not just PPP.`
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
