import Image from "next/image";
import Link from "next/link";
import { CoursePurchaseSidebar } from "@/components/course/CoursePurchaseSidebar";
import { CourseSyllabus } from "@/components/course/CourseSyllabus";
import { AvatarImage } from "@/components/ui/AvatarImage";
import { Icon } from "@/components/ui/Icon";
import type { Course, CourseChapter } from "@/lib/mock-data";

type CourseDetailsViewProps = {
  course: Course;
  chapters: CourseChapter[];
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-1.5 h-9 bg-primary rounded-full shrink-0" />
      <h2 className="text-2xl font-bold text-on-surface">{children}</h2>
    </div>
  );
}

export function CourseDetailsView({ course, chapters }: CourseDetailsViewProps) {
  return (
    <main className="bg-background">
      {/* Hero — dark band like mockup */}
      <section className="bg-inverse-surface text-inverse-on-surface">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-10">
          <div className="mb-8 text-sm">
            <ol className="flex items-center gap-2 flex-wrap text-inverse-on-surface/70">
              {course.breadcrumb.map((crumb, i) => (
                <li key={crumb} className="flex items-center gap-2">
                  {i === 0 ? (
                    <Link
                      href="/"
                      className="hover:text-inverse-on-surface transition-colors"
                    >
                      {crumb}
                    </Link>
                  ) : (
                    <span
                      className={
                        i === course.breadcrumb.length - 1
                          ? "text-inverse-on-surface font-medium"
                          : ""
                      }
                    >
                      {crumb}
                    </span>
                  )}
                  {i < course.breadcrumb.length - 1 && (
                    <span aria-hidden className="opacity-50">
                      ›
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-tight mb-8 max-w-4xl">
            {course.detailTitle}
          </h1>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-3">
              <div className="shrink-0 border-2 border-primary rounded-full overflow-hidden">
                <AvatarImage
                  src={course.instructorAvatar}
                  alt={course.instructor}
                  size={56}
                />
              </div>
              <p className="text-sm md:text-base">
                <span className="text-inverse-on-surface/70">مدرس دوره: </span>
                <span className="font-semibold">{course.instructor}</span>
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon
                  key={i}
                  name="star"
                  className="text-amber-400"
                  filled
                  size={18}
                />
              ))}
              <span className="text-sm font-medium ms-1">
                {course.rating.toLocaleString("fa-IR")} (
                {course.reviewCount.toLocaleString("fa-IR")} نظر)
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-inverse-on-surface/70">
              <Icon name="calendar_month" size={18} />
              <span>آخرین بروزرسانی: {course.lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Body — content right, sidebar left (RTL grid) */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Main column */}
          <div className="lg:col-span-8 space-y-12 order-2 lg:order-none">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-surface-container shadow-lg border border-outline-variant/40">
              <Image
                src={course.image}
                alt={course.detailTitle}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30 flex items-center justify-center">
                <button
                  type="button"
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-primary text-on-primary flex items-center justify-center hover:scale-105 transition-transform shadow-2xl shadow-primary/40"
                  aria-label="پخش پیش‌نمایش"
                >
                  <Icon name="play_arrow" filled size={44} />
                </button>
              </div>
              <div className="absolute bottom-4 end-4">
                <span className="inline-flex items-center gap-2 bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-medium">
                  <Icon name="play_circle" size={18} />
                  مشاهده پیش‌نمایش دوره
                </span>
              </div>
            </div>

            <section>
              <SectionHeading>درباره این دوره</SectionHeading>
              <div className="space-y-4 text-on-surface-variant text-base leading-[1.9] text-justify mb-8">
                {course.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.learningOutcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="flex items-start gap-3 p-4 bg-secondary-container/50 border border-secondary-container rounded-xl"
                  >
                    <Icon
                      name="check_circle"
                      className="text-primary shrink-0 mt-0.5"
                      filled
                      size={22}
                    />
                    <span className="text-sm text-on-surface leading-relaxed">
                      {outcome}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionHeading>سرفصل‌های دوره</SectionHeading>
              <CourseSyllabus courseSlug={course.slug} chapters={chapters} />
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 order-1 lg:order-none">
            <div className="lg:sticky lg:top-24 space-y-4">
              <CoursePurchaseSidebar course={course} />

              <p className="text-xs text-on-surface-variant text-center leading-relaxed px-2">
                <Icon
                  name="verified"
                  size={14}
                  className="inline text-primary ms-1 align-middle"
                />
                ضمانت بازگشت وجه تا ۷ روز پس از خرید
              </p>

              <div className="flex items-center justify-center gap-1 pt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icon
                    key={i}
                    name="star"
                    className="text-amber-400"
                    filled
                    size={16}
                  />
                ))}
                <span className="text-xs text-on-surface-variant ms-2">
                  {course.rating.toLocaleString("fa-IR")} از ۵
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
