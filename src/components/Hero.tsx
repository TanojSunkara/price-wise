import React, { useState, useMemo, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion, Variants } from "framer-motion";
import { Loader2, ChevronsUpDown, Search, X, HelpCircle, RotateCcw } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { countries, CountryData } from '@/data/countries';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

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
  const [searchTerm, setSearchTerm] = useState("");
  const [baseCountrySearchTerm, setBaseCountrySearchTerm] = useState("");
  const [currencySearchTerm, setCurrencySearchTerm] = useState("");

  useEffect(() => {
    if (baseCountry) {
      setSelectedCountries(prev => prev.filter(c => c.countryName !== baseCountry.countryName));
    }
  }, [baseCountry]);

  const filteredCountries = useMemo(() => {
    const countriesWithoutBase = baseCountry ? countries.filter(c => c.countryName !== baseCountry.countryName) : countries;
    if (!searchTerm.trim()) return countriesWithoutBase;
    const term = searchTerm.toLowerCase();
    return countriesWithoutBase.filter(country =>
      country.countryName.toLowerCase().includes(term) ||
      country.currencyCode.toLowerCase().includes(term) ||
      country.currencySymbol.toLowerCase().includes(term)
    );
  }, [searchTerm, baseCountry]);

  const filteredBaseCountries = useMemo(() => {
    if (!baseCountrySearchTerm.trim()) return countries;
    const term = baseCountrySearchTerm.toLowerCase();
    return countries.filter(country =>
      country.countryName.toLowerCase().includes(term) ||
      country.currencyCode.toLowerCase().includes(term) ||
      country.currencySymbol.toLowerCase().includes(term)
    );
  }, [baseCountrySearchTerm]);

  const uniqueCurrencies = useMemo(() => {
    const seen = new Set<string>();
    return countries.filter(country => {
      if (seen.has(country.currencyCode)) {
        return false;
      }
      seen.add(country.currencyCode);
      return true;
    });
  }, []);

  const filteredCurrencies = useMemo(() => {
    if (!currencySearchTerm.trim()) return uniqueCurrencies;
    const term = currencySearchTerm.toLowerCase();
    return uniqueCurrencies.filter(country =>
      country.countryName.toLowerCase().includes(term) ||
      country.currencyCode.toLowerCase().includes(term)
    );
  }, [currencySearchTerm, uniqueCurrencies]);

  const handleCalculateClick = () => {
    const priceValue = Number(price);

    if (description.trim() === '') {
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

    console.log("Calculating with the following data:", {
      description,
      price: priceValue,
      baseCountry: baseCountryData,
      targetCountries: selectedCountries,
      productCategory,
      productType
    });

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
    setSearchTerm("");
    setBaseCountrySearchTerm("");
    setCurrencySearchTerm("");
    onReset();
  };

  const handleSelectAll = () => {
    const availableCountries = filteredCountries.slice(0, 10);
    setSelectedCountries(availableCountries);
  };

  const handleClearAll = () => {
    setSelectedCountries([]);
  };

  const handleCountrySelection = (country: CountryData, checked: boolean) => {
    if (checked) {
      if (selectedCountries.length >= 10) {
        return; // Don't add if already at limit
      }
      setSelectedCountries(prev => [...prev, country]);
    } else {
      setSelectedCountries(prev => prev.filter(c => c.countryName !== country.countryName));
    }
  };

  const shakeVariants: Variants = {
    hidden: { x: 0 },
    show: {
      x: [-10, 10, -10, 10, 0],
      transition: { duration: 0.4 }
    }
  };

  const FADE_UP_ANIMATION_VARIANTS: Variants = {
    hidden: {
      opacity: 0,
      y: 10,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring"
      }
    }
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
          <motion.div animate={error === 'description' ? 'show' : 'hidden'} variants={shakeVariants}>
            <Textarea
              placeholder="Describe your product (e.g., AI project management tool for teams)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-white/5 border-white/20 text-white placeholder:text-gray-400 px-5 py-4 rounded-lg text-base focus-visible:ring-1 focus-visible:ring-purple-500 h-auto"
              disabled={isLoading || showResults}
            />
          </motion.div>

          <div className="flex w-full gap-4">
            <motion.div className="w-1/2" animate={error === 'category' ? 'show' : 'hidden'} variants={shakeVariants}>
              <Label htmlFor="product-category" className="text-white font-normal text-left block mb-2">Product Category</Label>
              <Input
                id="product-category"
                placeholder="e.g., SaaS, E-commerce"
                value={productCategory}
                onChange={(e) => setProductCategory(e.target.value)}
                className="bg-white/5 border-white/20 text-white placeholder:text-gray-400 px-5 py-4 rounded-lg text-base focus-visible:ring-1 focus-visible:ring-purple-500 h-auto"
                disabled={isLoading || showResults}
              />
            </motion.div>
            <motion.div className="w-1/2 flex flex-col" animate={error === 'type' ? 'show' : 'hidden'} variants={shakeVariants}>
              <Label className="text-white font-normal text-left block mb-2">Product Type</Label>
              <div className="bg-white/5 border-white/20 text-white rounded-lg text-base h-full flex items-center justify-around px-2 py-2">
                <RadioGroup value={productType} onValueChange={(value) => setProductType(value as any)} className="flex flex-wrap gap-x-3 justify-center" disabled={isLoading || showResults}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="B2C" id="r-b2c" className="text-purple-500 border-white/50 data-[state=checked]:border-purple-500 focus:ring-purple-500"/>
                    <Label htmlFor="r-b2c" className="font-normal cursor-pointer text-sm">B2C</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="B2B" id="r-b2b" className="text-purple-500 border-white/50 data-[state=checked]:border-purple-500 focus:ring-purple-500"/>
                    <Label htmlFor="r-b2b" className="font-normal cursor-pointer text-sm">B2B</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Teams" id="r-teams" className="text-purple-500 border-white/50 data-[state=checked]:border-purple-500 focus:ring-purple-500"/>
                    <Label htmlFor="r-teams" className="font-normal cursor-pointer text-sm">Teams</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="All" id="r-all" className="text-purple-500 border-white/50 data-[state=checked]:border-purple-500 focus:ring-purple-500"/>
                    <Label htmlFor="r-all" className="font-normal cursor-pointer text-sm">All</Label>
                  </div>
                </RadioGroup>
              </div>
            </motion.div>
          </div>

          <motion.div animate={error === 'baseCountry' ? 'show' : 'hidden'} variants={shakeVariants}>
            <Popover>
              <PopoverTrigger asChild disabled={isLoading || showResults}>
                <Button variant="outline" role="combobox" className="w-full justify-between bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white h-auto px-5 py-4 rounded-lg text-base">
                  {baseCountry ? (
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{baseCountry.flag}</span>
                      <span>{baseCountry.countryName}</span>
                    </div>
                  ) : "Select base country (optional)..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0 bg-background border-white/20 text-white backdrop-blur-lg">
                <div className="p-3 border-b border-white/10">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search base country..."
                      value={baseCountrySearchTerm}
                      onChange={(e) => setBaseCountrySearchTerm(e.target.value)}
                      className="pl-10 pr-10 bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-purple-500"
                    />
                    {baseCountrySearchTerm && (
                      <button onClick={() => setBaseCountrySearchTerm("")} className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 hover:text-white">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button variant="ghost" size="sm" onClick={() => setBaseCountry(null)} className="text-xs text-purple-300 hover:text-white hover:bg-white/10">
                      Clear Selection
                    </Button>
                  </div>
                </div>
                <div className="p-2 space-y-1 max-h-60 overflow-y-auto">
                  {filteredBaseCountries.map(country => (
                    <Button
                      key={country.countryName}
                      variant="ghost"
                      onClick={() => {
                        setBaseCountry(country);
                        setBaseCountrySearchTerm("");
                      }}
                      className="w-full justify-start hover:bg-white/10 p-2 h-auto"
                    >
                      <span className="text-lg mr-2">{country.flag}</span>
                      <span className="flex-1 text-left">{country.countryName}</span>
                      <span className="text-xs text-gray-400">{country.currencyCode}</span>
                    </Button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </motion.div>

          <motion.div animate={error === 'countries' ? 'show' : 'hidden'} variants={shakeVariants}>
            <Popover>
              <PopoverTrigger asChild disabled={isLoading || showResults}>
                <Button variant="outline" role="combobox" className="w-full justify-between bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white h-auto px-5 py-4 rounded-lg text-base">
                  {selectedCountries.length > 0
                    ? `${selectedCountries.length} countr${selectedCountries.length > 1 ? 'ies' : 'y'} selected (max 10)`
                    : "Select countries (max 10)..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0 bg-background border-white/20 text-white backdrop-blur-lg">
                <div className="p-3 border-b border-white/10">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search countries or currencies..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-10 bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-purple-500"
                    />
                    {searchTerm && (
                      <button onClick={() => setSearchTerm("")} className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 hover:text-white">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleSelectAll}
                      disabled={selectedCountries.length >= 10}
                      className="text-xs text-purple-300 hover:text-white hover:bg-white/10 disabled:opacity-50"
                    >
                      Select All ({Math.min(filteredCountries.length, 10)})
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleClearAll} className="text-xs text-purple-300 hover:text-white hover:bg-white/10">
                      Clear All
                    </Button>
                  </div>
                  {selectedCountries.length >= 10 && (
                    <div className="text-xs text-yellow-400 mt-2">
                      Maximum 10 countries selected
                    </div>
                  )}
                </div>
                <div className="p-2 space-y-1 max-h-60 overflow-y-auto">
                  {filteredCountries.length === 0 ? (
                    <div className="p-4 text-center text-gray-400">
                      No countries found matching "{searchTerm}"
                    </div>
                  ) : (
                    filteredCountries.map(country => {
                      const isSelected = selectedCountries.some(c => c.countryName === country.countryName);
                      const isDisabled = !isSelected && selectedCountries.length >= 10;

                      return (
                        <div
                          key={country.countryName}
                          className={`flex items-center space-x-2 p-2 rounded-md hover:bg-white/10 ${isDisabled ? 'opacity-50' : ''}`}
                        >
                          <Checkbox
                            id={country.countryName}
                            checked={isSelected}
                            disabled={isDisabled}
                            onCheckedChange={(checked) => handleCountrySelection(country, checked as boolean)}
                            className="border-white/50 data-[state=checked]:bg-purple-500 data-[state=checked]:border-purple-500"
                          />
                          <Label htmlFor={country.countryName} className={`font-normal cursor-pointer w-full text-left flex items-center gap-2 ${isDisabled ? 'cursor-not-allowed' : ''}`}>
                            <span className="text-lg mr-2">{country.flag}</span>
                            <span className="flex-1">{country.countryName}</span>
                            <span className="text-xs text-gray-400">{country.currencyCode}</span>
                          </Label>
                        </div>
                      );
                    })
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </motion.div>
          
          <div>
            <div className="flex items-center gap-2 mb-2">
                <Label htmlFor="price-input" className="text-white font-normal">Enter Price</Label>
                <TooltipProvider>
                    <Tooltip delayDuration={100}>
                        <TooltipTrigger asChild>
                            <button type="button" className="text-gray-400 hover:text-white">
                                <HelpCircle className="h-4 w-4" />
                            </button>
                        </TooltipTrigger>
                        <TooltipContent className="bg-background border-white/20 text-white max-w-xs">
                            <p>
                                {baseCountry ? `You are setting the price in ${baseCountry.currencyCode} for ${baseCountry.countryName}.` : `Enter an estimated price. We'll use ${inputCurrency.currencyCode} as a reference for our pricing.`}
                            </p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>
            <motion.div className="flex items-center gap-2" animate={error === 'price' ? 'show' : 'hidden'} variants={shakeVariants}>
              <div className="relative w-full">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    {baseCountry ? baseCountry.currencySymbol : inputCurrency.currencySymbol}
                </span>
                <Input
                  id="price-input"
                  type="text"
                  placeholder="19.99"
                  value={price}
                  onChange={e => {
                    const value = e.target.value;
                    if (/^\d*\.?\d*$/.test(value)) {
                      setPrice(value);
                    }
                  }}
                  className="w-full bg-white/5 border-white/20 text-white placeholder:text-gray-400 h-auto px-5 py-4 pl-10 rounded-lg text-base focus-visible:ring-1 focus-visible:ring-purple-500"
                  disabled={isLoading || showResults}
                />
              </div>

              {baseCountry ? (
                <div className="bg-white/5 border border-white/20 text-white px-3 py-4 rounded-lg flex items-center justify-center h-auto text-base whitespace-nowrap">
                    <span className="text-lg mr-2">{baseCountry.flag}</span>
                    <span>{baseCountry.currencyCode}</span>
                </div>
              ) : (
                <Popover>
                  <PopoverTrigger asChild disabled={isLoading || showResults}>
                    <Button variant="outline" role="combobox" className="justify-between bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white h-auto px-3 py-4 text-base rounded-md">
                        <span className="text-lg mr-2">{inputCurrency.flag}</span>
                        <span>{inputCurrency.currencySymbol}</span>
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="p-0 bg-background border-white/20 text-white backdrop-blur-lg">
                    <div className="p-3 border-b border-white/10">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search currency..."
                          value={currencySearchTerm}
                          onChange={e => setCurrencySearchTerm(e.target.value)}
                          className="pl-10 pr-10 bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-purple-500"
                        />
                        {currencySearchTerm && (
                          <button onClick={() => setCurrencySearchTerm("")} className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 hover:text-white">
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="p-2 space-y-1 max-h-60 overflow-y-auto">
                      {filteredCurrencies.map(country => (
                        <Button
                          key={country.currencyCode}
                          variant="ghost"
                          onClick={() => {
                            setInputCurrency(country);
                            setCurrencySearchTerm("");
                          }}
                          className="w-full justify-start hover:bg-white/10 p-2 h-auto"
                        >
                          <span className="text-lg mr-2">{country.flag}</span>
                          <span className="flex-1 text-left">{country.currencyCode}</span>
                          <span className="text-xs text-gray-400">{country.countryName}</span>
                        </Button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              )}
            </motion.div>
          </div>
          
          {showResults ? (
            <Button onClick={handleResetClick} variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-colors font-semibold px-8 py-4 rounded-lg text-lg w-full">
              <RotateCcw className="mr-2 h-5 w-5" />
              Reset
            </Button>
          ) : (
            <Button onClick={handleCalculateClick} disabled={isLoading} className="bg-white text-background hover:bg-white/90 hover:scale-105 transition-transform duration-300 font-semibold px-8 py-4 rounded-lg text-lg w-full">
              {isLoading ? <Loader2 className="animate-spin" /> : "Calculate"}
            </Button>
          )}
        </motion.div>
      </motion.div>
    </main>
  );
};

export default Hero;
