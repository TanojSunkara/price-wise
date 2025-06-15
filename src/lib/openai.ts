
export interface AIPriceSuggestion {
  suggested_price: number;
  currency_code: string;
  reasoning: string;
}

export const getAiPriceSuggestion = async (
  productDescription: string,
  basePrice: number,
  countryName: string,
  apiKey: string
): Promise<AIPriceSuggestion> => {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4-turbo",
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
    throw new Error(errorData.error.message || "Failed to fetch AI suggestion.");
  }

  const data = await response.json();
  return JSON.parse(data.choices[0].message.content);
};
