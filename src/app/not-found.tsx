import Link from "next/link";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <main className="notfound_main grid min-h-dvh place-items-center px-6">
      <div className="max-w-sm text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">
          Page not found
        </h1>
        <p className="mt-2 text-[14px] text-muted-foreground">
          That page doesn&apos;t exist. Head back to your board.
        </p>
        <Button asChild className="mt-6">
          <Link href="/board">Go to board</Link>
        </Button>
      </div>
    </main>
  );
};

export default NotFound;
