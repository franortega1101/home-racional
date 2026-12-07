import { event } from "./define-event";

export const LOGIN_METHODS = {
  PASSWORD: "password",
  PASSKEY: "passkey",
} as const;

export type LoginMethod = (typeof LOGIN_METHODS)[keyof typeof LOGIN_METHODS];

export const LOGIN_OUTCOMES = {
  SUCCESS: "success",
  CANCELLED: "cancelled",
  DEVICE_VERIFICATION_REQUIRED: "device_verification_required",
  ERROR: "error",
} as const;

export type LoginOutcome = (typeof LOGIN_OUTCOMES)[keyof typeof LOGIN_OUTCOMES];

export const LOGIN_STAGES = {
  PRIMARY_AUTH: "primary_auth",
  ENFORCE_DEVICE: "enforce_device",
} as const;

export const PERFORMANCE_EVENTS = {
  HOME_LOAD: event<{
    splash_to_mount_ms: number | null;
    token_ms: number | null;
    core_data_ms: number | null;
    profile_ms: number | null;
    positions_ms: number | null;
    wallet_ms: number | null;
    investment_summary_ms: number | null;
    user_status_ms: number | null;
    tti_ms: number | null;
    has_deposited: boolean;
    core_failures: number;
    is_fresh_user: boolean;
  }>()("perf.home.load"),
  LOGIN: event<{
    method: LoginMethod;
    outcome: LoginOutcome;
    primary_auth_ms: number | null;
    enforce_device_ms: number | null;
    total_ms: number | null;
    failure_stage: string | null;
  }>()("perf.login"),
} as const;
