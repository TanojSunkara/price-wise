
import React from 'react';
import { Card } from "@/components/ui/card";
import { Globe } from 'lucide-react';

interface ResultCardProps {
  country: string;
  price: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ country, price }) => {
  return (
    <Card className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-xl p-6 flex items-center justify-between w-full text-white">
      <div className="flex items-center gap-4">
        <Globe className="w-10 h-10 text-white/50" />
        <span className="font-semibold text-lg">{country}</span>
      </div>
      <span className="font-bold text-2xl">{price}</span>
    </Card>
  );
};

export default ResultCard;
