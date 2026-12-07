import type { ReactNode } from "react";
import { Button, Icon, Modal, Text } from "@racional/ui";
import {
  CANCEL_ORDER_COPY,
  CANCEL_PHASE,
  type CancelPhase,
} from "@/modules/movements/constants/movements";

interface CancelOrderModalProps {
  phase: CancelPhase;
  copy: { confirmTitle: string; confirm: string; back: string; cancellingTitle: string };
  description: string;
  summary?: ReactNode;
  errorTitle: string;
  errorBody: string;
  onConfirm: () => void;
  onClose: () => void;
}

export function CancelOrderModal({
  phase,
  copy,
  description,
  summary,
  errorTitle,
  errorBody,
  onConfirm,
  onClose,
}: CancelOrderModalProps) {
  let content: ReactNode = null;
  let title = copy.confirmTitle;

  switch (phase) {
    case CANCEL_PHASE.CONFIRM:
      content = (
        <div className="flex flex-col gap-4 px-6 pb-6">
          <div className="whitespace-pre-line">
            <Text size="small" variant="secondary">{description}</Text>
          </div>
          {summary}
          <div className="mt-2 flex flex-col gap-3">
            <Button size="small" variant="primary" width="full" onClick={onConfirm}>
              {copy.confirm}
            </Button>
            <Button size="small" variant="plain" width="full" onClick={onClose}>
              {copy.back}
            </Button>
          </div>
        </div>
      );
      break;
    case CANCEL_PHASE.CANCELLING:
      title = copy.cancellingTitle;
      content = (
        <div className="flex flex-col items-center gap-4 px-6 pb-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-background-secondary">
            <Icon name="loader" size="lg" motion="spin" />
          </span>
          <Text size="small" variant="secondary">{CANCEL_ORDER_COPY.cancellingBody}</Text>
          <Button size="small" variant="plain" width="full" onClick={onClose}>
            {CANCEL_ORDER_COPY.close}
          </Button>
        </div>
      );
      break;
    case CANCEL_PHASE.ERROR:
      title = errorTitle;
      content = (
        <div className="flex flex-col items-center gap-4 px-6 pb-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-background-secondary">
            <Icon name="close" size="lg" tone="negative" />
          </span>
          <Text size="small" variant="secondary">{errorBody}</Text>
          <div className="flex w-full flex-col gap-3">
            <Button size="small" variant="primary" width="full" onClick={onConfirm}>
              {CANCEL_ORDER_COPY.retry}
            </Button>
            <Button size="small" variant="plain" width="full" onClick={onClose}>
              {CANCEL_ORDER_COPY.close}
            </Button>
          </div>
        </div>
      );
      break;
  }

  return (
    <Modal
      open={phase !== CANCEL_PHASE.IDLE}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={title}
    >
      {content}
    </Modal>
  );
}
