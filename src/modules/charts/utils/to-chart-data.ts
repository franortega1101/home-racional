import type { ChartPoint } from "@racional/api/investments";
import type { LineChartDatum } from "@/modules/charts/domain/line-chart-datum";

export function toChartData(
  points: ChartPoint[],
  isUsd: boolean,
): LineChartDatum[] {
  const data: LineChartDatum[] = [];

  for (const point of points) {
    if (!point.date) continue;
    const timestamp = new Date(point.date).getTime();
    if (Number.isNaN(timestamp)) continue;

    const value = isUsd ? (point.amountUSD ?? point.amount) : point.amount;
    const contributions = isUsd
      ? (point.contributionsUSD ?? point.contributions ?? null)
      : (point.contributions ?? null);

    data.push({ timestamp, value, contributions });
  }

  return data;
}
