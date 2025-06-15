import React, { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion, Variants } from "framer-motion";
import { Loader2, ChevronsUpDown, Search, X } from 'lucide-react';
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { countries, CountryData } from '@/data/countries';

interface HeroProps {
  onCalculate: (price: number, description: string, countries: CountryData[], baseCountry?: string) => void;
  isLoading: boolean;
}

const Hero: React.FC<HeroProps> = ({ onCalculate, isLoading }) => {
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCountries, setSelectedCountries] = useState<CountryData[]>([]);
  const [baseCountry, setBaseCountry] = useState<CountryData | null>(null);
  const [pricingMode, setPricingMode] = useState<'base-country' | 'detailed'>('base-country');
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [baseCountrySearchTerm, setBaseCountrySearchTerm] = useState("");

  const filteredCountries = useMemo(() => {
    if (!searchTerm.trim()) return countries;
    
    const term = searchTerm.toLowerCase();
    return countries.filter(country => 
      country.countryName.toLowerCase().includes(term) ||
      country.currencyCode.toLowerCase().includes(term) ||
      country.currencySymbol.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  const filteredBaseCountries = useMemo(() => {
    if (!baseCountrySearchTerm.trim()) return countries;
    
    const term = baseCountrySearchTerm.toLowerCase();
    return countries.filter(country => 
      country.countryName.toLowerCase().includes(term) ||
      country.currencyCode.toLowerCase().includes(term) ||
      country.currencySymbol.toLowerCase().includes(term)
    );
  }, [baseCountrySearchTerm]);

  const handleCalculateClick = () => {
    const priceValue = Number(price);
    if (description.trim() === '') {
      setError("description");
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
    if (pricingMode === 'base-country' && !baseCountry) {
      setError("baseCountry");
      setTimeout(() => setError(null), 500);
      return;
    }
    
    setError(null);
    onCalculate(priceValue, description, selectedCountries, baseCountry?.countryName);
  };

  const handleSelectAll = () => {
    setSelectedCountries([...filteredCountries]);
  };

  const handleClearAll = () => {
    setSelectedCountries([]);
  };

  const shakeVariants: Variants = {
    hidden: { x: 0 },
    show: {
      x: [-10, 10, -10, 10, 0],
      transition: { duration: 0.4 }
    }
  };

  const FADE_UP_ANIMATION_VARIANTS: Variants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring" } },
  };

  return (
    <main className="flex flex-col items-center justify-center w-full max-w-4xl px-4 text-center" style={{paddingTop: '120px', paddingBottom: '120px'}}>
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
          Stop guessing. Start growing. Our AI-powered tool helps you set the perfect price for your SaaS in any market.
        </motion.p>
        <motion.div 
          variants={FADE_UP_ANIMATION_VARIANTS}
          className="w-full max-w-md flex flex-col gap-4"
        >
          {/* Pricing Mode Selection */}
          <div className="flex gap-2 mb-2">
            <Button
              variant={pricingMode === 'base-country' ? 'default' : 'outline'}
              onClick={() => setPricingMode('base-country')}
              className={`flex-1 text-sm ${pricingMode === 'base-country' 
                ? 'bg-white text-background' 
                : 'bg-white/5 border-white/20 text-white hover:bg-white/10'}`}
            >
              Base Country
            </Button>
            <Button
              variant={pricingMode === 'detailed' ? 'default' : 'outline'}
              onClick={() => setPricingMode('detailed')}
              className={`flex-1 text-sm ${pricingMode === 'detailed' 
                ? 'bg-white text-background' 
                : 'bg-white/5 border-white/20 text-white hover:bg-white/10'}`}
            >
              Detailed Analysis
            </Button>
          </div>

          <motion.div animate={error === 'description' ? 'show' : 'hidden'} variants={shakeVariants}>
            <Textarea
              placeholder={pricingMode === 'detailed' 
                ? "Describe your product in detail (target audience, features, business model, etc.)" 
                : "Briefly describe your product (e.g., AI project management tool)"}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={`bg-white/5 border-white/20 text-white placeholder:text-gray-400 px-5 py-4 rounded-lg text-base focus-visible:ring-1 focus-visible:ring-purple-500 ${
                pricingMode === 'detailed' ? 'min-h-[120px]' : 'h-auto'
              }`}
            />
          </motion.div>

          {pricingMode === 'base-country' && (
            <motion.div animate={error === 'baseCountry' ? 'show' : 'hidden'} variants={shakeVariants}>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    className="w-full justify-between bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white h-auto px-5 py-4 rounded-lg text-base"
                  >
                    {baseCountry ? (
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{baseCountry.flag}</span>
                        <span>{baseCountry.countryName}</span>
                      </div>
                    ) : "Select base country..."}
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
                        <button
                          onClick={() => setBaseCountrySearchTerm("")}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 hover:text-white"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="p-2 space-y-1 max-h-60 overflow-y-auto">
                    {filteredBaseCountries.map((country) => (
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
          )}

          <motion.div animate={error === 'countries' ? 'show' : 'hidden'} variants={shakeVariants}>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  className="w-full justify-between bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white h-auto px-5 py-4 rounded-lg text-base"
                >
                  {selectedCountries.length > 0
                    ? `${selectedCountries.length} countr${selectedCountries.length > 1 ? 'ies' : 'y'} selected`
                    : "Select countries..."}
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
                      <button
                        onClick={() => setSearchTerm("")}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleSelectAll}
                      className="text-xs text-purple-300 hover:text-white hover:bg-white/10"
                    >
                      Select All ({filteredCountries.length})
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleClearAll}
                      className="text-xs text-purple-300 hover:text-white hover:bg-white/10"
                    >
                      Clear All
                    </Button>
                  </div>
                </div>
                <div className="p-2 space-y-1 max-h-60 overflow-y-auto">
                  {filteredCountries.length === 0 ? (
                    <div className="p-4 text-center text-gray-400">
                      No countries found matching "{searchTerm}"
                    </div>
                  ) : (
                    filteredCountries.map((country) => (
                      <div
                        key={country.countryName}
                        className="flex items-center space-x-2 p-2 rounded-md hover:bg-white/10"
                      >
                        <Checkbox
                          id={country.countryName}
                          checked={selectedCountries.some(c => c.countryName === country.countryName)}
                          onCheckedChange={checked => {
                              if (checked) {
                                  setSelectedCountries(prev => [...prev, country]);
                              } else {
                                  setSelectedCountries(prev => prev.filter(c => c.countryName !== country.countryName));
                              }
                          }}
                          className="border-white/50 data-[state=checked]:bg-purple-500 data-[state=checked]:border-purple-500"
                        />
                        <Label htmlFor={country.countryName} className="font-normal cursor-pointer w-full text-left flex items-center gap-2">
                          <span className="text-lg">{country.flag}</span>
                          <span className="flex-1">{country.countryName}</span>
                          <span className="text-xs text-gray-400">{country.currencyCode}</span>
                        </Label>
                      </div>
                    ))
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </motion.div>
          <div className="flex flex-row items-start gap-4">
            <motion.div className="w-full" animate={error === 'price' ? 'show' : 'hidden'} variants={shakeVariants}>
              <Input
                type="text"
                placeholder={baseCountry ? `Enter ${baseCountry.currencyCode} Price` : "Enter USD Price"}
                value={price}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*\.?\d*$/.test(value)) {
                    setPrice(value);
                  }
                }}
                className="w-full bg-white/5 border-white/20 text-white placeholder:text-gray-400 h-auto px-5 py-4 rounded-lg text-base focus-visible:ring-1 focus-visible:ring-purple-500"
              />
            </motion.div>
          </div>
          <Button
            onClick={handleCalculateClick}
            disabled={isLoading}
            className="bg-white text-background hover:bg-white/90 hover:scale-105 transition-transform duration-300 font-semibold px-8 py-4 rounded-lg text-lg w-full"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : "Calculate with AI"}
          </Button>
        </motion.div>
      </motion.div>
    </main>
  );
};

export default Hero;
