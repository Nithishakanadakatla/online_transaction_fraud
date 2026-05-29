import React from 'react';
import { motion } from 'framer-motion';

const PageTransition = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      {/* Optional cinematic scanner effect on mount */}
      <motion.div 
        initial={{ top: '-10%', opacity: 0 }}
        animate={{ top: '110%', opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.5, ease: "linear" }}
        className="absolute left-0 right-0 h-1 bg-primary shadow-[0_0_20px_#00f0ff] z-50 pointer-events-none"
      />
      {children}
    </motion.div>
  );
};

export default PageTransition;
