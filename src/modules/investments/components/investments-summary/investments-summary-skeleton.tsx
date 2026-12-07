export function InvestmentsSummarySkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-4">
      <div className="h-10 w-44 rounded-full bg-background-skeletons" />
      <div className="flex items-end justify-between">
        <div className="h-9 w-48 rounded-lg bg-background-skeletons" />
        <div className="h-6 w-36 rounded-full bg-background-skeletons" />
      </div>
      <div className="h-48 w-full rounded-xl bg-background-skeletons" />
      <div className="mx-auto h-9 w-72 rounded-full bg-background-skeletons" />
    </div>
  );
}
