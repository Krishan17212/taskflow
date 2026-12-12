import { Skeleton } from "@/components/ui/skeleton";

const BoardSkeleton = () => {
  return (
    <div className="board_main flex min-h-dvh" aria-busy="true">
      <span className="sr-only">Loading your board</span>
      <aside className="hidden w-20 shrink-0 flex-col gap-3 p-3 lg:flex 2xl:w-64 2xl:p-5">
        <Skeleton className="mb-5 h-8 w-full rounded-xl 2xl:w-32" />
        {[1, 2, 3, 4].map((item) => (
          <Skeleton key={item} className="h-10 rounded-xl" />
        ))}
      </aside>

      <main className="flex min-w-0 flex-1 flex-col gap-6 px-4 py-5 sm:px-6 lg:py-6 lg:pr-7 lg:pl-2">
        <Skeleton className="h-10 w-full max-w-sm rounded-xl" />
        <Skeleton className="h-9 w-64 rounded-xl" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <Skeleton key={item} className="h-24 rounded-[22px]" />
          ))}
        </div>
        <div className="flex gap-5 overflow-hidden">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="flex w-[86vw] max-w-[360px] shrink-0 flex-col gap-3 rounded-[22px] p-3 neu-inset sm:w-[340px] lg:max-w-none lg:min-w-[300px] lg:flex-1"
            >
              {[1, 2, 3].map((card) => (
                <Skeleton key={card} className="h-28 rounded-2xl" />
              ))}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default BoardSkeleton;
