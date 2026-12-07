import { Text } from "@racional/ui";
import type { PassiveMovementDetail } from "@racional/api/movements";
import { passiveBreakdownGroups } from "@/modules/movements/utils/passive-breakdown";

interface PassiveBreakdownProps {
  passive: PassiveMovementDetail;
}

export function PassiveBreakdown({ passive }: PassiveBreakdownProps) {
  return (
    <section className="flex flex-col gap-8">
      {passiveBreakdownGroups(passive).map((group, groupIndex) => (
        <div key={groupIndex} className="flex flex-col">
          {group.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 border-b border-border-primary py-3 last:border-b-0"
            >
              <Text as="span">{row.label}</Text>
              {row.emphasis === "received" ? (
                <Text as="span" size="large" weight="semibold">
                  {row.value}
                </Text>
              ) : (
                <Text as="span" weight="medium">
                  {row.value}
                </Text>
              )}
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
