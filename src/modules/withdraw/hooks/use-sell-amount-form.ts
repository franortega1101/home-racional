import { useForm, useStore } from "@tanstack/react-form";
import type { WithdrawalScope } from "@racional/api/withdrawals";
import { useTotalSelection } from "@/hooks/use-total-selection";
import {
  isOutflowAmountValid,
  outflowAmountError,
  type OutflowRules,
} from "@/modules/withdraw/utils/validate-portfolio-amount";

interface SellAmountValues {
  amount: number | null;
}

type SellAmountErrors = {
  fields: { amount: string | undefined };
};

interface SellAmountSubmission {
  amount: number;
  scope: WithdrawalScope;
}

interface SellAmountSubmitMeta {
  onValid: (submission: SellAmountSubmission) => void;
}

interface SellAmountFormOptions {
  rules: OutflowRules;
  initialAmount?: number;
  initialScope?: WithdrawalScope;
}

const NO_SUBMIT_ACTION: SellAmountSubmitMeta = { onValid: () => undefined };

function sellAmountErrors(amount: number | null, rules: OutflowRules): SellAmountErrors | undefined {
  const error = outflowAmountError(amount, rules);
  return error ? { fields: { amount: error } } : undefined;
}

export function useSellAmountForm({ rules, initialAmount, initialScope }: SellAmountFormOptions) {
  const total = useTotalSelection(initialScope);
  const defaultValues: SellAmountValues = { amount: initialAmount ?? null };
  const form = useForm({
    defaultValues,
    onSubmitMeta: NO_SUBMIT_ACTION,
    validators: {
      onChange: ({ value }) => sellAmountErrors(value.amount, rules),
    },
    listeners: {
      onChange: () => total.clear(),
    },
    onSubmit: ({ value, meta }) => {
      if (value.amount === null) return;
      meta.onValid({ amount: value.amount, scope: total.scope });
    },
  });
  const amount = useStore(form.store, (state) => state.values.amount);
  const touched = useStore(form.store, (state) => state.fieldMeta.amount?.isTouched ?? false);

  const preset = (next: number) => form.setFieldValue("amount", next, { dontRunListeners: true });

  return {
    form,
    amount: amount ?? 0,
    error: touched ? outflowAmountError(amount, rules) : undefined,
    valid: isOutflowAmountValid(amount, rules),
    setQuick: (next: number) => {
      preset(next);
      total.clear();
    },
    setTotal: () => {
      preset(rules.limit);
      total.select();
    },
    clearTotal: total.clear,
    submit: (onValid: SellAmountSubmitMeta["onValid"]) => {
      form.validate("change");
      void form.handleSubmit({ onValid });
    },
  };
}
