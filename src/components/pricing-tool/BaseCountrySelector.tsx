
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { ChevronsUpDown, Search, X } from 'lucide-react';
import { countries, CountryData } from '@/data/countries';
import { shakeVariants } from '@/lib/animations';

interface BaseCountrySelectorProps {
    baseCountry: CountryData | null;
    setBaseCountry: React.Dispatch<React.SetStateAction<CountryData | null>>;
    error: string | null;
    isLoading: boolean;
    showResults: boolean;
}

const BaseCountrySelector: React.FC<BaseCountrySelectorProps> = ({
    baseCountry,
    setBaseCountry,
    error,
    isLoading,
    showResults
}) => {
    const [baseCountrySearchTerm, setBaseCountrySearchTerm] = useState("");

    const filteredBaseCountries = useMemo(() => {
        if (!baseCountrySearchTerm.trim()) return countries;
        const term = baseCountrySearchTerm.toLowerCase();
        return countries.filter(country =>
            country.countryName.toLowerCase().includes(term) ||
            country.currencyCode.toLowerCase().includes(term) ||
            country.currencySymbol.toLowerCase().includes(term)
        );
    }, [baseCountrySearchTerm]);

    return (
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
    );
};

export default BaseCountrySelector;
