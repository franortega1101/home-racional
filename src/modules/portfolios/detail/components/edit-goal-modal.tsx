import { useState } from "react";
import { ClpAmountInput } from "@/modules/portfolios/components/clp-amount-input/clp-amount-input";
import { EditModal } from "@/modules/portfolios/detail/components/edit-modal";
import { EDIT_COPY } from "@/modules/portfolios/detail/constants/portfolio-detail";
import { goalAmountValidation } from "@/modules/portfolios/detail/utils/goal-amount";

export interface EditGoalModalProps {
  state: "open" | "closed";
  initialGoal: number | null;
  totalAmountFormatted: string;
  currentValue: number;
  saving: "idle" | "loading";
  error: string | null;
  onClose: () => void;
  onSave: (goalAmount: number) => void;
}

export function EditGoalModal({
  state,
  initialGoal,
  totalAmountFormatted,
  currentValue,
  saving,
  error,
  onClose,
  onSave,
}: EditGoalModalProps) {
  const [goal, setGoal] = useState<number | null>(initialGoal);
  const validation = goalAmountValidation(goal, initialGoal, currentValue);
  const hint = validation.belowValue
    ? `${EDIT_COPY.goalBelowValue} ${totalAmountFormatted}`
    : EDIT_COPY.goalHelper;

  return (
    <EditModal
      state={state}
      title={initialGoal ? EDIT_COPY.goalTitle : EDIT_COPY.createGoalTitle}
      confirmLabel={EDIT_COPY.save}
      confirm={validation.canSave ? "enabled" : "disabled"}
      saving={saving}
      error={error}
      onClose={onClose}
      onConfirm={() => onSave(goal ?? 0)}
    >
      <ClpAmountInput
        value={goal}
        onChange={setGoal}
        state={validation.belowValue ? "error" : "default"}
        label={EDIT_COPY.goalLabel}
        placeholder={EDIT_COPY.goalPlaceholder}
        hint={hint}
      />
    </EditModal>
  );
}
