import type { ReactNode } from "react";
import { Button, Modal, Text } from "@racional/ui";
import { EDIT_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";

export interface EditModalProps {
  state: "open" | "closed";
  size?: "medium" | "large";
  title: string;
  confirmLabel: string;
  confirm?: "enabled" | "disabled";
  tone?: "default" | "danger";
  saving: "idle" | "loading";
  error: string | null;
  onClose: () => void;
  onConfirm: () => void;
  children: ReactNode;
}

export function EditModal({
  state,
  size,
  title,
  confirmLabel,
  confirm = "enabled",
  tone = "default",
  saving,
  error,
  onClose,
  onConfirm,
  children,
}: EditModalProps) {
  return (
    <Modal
      open={state === "open"}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={title}
      closeLabel={EDIT_COPY.close}
      size={size}
    >
      <div className="flex flex-col gap-4 overflow-y-auto px-6 pb-6">
        {children}
        {error ? (
          <Text role="alert" variant="negative" size="small">
            {error}
          </Text>
        ) : null}
        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="small" onClick={onClose}>
            {EDIT_COPY.cancel}
          </Button>
          <Button
            size="small"
            variant={tone === "danger" ? "danger" : "primary"}
            state={saving}
            disabled={confirm === "disabled"}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
