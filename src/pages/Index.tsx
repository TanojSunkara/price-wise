
import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Results from "@/components/Results";
import { countries, CountryData } from "@/data/countries";

export interface CalculatedResult {
  countryData: CountryData;
  calculatedPrice: number;
}

const Index = () => {
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<CalculatedResult[]>([]);

  const handleCalculate = (price: number) => {
    const calculated = countries.map(country => ({
      countryData: country,
      calculatedPrice: price * country.pppRatio
    }));
    setResults(calculated);
    setShowResults(true);
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center">
      <Header />
      <Hero onCalculate={handleCalculate} />
      {showResults && <Results results={results} />}
    </div>
  );
};

export default Index;
