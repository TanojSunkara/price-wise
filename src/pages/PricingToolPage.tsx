
import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Results from "@/components/Results";
import { CountryData } from "@/data/countries";
import { getAiPriceSuggestion, PricingPlan } from "@/lib/ai";
import { toast } from "sonner";

export interface CalculatedResult {
  countryData: CountryData;
  b2c_plans?: PricingPlan[];
  b2b_plans?: PricingPlan[];
  reasoning: string;
  productType: string;
}

const Index = () => {
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<CalculatedResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (price: number, description: string, selectedCountries: CountryData[], baseCountryData: CountryData | undefined, productCategory: string, productType: string) => {
    setIsLoading(true);
    setShowResults(false);
    
    try {
      const promises = selectedCountries.map(country => 
        getAiPriceSuggestion(description, price, country.countryName, baseCountryData, productCategory, productType)
          .then(suggestion => ({
            countryData: country,
            b2c_plans: suggestion.b2c_plans,
            b2b_plans: suggestion.b2b_plans,
            reasoning: suggestion.reasoning,
            productType: productType,
          }))
      );

      const calculated = await Promise.all(promises);
      
      setResults(calculated);
      setShowResults(true);
    } catch (error) {
      console.error(error);
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("An unknown error occurred while fetching AI suggestions.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setShowResults(false);
    setResults([]);
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center">
      <Header />
      <Hero 
        onCalculate={handleCalculate} 
        isLoading={isLoading} 
        showResults={showResults}
        onReset={handleReset}
      />
      {showResults && <Results results={results} />}
    </div>
  );
};

export default Index;
