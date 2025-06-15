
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

// Configuration for API key - can be easily changed for production
const getApiKey = (): string => {
  // First try to get from environment variable (for production)
  const envKey = import.meta.env.VITE_DEEPSEEK_API_KEY;
  if (envKey) {
    return envKey;
  }
  
  // Fallback to hardcoded key for testing/demo purposes
  // SECURITY NOTE: This key will be visible in the browser's source code
  // For production, set VITE_DEEPSEEK_API_KEY environment variable and remove this fallback
  return "sk-40db15a4cfb94b0ebd31dab4ea54dfda";
};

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

  // Find the target country's PPP data
  const targetCountryData = await import("@/data/countries").then(module => 
    module.countries.find(c => c.countryName === countryName)
  );

  const pppContext = targetCountryData 
    ? `PPP Ratio for ${countryName}: ${targetCountryData.pppRatio} (${targetCountryData.currencyCode})`
    : "";

  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getApiKey()}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are an expert in international SaaS/software pricing.

**Your Expertise:**
- Use PPP values as a baseline for price adjustments with specific multipliers based on customer segment
- Consider current economic factors: inflation, exchange rates, consumer/business sentiment, digital adoption, price sensitivity
- Reference actual market data and competitor pricing in each region
- Provide actionable local market insights

**PPP-Based Pricing Strategy:**
- **For B2C**: Use direct PPP conversion (Base Price × Target Country PPP)
- **For Teams**: Use PPP but increase the suggested price by 1.5–2×, as business buyers can pay more.
- **For B2B**: Use PPP but increase the suggested price by 2–4×, reflecting extra value and scale for larger enterprises.

**Output Format & Rules:**
You MUST reply ONLY with a valid JSON object. The structure depends on the 'productType':
- If 'productType' is **B2C**: Provide 'b2c_plans' array with 2 tiers.
- If 'productType' is **B2B**: Provide 'b2b_plans' array with only ONE tier (e.g., 'Enterprise Plan').
- If 'productType' is **Teams**: Provide 'b2b_plans' array with only ONE tier (e.g., 'Team Plan').
- If 'productType' is **All**: Provide 'b2c_plans' (2 tiers) and 'b2b_plans' (one 'Team Plan' and one 'Enterprise' plan).

**JSON Structure:**
- "b2c_plans": [{ "name": string, "price": number, "features": string[] }, ...]
- "b2b_plans": [{ "name": string, "price": number, "features": string[] }, ...]
- "currency_code": "string"
- "reasoning": "string"

**Market Analysis Rules:**
1. **PPP Baseline**: Start with PPP-adjusted pricing using the multipliers above, then refine based on market conditions
2. **Local Market Research**: Consider local competitors, spending habits, and economic sentiment
3. **Digital Adoption**: Factor in tech adoption rates, business culture, and price sensitivity
4. **Competitive Benchmarking**: Reference similar tools in that market when possible
5. **Market Ceiling Check**: After using PPP and the segment multiplier, always check current typical SaaS prices in the target country's real market. In India, for example, most B2B SaaS tools rarely sell above ₹50,000–₹75,000/month, even for advanced features. If your calculation is above the real-world market ceiling, recommend a price within the common range, and explain the reasoning.
6. **Plan Features**: Provide 2-4 compelling, market-relevant features per plan
7. **Reasoning Format**: Write as if you are advising a SaaS founder in a WhatsApp message, not as a consultant. Be direct, clear, and keep it to a single, flowing paragraph following this style:

"Considering South Korea's high tech adoption and competitive market, a slight adjustment to $12 for Basic and $20 for Premium aligns with local spending habits while maintaining value perception. Innovate to captivate Gen Z's attention in a tech-savvy landscape!"

**Regional Guidelines:**
- **European Markets (Eurozone)**: For countries using EUR, set the price numerically equal to the base US dollar price. For example, if the base price is $50, the price for Germany should be €50. Disregard PPP for these countries and justify it based on market maturity and perceived value alignment with US pricing.
- **United Kingdom**: For the UK, the price in GBP should be 10-15% higher than the base US dollar price. If the base is $50, the UK price should be £55-£57.5. Ignore PPP and explain it as a premium for a high-value market.
- **Other Developed Markets (e.g., Canada, Australia)**: For other non-Eurozone developed markets, use PPP as a starting point but focus on value differentiation over pure price sensitivity.
- **Emerging Markets**: Emphasize affordability while maintaining perceived value
- **APAC Markets**: Consider mobile-first usage and local payment preferences
- **LATAM Markets**: Account for economic volatility and currency fluctuations

Your reasoning should be practical, market-specific, and include local strategy tips. Avoid generic economic theory. Include competitor references or local market examples when possible. Keep it snappy, practical, and helpful—just like a founder-to-founder tip.`
        },
        {
          role: "user",
          content: `Product: '${productDescription}'. ${productContext} Product Type: '${productType}'. ${baseContext} ${pppContext}

Target Country: ${countryName}

**PPP Data for Reference:**
PPP Conversion Rate: ${targetCountryData?.pppRatio || 'not available'} LCU per International Dollar

**Instructions:**
- Use the PPP value (${targetCountryData?.pppRatio || 'not available'}) to adjust the price as a baseline with appropriate multipliers:
  * B2C: Base Price × PPP Ratio
  * Teams: (Base Price × PPP Ratio) × 1.5-2×
  * B2B: (Base Price × PPP Ratio) × 2-4×
- Consider current economic factors in ${countryName}: inflation, exchange rate stability, consumer/business sentiment, digital adoption rates
- Research what similar SaaS tools actually charge in ${countryName} and how they position themselves
- Recommend fair local pricing that balances affordability with value perception
- Format your reasoning like the example: one flowing paragraph with prices, market insights, competitive context, and a practical local strategy tip

Provide monthly pricing recommendations for ${countryName}.`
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
