"use client";

import { Button } from "@/components/ui/button";

type ErrorProps = {
  error: Error;
  reset: () => void;
};

const BoardError = ({ reset }: ErrorProps) => {
  return (
    <main className="error_main grid min-h-dvh place-items-center px-6">
      <div className="max-w-sm text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">
          Couldn&apos;t load your board
        </h1>
        <p className="mt-2 text-[14px] text-muted-foreground">
          Something went wrong on our side. Try again in a moment.
        </p>
        <Button onClick={reset} className="mt-6">
          Try again
        </Button>
      </div>
    </main>
  );
};

export default BoardError;
