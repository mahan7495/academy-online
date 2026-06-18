import Link from "next/link";
import Image from "next/image";
import { CatalogCourseCard } from "@/components/course/CatalogCourseCard";
import { Icon } from "@/components/ui/Icon";
import { getCoursesByInstructorId } from "@/lib/mock-data";
import type { Teacher } from "@/lib/teachers-data";

type TeacherCoursesViewProps = {
  teacher: Teacher;
};

export function TeacherCoursesView({ teacher }: TeacherCoursesViewProps) {
  const teacherCourses = getCoursesByInstructorId(teacher.id);

  return (
    <main>
      <nav className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-4 text-sm text-on-surface-variant">
        <Link href="/" className="hover:text-primary">
          خانه
        </Link>
        <span className="mx-2">›</span>
        <Link href="/teachers" className="hover:text-primary">
          اساتید
        </Link>
        <span className="mx-2">›</span>
        <span className="text-on-surface">{teacher.name}</span>
      </nav>

      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-12">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-8 mb-10 rtl-shadow">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-start">
            <div className="relative w-28 h-28 shrink-0">
              <Image
                src={teacher.avatar}
                alt={teacher.name}
                width={112}
                height={112}
                unoptimized
                className="w-full h-full object-cover rounded-full border-4 border-white shadow-sm"
              />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-on-surface mb-2">
                دوره‌های {teacher.name}
              </h1>
              <p className="text-on-surface-variant mb-4">{teacher.title}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <span className="bg-surface-container-high px-3 py-1 rounded-full inline-flex items-center gap-1">
                  <Icon name="school" size={16} className="text-primary" />
                  <span className="text-xs text-on-surface-variant">
                    {teacherCourses.length.toLocaleString("fa-IR")} دوره
                  </span>
                </span>
                <span className="bg-surface-container-high px-3 py-1 rounded-full inline-flex items-center gap-1">
                  <Icon name="groups" size={16} className="text-primary" />
                  <span className="text-xs text-on-surface-variant">
                    {teacher.studentCount.toLocaleString("fa-IR")} دانشجو
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {teacherCourses.length > 0 ? (
          <>
            <p className="text-sm text-on-surface-variant mb-6">
              {teacherCourses.length.toLocaleString("fa-IR")} دوره توسط{" "}
              {teacher.name} ارائه شده است.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter">
              {teacherCourses.map((course) => (
                <CatalogCourseCard key={course.slug} course={course} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20 bg-surface-container-lowest border border-outline-variant rounded-2xl rtl-shadow">
            <Icon name="library_books" className="text-5xl text-primary/40 mb-4" />
            <h2 className="text-xl font-bold text-on-surface mb-2">
              هنوز دوره‌ای ثبت نشده
            </h2>
            <p className="text-on-surface-variant mb-6">
              به‌زودی دوره‌های جدید توسط {teacher.name} منتشر می‌شود.
            </p>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-xl font-bold hover:bg-primary-container transition-colors"
            >
              مشاهده همه دوره‌ها
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
