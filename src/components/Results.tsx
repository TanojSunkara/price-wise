
import React from 'react';
import { motion, Variants } from 'framer-motion';
import ResultCard from './ResultCard';
import { CalculatedResult } from '@/pages/PricingToolPage';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

const Results = ({ results }: { results: CalculatedResult[] }) => {
  return (
    <motion.div
      className="w-full max-w-3xl px-4 flex flex-col items-center gap-6"
      style={{paddingTop: '80px', paddingBottom: '80px'}}
      variants={containerVariants}
      initial="hidden"
      animate="show"
      layout
    >
      {results.map((result) => (
        <motion.div key={result.countryData.countryName} variants={itemVariants} className="w-full">
          <ResultCard 
            countryData={result.countryData}
            b2c_plans={result.b2c_plans}
            b2b_plans={result.b2b_plans}
            reasoning={result.reasoning}
            productType={result.productType}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Results;
