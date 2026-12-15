"use client";

import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const EmptyBoard = ({ onNew }: { onNew: () => void }) => {
  return (
    <div className="empty_board grid flex-1 place-items-center py-10">
      <div className="flex max-w-sm flex-col items-center text-center">
        {/* Art */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="mb-7 grid grid-cols-3 gap-2.5 rounded-[28px] p-5 neu-lg"
          aria-hidden
        >
          {[0, 1, 2].map((col) => (
            <div key={col} className="flex w-14 flex-col gap-2 rounded-xl p-2 neu-inset">
              {Array.from({ length: 3 - col }).map((_, index) => (
                <span key={index} className="h-4 rounded-md bg-background neu-sm" />
              ))}
            </div>
          ))}
        </motion.div>

        <h2 className="text-xl font-extrabold">Your board is empty</h2>
        <p className="mt-2 text-[14px] text-muted-foreground">
          Add your first task and drag it across the board as you go.
        </p>
        <Button onClick={onNew} size="lg" className="mt-6">
          <Plus /> Create your first task
        </Button>
      </div>
    </div>
  );
};

export default EmptyBoard;
