import { Text } from "@racional/ui";

interface SummaryOverviewRowProps {
  label: string;
  value: string;
  tone?: "primary" | "positiveMuted" | "negative";
}

export function SummaryOverviewRow({ label, value, tone = "primary" }: SummaryOverviewRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <Text as="span" size="small" variant="secondary">
        {label}
      </Text>
      <Text as="span" size="small" weight="medium" variant={tone}>
        {value}
      </Text>
    </div>
  );
}
