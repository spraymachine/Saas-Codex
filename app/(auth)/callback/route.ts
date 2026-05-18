import { redirectForCurrentRole } from "@/lib/auth/server";

export async function GET() {
  await redirectForCurrentRole();
}
