
import React from 'react';
import { motion, Variants } from 'framer-motion';
import ResultCard from './ResultCard';

const resultsData = [
  { country: 'India', price: '₹2,100 / mo' },
  { country: 'Brazil', price: 'R$125 / mo' },
  { country: 'United Kingdom', price: '£20 / mo' },
  { country: 'Japan', price: '¥3,500 / mo' },
];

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

const Results = () => {
  return (
    <motion.div
      className="w-full max-w-3xl px-4 flex flex-col items-center gap-6"
      style={{paddingTop: '80px', paddingBottom: '80px'}}
      variants={containerVariants}
      initial="hidden"
      animate="show"
      layout
    >
      {resultsData.map((result) => (
        <motion.div key={result.country} variants={itemVariants} className="w-full">
          <ResultCard country={result.country} price={result.price} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Results;
