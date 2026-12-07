import { Button, Select } from "@racional/ui";
import { ClpAmountField } from "@/modules/portfolios/components/clp-amount-field/clp-amount-field";
import { OperationAssetSelect } from "@/modules/withdraw/components/operation-asset-select";
import { FLOW_COPY } from "@/modules/portfolios/constants/portfolios";
import type { WithdrawOperationModel } from "@/modules/withdraw/hooks/use-withdraw-operation";
import {
  PORTFOLIO_AMOUNT_COPY,
  PORTFOLIO_QUICK_AMOUNTS_CLP,
} from "@/modules/withdraw/constants/withdraw";

interface WithdrawOperationFormProps {
  operation: WithdrawOperationModel;
  submitLabel: string;
}

export function WithdrawOperationForm({ operation, submitLabel }: WithdrawOperationFormProps) {
  return (
    <div ref={operation.rendered} className="flex flex-col gap-4">
      <Select
        label={PORTFOLIO_AMOUNT_COPY.sourceTitle}
        value={operation.source}
        onValueChange={operation.selectSource}
        options={operation.sourceOptions}
        placeholder={FLOW_COPY.select}
      />
      {operation.assets ? (
        <OperationAssetSelect
          assets={operation.assets}
          value={operation.assetId}
          onChange={operation.selectAsset}
        />
      ) : null}
      <operation.form.Field name="amount">
        {(field) => (
          <ClpAmountField
            label={FLOW_COPY.amount}
            value={field.state.value}
            onChange={field.handleChange}
            placeholder={FLOW_COPY.amountPlaceholder}
            available={operation.availableLabel}
            error={operation.error}
            quickAmounts={PORTFOLIO_QUICK_AMOUNTS_CLP}
            onQuick={operation.setQuick}
            onTotal={operation.setTotal}
          />
        )}
      </operation.form.Field>
      <Button
        size="medium"
        width="wide"
        disabled={operation.submitAvailability === "disabled"}
        onClick={operation.submit}
      >
        {submitLabel}
      </Button>
    </div>
  );
}
