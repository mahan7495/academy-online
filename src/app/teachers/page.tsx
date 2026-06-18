import Link from "next/link";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { InstructorCard } from "@/components/teachers/InstructorCard";
import { TeachersCta } from "@/components/teachers/TeachersCta";
import { teachers } from "@/lib/teachers-data";

export default function TeachersPage() {
  return (
    <PublicLayout activeLink="اساتید">
      <main>
        <nav className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-4 text-sm text-on-surface-variant">
          <Link href="/" className="hover:text-primary">
            خانه
          </Link>
          <span className="mx-2">›</span>
          <span className="text-on-surface">اساتید</span>
        </nav>

        <section className="relative py-10 md:py-16 overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-on-surface mb-4">
              اساتید و متخصصان آکادمی
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              با برترین اساتید حوزه تکنولوژی همراه شوید و از تجربه آن‌ها
              بیاموزید. مسیر یادگیری شما توسط متخصصان صنعت طراحی شده است.
            </p>
          </div>
          <div
            className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"
            aria-hidden
          />
        </section>

        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter">
            {teachers.map((teacher) => (
              <InstructorCard key={teacher.id} teacher={teacher} />
            ))}
          </div>
        </section>

        <TeachersCta />
      </main>
    </PublicLayout>
  );
}
