
import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Results from "@/components/Results";

const Index = () => {
  const [showResults, setShowResults] = useState(false);

  const handleCalculate = () => {
    setShowResults(true);
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center">
      <Header />
      <Hero onCalculate={handleCalculate} />
      {showResults && <Results />}
    </div>
  );
};

export default Index;
