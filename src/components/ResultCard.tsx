
import React from 'react';
import { Card } from "@/components/ui/card";
import { Globe } from 'lucide-react';
import { CountryData } from '@/data/countries';

interface ResultCardProps {
  countryData: CountryData;
  calculatedPrice: number;
}

const ResultCard: React.FC<ResultCardProps> = ({ countryData, calculatedPrice }) => {
  const finalPrice = `${countryData.currencySymbol}${Math.round(calculatedPrice).toLocaleString('en')} / mo`;

  return (
    <Card className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-xl p-6 flex items-center justify-between w-full text-white">
      <div className="flex items-center gap-4">
        <Globe className="w-10 h-10 text-white/50" />
        <span className="font-semibold text-lg">{countryData.countryName}</span>
      </div>
      <span className="font-bold text-2xl">{finalPrice}</span>
    </Card>
  );
};

export default ResultCard;
