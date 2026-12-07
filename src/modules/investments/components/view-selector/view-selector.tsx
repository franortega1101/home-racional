import { Button, buttonVariants, DropdownMenu, Icon, Text } from "@racional/ui";
import type { InvestmentView } from "@racional/api/investments";
import { INVESTMENT_VIEW_LABELS } from "@/modules/investments/constants/investment-views";
import { setInvestmentView } from "@/modules/investments/store/investment-view.store";

interface ViewSelectorProps {
  selectedView: InvestmentView;
  availableViews: InvestmentView[];
}

export function ViewSelector({ selectedView, availableViews }: ViewSelectorProps) {
  const label = INVESTMENT_VIEW_LABELS[selectedView];

  if (availableViews.length <= 1) {
    return (
      <div className={buttonVariants({ variant: "selector", size: "small" })}>
        <Icon name="trendingUp" size="sm" />
        <Text as="span" size="small" variant="primary">
          {label}
        </Text>
      </div>
    );
  }

  const options = availableViews.map((view) => ({
    value: view,
    label: INVESTMENT_VIEW_LABELS[view],
  }));

  return (
    <DropdownMenu
      align="center"
      size="small"
      value={selectedView}
      options={options}
      onValueChange={setInvestmentView}
      trigger={
        <Button
          variant="selector"
          size="small"
          aria-label={`Vista actual: ${label}. Toca para cambiar.`}
        >
          <Icon name="trendingUp" size="sm" />
          <Text as="span" size="small" variant="primary">
            {label}
          </Text>
          <Icon name="chevronDown" size="sm" />
        </Button>
      }
    />
  );
}
