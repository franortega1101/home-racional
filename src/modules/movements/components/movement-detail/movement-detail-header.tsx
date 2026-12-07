import { Heading, IconButton, Text } from "@racional/ui";
import { MOVEMENT_DETAIL_COPY } from "@/modules/movements/constants/movements";
import { useMovementDetailClose } from "@/modules/movements/context/movement-detail-close-context";

interface MovementDetailHeaderProps {
  title?: string;
  rightLabel?: string;
}

export function MovementDetailHeader({
  title,
  rightLabel,
}: MovementDetailHeaderProps) {
  const close = useMovementDetailClose();

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-baseline gap-3">
        {title ? (
          <div className="min-w-0 truncate">
            <Heading as="h2" size="small">
              {title}
            </Heading>
          </div>
        ) : null}
        {rightLabel ? (
          <Text size="small" variant="secondary">
            {rightLabel}
          </Text>
        ) : null}
      </div>
      <IconButton
        icon="close"
        iconSize="sm"
        variant="soft"
        size="sm"
        aria-label={MOVEMENT_DETAIL_COPY.back}
        onClick={close}
      />
    </div>
  );
}
