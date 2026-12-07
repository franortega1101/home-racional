import { cn, Text } from "@racional/ui";
import type { MovementDetailSection } from "@racional/api/movements";
import { MOVEMENT_DETAIL_EMPHASIZED_ROWS } from "@/modules/movements/constants/movements";
import { MovementCopyValue } from "@/modules/movements/components/movement-detail/movement-copy-value";

interface MovementDetailRow extends MovementDetailSection {
  highlight?: boolean;
}

export function MovementDetailSections({ groups }: { groups: MovementDetailRow[][] }) {
  return (
    <div className="flex flex-col gap-4">
      {groups.map((group, groupIndex) => (
        <div
          key={groupIndex}
          className={cn(
            "flex flex-col gap-4",
            groupIndex > 0 && "border-t border-border-primary pt-4",
          )}
        >
          {group.map((row, rowIndex) => (
            <div key={rowIndex} className="flex items-center justify-between gap-4">
              <Text as="span" size="small" weight="medium" variant="secondary">
                {row.title}
              </Text>
              {row.copyToClipboard ? (
                <MovementCopyValue title={row.title} value={row.value} />
              ) : (
                <div className="text-right">
                  <Text
                    as="span"
                    size="small"
                    variant={row.highlight || MOVEMENT_DETAIL_EMPHASIZED_ROWS.has(row.title) ? "primary" : "secondary"}
                  >
                    {row.value}
                  </Text>
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
