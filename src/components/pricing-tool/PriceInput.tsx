
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ChevronsUpDown, Search, X, HelpCircle } from 'lucide-react';
import { countries, CountryData } from '@/data/countries';
import { shakeVariants } from '@/lib/animations';

interface PriceInputProps {
    price: string;
    setPrice: React.Dispatch<React.SetStateAction<string>>;
    baseCountry: CountryData | null;
    inputCurrency: CountryData;
    setInputCurrency: React.Dispatch<React.SetStateAction<CountryData>>;
    error: string | null;
    isLoading: boolean;
    showResults: boolean;
}

const PriceInput: React.FC<PriceInputProps> = ({
    price,
    setPrice,
    baseCountry,
    inputCurrency,
    setInputCurrency,
    error,
    isLoading,
    showResults
}) => {
    const [currencySearchTerm, setCurrencySearchTerm] = useState("");
    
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

    return (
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
    );
};

export default PriceInput;
