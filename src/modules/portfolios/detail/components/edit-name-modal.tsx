import { useState } from "react";
import { PORTFOLIO_NAME_MAX_LENGTH } from "@racional/api/portfolios";
import { Input } from "@racional/ui";
import { EditModal } from "@/modules/portfolios/detail/components/edit-modal";
import { EDIT_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";
import { portfolioNameValidation } from "@/modules/portfolios/detail/utils/portfolio-name";

export interface EditNameModalProps {
  state: "open" | "closed";
  initialName: string;
  saving: "idle" | "loading";
  error: string | null;
  onClose: () => void;
  onSave: (portfolioName: string) => void;
}

export function EditNameModal({ state, initialName, saving, error, onClose, onSave }: EditNameModalProps) {
  const [name, setName] = useState(initialName);
  const validation = portfolioNameValidation(name, initialName);

  return (
    <EditModal
      state={state}
      title={EDIT_COPY.nameTitle}
      confirmLabel={EDIT_COPY.save}
      confirm={validation.canSave ? "enabled" : "disabled"}
      saving={saving}
      error={error}
      onClose={onClose}
      onConfirm={() => onSave(name.trim())}
    >
      <Input
        size="medium"
        state={validation.hint ? "error" : "default"}
        label={EDIT_COPY.nameLabel}
        placeholder={EDIT_COPY.namePlaceholder}
        maxLength={PORTFOLIO_NAME_MAX_LENGTH}
        hint={validation.hint}
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
    </EditModal>
  );
}
