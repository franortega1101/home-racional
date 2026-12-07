import { MovementDetailHeader } from "./movement-detail-header";

export function MovementDetailSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      <MovementDetailHeader />
      <div className="flex animate-pulse flex-col gap-8">
        <div className="flex flex-col gap-3">
          <span className="size-16 self-center rounded-full bg-background-skeletons" />
          <span className="h-4 w-full rounded bg-background-skeletons" />
        </div>
        <div className="flex justify-between gap-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex flex-1 flex-col gap-2">
              <span className="size-5 rounded-full bg-background-skeletons" />
              <span className="h-3 w-16 rounded bg-background-skeletons" />
            </div>
          ))}
        </div>
        <div className="flex flex-col">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex justify-between gap-4 border-b border-border-primary py-3 last:border-b-0"
            >
              <span className="h-4 w-24 rounded bg-background-skeletons" />
              <span className="h-4 w-20 rounded bg-background-skeletons" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
