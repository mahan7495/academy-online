import { notFound } from "next/navigation";
import { CourseWatchView } from "@/components/course/CourseWatchView";
import { PublicLayout } from "@/components/layout/PublicLayout";
import {
  courseChapters,
  courses,
  getCourseBySlug,
  getCourseChapter,
} from "@/lib/mock-data";

type Props = {
  params: Promise<{ slug: string; chapterId: string }>;
};

export function generateStaticParams() {
  return courses.flatMap((course) => {
    const chapters = courseChapters[course.slug] ?? [];
    return chapters.map((chapter) => ({
      slug: course.slug,
      chapterId: String(chapter.id),
    }));
  });
}

export default async function CourseWatchPage({ params }: Props) {
  const { slug, chapterId } = await params;
  const course = getCourseBySlug(slug);
  const chapterNumericId = Number(chapterId);

  if (!course || Number.isNaN(chapterNumericId)) {
    notFound();
  }

  const chapter = getCourseChapter(slug, chapterNumericId);
  const chapters = courseChapters[slug] ?? [];

  if (!chapter) {
    notFound();
  }

  return (
    <PublicLayout activeLink="دوره‌ها">
      <CourseWatchView course={course} chapter={chapter} chapters={chapters} />
    </PublicLayout>
  );
}
