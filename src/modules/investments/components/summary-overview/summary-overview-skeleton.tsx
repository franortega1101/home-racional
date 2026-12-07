export function SummaryOverviewSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-3 pt-4">
      <div className="h-4 w-full rounded-full bg-background-skeletons" />
      <div className="h-4 w-full rounded-full bg-background-skeletons" />
      <div className="h-4 w-full rounded-full bg-background-skeletons" />
      <div className="h-4 w-full rounded-full bg-background-skeletons" />
    </div>
  );
}
