import { z } from "zod";

export const intercomIdentitySchema = z.object({
  token: z.string().min(1),
});
