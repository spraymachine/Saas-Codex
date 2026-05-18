export const PLAN_TIERS = ["lite", "growth"] as const;
export const USER_ROLES = ["owner", "instructor"] as const;
export const ENROLLMENT_MODELS = ["batch", "rolling"] as const;
export const BILLING_PERIOD_TYPES = ["four_week", "monthly", "custom"] as const;

export type PlanTier = (typeof PLAN_TIERS)[number];
export type UserRole = (typeof USER_ROLES)[number];
export type EnrollmentModel = (typeof ENROLLMENT_MODELS)[number];
export type BillingPeriodType = (typeof BILLING_PERIOD_TYPES)[number];
export type RecordStatus = "active" | "inactive" | "draft";

export type UserProfile = {
  id: string;
  auth_id: string;
  studio_id: string;
  name: string;
  email: string | null;
  role: UserRole;
  plan_tier: PlanTier;
};

export type Program = {
  id: string;
  name: string;
  category: string;
  status: RecordStatus;
};

export type Instructor = {
  id: string;
  name: string;
  branch_id: string | null;
};

export type Batch = {
  id: string;
  program_id: string;
  instructor_id: string | null;
  branch_id: string | null;
  name: string;
  days: string[];
  start_time: string;
  end_time: string;
  capacity: number;
  status: RecordStatus;
  default_fee: number;
  enrollment_model: EnrollmentModel;
  billing_period_type: BillingPeriodType;
  cycle_start: string;
  cycle_end: string;
  fee_due_date: string;
  whatsapp_group_link?: string;
  instructor_group_link?: string;
};

export type Customer = {
  id: string;
  full_name: string;
  phone: string;
  email?: string;
  tags: string[];
  status: RecordStatus;
  batch_id: string;
  membership_type: string;
  fee_status: "paid" | "pending" | "partial" | "overdue";
  coverage_start: string;
  coverage_end: string;
  next_due_date: string;
};
