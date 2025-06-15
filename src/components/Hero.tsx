
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion, Variants } from "framer-motion";
import { Loader2 } from 'lucide-react';

interface HeroProps {
  onCalculate: (price: number, description: string, apiKey: string) => void;
  isLoading: boolean;
}

const Hero: React.FC<HeroProps> = ({ onCalculate, isLoading }) => {
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleCalculateClick = () => {
    const priceValue = Number(price);
    if (price.trim() === '' || isNaN(priceValue) || priceValue <= 0) {
      setError("price");
      setTimeout(() => setError(null), 500);
      return;
    }
    if (description.trim() === '') {
      setError("description");
      setTimeout(() => setError(null), 500);
      return;
    }
    if (apiKey.trim() === '') {
      setError("apiKey");
      setTimeout(() => setError(null), 500);
      return;
    }
    
    setError(null);
    onCalculate(priceValue, description, apiKey);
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
          <motion.div animate={error === 'description' ? 'show' : 'hidden'} variants={shakeVariants}>
            <Textarea
              placeholder="Briefly describe your product (e.g., AI project management tool)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-white/5 border-white/20 text-white placeholder:text-gray-400 h-auto px-5 py-4 rounded-lg text-base focus-visible:ring-1 focus-visible:ring-purple-500"
            />
          </motion.div>
          <div className="flex flex-row items-start gap-4">
            <motion.div className="flex-grow" animate={error === 'price' ? 'show' : 'hidden'} variants={shakeVariants}>
              <Input
                type="text"
                placeholder="Enter USD Price"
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
            <motion.div className="flex-grow" animate={error === 'apiKey' ? 'show' : 'hidden'} variants={shakeVariants}>
               <Input
                type="password"
                placeholder="OpenAI API Key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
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
