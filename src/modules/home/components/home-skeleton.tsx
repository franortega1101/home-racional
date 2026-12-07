import { cn, Layout } from "@racional/ui";
import { PAGE_WIDTH_CLASS } from "@/lib/page-width";

export function HomeSkeleton() {
  return (
    <Layout.Main>
      <Layout.Content>
        <div className={PAGE_WIDTH_CLASS.container}>
          <div className={cn(PAGE_WIDTH_CLASS.widthWide, "flex animate-pulse flex-col gap-6 pt-6")}>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              <div className="h-80 rounded-2xl bg-background-skeletons" />
              <div className="flex flex-col gap-6">
                <div className="h-36 rounded-2xl bg-background-skeletons" />
                <div className="h-40 rounded-2xl bg-background-skeletons" />
              </div>
            </div>
            <div className="h-72 rounded-2xl bg-background-skeletons" />
          </div>
        </div>
      </Layout.Content>
    </Layout.Main>
  );
}
