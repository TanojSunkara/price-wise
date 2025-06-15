
import React from 'react';
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Hero = () => {
  const FADE_UP_ANIMATION_VARIANTS = {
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
        <motion.div variants={FADE_UP_ANIMATION_VARIANTS}>
          <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-lg px-8 py-6 rounded-full hover:scale-105 transition-transform duration-300 shadow-lg shadow-purple-500/20">
            Calculate My Price
          </Button>
        </motion.div>
      </motion.div>
    </main>
  );
};

export default Hero;
