export interface Profile {
  id: string;
  email: string;
  display_name: string | null;
  avatar_url: string | null;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  stripe_customer_id: string;
  stripe_subscription_id: string | null;
  plan: "free" | "pro_monthly" | "pro_yearly";
  status: "active" | "canceled" | "past_due" | "incomplete";
  current_period_start: string | null;
  current_period_end: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiKey {
  id: string;
  user_id: string;
  key_hash: string;
  prefix: string;
  name: string;
  last_used_at: string | null;
  revoked: boolean;
  created_at: string;
}

export interface UsageLog {
  id: string;
  user_id: string;
  tool_id: string;
  is_api_call: boolean;
  created_at: string;
}

export interface SavedConfig {
  id: string;
  user_id: string;
  tool_id: string;
  name: string;
  config: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export type PlanType = Subscription["plan"];
export type SubscriptionStatus = Subscription["status"];
