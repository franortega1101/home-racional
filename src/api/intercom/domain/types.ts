import type { z } from "zod";
import type { intercomIdentitySchema } from "./schemas";

export type IntercomIdentityResponse = z.infer<typeof intercomIdentitySchema>;
