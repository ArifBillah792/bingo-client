import { requireRole } from "@/lib/session";

export default async function OperatorLayout({ children }) {
  await requireRole("operator");
  return children;
}
