import { Button, Text } from "@racional/ui";
import type { MovementFailure as Failure } from "@racional/api/movements";
import { useMovementFailure } from "@/modules/movements/hooks/use-movement-failure";

export function MovementFailure({ failure, assetId }: { failure: Failure; assetId: string }) {
  const { label, run } = useMovementFailure(failure, assetId);

  return (
    <div className="flex flex-col gap-2 rounded-2xl bg-background-negative p-4">
      <Text size="small" weight="medium" variant="negative">
        {failure.title}
      </Text>
      <Text role="alert" size="small" variant="negative">
        {failure.message}
      </Text>
      {label ? (
        <div className="flex">
          <Button size="small" variant="secondary" onClick={run}>
            {label}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
