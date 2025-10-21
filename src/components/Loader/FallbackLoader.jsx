import React from "react";
import { motion } from "framer-motion";

const FallbackLoader = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <motion.div
        className="flex gap-2"
        initial="initial"
        animate="animate"
        variants={{
          animate: {
            transition: {
              staggerChildren: 0.2,
              repeat: Infinity,
              repeatType: "loop",
            },
          },
        }}
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="w-4 h-4 rounded-full"
            style={{
              backgroundColor: i % 2 === 0 ? "#F58220" : "#2C7139",
            }}
            variants={{
              initial: { y: 0 },
              animate: {
                y: [0, -12, 0],
                transition: { duration: 0.6, ease: "easeInOut" },
              },
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default FallbackLoader;

