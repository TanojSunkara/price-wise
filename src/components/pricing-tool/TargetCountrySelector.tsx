
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ChevronsUpDown, Search, X } from 'lucide-react';
import { countries, CountryData } from '@/data/countries';
import { shakeVariants } from '@/lib/animations';

interface TargetCountrySelectorProps {
    selectedCountries: CountryData[];
    setSelectedCountries: React.Dispatch<React.SetStateAction<CountryData[]>>;
    baseCountry: CountryData | null;
    error: string | null;
    isLoading: boolean;
    showResults: boolean;
}

const TargetCountrySelector: React.FC<TargetCountrySelectorProps> = ({
    selectedCountries,
    setSelectedCountries,
    baseCountry,
    error,
    isLoading,
    showResults
}) => {
    const [searchTerm, setSearchTerm] = useState("");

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

    const handleSelectAll = () => {
        const availableCountries = filteredCountries.slice(0, 10);
        setSelectedCountries(availableCountries);
    };

    const handleClearAll = () => {
        setSelectedCountries([]);
    };

    const handleCountrySelection = (country: CountryData, checked: boolean) => {
        if (checked) {
            setSelectedCountries(prev => {
                if (prev.length < 10) {
                    return [...prev, country];
                }
                return prev;
            });
        } else {
            setSelectedCountries(prev => prev.filter(c => c.countryName !== country.countryName));
        }
    };

    return (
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
    );
}

export default TargetCountrySelector;
