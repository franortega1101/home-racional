import { Button, Select } from "@racional/ui";
import { ClpAmountField } from "@/modules/portfolios/components/clp-amount-field/clp-amount-field";
import { OperationAssetSelect } from "@/modules/withdraw/components/operation-asset-select";
import { OperationPortfolioSelect } from "@/modules/portfolios/components/operation-portfolio-select/operation-portfolio-select";
import { FLOW_COPY } from "@/modules/portfolios/constants/portfolios";
import type { TransferOperationModel } from "@/modules/transfer/hooks/use-transfer-operation";
import {
  AMOUNT_COPY,
  DESTINATION_COPY,
  QUICK_AMOUNTS_CLP,
} from "@/modules/transfer/constants/transfer";

interface TransferOperationFormProps {
  operation: TransferOperationModel;
  submitLabel: string;
}

export function TransferOperationForm({ operation, submitLabel }: TransferOperationFormProps) {
  const { destination } = operation;

  return (
    <div className="flex flex-col gap-4">
      <Select
        label={AMOUNT_COPY.sellTitle}
        value={operation.sellOption}
        onValueChange={operation.selectSellOption}
        options={operation.sellOptions}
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
            quickAmounts={QUICK_AMOUNTS_CLP}
            onQuick={operation.setQuick}
            onTotal={operation.setTotal}
          />
        )}
      </operation.form.Field>
      <Select
        label={DESTINATION_COPY.title}
        value={destination.value}
        onValueChange={destination.select}
        options={destination.options}
        placeholder={FLOW_COPY.select}
      />
      {destination.portfolios ? (
        <OperationPortfolioSelect
          label={DESTINATION_COPY.portfolioListTitle}
          portfolios={destination.portfolios}
          value={destination.portfolioId}
          onChange={destination.selectPortfolio}
        />
      ) : null}
      <Button
        size="medium"
        width="wide"
        state={operation.submitState}
        disabled={operation.submitAvailability === "disabled"}
        onClick={operation.submit}
      >
        {submitLabel}
      </Button>
    </div>
  );
}
