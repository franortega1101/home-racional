import { Button, Card, Heading, IconButton, Text, textLinkVariants } from "@racional/ui";
import { CROSS_SELLING_COPY } from "@/modules/home/constants/cross-selling";

export interface CtaCardProps {
  title: string;
  description: string;
  action: string;
  onAction: () => void;
  secondary?: { label: string; href: string };
  onClose?: () => void;
}

export function CtaCard({ title, description, action, onAction, secondary, onClose }: CtaCardProps) {
  return (
    <Card>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
        <div className="flex min-w-0 flex-col gap-1">
          <Heading as="h3">
            {title}
          </Heading>
          <Text size="small" variant="secondary">
            {description}
          </Text>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <Button size="small" onClick={onAction}>
            {action}
          </Button>
          {secondary ? (
            <a
              href={secondary.href}
              target="_blank"
              rel="noreferrer"
              className={textLinkVariants({ size: "small", variant: "secondary" })}
            >
              {secondary.label}
            </a>
          ) : null}
          {onClose ? (
            <span className="ml-auto flex">
              <IconButton
                icon="close"
                variant="plain"
                size="sm"
                iconSize="sm"
                aria-label={CROSS_SELLING_COPY.close}
                onClick={onClose}
              />
            </span>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
