import { RECENT_MOVEMENTS_SKELETON_ROWS } from "@/modules/movements/constants/movements";

export function RecentMovementsSkeleton() {
  return (
    <div className="flex animate-pulse flex-col pt-7">
      {Array.from({ length: RECENT_MOVEMENTS_SKELETON_ROWS }).map((_, index) => (
        <div
          key={index}
          className="flex h-13 items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="size-4 shrink-0 rounded-full bg-background-skeletons" />
            <span className="h-4 w-32 rounded bg-background-skeletons" />
          </div>
          <span className="h-4 w-16 rounded bg-background-skeletons" />
        </div>
      ))}
    </div>
  );
}
