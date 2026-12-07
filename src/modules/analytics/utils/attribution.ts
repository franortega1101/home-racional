import { z } from "zod";

const attributionParam = z.union([z.string(), z.number()]).optional().catch(undefined);

export const attributionSearchSchema = z.object({
  utm_id: attributionParam,
  utm_source: attributionParam,
  utm_medium: attributionParam,
  utm_campaign: attributionParam,
  utm_source_platform: attributionParam,
  utm_term: attributionParam,
  utm_content: attributionParam,
  utm_creative_format: attributionParam,
  utm_marketing_tactic: attributionParam,
  gclid: attributionParam,
  gbraid: attributionParam,
  wbraid: attributionParam,
  dclid: attributionParam,
});
