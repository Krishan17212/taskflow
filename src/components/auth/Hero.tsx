"use client";

import { motion } from "motion/react";

const lines = ["Plan it.", "Drag it."];

const Hero = () => {
  return (
    <div className="hero_text">
      {/* Eyebrow */}
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-bold text-muted-foreground neu-sm"
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-(--col-done) opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-(--col-done)" />
        </span>
        Your tasks, one calm board
      </motion.span>

      <h1 className="text-[44px] leading-[1.02] font-extrabold tracking-tight sm:text-6xl xl:text-[68px]">
        {lines.map((line, index) => (
          <motion.span
            key={line}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 + index * 0.1 }}
            className="mr-3 inline-block"
          >
            {line}
          </motion.span>
        ))}
        <motion.span
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="block bg-linear-to-r from-primary to-[#9b6bff] bg-clip-text text-transparent dark:to-[#c4a6ff]"
        >
          Get it done.
        </motion.span>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-5 max-w-[44ch] text-[15.5px] leading-relaxed text-muted-foreground"
      >
        Every task on one board. Drag cards from &quot;yet to start&quot; to
        &quot;completed&quot; and watch your week come together.
      </motion.p>
    </div>
  );
};

export default Hero;
