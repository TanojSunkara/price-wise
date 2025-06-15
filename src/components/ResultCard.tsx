
import React from 'react';
import { Card } from "@/components/ui/card";
import { CountryData } from '@/data/countries';
import { PricingPlan } from '@/lib/ai';
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Check } from 'lucide-react';

interface ResultCardProps {
  countryData: CountryData;
  b2c_plans?: PricingPlan[];
  b2b_plans?: PricingPlan[];
  reasoning: string;
  productType: string;
}

const PlanDisplay: React.FC<{ title: string; plans: PricingPlan[]; currencySymbol: string }> = ({ title, plans, currencySymbol }) => {
  if (!plans || plans.length === 0) return null;
  
  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-bold text-md text-white">{title}</h4>
      {plans.map((plan, index) => (
        <div key={index} className="p-3 rounded-lg bg-white/5 border border-white/10">
          <div className="flex justify-between items-baseline">
            <p className="font-semibold">{plan.name}</p>
            <p className="font-bold text-lg">
              {currencySymbol}{Math.round(plan.price).toLocaleString('en')}
              <span className="text-xs text-white/60"> /mo</span>
            </p>
          </div>
          <ul className="mt-2 text-xs text-white/80 space-y-1.5">
            {plan.features.map((feature, fIndex) => (
              <li key={fIndex} className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

const ResultCard: React.FC<ResultCardProps> = ({ countryData, b2c_plans, b2b_plans, reasoning }) => {
  const allPrices = [
    ...(b2c_plans?.map(p => p.price) || []),
    ...(b2b_plans?.map(p => p.price) || [])
  ];

  let priceDisplay = "View Plans";
  if (allPrices.length > 0) {
    const minPrice = Math.round(Math.min(...allPrices)).toLocaleString('en');
    const maxPrice = Math.round(Math.max(...allPrices)).toLocaleString('en');
    if (minPrice === maxPrice) {
      priceDisplay = `${countryData.currencySymbol}${minPrice} / mo`;
    } else {
      priceDisplay = `${countryData.currencySymbol}${minPrice} - ${countryData.currencySymbol}${maxPrice} / mo`;
    }
  }

  return (
    <HoverCard openDelay={200}>
      <HoverCardTrigger asChild>
        <Card className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-xl p-6 flex flex-col gap-4 w-full text-white cursor-pointer transition-all hover:border-white/30">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-4">
              <span className="text-4xl">{countryData.flag}</span>
              <span className="font-semibold text-lg">{countryData.countryName}</span>
            </div>
            <span className="font-bold text-2xl text-right">{priceDisplay}</span>
          </div>
          <p className="text-white/70 text-sm text-left">{reasoning}</p>
        </Card>
      </HoverCardTrigger>
      <HoverCardContent side="top" align="center" className="w-80 bg-background/80 backdrop-blur-xl border-white/20 text-white rounded-xl">
        <div className="flex flex-col gap-4 p-2">
          <PlanDisplay title="Consumer Plans" plans={b2c_plans || []} currencySymbol={countryData.currencySymbol} />
          <PlanDisplay title="Business Plans" plans={b2b_plans || []} currencySymbol={countryData.currencySymbol} />
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};

export default ResultCard;
