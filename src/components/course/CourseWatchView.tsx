"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/contexts/AuthContext";
import { getCourseWatchHref } from "@/lib/course-watch";
import type { Course, CourseChapter } from "@/lib/mock-data";

type CourseWatchViewProps = {
  course: Course;
  chapter: CourseChapter;
  chapters: CourseChapter[];
};

export function CourseWatchView({
  course,
  chapter,
  chapters,
}: CourseWatchViewProps) {
  const router = useRouter();
  const { isReady, hasCourseAccess, setLastWatchedChapter } = useAuth();

  useEffect(() => {
    if (!isReady) return;

    if (!hasCourseAccess(course.slug)) {
      router.replace(`/courses/${course.slug}`);
      return;
    }

    setLastWatchedChapter(course.slug, chapter.id);
  }, [
    chapter.id,
    course.slug,
    hasCourseAccess,
    isReady,
    router,
    setLastWatchedChapter,
  ]);

  if (!isReady) {
    return (
      <main className="bg-background min-h-[60vh] flex items-center justify-center">
        <p className="text-on-surface-variant">در حال بارگذاری...</p>
      </main>
    );
  }

  return (
    <main className="bg-background">
      <section className="bg-inverse-surface text-inverse-on-surface">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-6">
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-2 text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface transition-colors mb-4"
          >
            <Icon name="arrow_forward" size={18} />
            بازگشت به صفحه دوره
          </Link>
          <p className="text-sm text-inverse-on-surface/70 mb-2">
            {course.detailTitle}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold">{chapter.title}</h1>
        </div>
      </section>

      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <div className="lg:col-span-8 space-y-6">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-surface-container shadow-lg border border-outline-variant/40">
              <Image
                src={course.image}
                alt={chapter.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30 flex items-center justify-center">
                <button
                  type="button"
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-primary text-on-primary flex items-center justify-center hover:scale-105 transition-transform shadow-2xl shadow-primary/40"
                  aria-label="پخش ویدیو"
                >
                  <Icon name="play_arrow" filled size={44} />
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6">
              <h2 className="text-xl font-bold text-on-surface mb-2">
                {chapter.title}
              </h2>
              <p className="text-sm text-on-surface-variant">
                مدت زمان: {chapter.duration}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 lg:sticky lg:top-24">
              <h3 className="text-lg font-bold text-on-surface mb-4">
                سرفصل‌های دوره
              </h3>
              <ul className="space-y-2">
                {chapters.map((item) => {
                  const isActive = item.id === chapter.id;

                  return (
                    <li key={item.id}>
                      <Link
                        href={getCourseWatchHref(course.slug, item.id)}
                        className={
                          isActive
                            ? "flex items-center gap-3 p-3 rounded-xl bg-primary-fixed border border-primary/30 text-on-surface font-medium"
                            : "flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container-low transition-colors text-on-surface"
                        }
                      >
                        <Icon
                          name={isActive ? "play_circle" : "radio_button_unchecked"}
                          className="text-primary shrink-0"
                          filled={isActive}
                          size={20}
                        />
                        <span className="text-sm">{item.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
