import { Button, Icon, Text, textLinkVariants, type IconName } from "@racional/ui";
import { PERFORMANCE_CHART_HEIGHT_PX } from "@/modules/investments/constants/investment-views";

export interface ProductInviteProps {
  icon: IconName;
  title: string;
  description: string;
  action: string;
  onAction: () => void;
  help: { label: string; href: string };
}

export function ProductInvite({ icon, title, description, action, onAction, help }: ProductInviteProps) {
  return (
    <div
      className="flex flex-1 flex-col items-center justify-center gap-3 text-center [min-height:var(--h)]"
      style={{ "--h": `${PERFORMANCE_CHART_HEIGHT_PX}px` }}
    >
      <Icon name={icon} size="xl" tone="secondary" />
      <div className="flex max-w-md flex-col gap-1">
        <Text as="p" size="medium" weight="medium">
          {title}
        </Text>
        <Text size="small" variant="secondary">
          {description}
        </Text>
      </div>
      <Button size="small" onClick={onAction}>
        {action}
      </Button>
      <a
        href={help.href}
        target="_blank"
        rel="noreferrer"
        className={textLinkVariants({ size: "small", variant: "secondary" })}
      >
        {help.label}
      </a>
    </div>
  );
}
