import { DashboardCoursesList } from "@/components/dashboard/DashboardCoursesList";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

export default function DashboardCoursesPage() {
  return (
    <DashboardLayout>
      <DashboardCoursesList />
    </DashboardLayout>
  );
}
