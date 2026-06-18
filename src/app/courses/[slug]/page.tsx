import { notFound } from "next/navigation";
import { CourseDetailsView } from "@/components/course/CourseDetailsView";
import { PublicLayout } from "@/components/layout/PublicLayout";
import {
  courseChapters,
  courses,
  getCourseBySlug,
} from "@/lib/mock-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export default async function CourseDetailsPage({ params }: Props) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const chapters = courseChapters[slug] ?? [];

  return (
    <PublicLayout activeLink="دوره‌ها">
      <CourseDetailsView course={course} chapters={chapters} />
    </PublicLayout>
  );
}
