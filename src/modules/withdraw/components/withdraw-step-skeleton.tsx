export function WithdrawStepSkeleton() {
  return (
    <div className="flex w-full animate-pulse flex-col gap-4">
      <div className="h-6 w-40 rounded-full bg-background-skeletons" />
      <div className="h-48 w-full rounded-2xl bg-background-skeletons" />
      <div className="h-12 w-full rounded-full bg-background-skeletons" />
    </div>
  );
}
