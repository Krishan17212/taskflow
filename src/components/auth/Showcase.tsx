"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarClock, Check, MousePointer2, Sparkles } from "lucide-react";

const showColumns = [
  { name: "To do", color: "var(--col-todo)" },
  { name: "Doing", color: "var(--col-progress)" },
  { name: "Done", color: "var(--col-done)" },
];

const progress = [40, 60, 80];

const Line = ({ width }: { width: string }) => (
  <span className="h-1.5 rounded-full bg-muted-foreground/25" style={{ width }} />
);

const ShowCard = ({
  color,
  tag,
  width = "80%",
}: {
  color: string;
  tag: string;
  width?: string;
}) => {
  return (
    <div className="flex flex-col gap-2 rounded-xl bg-background p-2.5 neu-sm">
      <span
        className="w-fit rounded-full px-1.5 py-px text-[9px] font-bold"
        style={{
          color,
          background: `color-mix(in srgb, ${color} 14%, transparent)`,
        }}
      >
        {tag}
      </span>
      <Line width={width} />
      <Line width="55%" />
    </div>
  );
};

// A card drags itself across the board, the ring and toast follow it
const Showcase = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setStep((prev) => (prev + 1) % 3), 2200);
    return () => clearInterval(timer);
  }, []);

  const radius = 15;
  const circle = 2 * Math.PI * radius;
  const percent = progress[step];

  return (
    <div className="showcase relative w-full max-w-[540px]" aria-hidden>
      {/* Window */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
        className="rounded-[30px] p-5 neu-lg"
      >
        {/* Window header */}
        <div className="mb-4 flex items-center gap-3">
          <div className="relative size-10">
            <svg viewBox="0 0 40 40" className="size-10 -rotate-90">
              <circle
                cx="20"
                cy="20"
                r={radius}
                fill="none"
                strokeWidth="5"
                className="stroke-border"
              />
              <motion.circle
                cx="20"
                cy="20"
                r={radius}
                fill="none"
                strokeWidth="5"
                strokeLinecap="round"
                className="stroke-primary"
                strokeDasharray={circle}
                animate={{ strokeDashoffset: circle - (circle * percent) / 100 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-[9px] font-extrabold tabular-nums">
              {percent}%
            </span>
          </div>
          <div>
            <p className="text-[13px] font-bold">This week</p>
            <p className="text-[11px] text-muted-foreground">
              {step + 2} of 5 tasks done
            </p>
          </div>
          <span className="ml-auto rounded-full px-2.5 py-1 text-[10px] font-bold text-muted-foreground neu-inset">
            Live
          </span>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-3 gap-3">
          {showColumns.map((col, index) => (
            <div
              key={col.name}
              className="flex min-h-[200px] flex-col gap-2.5 rounded-2xl p-2.5 neu-inset"
            >
              <span className="flex items-center gap-1.5 px-1 text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
                <span
                  className="size-1.5 rounded-full"
                  style={{ background: col.color }}
                />
                {col.name}
              </span>

              {index === 0 && <ShowCard color="#d4413e" tag="High" />}
              {index === 1 && (
                <ShowCard color="#c27c0e" tag="Medium" width="65%" />
              )}

              {step === index && (
                <motion.div
                  layoutId="show-fly"
                  transition={{ type: "spring", stiffness: 210, damping: 22 }}
                  className="relative z-10"
                >
                  <motion.div
                    key={step}
                    animate={{ rotate: [0, -4, 0], scale: [1, 1.04, 1] }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="flex flex-col gap-2 rounded-xl bg-background p-2.5 ring-2 ring-primary/40 neu">
                      <span className="w-fit rounded-full bg-primary/15 px-1.5 py-px text-[9px] font-bold text-primary">
                        Today
                      </span>
                      <span className="text-[10.5px] leading-tight font-bold">
                        Ship the login page
                      </span>
                      <Line width="60%" />
                    </div>
                  </motion.div>
                  <MousePointer2
                    className="absolute -right-2 -bottom-3 size-5 fill-foreground text-background drop-shadow"
                    strokeWidth={1.5}
                  />
                </motion.div>
              )}

              {index === 2 && (
                <ShowCard color="#1f9d63" tag="Low" width="70%" />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Floating chips */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
        transition={{
          opacity: { delay: 0.7 },
          x: { delay: 0.7 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -top-6 right-24 flex items-center gap-2 rounded-2xl bg-background px-3 py-2 neu xl:-right-10"
      >
        <span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground">
          <Sparkles className="size-3.5" />
        </span>
        <span className="text-[11.5px] font-bold">12 tasks done</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.9 },
          x: { delay: 0.9 },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -bottom-5 left-8 hidden items-center gap-2 rounded-2xl bg-background px-3 py-2 neu xl:flex"
      >
        <CalendarClock className="size-4 text-[#dc2626] dark:text-[#fca5a5]" />
        <span className="text-[11.5px] font-bold">2 due today</span>
      </motion.div>

      {/* Toast when the card lands in Done */}
      <div className="absolute right-8 -bottom-6">
        <AnimatePresence>
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ delay: 0.35, duration: 0.3 }}
              className="flex items-center gap-2 rounded-full bg-background px-4 py-2 whitespace-nowrap neu"
            >
              <span className="grid size-5 place-items-center rounded-full bg-(--col-done) text-white dark:text-[#10241a]">
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span className="text-[12px] font-bold">Moved to Completed</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Showcase;
