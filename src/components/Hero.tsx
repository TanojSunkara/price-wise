
import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { CountryData, countries } from '@/data/countries';
import { FADE_UP_ANIMATION_VARIANTS } from '@/lib/animations';
import ProductInfoForm from './pricing-tool/ProductInfoForm';
import BaseCountrySelector from './pricing-tool/BaseCountrySelector';
import TargetCountrySelector from './pricing-tool/TargetCountrySelector';
import PriceInput from './pricing-tool/PriceInput';
import ActionButtons from './pricing-tool/ActionButtons';

interface HeroProps {
  onCalculate: (price: number, description: string, countries: CountryData[], baseCountryData: CountryData | undefined, productCategory: string, productType: string) => void;
  isLoading: boolean;
  showResults: boolean;
  onReset: () => void;
}

const Hero: React.FC<HeroProps> = ({
  onCalculate,
  isLoading,
  showResults,
  onReset
}) => {
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [productType, setProductType] = useState<"B2C" | "B2B" | "Teams" | "All" | "">("");
  const [selectedCountries, setSelectedCountries] = useState<CountryData[]>([]);
  const [baseCountry, setBaseCountry] = useState<CountryData | null>(null);
  const [inputCurrency, setInputCurrency] = useState<CountryData>(() => countries.find(c => c.countryName === 'United States')!);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (baseCountry) {
      setSelectedCountries(prev => prev.filter(c => c.countryName !== baseCountry.countryName));
    }
  }, [baseCountry]);

  const handleCalculateClick = () => {
    const priceValue = Number(price);
    const MIN_WORDS = 80;
    const wordCount = description.trim() === '' ? 0 : description.trim().split(/\s+/).length;

    if (description.trim() === '' || wordCount < MIN_WORDS) {
      setError("description");
      setTimeout(() => setError(null), 500);
      return;
    }
    
    if (productCategory.trim() === '') {
      setError("category");
      setTimeout(() => setError(null), 500);
      return;
    }

    if (!productType) {
      setError("type");
      setTimeout(() => setError(null), 500);
      return;
    }

    if (selectedCountries.length === 0) {
      setError("countries");
      setTimeout(() => setError(null), 500);
      return;
    }

    if (price.trim() === '' || isNaN(priceValue) || priceValue <= 0) {
      setError("price");
      setTimeout(() => setError(null), 500);
      return;
    }

    setError(null);

    const baseCountryData = baseCountry ?? countries.find(c => c.currencyCode === inputCurrency.currencyCode)!;

    onCalculate(priceValue, description, selectedCountries, baseCountryData, productCategory, productType);
  };

  const handleResetClick = () => {
    setPrice("");
    setDescription("");
    setProductCategory("");
    setProductType("");
    setSelectedCountries([]);
    setBaseCountry(null);
    setInputCurrency(() => countries.find(c => c.countryName === 'United States')!);
    setError(null);
    onReset();
  };

  return (
    <main className="flex flex-col items-center justify-center w-full max-w-4xl px-4 text-center" style={{ paddingTop: '120px', paddingBottom: '120px' }}>
      <motion.div
        initial="hidden"
        animate="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="flex flex-col items-center gap-10"
      >
        <motion.h1
          className="text-5xl md:text-6xl font-bold text-white tracking-tight"
          variants={FADE_UP_ANIMATION_VARIANTS}
        >
          Find Your Fair Global Price. Instantly.
        </motion.h1>
        <motion.p
          className="max-w-2xl text-lg md:text-xl text-[#B3B3B3]"
          variants={FADE_UP_ANIMATION_VARIANTS}
        >
          Stop guessing. Start growing. Our tool helps you set the perfect price for your SaaS in any market.
        </motion.p>

        <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="w-full max-w-md flex flex-col gap-4">
          <ProductInfoForm
            description={description}
            setDescription={setDescription}
            productCategory={productCategory}
            setProductCategory={setProductCategory}
            productType={productType}
            setProductType={setProductType}
            error={error}
            isLoading={isLoading}
            showResults={showResults}
          />

          <BaseCountrySelector 
            baseCountry={baseCountry}
            setBaseCountry={setBaseCountry}
            error={error}
            isLoading={isLoading}
            showResults={showResults}
          />
          
          <TargetCountrySelector
            selectedCountries={selectedCountries}
            setSelectedCountries={setSelectedCountries}
            baseCountry={baseCountry}
            error={error}
            isLoading={isLoading}
            showResults={showResults}
          />

          <PriceInput
            price={price}
            setPrice={setPrice}
            baseCountry={baseCountry}
            inputCurrency={inputCurrency}
            setInputCurrency={setInputCurrency}
            error={error}
            isLoading={isLoading}
            showResults={showResults}
          />
          
          <ActionButtons
            showResults={showResults}
            isLoading={isLoading}
            onCalculateClick={handleCalculateClick}
            onResetClick={handleResetClick}
          />
        </motion.div>
      </motion.div>
    </main>
  );
};

export default Hero;
