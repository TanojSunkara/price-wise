
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, Variants } from "framer-motion";

const Hero = ({ onCalculate }: { onCalculate: (price: number) => void }) => {
  const [price, setPrice] = useState("");
  const [error, setError] = useState(false);

  const handleCalculateClick = () => {
    const priceValue = Number(price);
    if (price.trim() === '' || isNaN(priceValue) || priceValue <= 0) {
      setError(true);
      setTimeout(() => setError(false), 500);
    } else {
      setError(false);
      onCalculate(priceValue);
    }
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
          Stop guessing. Start growing. Our data-driven tool helps you set the perfect price for your SaaS in any market.
        </motion.p>
        <motion.div 
          variants={FADE_UP_ANIMATION_VARIANTS}
          className="w-full max-w-md"
        >
          <motion.div 
            className="flex flex-row items-center gap-4"
            variants={shakeVariants}
            animate={error ? 'show' : 'hidden'}
          >
            <Input
              type="text"
              placeholder="Enter USD Price (e.g., 25)"
              value={price}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*\.?\d*$/.test(value)) {
                  setPrice(value);
                }
              }}
              className="flex-grow bg-white/5 border-white/20 text-white placeholder:text-gray-400 h-auto px-5 py-4 rounded-lg text-base focus-visible:ring-1 focus-visible:ring-purple-500"
            />
            <Button
              onClick={handleCalculateClick}
              className="bg-white text-background hover:bg-white/90 hover:scale-105 transition-transform duration-300 font-semibold px-8 py-4 rounded-lg"
            >
              Calculate
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </main>
  );
};

export default Hero;
