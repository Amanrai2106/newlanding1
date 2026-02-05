"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black text-white">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-neutral-950" />
      
      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Main Logo Text Animation */}
        <div className="overflow-hidden mb-8">
            <motion.h1 
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
                className="text-4xl md:text-6xl font-bold tracking-tighter"
            >
                SIGNSOL
            </motion.h1>
        </div>

        {/* Progress Bar Container */}
        <div className="w-64 h-[1px] bg-neutral-800 relative overflow-hidden">
            <motion.div 
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ 
                    duration: 3, 
                    ease: "easeInOut",
                    repeat: Infinity,
                }}
                className="absolute inset-0 bg-white"
            />
        </div>

        {/* Status Text */}
        <div className="mt-4 overflow-hidden">
             <motion.p
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.5, duration: 2 }}
                className="text-xs uppercase tracking-[0.2em] text-neutral-500"
            >
                Curating Experience
            </motion.p>
        </div>

      </div>
    </div>
  );
}
