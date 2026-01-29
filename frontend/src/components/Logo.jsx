import React from 'react';
import { motion } from 'framer-motion';

const Logo = ({ className }) => {
  return (
    <motion.div
      className={`font-bold select-none cursor-pointer ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative flex items-center gap-2">
        <motion.div
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-400 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-sky-500/20"
          animate={{
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 3
          }}
        >
          NS
        </motion.div>
        <div className="flex flex-col leading-none">
          <span className="text-lg font-bold bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            Nandyala
          </span>
          <span className="text-xs font-semibold tracking-widest opacity-70">
            SURESH
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default Logo;
