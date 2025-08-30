import React from 'react';
import { motion } from 'framer-motion';

const Logo = ({ className }) => {
  return (
    <motion.div 
      className={`font-mono font-bold select-none ${className}`}
      whileHover={{ scale: 1.05 }}
    >
      <div className="relative inline-flex items-center">
        <span className="text-sky-400 text-xl">&lt;</span>
        <span className="bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent text-2xl tracking-tighter">
          NS
        </span>
        <span className="text-teal-400 text-xl">/&gt;</span>
      </div>
    </motion.div>
  );
};

export default Logo;
