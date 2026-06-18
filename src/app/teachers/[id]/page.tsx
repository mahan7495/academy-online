import { notFound } from "next/navigation";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { TeacherCoursesView } from "@/components/teachers/TeacherCoursesView";
import { getTeacherById, teachers } from "@/lib/teachers-data";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return teachers.map((teacher) => ({ id: teacher.id }));
}

export default async function TeacherCoursesPage({ params }: Props) {
  const { id } = await params;
  const teacher = getTeacherById(id);

  if (!teacher) {
    notFound();
  }

  return (
    <PublicLayout activeLink="اساتید">
      <TeacherCoursesView teacher={teacher} />
    </PublicLayout>
  );
}
