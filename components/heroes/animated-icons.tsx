"use client";

import { motion } from "framer-motion";

export const AnimatedForwardIcon = () => {
  return (
    <motion.svg
      viewBox="0 0 14 24"
      className="h-8 w-auto fill-white"
      aria-hidden="true"
    >
      <g transform="translate(0, 4)">
        {/* Base - Static */}
        <path d="M0,18h4c.83,0,1.54-.29,2.13-.88s.88-1.29.88-2.13v-6.18s-3.6,3.6-3.6,3.6l-1.4-1.43,6-6,6,6-1.4,1.43-3.6-3.6v6.18c0,1.38-.49,2.56-1.46,3.54s-2.15,1.46-3.54,1.46H0v-2Z" />

        {/* Arrow - Animated (Moving Up) */}
        <motion.path
          d="M8,0l6,6-1.4,1.43-4.6-4.6L3.4,7.43l-1.4-1.43L8,0Z"
          animate={{ y: [0, -3, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </g>
    </motion.svg>
  );
};

export const AnimatedReverseIcon = () => {
  return (
    <motion.svg
      viewBox="0 0 14 24"
      className="h-8 w-auto fill-white"
      aria-hidden="true"
    >
      {/* Base - Static */}
      <path d="M0,0h4c1.38,0,2.56.49,3.54,1.46s1.46,2.15,1.46,3.54v6.18l3.6-3.6,1.4,1.43-6,6-6-6,1.4-1.43,3.6,3.6v-6.18c0-.83-.29-1.54-.88-2.13s-1.29-.88-2.13-.88H0V0Z" />

      {/* Arrow - Animated (Moving Down) */}
      <motion.path
        d="M2,14l1.4-1.43,4.6,4.6,4.6-4.6,1.4,1.43-6,6-6-6Z"
        animate={{ y: [0, 3, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.svg>
  );
};
