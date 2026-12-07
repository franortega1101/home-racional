import type { z } from "zod";
import type { userStatusSchema } from "./schemas";

export type UserStatus = z.infer<typeof userStatusSchema>;
