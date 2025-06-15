
import React from 'react';
import { Card } from "@/components/ui/card";
import { CountryData } from '@/data/countries';

interface ResultCardProps {
  countryData: CountryData;
  suggestedPriceMin: number;
  suggestedPriceMax: number;
  reasoning: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ countryData, suggestedPriceMin, suggestedPriceMax, reasoning }) => {
  const roundedMin = Math.round(suggestedPriceMin).toLocaleString('en');
  const roundedMax = Math.round(suggestedPriceMax).toLocaleString('en');

  const finalPrice = (suggestedPriceMin === suggestedPriceMax)
    ? `${countryData.currencySymbol}${roundedMin} / mo`
    : `${countryData.currencySymbol}${roundedMin} - ${countryData.currencySymbol}${roundedMax} / mo`;

  return (
    <Card className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-xl p-6 flex flex-col gap-4 w-full text-white">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
          <span className="text-4xl">{countryData.flag}</span>
          <span className="font-semibold text-lg">{countryData.countryName}</span>
        </div>
        <span className="font-bold text-2xl text-right">{finalPrice}</span>
      </div>
      <p className="text-white/70 text-sm text-left">{reasoning}</p>
    </Card>
  );
};

export default ResultCard;
