import { CategoryManager } from "@/components/admin/category-manager";
import { requireRole } from "@/lib/session";

export const metadata = { title: "Waste categories" };

export default async function AdminCategoriesPage() {
  await requireRole("admin");
  return <CategoryManager />;
}
