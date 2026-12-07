import type { ReactNode } from "react";
import { Heading, Text } from "@racional/ui";
import { MOVEMENT_DETAIL_COPY } from "@/modules/movements/constants/movements";
import { MovementDetailHeader } from "./movement-detail-header";

interface MovementDetailErrorCardProps {
  message: string;
  children?: ReactNode;
}

export function MovementDetailErrorCard({ message, children }: MovementDetailErrorCardProps) {
  return (
    <div className="flex flex-col gap-8">
      <MovementDetailHeader />
      <div className="flex flex-col items-start gap-3 py-6">
        <Heading as="h1">
          {MOVEMENT_DETAIL_COPY.errorTitle}
        </Heading>
        <Text variant="secondary">{message}</Text>
        {children}
      </div>
    </div>
  );
}
