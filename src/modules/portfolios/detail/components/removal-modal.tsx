import { Text } from "@racional/ui";
import { EditModal } from "@/modules/portfolios/detail/components/edit-modal";
import {
  PORTFOLIO_MENU_OPTION,
  REMOVAL_COPY,
} from "@/modules/portfolios/detail/constants/portfolio-detail";

export interface RemovalModalProps {
  variant: typeof PORTFOLIO_MENU_OPTION.ARCHIVE | typeof PORTFOLIO_MENU_OPTION.DELETE;
  state: "open" | "closed";
  saving: "idle" | "loading";
  error: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function RemovalModal({ variant, state, saving, error, onClose, onConfirm }: RemovalModalProps) {
  const copy = REMOVAL_COPY[variant];

  return (
    <EditModal
      state={state}
      tone="danger"
      title={copy.title}
      confirmLabel={copy.confirm}
      saving={saving}
      error={error}
      onClose={onClose}
      onConfirm={onConfirm}
    >
      <Text variant="secondary">{copy.description}</Text>
    </EditModal>
  );
}
