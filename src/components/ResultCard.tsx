
import React from 'react';
import { Card } from "@/components/ui/card";
import { Globe } from 'lucide-react';
import { CountryData } from '@/data/countries';

interface ResultCardProps {
  countryData: CountryData;
  suggestedPrice: number;
  reasoning: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ countryData, suggestedPrice, reasoning }) => {
  const finalPrice = `${countryData.currencySymbol}${Math.round(suggestedPrice).toLocaleString('en')} / mo`;

  return (
    <Card className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-xl p-6 flex flex-col gap-4 w-full text-white">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
          <Globe className="w-10 h-10 text-white/50" />
          <span className="font-semibold text-lg">{countryData.countryName}</span>
        </div>
        <span className="font-bold text-2xl">{finalPrice}</span>
      </div>
      <p className="text-white/70 text-sm text-left">{reasoning}</p>
    </Card>
  );
};

export default ResultCard;
