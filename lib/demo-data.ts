import type { Batch, Customer, Instructor, Program, UserProfile } from "@/lib/db/schema";

export const demoOwnerProfile: UserProfile = {
  id: "user_owner",
  auth_id: "auth_owner",
  studio_id: "studio_demo",
  name: "Studio Owner",
  email: "owner@studiosetgo.local",
  role: "owner",
  plan_tier: "lite",
};

export const demoInstructorProfile: UserProfile = {
  id: "user_instructor",
  auth_id: "auth_instructor",
  studio_id: "studio_demo",
  name: "Aarav Instructor",
  email: "instructor@studiosetgo.local",
  role: "instructor",
  plan_tier: "lite",
};

export const demoPrograms: Program[] = [
  { id: "program_dance", name: "Contemporary Dance", category: "Dance", status: "active" },
  { id: "program_yoga", name: "Morning Yoga", category: "Yoga", status: "active" },
  { id: "program_fitness", name: "Zumba Fitness", category: "Fitness", status: "active" },
];

export const demoInstructors: Instructor[] = [
  { id: "instructor_aarav", name: "Aarav Mehta", branch_id: null },
  { id: "instructor_mira", name: "Mira Rao", branch_id: null },
];

export const demoBatches: Batch[] = [
  {
    id: "batch_evening",
    program_id: "program_dance",
    instructor_id: "instructor_aarav",
    branch_id: null,
    name: "Evening Juniors",
    days: ["Mon", "Wed", "Fri"],
    start_time: "18:00",
    end_time: "19:00",
    capacity: 24,
    status: "active",
    default_fee: 2500,
    enrollment_model: "batch",
    billing_period_type: "four_week",
    cycle_start: "2026-06-01",
    cycle_end: "2026-06-28",
    fee_due_date: "2026-06-01",
    whatsapp_group_link: "https://chat.whatsapp.com/example",
    instructor_group_link: "https://chat.whatsapp.com/instructors",
  },
  {
    id: "batch_yoga",
    program_id: "program_yoga",
    instructor_id: "instructor_mira",
    branch_id: null,
    name: "Morning Flex",
    days: ["Tue", "Thu", "Sat"],
    start_time: "07:00",
    end_time: "08:00",
    capacity: 18,
    status: "active",
    default_fee: 3000,
    enrollment_model: "rolling",
    billing_period_type: "four_week",
    cycle_start: "2026-06-01",
    cycle_end: "2026-06-28",
    fee_due_date: "2026-06-01",
  },
];

export const demoCustomers: Customer[] = Array.from({ length: 20 }, (_, index) => {
  const isRolling = index % 3 === 0;

  return {
    id: `customer_${index + 1}`,
    full_name: [
      "Aarav Shah",
      "Mira Rao",
      "Kabir Gill",
      "Isha Menon",
      "Rohan Das",
      "Anaya Kapoor",
      "Vivaan Nair",
      "Tara Singh",
      "Dev Iyer",
      "Niya Jain",
      "Reyansh Roy",
      "Zoya Khan",
      "Advik Bose",
      "Sara Mathew",
      "Vihaan Reddy",
      "Kiara Joshi",
      "Arjun Sethi",
      "Meera Kulkarni",
      "Neil Thomas",
      "Dia Verma",
    ][index],
    phone: `98765432${String(index + 10).padStart(2, "0")}`,
    email: undefined,
    tags: index % 2 === 0 ? ["regular"] : ["trial"],
    status: index === 19 ? "inactive" : "active",
    batch_id: isRolling ? "batch_yoga" : "batch_evening",
    membership_type: isRolling ? "rolling" : "regular",
    fee_status: index % 5 === 0 ? "overdue" : index % 4 === 0 ? "partial" : "pending",
    coverage_start: isRolling ? "2026-06-10" : "2026-06-01",
    coverage_end: isRolling ? "2026-07-07" : "2026-06-28",
    next_due_date: index % 5 === 0 ? "2026-05-30" : isRolling ? "2026-07-08" : "2026-06-01",
  };
});

export const demoFees = demoCustomers.map((customer, index) => ({
  customer_id: customer.id,
  amount_due: index % 3 === 0 ? 3000 : 2500,
  amount_paid: customer.fee_status === "paid" ? 2500 : customer.fee_status === "partial" ? 1000 : 0,
  status: customer.fee_status,
}));
